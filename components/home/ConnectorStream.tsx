import type { CSSProperties } from 'react';
import { ArrowUpRight, Bot, Check, Plug } from 'lucide-react';
import { catalogFamilies, type LogoItem } from '@/lib/connectors-catalog';
import { homeConnectors } from '@/lib/home-content';
import s from './ConnectorStream.module.css';

/**
 * « Vous gardez vos logiciels. Nous y branchons l’IA. » : les logiciels du catalogue avancent vers le connecteur Althoce,
 * qui les relie à l’IA du client. Une ligne par famille, puis les outils branchés au cas par cas. Chaque logo mène à sa
 * page quand elle existe, comme sur le mur de /connecteur-mcp/. Pause au survol et au clavier ; immobile et replié si le
 * visiteur réduit les animations. Les logos sont chargés d’emblée, en priorité basse : le navigateur ne déclencherait pas
 * le chargement différé d’une image encore hors de la bande.
 */
const { rows, custom, node, ai, points, more } = homeConnectors;

/** Un même logo n’apparaît qu’une fois dans la section (ACD, Cegid). */
const seen = new Set<string>();
const streams = rows.map(row => ({
  ...row,
  items: row.families.flatMap(id => catalogFamilies.find(f => f.id === id)?.items ?? []).flatMap((item): LogoItem[] => {
    if (!item.logo) return [item];
    if (seen.has(item.logo)) return [];
    seen.add(item.logo);
    return [item];
  }),
}));

function Mark({ item }: { item: LogoItem }) {
  // eslint-disable-next-line @next/next/no-img-element
  return item.logo ? <img src={item.logo} alt={item.name} loading="eager" decoding="async" fetchPriority="low" /> : <span className={s.word}>{item.name}</span>;
}

/** Une bande qui avance vers la droite. La copie qui la prolonge est masquée aux lecteurs d’écran et au clavier. */
function Track({ items, linked, copy = false }: { items: LogoItem[]; linked: boolean; copy?: boolean }) {
  return <ul className={s.track} aria-hidden={copy || undefined}>{items.map(item => <li key={item.name}>{linked && item.href
    ? <a href={item.href} tabIndex={copy ? -1 : undefined} title={`Connecteur ${item.name}`}><Mark item={item} /></a>
    : <Mark item={item} />}</li>)}</ul>;
}

export default function ConnectorStream() {
  return <div className={s.stream}>
    <div className={s.flow}>
      <div className={s.rows}>
        {streams.map(row => <div key={row.id} className={s.row}>
          <p className={s.label}>{'href' in row && row.href ? <a href={row.href}>{row.label}<ArrowUpRight size={13} aria-hidden="true" /></a> : row.label}</p>
          <div className={s.belt} style={{ '--duration': `${row.items.length * 4.6}s` } as CSSProperties}>
            <Track items={row.items} linked={row.id === 'comptabilite'} />
            <Track items={row.items} linked={row.id === 'comptabilite'} copy />
          </div>
        </div>)}
        <div className={s.row}>
          <p className={s.label}>{custom.label}</p>
          <div className={`${s.belt} ${s.beltCustom}`} style={{ '--duration': `${custom.items.length * 6}s` } as CSSProperties}>
            <Track items={custom.items.map(name => ({ name }))} linked={false} />
            <Track items={custom.items.map(name => ({ name }))} linked={false} copy />
          </div>
        </div>
      </div>
      <svg className={s.lines} viewBox="0 0 100 288" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {[36, 108, 180, 252].map((y, i) => { const d = `M0 ${y} C 55 ${y}, 45 144, 100 144`; return <g key={y}><path className={s.wire} d={d} /><path className={s.pulse} d={d} style={{ animationDelay: `${-i * 0.8}s` }} /></g>; })}
      </svg>
      <div className={s.node}><span className={s.plug} aria-hidden="true"><Plug size={28} strokeWidth={1.75} /></span><strong>{node}</strong></div>
      <span className={s.wireOut} aria-hidden="true" />
      <div className={s.ai}><span className={s.aiIcon} aria-hidden="true"><Bot size={22} strokeWidth={1.75} /></span><strong>{ai.title}</strong><p>{ai.text}</p></div>
    </div>
    <div className={s.foot}>
      <ul>{points.map(point => <li key={point}><Check size={16} strokeWidth={2.25} aria-hidden="true" />{point}</li>)}</ul>
      <p>{more.text} <a href="/connecteur-mcp/">{more.link}</a>.</p>
    </div>
  </div>;
}
