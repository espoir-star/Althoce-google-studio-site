import type { CSSProperties, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { prose } from '@/lib/typo';
import Reveal from '../home/Reveal';
import s from './Demo.module.css';

const at = (rank: number) => ({ '--at': rank }) as CSSProperties;

/**
 * « À quoi cela ressemble ? » : trois temps en toutes lettres, et leur illustration. L’illustration est un exemple de
 * principe, masqué aux lecteurs d’écran : les trois temps disent la même chose. Aucun chiffre, aucun client inventé.
 * `caption` nomme l’exercice montré quand la section en présente plusieurs.
 */
export default function Demo({ moments, caption, children }: { moments: readonly string[]; caption?: { kicker: string; title: string }; children: ReactNode }) {
  return <Reveal className={s.demo} threshold={0.3}>
    <div className={s.side}>
      {caption && <div className={s.caption}><span>{caption.kicker}</span><h3>{caption.title}</h3></div>}
      <ol className={s.moments}>{moments.map((moment, i) => <li key={moment} style={at(i)}><span className={s.number} aria-hidden="true">{i + 1}</span><span>{prose(moment)}</span></li>)}</ol>
    </div>
    <div className={s.scene} aria-hidden="true"><div className={s.stack}>{children}</div></div>
  </Reveal>;
}

/** Un bloc de l’illustration : il porte le numéro du temps qu’il montre. */
export function Block({ n, icon: Icon, title, full = false, action, children }: { n: number; icon: LucideIcon; title: string; full?: boolean; action?: string; children?: ReactNode }) {
  return <div className={s.block} style={at(n - 1)}>
    <p className={s.head}><span className={`${s.icon} ${full ? s.iconFull : ''}`}><Icon size={17} strokeWidth={1.75} /></span>{title}{action ? <span className={s.button}>{action}</span> : <span className={s.n}>{n}</span>}</p>
    {children && <div className={s.body}>{children}</div>}
  </div>;
}
export { s as demoStyles, at as demoRank };
