import { ArrowUpRight, BookOpen, Bot, LayoutGrid, MapPin, MessagesSquare, ShieldCheck } from 'lucide-react';
import type { LogoItem } from '@/lib/connectors-catalog';
import { softwareConnectors } from '@/lib/connectors-software';
import b from '../brand/Brand.module.css';
import s from './Connectors.module.css';

/** Logo d'éditeur en monochrome (même teinte pour tous), ou le nom quand il n'y a pas de logo exploitable. */
export function BrandMark({ name, logo }: { name: string; logo?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return logo ? <img className={s.brandLogo} src={logo} alt="" loading="lazy" decoding="async" /> : <span className={s.wordmark}>{name}</span>;
}

function LogoTile({ item, hidden }: { item: LogoItem; hidden?: boolean }) {
  const inner = <><span className={s.tileMark}><BrandMark name={item.name} logo={item.logo} /></span><span className={s.tileName}>{item.logo ? (item.caption ?? item.name) : (item.caption ?? ' ')}</span></>;
  return <li>{item.href
    ? <a className={s.tile} href={item.href} aria-label={hidden ? undefined : `${item.name} : en savoir plus`} tabIndex={hidden ? -1 : undefined}>{inner}</a>
    : <span className={s.tile}><span className={s.srOnly}>{item.name}</span>{inner}</span>}</li>;
}

/** Bandeau de logos qui défile en continu (pause au survol ; immobile si le visiteur réduit les animations). */
export function LogoMarquee({ items, label, speed = 38 }: { items: LogoItem[]; label: string; speed?: number }) {
  return <div className={s.marquee} role="region" aria-label={label} style={{ ['--marquee-duration' as string]: `${speed}s` }}>
    <ul className={s.marqueeTrack}>{items.map(item => <LogoTile key={item.name} item={item} />)}</ul>
    <ul className={s.marqueeTrack} aria-hidden="true">{items.map(item => <LogoTile key={item.name} item={item} hidden />)}</ul>
  </div>;
}

/** Toutes les pages connecteurs, pour les propositions qui défilent en bas de page. */
const connectorPages = [
  { slug: 'pennylane', name: 'Pennylane', logo: '/logos/connecteurs/pennylane.svg', text: 'En lecture et en écriture, plus loin que le connecteur officiel.' },
  ...softwareConnectors.map(c => ({ slug: c.slug, name: c.name, logo: c.logo, text: c.h1Span })),
  { slug: 'demarches-officielles', name: 'Démarches officielles', logo: undefined, text: 'impots.gouv, Urssaf, DSN, INPI : préparés par votre IA.' },
];

function PageCard({ page, hidden }: { page: typeof connectorPages[number]; hidden?: boolean }) {
  return <li><a className={s.pageCard} href={`/connecteurs/${page.slug}/`} tabIndex={hidden ? -1 : undefined}>
    <span className={s.pageCardMark}><BrandMark name={page.name} logo={page.logo} /></span>
    <strong>{page.name}</strong>
    <span className={s.pageCardText}>{page.text}</span>
    <span className={s.pageCardMore}>Voir la page<ArrowUpRight size={15} aria-hidden="true" /></span>
  </a></li>;
}

/** Propositions de pages connecteurs, qui défilent. */
export function ConnectorPagesMarquee({ current, soft = false }: { current?: string; soft?: boolean }) {
  const pages = connectorPages.filter(p => p.slug !== current);
  return <section className={`${b.section} ${soft ? b.soft : ''}`} aria-labelledby="pages-connecteurs-title"><div className={b.container}>
    <div className={s.sectionHeading}><h2 id="pages-connecteurs-title">Découvrez<br /><span>{current ? 'nos autres connecteurs.' : 'nos pages connecteurs.'}</span></h2><p>Une page par logiciel, pour voir ce que votre IA peut y faire.</p></div>
    <div className={`${s.marquee} ${s.pagesMarquee}`} role="region" aria-label="Pages connecteurs" style={{ ['--marquee-duration' as string]: '70s' }}>
      <ul className={s.marqueeTrack}>{pages.map(p => <PageCard key={p.slug} page={p} />)}</ul>
      <ul className={s.marqueeTrack} aria-hidden="true">{pages.map(p => <PageCard key={p.slug} page={p} hidden />)}</ul>
    </div>
    {current && <a className={s.allLink} href="/connecteurs/">Voir tous les connecteurs<ArrowUpRight size={16} aria-hidden="true" /></a>}
  </div></section>;
}

/** Où s'utilise un connecteur : l'IA du client, La Centrale ou toute autre IA agentique. */
export function SurfacesSection({ id = 'utiliser', soft = false }: { id?: string; soft?: boolean }) {
  return <section className={`${b.section} ${soft ? b.soft : ''}`} aria-labelledby={`${id}-title`}><div className={b.container}>
    <div className={s.sectionHeading}><h2 id={`${id}-title`}>Utilisez-le<br /><span>là où vous travaillez.</span></h2><p>Le même connecteur s’utilise depuis l’IA de vos équipes, depuis La Centrale ou depuis votre solution d’IA agentique.</p></div>
    <div className={s.surfaces}>
      <article><span className={s.capIcon}><MessagesSquare size={22} aria-hidden="true" /></span><h3>Dans votre IA</h3><p>Le connecteur s’ajoute à l’IA que vos équipes utilisent déjà.</p><ul className={s.aiTools} aria-label="IA compatibles"><li>Claude</li><li>ChatGPT</li><li>Copilot</li></ul></article>
      <article className={s.surfaceMain}><span className={s.capIcon}><LayoutGrid size={22} aria-hidden="true" /></span><h3>Dans La Centrale</h3><p>La plateforme IA d’Althoce réunit vos agents, vos connecteurs, vos accès et vos règles au même endroit.</p><a className={s.inlineLink} href="/ia-souveraine/">Découvrir La Centrale<ArrowUpRight size={16} aria-hidden="true" /></a></article>
      <article><span className={s.capIcon}><Bot size={22} aria-hidden="true" /></span><h3>Dans toute autre IA agentique</h3><p>Votre plateforme d’agents accepte les connecteurs standard ? Le nôtre s’y branche aussi.</p></article>
    </div>
  </div></section>;
}

/** Vos données et vos droits, commun aux pages connecteurs. */
export function RightsSection({ soft = false }: { soft?: boolean }) {
  return <section className={`${b.section} ${soft ? b.soft : ''}`} aria-labelledby="donnees-title"><div className={b.container}>
    <div className={s.sectionHeading}><h2 id="donnees-title">Vos données<br /><span>et vos droits.</span></h2><p>Vous gardez la main sur ce que l’IA voit et sur ce qu’elle fait.</p></div>
    <div className={s.rights}>
      <article><ShieldCheck size={24} aria-hidden="true" /><h3>L’accès que vous donnez</h3><p>Votre IA ne voit et ne fait que ce que votre accès permet. Chaque action se règle : autorisée, soumise à votre accord, ou bloquée.</p></article>
      <article><BookOpen size={24} aria-hidden="true" /><h3>Des données personnelles&nbsp;?</h3><p>Nous conseillons une offre professionnelle de votre IA, avec un contrat de traitement des données. Claude Team en fait partie.</p></article>
      <article><MapPin size={24} aria-hidden="true" /><h3>Tout doit rester chez vous&nbsp;?</h3><p>Avec La Centrale, vos agents et vos connecteurs fonctionnent sur une plateforme installée en France ou sur vos serveurs.</p><a className={s.inlineLink} href="/ia-souveraine/">Découvrir La Centrale</a></article>
    </div>
  </div></section>;
}
