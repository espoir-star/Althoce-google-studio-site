'use client';

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import s from './JourneySteps.module.css';

/** Temps d’affichage d’une étape pendant le défilement automatique. */
const STEP_TIME = 6000;

/**
 * « Votre parcours IA » : un chemin de quatre étapes, puis une seule étape à la fois en grand. Le chemin se comprend sans
 * cliquer (un verbe, un bénéfice). Les étapes s’enchaînent toutes seules quand la section est à l’écran : la ligne qui
 * mène à l’étape suivante se remplit, puis l’étape s’ouvre. Mêmes règles que le carrousel des cas clients : un clic ou
 * le clavier arrête le défilement, un bouton le reprend, « réduire les animations » le supprime. Lire le texte à la
 * souris le suspend aussi.
 * Les quatre panneaux arrivent rendus par le serveur (JourneyPanels.tsx) et restent dans le HTML : ils partagent la même
 * case, la hauteur ne bouge donc pas d’une étape à l’autre. Sans JavaScript, le CSS les affiche tous.
 */
export default function JourneySteps({ steps, panels }: { steps: { id: string; verb: string; benefit: string }[]; panels: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const [moved, setMoved] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reading, setReading] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const path = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = steps.length - 1;
  const playing = motionAllowed && !paused && !reading && visible && pageVisible;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setMotionAllowed(!media.matches);
    const updatePage = () => setPageVisible(!document.hidden);
    updateMotion();
    updatePage();
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updatePage);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    if (root.current) observer.observe(root.current);
    return () => {
      media.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updatePage);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timeout = window.setTimeout(() => show(active === last ? 0 : active + 1), STEP_TIME);
    return () => window.clearTimeout(timeout);
  }, [active, last, playing]);

  function show(index: number) {
    setActive(index);
    setMoved(true);
  }

  /** Choix du visiteur : le défilement s’arrête sur l’étape demandée. */
  function choose(index: number) {
    setPaused(true);
    show(index);
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = { ArrowRight: Math.min(index + 1, last), ArrowLeft: Math.max(index - 1, 0), Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  }

  /** « Étape suivante » disparaît avec son panneau : le focus passe à l’étape ouverte, et le chemin revient à l’écran s’il
   *  en était sorti (téléphone). */
  function advance(next: number) {
    choose(next);
    tabs.current[next]?.focus({ preventScroll: true });
    if (!path.current || path.current.getBoundingClientRect().top >= 0) return;
    path.current.scrollIntoView({ block: 'start', behavior: motionAllowed ? 'smooth' : 'instant' });
  }

  return <div
    ref={root} className={s.journey} data-playing={playing} data-moved={moved} style={{ '--step-time': `${STEP_TIME}ms` } as CSSProperties}
    onFocusCapture={event => { if (!(event.target as HTMLElement).closest('[data-rotation]')) setPaused(true); }}
    onPointerOver={event => { if (event.pointerType === 'mouse') setReading(!!(event.target as HTMLElement).closest('[data-reading]')); }}
    onPointerLeave={() => setReading(false)}
  >
    <div ref={path} className={s.path} role="tablist" aria-label="Les quatre étapes du parcours IA">
      {steps.map((step, i) => <button
        key={step.id} ref={el => { tabs.current[i] = el; }} type="button" role="tab" className={s.stop} data-state={i < active ? 'done' : i === active ? 'on' : 'next'}
        id={`etape-${step.id}`} aria-controls={`panneau-${step.id}`} aria-selected={i === active} tabIndex={i === active ? 0 : -1}
        onClick={() => choose(i)} onKeyDown={event => navigate(event, i)}
      >
        <span className={s.number} aria-hidden="true">{i + 1}</span>
        <span className={s.verb}>{step.verb}</span>
        <span className={s.benefit}>{step.benefit}</span>
      </button>)}
    </div>
    {motionAllowed && <button type="button" data-rotation className={s.rotation} onClick={() => setPaused(value => !value)} aria-label={paused ? 'Reprendre le défilement automatique du parcours' : 'Mettre en pause le défilement automatique du parcours'}>
      {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}<span>{paused ? 'Reprendre' : 'Pause'}</span>
    </button>}
    <div className={s.panels}>
      {steps.map((step, i) => <div key={step.id} id={`panneau-${step.id}`} role="tabpanel" aria-labelledby={`etape-${step.id}`} className={s.panel} data-active={i === active}>
        {panels[i]}
        {i < last && <button type="button" className={s.advance} onClick={() => advance(i + 1)}>Étape suivante : {steps[i + 1].verb.toLowerCase()}<ArrowRight size={16} aria-hidden="true" /></button>}
      </div>)}
    </div>
  </div>;
}
