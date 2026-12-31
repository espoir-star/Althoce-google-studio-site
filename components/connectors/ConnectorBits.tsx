import type { ReactNode } from 'react';
import { AppWindow, ArrowUpRight, Bot, Check, Fingerprint, History, KeyRound, LockKeyhole, Plug, ShieldCheck } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { softwareConnectors } from '@/lib/connectors-software';
import { nb } from '@/lib/typo';
import { Question, Section, SectionHeading, TwoTone } from '../story/Story';
import st from '../story/Story.module.css';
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
export function ConnectorPagesMarquee({ current, className }: { current?: string; className?: string }) {
  const pages = connectorPages.filter(p => p.slug !== current);
  return <Section titleId="pages-connecteurs-title" className={className}>
    <SectionHeading id="pages-connecteurs-title" question={current ? 'Et vos autres logiciels ?' : 'Et pour votre logiciel ?'} title={`Découvrez|${current ? 'nos autres connecteurs.' : 'nos pages connecteurs.'}`}><p>Une page par logiciel, pour voir ce que votre IA peut y faire.</p></SectionHeading>
    <div className={`${s.marquee} ${s.pagesMarquee}`} role="region" aria-label="Pages connecteurs" style={{ ['--marquee-duration' as string]: '70s' }}>
      <ul className={s.marqueeTrack}>{pages.map(p => <PageCard key={p.slug} page={p} />)}</ul>
      <ul className={s.marqueeTrack} aria-hidden="true">{pages.map(p => <PageCard key={p.slug} page={p} hidden />)}</ul>
    </div>
    {current && <a className={st.textLink} href="/connecteur-mcp/">Voir tous les connecteurs<ArrowUpRight size={18} aria-hidden="true" /></a>}
  </Section>;
}

/** Où s'utilise un connecteur : vos logiciels, le connecteur Althoce, puis votre IA ; La Centrale en bandeau compact. */
export const flowSoftware = [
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

export type FlowItem = { key: string; className?: string; content: ReactNode };

/**
 * Schéma « à gauche, au centre, à droite » : une ligne par élément de gauche converge vers le nœud central,
 * une ligne repart vers chaque élément de droite, avec des impulsions animées. Géométrie partagée avec le CSS
 * par des variables (--flow-h, --in-h, --in-gap, --out-h, --out-gap). Utilisé par les connecteurs et La Centrale.
 */
export function FlowDiagram({ inLabel, outLabel, inItems, outItems, node, nodeLabel, outRow = { h: 58, gap: 13 } }: { inLabel: ReactNode; outLabel: ReactNode; inItems: FlowItem[]; outItems: FlowItem[]; node: ReactNode; nodeLabel: ReactNode; outRow?: { h: number; gap: number } }) {
  const IN = { h: 46, gap: 8, count: inItems.length };
  const OUT = { ...outRow, count: outItems.length };
  const span = (g: typeof IN) => g.count * g.h + (g.count - 1) * g.gap;
  const FLOW_H = Math.max(span(IN), span(OUT));
  const FLOW_W = 320;
  const rowY = (g: typeof IN, i: number) => (FLOW_H - span(g)) / 2 + i * (g.h + g.gap) + g.h / 2;
  const inPaths = Array.from({ length: IN.count }, (_, i) => `M0 ${rowY(IN, i)} C ${FLOW_W * 0.26} ${rowY(IN, i)}, ${FLOW_W * 0.2} ${FLOW_H / 2}, ${FLOW_W / 2} ${FLOW_H / 2}`);
  const outPaths = Array.from({ length: OUT.count }, (_, i) => `M${FLOW_W / 2} ${FLOW_H / 2} C ${FLOW_W * 0.8} ${FLOW_H / 2}, ${FLOW_W * 0.74} ${rowY(OUT, i)}, ${FLOW_W} ${rowY(OUT, i)}`);
  const vars = { ['--flow-h' as string]: `${FLOW_H}px`, ['--in-h' as string]: `${IN.h}px`, ['--in-gap' as string]: `${IN.gap}px`, ['--out-h' as string]: `${OUT.h}px`, ['--out-gap' as string]: `${OUT.gap}px` };
  return <div className={s.flow} style={vars}>
    <p className={`${s.flowLabel} ${s.flowLabelIn}`}>{inLabel}</p>
    <p className={`${s.flowLabel} ${s.flowLabelOut}`}>{outLabel}</p>
    <ul className={`${s.flowList} ${s.flowIn}`}>{inItems.map(x => <li key={x.key} className={x.className}>{x.content}</li>)}</ul>
    <div className={s.flowHub} aria-hidden="true">
      <svg className={s.flowSvg} viewBox={`0 0 ${FLOW_W} ${FLOW_H}`} preserveAspectRatio="none">
        {[...inPaths, ...outPaths].map(d => <path key={d} className={s.flowTrack} d={d} />)}
        {inPaths.map((d, i) => <path key={d} className={s.flowPulse} d={d} style={{ animationDelay: `${-i * 0.37}s` }} />)}
        {outPaths.map((d, i) => <path key={d} className={s.flowPulse} d={d} style={{ animationDelay: `${-0.9 - i * 0.41}s` }} />)}
      </svg>
      <span className={s.flowLine} />
      <span className={s.flowNode}>{node}</span>
      <span className={s.flowNodeLabel}>{nodeLabel}</span>
      <span className={s.flowLine} />
    </div>
    <ul className={`${s.flowList} ${s.flowOut}`}>{outItems.map(x => <li key={x.key} className={x.className}>{x.content}</li>)}</ul>
  </div>;
}

/** Une ligne « logiciel » du schéma : logo (ou nom), et sa famille. */
export function softwareFlowItems(list: { name: string; logo?: string; kind: string; current?: boolean }[], currentClass?: string): FlowItem[] {
  return [
    ...list.map(x => ({ key: x.name, className: x.current ? currentClass : undefined, content: <>{x.logo && <span className={s.srOnly}>{x.name}</span>}<BrandMark name={x.name} logo={x.logo} /><span className={s.flowKind}>{x.kind}</span></> })),
    { key: 'autres', className: s.flowMore, content: <><span>Et les vôtres</span><span className={s.flowKind}>CRM, ERP, logiciel métier</span></> },
  ];
}

export function SurfacesSection({ id = 'utiliser', className, current }: { id?: string; className?: string; current?: { name: string; logo?: string } }) {
  const software = current
    ? [{ ...current, kind: 'Votre logiciel', current: true }, ...flowSoftware.filter(x => !current.name.startsWith(x.name)).slice(0, flowSoftware.length - 1).map(x => ({ ...x, current: false }))]
    : flowSoftware.map(x => ({ ...x, current: false }));
  const aiItems: FlowItem[] = [
    // eslint-disable-next-line @next/next/no-img-element
    ...flowAi.map(x => ({ key: x.name, content: <><img src={x.logo} alt="" width={24} height={24} /><span>{x.name}</span></> })),
    { key: 'autres', content: <><span className={s.flowBot}><Bot size={16} aria-hidden="true" /></span><span>Autres IA agentiques</span></> },
  ];
  return <Section titleId={`${id}-title`} className={className}>
    <SectionHeading id={`${id}-title`} question="Où l’utiliser ?" title="Utilisez-le|là où vous travaillez."><p>Un même connecteur relie tous vos logiciels à l’IA de vos équipes : Claude, ChatGPT, Copilot ou toute autre IA agentique.</p></SectionHeading>
    <FlowDiagram inLabel="Vos logiciels" outLabel="Votre IA" inItems={softwareFlowItems(software, s.flowCurrent)} outItems={aiItems} node={<Plug size={24} />} nodeLabel="Connecteur Althoce" />
    <div className={s.centraleBand}>
      <p className={s.centraleSign}>La Centrale <span>by Althoce</span></p>
      <p className={s.centraleText}>{nb('Vous préférez tout réunir ? Le connecteur fonctionne aussi dans La Centrale, la plateforme IA d’Althoce : vos agents, vos accès et vos règles au même endroit.')}</p>
      <a className={s.centraleLink} href="/ia-souveraine/">Découvrir La Centrale<ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
  </Section>;
}

/** Sécurité du connecteur, sans jargon : installé dans un environnement sécurisé, accès limités, actions tracées. */
const securityPoints = [
  { icon: LockKeyhole, title: 'Installé dans un environnement sécurisé', text: 'Le connecteur s’installe en local, sur vos serveurs, ou sur un serveur hébergé en France. Vous choisissez.' },
  { icon: KeyRound, title: 'Seulement ce que vous ouvrez', text: 'Votre IA n’accède qu’aux logiciels et aux données que vous autorisez, avec un accès par personne.' },
  { icon: History, title: 'Chaque action est tracée', text: 'Vous savez qui a demandé quoi, et ce que l’IA a fait dans vos logiciels.' },
  { icon: Fingerprint, title: 'Rien ne part sans vous', text: 'Écritures, envois, dépôts : votre accord est requis. Les codes de double authentification restent entre vos mains.' },
];

const perimeter = [{ icon: AppWindow, label: 'Vos logiciels' }, { icon: Plug, label: 'Le connecteur Althoce' }, { icon: KeyRound, label: 'Vos règles d’accès' }];

export function SecuritySection({ className }: { className?: string }) {
  return <Section titleId="securite-title" className={className}><div className={s.securityGrid}>
    <div className={s.securityVisual} aria-hidden="true">
      <div className={s.securityHead}><span><ShieldCheck size={18} /></span>Votre environnement</div>
      <ul>{perimeter.map(({ icon: Icon, label }) => <li key={label}><span><Icon size={17} strokeWidth={1.75} /></span>{label}<Check size={17} strokeWidth={2.25} /></li>)}</ul>
      <div className={s.securityBadges}><span>Sécurisé</span><span>Réservé à votre entreprise</span></div>
    </div>
    <div>
      <Question>{nb('Et vos données ?')}</Question>
      <h2 id="securite-title"><TwoTone text="Vos données|restent chez vous." /></h2>
      <p className={st.lead}>La sécurité passe avant tout. Le connecteur travaille dans un environnement sécurisé, avec vos règles.</p>
      <ul className={`${st.rows} ${s.securityList}`}>{securityPoints.map(({ icon: Icon, title, text }) => <li key={title}><span className={st.rowIcon}><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span><div><h3>{title}</h3><p>{nb(text)}</p></div></li>)}</ul>
    </div>
  </div></Section>;
}
