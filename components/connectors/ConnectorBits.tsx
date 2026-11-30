import { ArrowUpRight, Bot, Check, Fingerprint, History, KeyRound, LockKeyhole, Plug, ShieldCheck } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { softwareConnectors } from '@/lib/connectors-software';
import b from '../brand/Brand.module.css';
import s from './Connectors.module.css';

/** Toutes les pages connecteurs, pour les propositions qui défilent en bas de page. */
const connectorPages = [
  { slug: 'pennylane', name: 'Pennylane', logo: '/logos/connecteurs/pennylane.svg', text: 'En lecture et en écriture, plus loin que le connecteur officiel.' },
  ...softwareConnectors.map(c => ({ slug: c.slug, name: c.name, logo: c.logo, text: c.h1Span })),
  { slug: 'demarches-officielles', name: 'Démarches officielles', logo: undefined, text: 'impots.gouv, Urssaf, DSN, INPI : préparés par votre IA.' },
];

function PageCard({ page, hidden }: { page: typeof connectorPages[number]; hidden?: boolean }) {
  return <li><a className={s.pageCard} href={`/connecteur-mcp/${page.slug}/`} tabIndex={hidden ? -1 : undefined}>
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
    {current && <a className={s.allLink} href="/connecteur-mcp/">Voir tous les connecteurs<ArrowUpRight size={16} aria-hidden="true" /></a>}
  </div></section>;
}

/** Où s'utilise un connecteur : vos logiciels, le connecteur Althoce, puis votre IA ; La Centrale en bandeau compact. */
const flowSoftware = [
  { name: 'Pennylane', logo: '/logos/connecteurs/pennylane.svg', kind: 'Comptabilité' },
  { name: 'ACD', logo: '/logos/connecteurs/acd.webp', kind: 'Comptabilité' },
  { name: 'Sage', logo: '/logos/connecteurs/sage.svg', kind: 'Gestion' },
  { name: 'Silae', logo: '/logos/connecteurs/silae.svg', kind: 'Paie' },
  { name: 'Dext', logo: '/logos/connecteurs/dext.svg', kind: 'Collecte' },
  { name: 'Urssaf', logo: '/logos/connecteurs/urssaf.svg', kind: 'Démarches officielles' },
];
const flowAi = [
  { name: 'Claude', logo: '/logos/claude.svg' },
  { name: 'ChatGPT', logo: '/logos/chatgpt.svg' },
  { name: 'Copilot', logo: '/logos/copilot.svg' },
];

/* Géométrie du schéma (px), partagée avec le CSS par des variables : une ligne par logiciel, une par IA. */
const IN = { h: 46, gap: 8, count: flowSoftware.length + 1 };
const OUT = { h: 58, gap: 14, count: flowAi.length + 1 };
const span = (g: typeof IN) => g.count * g.h + (g.count - 1) * g.gap;
const FLOW_H = Math.max(span(IN), span(OUT));
const FLOW_W = 320;
const rowY = (g: typeof IN, i: number) => (FLOW_H - span(g)) / 2 + i * (g.h + g.gap) + g.h / 2;
const inPaths = Array.from({ length: IN.count }, (_, i) => `M0 ${rowY(IN, i)} C ${FLOW_W * 0.26} ${rowY(IN, i)}, ${FLOW_W * 0.2} ${FLOW_H / 2}, ${FLOW_W / 2} ${FLOW_H / 2}`);
const outPaths = Array.from({ length: OUT.count }, (_, i) => `M${FLOW_W / 2} ${FLOW_H / 2} C ${FLOW_W * 0.8} ${FLOW_H / 2}, ${FLOW_W * 0.74} ${rowY(OUT, i)}, ${FLOW_W} ${rowY(OUT, i)}`);

export function SurfacesSection({ id = 'utiliser', soft = false, current }: { id?: string; soft?: boolean; current?: { name: string; logo?: string } }) {
  const software = current
    ? [{ ...current, kind: 'Votre logiciel', current: true }, ...flowSoftware.filter(x => !current.name.startsWith(x.name)).slice(0, flowSoftware.length - 1).map(x => ({ ...x, current: false }))]
    : flowSoftware.map(x => ({ ...x, current: false }));
  const vars = { ['--flow-h' as string]: `${FLOW_H}px`, ['--in-h' as string]: `${IN.h}px`, ['--in-gap' as string]: `${IN.gap}px`, ['--out-h' as string]: `${OUT.h}px`, ['--out-gap' as string]: `${OUT.gap}px` };
  return <section className={`${b.section} ${soft ? b.soft : ''}`} aria-labelledby={`${id}-title`}><div className={b.container}>
    <div className={s.sectionHeading}><h2 id={`${id}-title`}>Utilisez-le<br /><span>là où vous travaillez.</span></h2><p>Un même connecteur relie tous vos logiciels à l’IA de vos équipes : Claude, ChatGPT, Copilot ou toute autre IA agentique.</p></div>
    <div className={s.flow} style={vars}>
      <p className={`${s.flowLabel} ${s.flowLabelIn}`}>Vos logiciels</p>
      <p className={`${s.flowLabel} ${s.flowLabelOut}`}>Votre IA</p>
      <ul className={`${s.flowList} ${s.flowIn}`}>
        {software.map(x => <li key={x.name} className={x.current ? s.flowCurrent : undefined}>{x.logo && <span className={s.srOnly}>{x.name}</span>}<BrandMark name={x.name} logo={x.logo} /><span className={s.flowKind}>{x.kind}</span></li>)}
        <li className={s.flowMore}><span>Et les vôtres</span><span className={s.flowKind}>CRM, ERP, logiciel métier</span></li>
      </ul>
      <div className={s.flowHub} aria-hidden="true">
        <svg className={s.flowSvg} viewBox={`0 0 ${FLOW_W} ${FLOW_H}`} preserveAspectRatio="none">
          {[...inPaths, ...outPaths].map(d => <path key={d} className={s.flowTrack} d={d} />)}
          {inPaths.map((d, i) => <path key={d} className={s.flowPulse} d={d} style={{ animationDelay: `${-i * 0.37}s` }} />)}
          {outPaths.map((d, i) => <path key={d} className={s.flowPulse} d={d} style={{ animationDelay: `${-0.9 - i * 0.41}s` }} />)}
        </svg>
        <span className={s.flowLine} />
        <span className={s.flowNode}><Plug size={24} /></span>
        <span className={s.flowNodeLabel}>Connecteur Althoce</span>
        <span className={s.flowLine} />
      </div>
      <ul className={`${s.flowList} ${s.flowOut}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {flowAi.map(x => <li key={x.name}><img src={x.logo} alt="" width={24} height={24} /><span>{x.name}</span></li>)}
        <li><span className={s.flowBot}><Bot size={16} aria-hidden="true" /></span><span>Autres IA agentiques</span></li>
      </ul>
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
