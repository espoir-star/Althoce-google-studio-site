import { ArrowUpRight } from 'lucide-react';
import { formationCompare } from '@/lib/formation-catalogue';
import b from '../brand/Brand.module.css';
import s from './Formation.module.css';

/**
 * Comparatif des deux formations d’équipe : programme commun ou sur mesure.
 * Affiché sur le hub Formation IA et sur les deux pages programme (current = la page ouverte).
 */
export default function FormationCompare({ current, soft = false }: { current?: string; soft?: boolean }) {
  return <section className={`${b.section} ${soft ? s.soft : ''}`} id="comparer" aria-labelledby="comparer-title"><div className={b.container}>
    <div className={b.sectionHeading}><h2 id="comparer-title">Programme commun<br /><span>ou sur mesure ?</span></h2><p>{formationCompare.intro}</p></div>
    <div className={s.versus}>{formationCompare.options.map((o, i) => <article key={o.slug} className={s.versusCard} data-current={o.slug === current || undefined}>
      <header><span className={s.versusKicker}>{o.kicker}{o.slug === current && <em>Cette page</em>}</span><h3>{o.title}</h3><p>{o.tagline}</p></header>
      <dl>{formationCompare.rows.map(r => <div key={r.label}><dt>{r.label}</dt><dd>{r.values[i]}</dd></div>)}</dl>
      {o.slug === current
        ? <span className={s.versusHere}>Vous consultez ce programme</span>
        : <a href={`/services/formation-ia/${o.slug}/`}>Découvrir le programme<ArrowUpRight size={18} aria-hidden="true" /></a>}
    </article>)}</div>
  </div></section>;
}
