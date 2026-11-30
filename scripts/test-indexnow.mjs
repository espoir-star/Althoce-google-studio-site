import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { INDEXNOW_KEY, pageFingerprint, sitemapUrls } from './indexnow.mjs';

// La clé du script est bien celle publiée à la racine du site, au format IndexNow.
assert.match(INDEXNOW_KEY, /^[a-zA-Z0-9-]{8,128}$/);
assert.equal(readFileSync(new URL(`../public/${INDEXNOW_KEY}.txt`, import.meta.url), 'utf8').trim(), INDEXNOW_KEY);

const page = (body, build = 'a1') => `<html><head><title>Titre</title><meta name="description" content="Desc"><script src="/_next/static/${build}.js"></script></head><body><main><h1>Bonjour</h1>${body}<script>self.__next_f.push(["${build}"])</script><style>.x{}</style></main></body></html>`;

// Un nouveau déploiement (scripts, styles, identifiants de build) ne change pas l'empreinte.
assert.equal(pageFingerprint(page('<p>Texte</p>', 'a1')), pageFingerprint(page('<p>Texte</p>', 'b2')));
assert.equal(pageFingerprint(page('<p class="u">Texte</p>')), pageFingerprint(page('<p class="v">Texte</p>')));
// Un changement de texte, de lien ou de titre change l'empreinte.
assert.notEqual(pageFingerprint(page('<p>Texte</p>')), pageFingerprint(page('<p>Texte modifié</p>')));
assert.notEqual(pageFingerprint(page('<a href="/a/">Lien</a>')), pageFingerprint(page('<a href="/b/">Lien</a>')));
assert.notEqual(pageFingerprint(page('<p>T</p>')), pageFingerprint(page('<p>T</p>').replace('<title>Titre', '<title>Autre')));

assert.deepEqual(sitemapUrls('<urlset><url><loc>https://althoce.com/</loc></url><url><loc> https://althoce.com/a/?x=1&amp;y=2 </loc></url></urlset>'), ['https://althoce.com/', 'https://althoce.com/a/?x=1&y=2']);

console.log('IndexNow checks passed: key file, fingerprint stability, sitemap parsing');
