import { ArrowUpRight } from 'lucide-react';
import { formationCompare } from '@/lib/formation-catalogue';
import { nb } from '@/lib/typo';
import { Section, SectionHeading } from '../story/Story';
import st from '../story/Story.module.css';
import s from './Training.module.css';

/**
 * Comparatif des deux formations d’équipe : programme commun ou sur mesure, dans un même cadre, ligne à ligne.
 * Affiché sur le hub Formation IA et sur les deux pages programme (current = la page ouverte).
 */
export default function FormationCompare({ current, question, className }: { current?: string; question: string; className?: string }) {
  return <Section id="comparer" titleId="comparer-title" className={className}>
    <SectionHeading id="comparer-title" question={question} title="Programme commun|ou sur mesure ?"><p>{formationCompare.intro}</p></SectionHeading>
    <div className={s.versus}>{formationCompare.options.map((option, i) => <article key={option.slug} data-current={option.slug === current || undefined}>
      <header><span className={st.kicker}>{option.kicker}</span><h3>{option.title}</h3><p>{option.tagline}</p></header>
      <dl>{formationCompare.rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{nb(row.values[i])}</dd></div>)}</dl>
      {option.slug === current
        ? <p className={s.versusHere}>Vous consultez ce programme</p>
        : <a className={st.textLink} href={`/services/formation-ia/${option.slug}/`}>Découvrir le programme<ArrowUpRight size={18} aria-hidden="true" /></a>}
    </article>)}</div>
  </Section>;
}
