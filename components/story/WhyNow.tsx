import { ArrowUpRight } from 'lucide-react';
import { nb } from '@/lib/typo';
import { keep, Section, SectionHeading } from './Story';
import st from './Story.module.css';
import s from './WhyNow.module.css';

/** Ce qui change dans un métier ou un secteur : trois faits datés, chacun avec sa source officielle ou professionnelle. */
export type NowStory = {
  /** « Noir|bleu ». */
  title: string;
  text: string;
  facts: { when: string; title: string; text: string; source: { label: string; href: string } }[];
};

/** « Pourquoi maintenant ? » : le contexte du lecteur, avant de lui montrer un agent. */
export default function WhyNow({ now, className = '' }: { now: NowStory; className?: string }) {
  return <Section titleId="contexte-title" className={className}>
    <SectionHeading id="contexte-title" question="Pourquoi maintenant ?" title={now.title}><p>{nb(now.text)}</p></SectionHeading>
    <ul className={st.columns}>{now.facts.map(fact => <li key={fact.title} className={s.fact}>
      <p className={s.when}>{nb(fact.when)}</p>
      <h3>{keep(fact.title)}</h3>
      <p>{nb(fact.text)}</p>
      <a className={s.source} href={fact.source.href} target="_blank" rel="noopener noreferrer">{nb(`Source : ${fact.source.label}`)}<ArrowUpRight size={14} aria-hidden="true" /><span className={st.srOnly}> (nouvel onglet)</span></a>
    </li>)}</ul>
  </Section>;
}
