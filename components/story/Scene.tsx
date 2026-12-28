import { Check, FileCheck, type LucideIcon } from 'lucide-react';
import { nb } from '@/lib/typo';
import { Block, demoRank, demoStyles as s } from './Demo';

/**
 * Une illustration décrite par des données (lib/metier-pages.ts, lib/sector-pages.ts), à poser dans <Demo>. Un bloc par
 * temps. Des situations de principe : aucun chiffre, aucun client, aucune promesse.
 */
export type SceneTone = 'go' | 'ok' | 'care';
export type SceneBlock = {
  icon: LucideIcon;
  title: string;
  /** Le bloc où l’agent travaille : icône pleine. */
  full?: boolean;
  /** Bulle de message ou fenêtre d’application, à la place du bloc courant. */
  kind?: 'bubble' | 'window';
  /** Bouton à droite du titre. */
  action?: string;
  text?: string;
  chips?: string[];
  list?: string[];
  /** Libellé, valeur, ton de la pastille. Sans ton, la valeur reste en texte. */
  pairs?: [label: string, value: string, tone?: SceneTone | 'plain'][];
  source?: string;
  /** Le premier bouton est plein, les suivants sont clairs. */
  buttons?: string[];
};

function Content({ block: b }: { block: SceneBlock }) {
  const lines = [
    b.text && <p key="text" className={s.text}>{nb(b.text)}</p>,
    b.chips && <ul key="chips" className={s.chips}>{b.chips.map(item => <li key={item}>{item}</li>)}</ul>,
    b.list && <ul key="list" className={s.list}>{b.list.map(item => <li key={item}><Check size={15} strokeWidth={2.5} />{item}</li>)}</ul>,
    b.pairs && <ul key="pairs" className={s.pairs}>{b.pairs.map(([label, value, tone]) => <li key={label}>{label}{tone
      ? <span className={s.pill} data-tone={tone === 'plain' ? undefined : tone}>{tone === 'ok' && <Check size={12} strokeWidth={2.5} />}{value}</span>
      : <em>{value}</em>}</li>)}</ul>,
    b.source && <p key="source" className={s.source}><FileCheck size={14} strokeWidth={2} />{nb(b.source)}</p>,
    b.buttons && <div key="buttons" className={s.buttons} data-after={Boolean(b.text || b.pairs || b.list || b.source) || undefined}>{b.buttons.map((label, i) => <span key={label} className={`${s.button} ${i ? s.buttonLight : ''}`}>{label}</span>)}</div>,
  ].filter(Boolean);
  return lines.length ? <>{lines}</> : null;
}

export default function Scene({ blocks }: { blocks: SceneBlock[] }) {
  return <>{blocks.map((b, i) => {
    if (b.kind === 'bubble') return <div key={b.title} className={`${s.block} ${s.bubble}`} style={demoRank(i)}><p>{nb(b.text ?? b.title)}</p></div>;
    if (b.kind === 'window') return <div key={b.title} className={`${s.block} ${s.window}`} style={demoRank(i)}>
      <div className={s.windowBar}><i /><i /><i /><p>{b.title}</p><span className={s.n}>{i + 1}</span></div>
      <div className={`${s.body} ${s.windowBody}`}><Content block={b} /></div>
    </div>;
    const filled = b.text || b.chips || b.list || b.pairs || b.source || b.buttons;
    return <Block key={b.title} n={i + 1} icon={b.icon} title={b.title} full={b.full} action={b.action}>{filled && <Content block={b} />}</Block>;
  })}</>;
}
