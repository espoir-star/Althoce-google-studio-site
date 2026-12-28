import type { CSSProperties } from 'react';
import { ArrowUpRight, Bot, Check, Plug } from 'lucide-react';
import { catalogFamilies, type LogoItem } from '@/lib/connectors-catalog';
import { homeConnectors } from '@/lib/home-content';
import s from './ConnectorStream.module.css';

/**
 * « Vous gardez vos logiciels. Nous y branchons l’IA. » : les logiciels du catalogue avancent vers le connecteur Althoce,
 * qui les relie à l’IA du client. Une ligne par famille, puis les outils branchés au cas par cas. Chaque logo mène à sa
 * page quand elle existe, comme sur le mur de /connecteur-mcp/. Pause au survol et au clavier ; immobile et replié si le
 * visiteur réduit les animations. Sur téléphone, les lignes rejoignent un rail à droite des logiciels, qui descend au
 * connecteur puis à l’IA : la connexion reste visible d’un seul regard. Les logos sont chargés d’emblée, en priorité basse : le navigateur ne déclencherait pas
 * le chargement différé d’une image encore hors de la bande.
 */
const { rows, custom, node, ai, points, more } = homeConnectors;

/**
 * Le rail du téléphone, dessiné en pixels : une ligne quitte chaque rangée (89 px, voir --row dans le CSS) et descend vers
 * le connecteur. Les délais espacent régulièrement l’arrivée des impulsions en bas du rail.
 */
const rail = { row: 89, belt: 59, x: 14, height: 377, period: 220, time: 3.2 };
const railLines = [0, 1, 2, 3].map(i => {
  const y = rail.row * i + rail.belt;
  const length = rail.height - y + 8;
  const delay = ((i * rail.period) / 4 - length) / (rail.period / rail.time);
  return { y, d: `M0 ${y} C 9 ${y}, ${rail.x} ${y + 5}, ${rail.x} ${y + 14} V ${rail.height}`, delay: `${(delay % rail.time).toFixed(2)}s` };
});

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
      <svg className={s.rail} viewBox={`0 0 42 ${rail.height}`} width="42" height={rail.height} aria-hidden="true" focusable="false">
        {railLines.map(line => <path key={line.y} className={s.wire} d={line.d} />)}
        {railLines.map(line => <path key={line.y} className={s.pulse} d={line.d} style={{ animationDelay: line.delay }} />)}
      </svg>
      <div className={s.node}><span className={s.plug} aria-hidden="true"><Plug size={28} strokeWidth={1.75} /></span><strong>{node}</strong></div>
      <svg className={s.link} viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path className={s.wire} d="M0 2 H100" /><path className={s.pulse} d="M0 2 H100" /></svg>
      <div className={s.ai}><span className={s.aiIcon} aria-hidden="true"><Bot size={22} strokeWidth={1.75} /></span><strong>{ai.title}</strong><p>{ai.text}</p></div>
    </div>
    <div className={s.foot}>
      <ul>{points.map(point => <li key={point}><Check size={16} strokeWidth={2.25} aria-hidden="true" />{point}</li>)}</ul>
      <p>{more.text} <a href="/connecteur-mcp/">{more.link}</a>.</p>
    </div>
  </div>;
}
