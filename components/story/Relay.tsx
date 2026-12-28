import { UserCheck, type LucideIcon } from 'lucide-react';
import type { WorkflowExample } from '@/lib/expertise';
import { nb } from '@/lib/typo';
import st from './Story.module.css';
import s from './Relay.module.css';

/**
 * Les tâches d’un agent, ligne par ligne : ce qu’il prépare à gauche, ce que l’équipe garde à droite. `id` porte les ancres
 * déjà publiées (`scenarios-finance-0`). `level` passe à 4 quand la liste est rangée sous un sous-titre.
 */
export default function Relay({ id, items, icons, level = 3 }: { id: string; items: WorkflowExample[]; icons: LucideIcon[]; level?: 3 | 4 }) {
  const Title = `h${level}` as const;
  return <div className={s.relay}>
    <p className={s.legend} aria-hidden="true"><span>L’agent prépare</span><span>Votre équipe garde la main</span></p>
    <ul className={s.rows}>{items.map((item, i) => {
      const Icon = icons[i];
      return <li key={item.title} aria-labelledby={`${id}-${i}`}>
        <span className={st.rowIcon}><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
        <div className={s.agent}><Title id={`${id}-${i}`}>{nb(item.title)}</Title><p>{nb(item.output)}</p></div>
        <p className={s.human}><UserCheck size={18} strokeWidth={1.75} aria-hidden="true" /><span>{nb(item.review)}</span></p>
      </li>;
    })}</ul>
  </div>;
}
