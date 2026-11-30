#!/usr/bin/env node
/**
 * IndexNow : signale à Bing (et aux autres moteurs du protocole, dont Yandex) les pages
 * nouvelles ou modifiées d'althoce.com, sans passer par Bing Webmaster Tools.
 *
 * Fonctionnement :
 * 1. Lit le sitemap en ligne.
 * 2. Calcule une empreinte du contenu visible de chaque page (titre, description, <main>),
 *    hors scripts et styles, pour ignorer ce qui change à chaque déploiement sans changer la page.
 * 3. Compare avec l'état du passage précédent (fichier JSON, conservé par le cache GitHub Actions).
 * 4. Envoie à IndexNow les pages nouvelles ou modifiées, et celles sorties du sitemap
 *    (le moteur y trouvera la redirection ou la page supprimée).
 *
 * Sans état précédent (premier passage), toutes les pages du sitemap sont envoyées une fois.
 *
 * Options :
 *   --all       envoie toutes les pages du sitemap, quel que soit l'état précédent ;
 *   --dry-run   calcule et affiche ce qui serait envoyé, sans rien envoyer ni enregistrer.
 *
 * La clé est publique par nature : elle est publiée à la racine du site, dans public/<clé>.txt.
 */
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

export const INDEXNOW_KEY = '8065a3bd839b5dcc4530e8235356f925';
const SITE = (process.env.INDEXNOW_SITE || 'https://althoce.com').replace(/\/$/, '');
const HOST = new URL(SITE).host;
const STATE_FILE = process.env.INDEXNOW_STATE || '.indexnow/state.json';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const USER_AGENT = 'AlthoceIndexNow/1.0 (+https://althoce.com/)';
const CONCURRENCY = 6;

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has('--dry-run');
const ALL = args.has('--all');

async function fetchText(url, attempts = 3) {
  let lastError;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': USER_AGENT }, redirect: 'manual', cache: 'no-store' });
      const text = await res.text();
      return { status: res.status, text };
    } catch (error) {
      lastError = error;
      await new Promise(r => setTimeout(r, 1500 * (i + 1)));
    }
  }
  throw lastError;
}

/** Contenu visible d'une page : titre, description et texte de <main>, sans balises ni scripts. */
export function pageFingerprint(html) {
  const pick = (re) => (html.match(re)?.[1] ?? '');
  const title = pick(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const description = pick(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i);
  const main = pick(/<main\b[^>]*>([\s\S]*)<\/main>/i) || pick(/<body\b[^>]*>([\s\S]*)<\/body>/i);
  const text = main
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    // Garder les destinations des liens et images : un lien qui change est un vrai changement.
    .replace(/<(?:a|img)\b[^>]*?(?:href|src)="([^"]*)"[^>]*>/gi, ' $1 ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return createHash('sha256').update(`${title}\n${description}\n${text}`).digest('hex');
}

export function sitemapUrls(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(m => m[1].replace(/&amp;/g, '&'));
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i]);
    }
  }));
  return out;
}

async function loadState() {
  try { return JSON.parse(await readFile(STATE_FILE, 'utf8')); } catch { return null; }
}

async function submit(urlList) {
  const body = { host: HOST, key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList };
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8', 'user-agent': USER_AGENT },
    body: JSON.stringify(body),
  });
  const detail = (await res.text()).slice(0, 300);
  return { status: res.status, detail };
}

async function main() {
  // 1. La clé doit être en ligne, sinon IndexNow refuse l'envoi (403).
  const keyFile = await fetchText(`${SITE}/${INDEXNOW_KEY}.txt`);
  const keyLive = keyFile.status === 200 && keyFile.text.trim() === INDEXNOW_KEY;
  if (!keyLive) {
    const message = `Fichier de clé introuvable ou différent sur ${SITE}/${INDEXNOW_KEY}.txt (HTTP ${keyFile.status}).`;
    if (!DRY_RUN) throw new Error(message);
    console.warn(`Attention : ${message} Envoi impossible tant qu'il n'est pas en ligne.`);
  }

  // 2. Pages du sitemap et empreinte de leur contenu.
  const sitemap = await fetchText(`${SITE}/sitemap.xml`);
  if (sitemap.status !== 200) throw new Error(`Sitemap illisible (HTTP ${sitemap.status}).`);
  const urls = [...new Set(sitemapUrls(sitemap.text))].filter(u => new URL(u).host === HOST);
  if (urls.length === 0) throw new Error('Sitemap vide : rien n’est envoyé, par prudence.');

  const previous = await loadState();
  const prevPages = previous?.pages ?? {};
  const pages = {};
  const failed = [];
  await mapLimit(urls, CONCURRENCY, async (url) => {
    try {
      const page = await fetchText(url);
      if (page.status !== 200) { failed.push(`${url} (HTTP ${page.status})`); if (prevPages[url]) pages[url] = prevPages[url]; return; }
      pages[url] = pageFingerprint(page.text);
    } catch (error) {
      failed.push(`${url} (${error.message})`);
      if (prevPages[url]) pages[url] = prevPages[url];
    }
  });

  // 3. Ce qui a changé depuis le passage précédent.
  const firstRun = !previous;
  const changed = Object.keys(pages).filter(u => ALL || firstRun || prevPages[u] !== pages[u]);
  const removed = firstRun ? [] : Object.keys(prevPages).filter(u => !urls.includes(u));
  const toSend = [...new Set([...changed, ...removed])];

  console.log(`Sitemap : ${urls.length} pages. ${firstRun ? 'Premier passage : toutes les pages sont envoyées.' : `Modifiées ou nouvelles : ${changed.length}. Sorties du sitemap : ${removed.length}.`}`);
  if (failed.length) console.warn(`Pages non lues (gardées pour le prochain passage) :\n  ${failed.join('\n  ')}`);
  if (toSend.length) console.log(`À envoyer :\n  ${toSend.join('\n  ')}`);

  if (DRY_RUN) { console.log('Mode essai : rien n’est envoyé ni enregistré.'); return; }

  // 4. Envoi (une requête accepte jusqu'à 10 000 adresses).
  if (toSend.length) {
    const { status, detail } = await submit(toSend.slice(0, 10000));
    if (status !== 200 && status !== 202) throw new Error(`IndexNow a refusé l'envoi (HTTP ${status}) : ${detail}`);
    console.log(`IndexNow : ${toSend.length} adresse(s) acceptée(s) (HTTP ${status}).`);
  } else {
    console.log('Aucun changement : rien à envoyer.');
  }

  // 5. Enregistrer l'état seulement après un envoi réussi.
  await mkdir(dirname(STATE_FILE), { recursive: true });
  await writeFile(STATE_FILE, JSON.stringify({ updatedAt: new Date().toISOString(), pages }, null, 2));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => { console.error(error.message || error); process.exit(1); });
}
