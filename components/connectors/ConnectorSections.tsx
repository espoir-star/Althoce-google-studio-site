import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Check, FileCheck2, Minus, Monitor, PenLine, Plug, ShieldCheck, UserCheck } from 'lucide-react';
import { nb, prose } from '@/lib/typo';
import { FaqSection, type Faq } from '../brand/Sections';
import Demo from '../story/Demo';
import Scene, { type SceneBlock } from '../story/Scene';
import { Crumbs, Question, Section, SectionHeading, TwoTone, type Crumb } from '../story/Story';
import { BookingLink } from './BookingLink';
import b from '../brand/Brand.module.css';
import st from '../story/Story.module.css';
import s from './Connectors.module.css';

/**
 * Les sections communes aux pages /connecteur-mcp/ : même récit partout, la question du visiteur en tête de section.
 * Règles : docs/plan-adn-pages-2026-12.md, étape 7.
 */

/** Haut de page : le message et le rendez-vous à gauche, un exemple à droite (`children`). */
export function ConnectorHero({ id, crumbs, kicker, title, lead, connector, cta, secondary, extra, children }: { id: string; crumbs: Crumb[]; kicker: string; title: [string, string]; lead: string; connector: string; cta: string; secondary: ReactNode; extra?: ReactNode; children: ReactNode }) {
  return <section className={s.hero} aria-labelledby={id}><div className={`${st.container} ${s.heroGrid}`}>
    <div>
      <Crumbs items={crumbs} />
      <p className={st.audience}>{kicker}</p>
      <h1 id={id}>{nb(title[0])}<br /><span className={st.accent}>{nb(title[1])}</span></h1>
      <p className={st.lead}>{prose(lead)}</p>
      {extra}
      <div className={st.actions}>
        <BookingLink connector={connector} placement="hero" className={st.primary}>{cta}<ArrowUpRight size={18} aria-hidden="true" /></BookingLink>
        {secondary}
      </div>
    </div>
    {children}
  </div></section>;
}

/** Une demande, ce que l’IA lit, ce qu’elle prépare : l’exemple montré sur chaque page. Aucun chiffre, aucun client. */
export type ConnectorDemo = {
  ask: string;
  reads: string[];
  result: { title: string; pairs?: SceneBlock['pairs']; list?: string[]; source?: string; buttons?: string[] };
};
export function ConnectorDemoCard({ demo, target }: { demo: ConnectorDemo; /** « ACD », « le logiciel ». */ target: string }) {
  const moments = ['Vous demandez, depuis votre IA.', `Elle lit ${target}, dans la limite de vos accès.`, demo.result.buttons ? 'Elle prépare, et vous validez.' : 'Elle vous répond, et vous décidez.'];
  return <Demo moments={moments}><Scene blocks={[
    { icon: UserCheck, kind: 'bubble', title: 'Votre demande', text: demo.ask },
    { icon: Plug, title: `Lu dans ${target}`, full: true, chips: demo.reads },
    { icon: FileCheck2, ...demo.result },
  ]} /></Demo>;
}

/** « Quelques exemples de demandes » : la démonstration, puis les autres usages, séparés par des filets. */
export function UsesSection({ demo, target, uses, className }: { demo: ConnectorDemo; target: string; uses: { title: string; text: string }[]; className?: string }) {
  return <Section titleId="usages-title" className={className}>
    <SectionHeading id="usages-title" question="À quoi cela ressemble ?" title="Quelques exemples|de demandes."><p>Des exemples d’usage, à adapter à vos dossiers.</p></SectionHeading>
    <ConnectorDemoCard demo={demo} target={target} />
    <ul className={`${st.columns} ${uses.length === 4 ? st.columnsFour : ''} ${s.uses}`}>{uses.map(u => <li key={u.title}><h3>{u.title}</h3><p>{nb(u.text)}</p></li>)}</ul>
  </Section>;
}

type Row = { label: string; official: boolean | string; althoce: boolean | string };
function Cell({ value, althoce }: { value: boolean | string; althoce?: boolean }) {
  const cls = `${althoce ? s.compareAlthoce : ''} ${value === false ? s.cellNo : typeof value === 'string' ? s.cellText : s.cellYes}`;
  return <td className={cls}>{value === true ? <><Check size={20} aria-hidden="true" /><span className={s.srOnly}>Oui</span></> : value === false ? <><Minus size={20} aria-hidden="true" /><span className={s.srOnly}>Non</span></> : value}</td>;
}
/** Quand l’éditeur propose déjà son connecteur : ce que celui d’Althoce ajoute. */
export function CompareSection({ id, titleId, title, text, column, caption, rows, note, className }: { id?: string; titleId: string; title: string; text: string; column: string; caption: string; rows: Row[]; note?: string; className?: string }) {
  return <Section id={id} titleId={titleId} className={className}>
    <SectionHeading id={titleId} question="Et le connecteur de l’éditeur ?" title={title}><p>{text}</p></SectionHeading>
    <div className={s.tableWrap}>
      <table className={s.compare}>
        <caption className={s.srOnly}>{caption}</caption>
        <thead><tr><th scope="col">Ce que votre IA peut faire</th><th scope="col">{column}</th><th scope="col" className={s.compareAlthoce}>Connecteur Althoce</th></tr></thead>
        <tbody>{rows.map(row => <tr key={row.label}><th scope="row">{row.label}</th><Cell value={row.official} /><Cell value={row.althoce} althoce /></tr>)}</tbody>
      </table>
    </div>
    {note && <p className={s.brandNote}>{nb(note)}</p>}
  </Section>;
}

const checks = (items: string[]) => <ul>{items.map(x => <li key={x}><Check size={17} strokeWidth={2.25} aria-hidden="true" /><span>{nb(x)}</span></li>)}</ul>;
/** Ce que l’IA lit, ce qu’elle fait sur accord, et ce qui reste au client : une seule feuille. */
export function AbilitiesSection({ id, intro, read, readTitle = 'Votre IA consulte', write, writeTitle = 'Votre IA agit, sur votre accord', onScreen, keep, className }: { id?: string; intro: string; read: string[]; readTitle?: string; write?: string[]; writeTitle?: string; onScreen?: string; keep: { title: string; text: string }; className?: string }) {
  return <Section id={id} titleId="capacites-title" className={className}>
    <SectionHeading id="capacites-title" question="Que peut faire votre IA ?" title="Ce que fait|le connecteur."><p>{intro}</p></SectionHeading>
    <div className={s.abilities}>
      <div className={s.ability}>
        <div className={s.abilityHead}><span className={st.rowIcon}><BookOpen size={20} strokeWidth={1.75} aria-hidden="true" /></span><h3>{readTitle}</h3></div>
        {checks(read)}
      </div>
      <div className={s.ability}>
        <div className={s.abilityHead}><span className={st.rowIcon}>{write ? <PenLine size={20} strokeWidth={1.75} aria-hidden="true" /> : <Monitor size={20} strokeWidth={1.75} aria-hidden="true" />}</span><h3>{write ? writeTitle : 'Et directement dans le logiciel'}</h3></div>
        {write ? checks(write) : <p>{nb(onScreen ?? '')}</p>}
        <div className={s.keep}><div><ShieldCheck size={21} strokeWidth={1.75} aria-hidden="true" /><div><h3>{keep.title}</h3><p>{nb(keep.text)}</p></div></div></div>
      </div>
    </div>
  </Section>;
}

/** Ce que le logiciel ne permet pas, puis ce que nous faisons quand même. */
export function LimitsSection({ name, limit, cover, className }: { name: string; limit: string; cover: string; className?: string }) {
  return <Section titleId="limites-title" className={className}>
    <SectionHeading id="limites-title" question="Et quand le logiciel bloque ?" title={`Là où ${name} s’arrête,|nous allons plus loin.`}><p>Chaque logiciel a ses limites. Nous trouvons la voie qui les contourne, avec vos règles.</p></SectionHeading>
    <div className={s.limits}>
      <div><h3>Ce que le logiciel ne permet pas</h3><p>{nb(limit)}</p></div>
      <span className={s.limitArrow} aria-hidden="true"><ArrowRight size={20} /></span>
      <div><h3>Ce que nous faisons quand même</h3><p>{nb(cover)}</p></div>
    </div>
  </Section>;
}

/** La mise en place, dans l’ordre. Numéros et ligne : ceux du parcours de l’accueil. */
export function StepsList({ steps }: { steps: { title: string; desc: string }[] }) {
  return <ol className={`${s.steps} ${steps.length === 3 ? s.stepsThree : ''}`}>{steps.map((x, i) => <li key={x.title}><span className={s.stepNumber} aria-hidden="true">{i + 1}</span><h3>{x.title}</h3><p>{prose(x.desc)}</p></li>)}</ol>;
}
export function StepsSection({ steps, className }: { steps: { title: string; desc: string }[]; className?: string }) {
  return <Section titleId="etapes-title" className={className}>
    <SectionHeading id="etapes-title" question="Comment le mettre en place ?" title="En place|en quatre étapes."><p>Un conseiller Althoce fait la mise en route avec vous, en visio.</p></SectionHeading>
    <StepsList steps={steps} />
  </Section>;
}

export function ConnectorFaq({ id, title, description, items, className }: { id: string; title: string; description: string; items: Faq[]; className?: string }) {
  return <FaqSection id={id} className={className} description={description} items={items} showContactLink={false} heading={<><Question>{nb('Encore une question ?')}</Question><h2 id={`${id}-title`}><TwoTone text={title} /></h2></>} />;
}

/** Le bandeau bleu de fin de page, avec le calendrier dédié aux connecteurs. */
export function ConnectorCta({ id, title, text, connector }: { id: string; title: [string, string]; text: string; connector: string }) {
  return <section className={b.callSection} aria-labelledby={id}><div className={`${b.container} ${b.callContent}`}>
    <div><h2 id={id}>{title[0]}<br />{title[1]}</h2><p>{nb(text)}</p></div>
    <div className={b.callAction}><BookingLink connector={connector} placement="final" className={b.primary}>Prendre rendez-vous avec un conseiller<ArrowUpRight size={18} aria-hidden="true" /></BookingLink><p>Calendrier dédié aux connecteurs.</p></div>
  </div></section>;
}

/** Une section sur deux est posée sur le bleu pâle, quelles que soient les sections présentes. */
export function alternate(first: 'white' | 'soft' = 'white') {
  let count = first === 'white' ? 0 : 1;
  return () => (count++ % 2 ? st.soft : '');
}
