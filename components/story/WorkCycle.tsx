import { UserCheck } from 'lucide-react';
import type { WorkflowExample } from '@/lib/expertise';
import { nb } from '@/lib/typo';
import { keep } from './Story';
import s from './WorkCycle.module.css';

/** Les exemples qui se suivent dans un même moment du travail forment une étape. */
function byStage(items: WorkflowExample[]) {
  const stages: { verb: string; uses: WorkflowExample[] }[] = [];
  for (const item of items) {
    const last = stages.at(-1);
    if (last && last.verb === item.stage) last.uses.push(item);
    else stages.push({ verb: item.stage ?? '', uses: [item] });
  }
  return stages;
}

/**
 * Le travail d’un métier, dans l’ordre où il se fait : à gauche les moments, reliés comme les étapes de l’accueil ; au
 * milieu ce que l’agent prépare ; à droite ce que l’équipe garde. `id` porte les ancres des usages (`scenarios-finance-0`).
 * `level` passe à 4 quand la liste est rangée sous un sous-titre.
 */
export default function WorkCycle({ id, items, level = 3 }: { id: string; items: WorkflowExample[]; level?: 3 | 4 }) {
  const Title = `h${level}` as const;
  let count = 0;
  return <div className={s.cycle}>
    <p className={s.legend} aria-hidden="true"><span>L’agent prépare</span><span>Votre équipe garde la main</span></p>
    <ol className={s.stages}>{byStage(items).map((stage, i) => <li key={stage.verb} className={s.stage}>
      <p className={s.moment}><span className={s.number} aria-hidden="true">{i + 1}</span><span className={s.verb}>{stage.verb}</span></p>
      <ul className={s.uses}>{stage.uses.map(use => {
        const key = `${id}-${count++}`;
        return <li key={use.title} aria-labelledby={key}>
          <div className={s.agent}><Title id={key}>{keep(use.title)}</Title><p>{nb(use.output)}</p></div>
          <p className={s.human}><UserCheck size={18} strokeWidth={1.75} aria-hidden="true" /><span>{nb(use.review)}</span></p>
        </li>;
      })}</ul>
    </li>)}</ol>
  </div>;
}
