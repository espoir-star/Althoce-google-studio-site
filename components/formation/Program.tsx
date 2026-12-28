import type { CSSProperties } from 'react';
import { Plus } from 'lucide-react';
import Reveal from '../home/Reveal';
import { nb } from '@/lib/typo';
import type { DayPart } from '@/lib/training-pages';
import s from './Training.module.css';

export interface ProgramStep { time: string; title: string; points: string[]; outcome?: { label: string; text: string } }

const hour = (minutes: number) => `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${String(minutes % 60).padStart(2, '0')}` : ''}`;

/**
 * La journée d’un coup d’œil : un bloc par module, à sa durée réelle, à partir de 9 h. Le programme détaillé donne les
 * mêmes informations en texte : le ruban est masqué aux lecteurs d’écran.
 */
export function DayRibbon({ parts }: { parts: DayPart[] }) {
  let clock = 9 * 60, module = 0;
  const blocks = parts.map((part, i) => {
    const start = clock, tick = i === 0 || part.pause || parts[i - 1].pause;
    clock += part.minutes;
    return { ...part, start, tick: tick && part.minutes >= 45, n: part.pause ? 0 : ++module, rank: i };
  });
  return <Reveal className={s.day} threshold={0.6}>
    <div className={s.track} aria-hidden="true" style={{ gridTemplateColumns: parts.map(p => `minmax(0, ${p.minutes}fr)`).join(' ') }}>
      {blocks.map((b, i) => <div key={i} className={s.part} data-pause={b.pause || undefined} data-short={b.minutes < 45 || undefined} style={{ '--at': b.rank } as CSSProperties}>
        <span className={s.partBody}>{b.n > 0 && <strong>{b.n}</strong>}{b.label && <span>{b.label}</span>}</span>
        {b.tick && <span className={s.tick}>{hour(b.start)}</span>}
        {i === blocks.length - 1 && <span className={`${s.tick} ${s.tickEnd}`}>{hour(clock)}</span>}
      </div>)}
    </div>
  </Reveal>;
}

/** Programme détaillé : une ligne par module, à déplier. Le premier est ouvert. */
export default function Program({ steps, name }: { steps: ProgramStep[]; name: string }) {
  return <div className={s.program}>{steps.map((step, i) => <details key={`${step.time}-${i}`} name={name} open={i === 0}>
    <summary>
      <span className={s.stepNumber} aria-hidden="true">{i + 1}</span>
      <span className={s.stepHeading}><span className={s.stepTime}>{step.time}</span><span className={s.stepTitle}>{nb(step.title)}</span></span>
      <span className={s.expand}><Plus size={17} aria-hidden="true" /></span>
    </summary>
    <div className={s.stepBody}>
      <ul>{step.points.map(point => <li key={point}>{nb(point)}</li>)}</ul>
      {step.outcome && <p className={s.stepOutcome}><strong>{step.outcome.label}</strong>{nb(step.outcome.text)}</p>}
    </div>
  </details>)}</div>;
}
