import { ArrowUpRight, Clock3, Users } from 'lucide-react';
import { formationCards } from '@/lib/formation-catalogue';
import { nb } from '@/lib/typo';
import st from '../story/Story.module.css';
import s from './Training.module.css';

const size = ({ min, max }: { min: number; max: number }) => max === 1 ? 'Vous seul' : max === 5 ? '1 à 5 décideurs' : `Petits groupes de ${max} maximum`;

/** Les quatre formations, une ligne chacune. Un point par participant possible ; la note précise que la limite vaut par groupe. */
export default function CourseTable() {
  return <><ul className={s.courses}>{formationCards.map(card => <li key={card.slug}><a href={`/services/formation-ia/${card.slug}/`}>
    <div className={s.group}>
      <span className={s.people} aria-hidden="true">{Array.from({ length: card.people.max }, (_, i) => <i key={i} data-first={i < card.people.min || undefined} />)}</span>
      <span>{size(card.people)}</span>
    </div>
    <div className={s.courseText}><h3>{card.title}</h3><strong>{card.note}</strong><p>{nb(card.text)}</p></div>
    <p className={s.duration}><Clock3 size={17} strokeWidth={1.75} aria-hidden="true" /><span>{nb(card.duration).replace(/ ·/g, '\u00a0·')}</span></p>
    <span className={st.arrow}><ArrowUpRight size={17} aria-hidden="true" /></span>
  </a></li>)}</ul>
  <div className={`${s.minimum} ${s.groups}`}>
    <span className={st.rowIcon}><Users size={20} strokeWidth={1.75} aria-hidden="true" /></span>
    <div><strong>{nb('Votre équipe compte plus de 12 personnes ?')}</strong><p>Nous la répartissons en plusieurs petits groupes, sur des journées distinctes, pour accompagner chacun.</p></div>
  </div></>;
}
