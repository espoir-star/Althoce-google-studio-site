import { ArrowUpRight, Bot, Check, Fingerprint, History, KeyRound, LockKeyhole, Plug, ShieldCheck } from 'lucide-react';
import type { LogoItem } from '@/lib/connectors-catalog';
import { softwareConnectors } from '@/lib/connectors-software';
import b from '../brand/Brand.module.css';
import s from './Connectors.module.css';

/** Logo d'éditeur en monochrome (même teinte pour tous), ou le nom quand il n'y a pas de logo exploitable. */
export function BrandMark({ name, logo }: { name: string; logo?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return logo ? <img className={s.brandLogo} src={logo} alt="" loading="eager" decoding="async" /> : <span className={s.wordmark}>{name}</span>;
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

/** Où s'utilise un connecteur : vos logiciels, le connecteur Althoce, puis votre IA ; La Centrale en bandeau compact. */
const flowSoftware = [
  { name: 'Pennylane', logo: '/logos/connecteurs/pennylane.svg' },
  { name: 'ACD', logo: '/logos/connecteurs/acd.webp' },
  { name: 'Sage', logo: '/logos/connecteurs/sage.svg' },
];
const flowAi = [
  { name: 'Claude', logo: '/logos/claude.svg' },
  { name: 'ChatGPT', logo: '/logos/chatgpt.svg' },
  { name: 'Copilot', logo: '/logos/copilot.svg' },
];

export function SurfacesSection({ id = 'utiliser', soft = false }: { id?: string; soft?: boolean }) {
  return <section className={`${b.section} ${soft ? b.soft : ''}`} aria-labelledby={`${id}-title`}><div className={b.container}>
    <div className={s.sectionHeading}><h2 id={`${id}-title`}>Utilisez-le<br /><span>là où vous travaillez.</span></h2><p>Un même connecteur relie vos logiciels à l’IA de vos équipes : Claude, ChatGPT, Copilot ou toute autre IA agentique.</p></div>
    <div className={s.flow}>
      <div className={s.flowCol}>
        <p className={s.flowLabel}>Vos logiciels</p>
        <ul className={s.flowList}>
          {flowSoftware.map(x => <li key={x.name}><BrandMark name={x.name} logo={x.logo} /></li>)}
          <li className={s.flowMore}>Et les vôtres</li>
        </ul>
      </div>
      <div className={s.flowHub} aria-hidden="true">
        <span className={s.flowLine} />
        <span className={s.flowNode}><Plug size={22} /></span>
        <span className={s.flowNodeLabel}>Connecteur Althoce</span>
        <span className={s.flowLine} />
      </div>
      <div className={s.flowCol}>
        <p className={s.flowLabel}>Votre IA</p>
        <ul className={`${s.flowList} ${s.flowAi}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {flowAi.map(x => <li key={x.name}><img src={x.logo} alt="" width={22} height={22} /><span>{x.name}</span></li>)}
          <li><span className={s.flowBot}><Bot size={16} aria-hidden="true" /></span><span>Autres IA agentiques</span></li>
        </ul>
      </div>
    </div>
    <div className={s.centraleBand}>
      <p className={s.centraleSign}>La Centrale <span>by Althoce</span></p>
      <p className={s.centraleText}>Vous préférez tout réunir ? Le connecteur fonctionne aussi dans La Centrale, la plateforme IA d’Althoce : vos agents, vos accès et vos règles au même endroit.</p>
      <a className={s.centraleLink} href="/ia-souveraine/">Découvrir La Centrale<ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
  </div></section>;
}

/** Sécurité du connecteur, sans jargon : installé dans un environnement sécurisé, accès limités, actions tracées. */
const securityPoints = [
  { icon: LockKeyhole, title: 'Installé dans un environnement sécurisé', text: 'Le connecteur s’installe en local, sur vos serveurs, ou sur un serveur hébergé en France. Vous choisissez.' },
  { icon: KeyRound, title: 'Seulement ce que vous ouvrez', text: 'Votre IA n’accède qu’aux logiciels et aux données que vous autorisez, avec un accès par personne.' },
  { icon: History, title: 'Chaque action est tracée', text: 'Vous savez qui a demandé quoi, et ce que l’IA a fait dans vos logiciels.' },
  { icon: Fingerprint, title: 'Rien ne part sans vous', text: 'Écritures, envois, dépôts : votre accord est requis. Les codes de double authentification restent entre vos mains.' },
];

export function SecuritySection({ soft = false }: { soft?: boolean }) {
  return <section className={`${b.section} ${soft ? b.soft : ''}`} aria-labelledby="securite-title"><div className={`${b.container} ${s.securityGrid}`}>
    <div className={s.securityVisual} aria-hidden="true">
      <div className={s.securityHead}><span><ShieldCheck size={18} /></span>Votre environnement</div>
      <ul>
        <li><Check size={16} />Vos logiciels</li>
        <li><Check size={16} />Le connecteur Althoce</li>
        <li><Check size={16} />Vos règles d’accès</li>
      </ul>
      <div className={s.securityBadges}><span>Sécurisé</span><span>Réservé à votre entreprise</span></div>
    </div>
    <div>
      <h2 id="securite-title">Vos données<br /><span>restent chez vous.</span></h2>
      <p className={b.lead}>La sécurité passe avant tout. Le connecteur travaille dans un environnement sécurisé, avec vos règles.</p>
      <ul className={s.securityList}>{securityPoints.map(({ icon: Icon, title, text }) => <li key={title}><span className={s.capIcon}><Icon size={20} aria-hidden="true" /></span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
    </div>
  </div></section>;
}
