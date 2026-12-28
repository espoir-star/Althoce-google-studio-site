import { ArrowUpRight, type LucideIcon } from 'lucide-react';
import { dots } from '@/lib/typo';
import st from './Story.module.css';
import s from './Directory.module.css';

export type DirectoryGroup = { label: string; text?: string; items: { icon: LucideIcon; title: string; text: string; href: string }[] };

/**
 * L’annuaire d’une page d’ensemble (métiers, secteurs) : une famille par bande, ses pages en deux colonnes à filets.
 * `titled` fait du nom de chaque famille un titre de la page (h2), comme avant sur /secteurs/.
 */
export default function Directory({ groups, titled = false }: { groups: DirectoryGroup[]; titled?: boolean }) {
  const Label = titled ? 'h2' : 'p';
  return <>{groups.map(group => <div key={group.label} className={s.group}>
    <div className={s.head}><Label className={s.label}>{group.label}</Label>{group.text && <p>{dots(group.text)}</p>}</div>
    <ul>{group.items.map(({ icon: Icon, title, text, href }) => <li key={href}><a href={href}>
      <span className={st.rowIcon}><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
      <div><h3 className={s.title}>{title}</h3><p>{dots(text)}</p></div>
      <span className={st.arrow}><ArrowUpRight size={17} aria-hidden="true" /></span>
    </a></li>)}</ul>
  </div>)}</>;
}
