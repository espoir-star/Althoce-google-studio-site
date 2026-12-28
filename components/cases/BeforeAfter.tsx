import type { CSSProperties } from 'react';
import { UserCheck } from 'lucide-react';
import type { CasePageSetup, Measure } from '@/lib/case-pages';
import type { CaseDetail } from '@/lib/cases-content';
import { nb } from '@/lib/typo';
import Reveal from '../home/Reveal';
import s from './Cases.module.css';

const top = (value: Measure) => typeof value === 'number' ? value : Array.isArray(value) ? value[1] : value.from;

/** Une barre : pleine jusqu’à la valeur basse, plus claire jusqu’à la valeur haute d’une fourchette, estompée quand la valeur est un minimum. */
function Bar({ value, max }: { value: Measure; max: number }) {
  const width = (n: number) => ({ '--w': `${(n / max) * 100}%` }) as CSSProperties;
  if (Array.isArray(value)) return <span className={s.bar} style={width(value[1])} aria-hidden="true"><i style={{ width: `${(value[0] / value[1]) * 100}%` }} /></span>;
  if (typeof value === 'object') return <span className={`${s.bar} ${s.open}`} style={width(max)} aria-hidden="true" />;
  return <span className={`${s.bar} ${value ? '' : s.none}`} style={width(value)} aria-hidden="true" />;
}

/**
 * Le bilan d’un projet, en barres : une ligne par indicateur, chacune à sa propre échelle. Les valeurs viennent de la fiche
 * (lib/cases-content.ts) et restent écrites en toutes lettres ; les barres les montrent sans rien ajouter.
 */
export default function BeforeAfter({ detail, bars, learning }: { detail: CaseDetail; bars: CasePageSetup['bars']; learning: string }) {
  return <Reveal className={s.report} threshold={0.2}>
    <table className={s.table}>
      <caption>{nb(detail.period)}</caption>
      <thead><tr><th scope="col">Indicateur</th><th scope="col">Avant</th><th scope="col">Après</th></tr></thead>
      <tbody>{detail.results.map((row, i) => {
        const { before, after, max = Math.max(top(before), top(after)) } = bars[i];
        return <tr key={row.label}>
          <th scope="row">{nb(row.label)}</th>
          <td className={s.before}><span className={s.when} aria-hidden="true">Avant</span><Bar value={before} max={max} /><span className={s.value}>{nb(row.before)}</span></td>
          <td className={s.after}><span className={s.when} aria-hidden="true">Après</span><Bar value={after} max={max} /><strong className={s.value}>{nb(row.after)}</strong></td>
        </tr>;
      })}</tbody>
    </table>
    <div className={s.keep}>
      <p><UserCheck size={20} strokeWidth={1.75} aria-hidden="true" />Ce que ce projet nous a appris</p>
      <p>{nb(learning)}</p>
    </div>
  </Reveal>;
}
