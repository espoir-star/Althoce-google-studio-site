'use client';

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import s from './JourneySteps.module.css';

/**
 * « Votre parcours IA » : un chemin de quatre étapes, puis une seule étape à la fois en grand. Le chemin se comprend sans
 * cliquer (un verbe, un bénéfice) ; « Étape suivante » invite à avancer. Les quatre panneaux arrivent rendus par le
 * serveur (JourneyPanels.tsx) et restent dans le HTML : ils partagent la même case, la hauteur ne bouge donc pas d’une
 * étape à l’autre. Sans JavaScript, le CSS les affiche tous. Aucun défilement automatique.
 */
export default function JourneySteps({ steps, panels }: { steps: { id: string; verb: string; benefit: string }[]; panels: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const path = useRef<HTMLDivElement>(null);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = steps.length - 1;
    const next = { ArrowRight: Math.min(index + 1, last), ArrowLeft: Math.max(index - 1, 0), Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  /** « Étape suivante » disparaît avec son panneau : le focus passe à l’étape ouverte, et le chemin revient à l’écran s’il
   *  en était sorti (téléphone). */
  function advance(next: number) {
    setActive(next);
    tabs.current[next]?.focus({ preventScroll: true });
    if (!path.current || path.current.getBoundingClientRect().top >= 0) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    path.current.scrollIntoView({ block: 'start', behavior: still ? 'instant' : 'smooth' });
  }

  return <div className={s.journey}>
    <div ref={path} className={s.path} role="tablist" aria-label="Les quatre étapes du parcours IA">
      {steps.map((step, i) => <button
        key={step.id} ref={el => { tabs.current[i] = el; }} type="button" role="tab" className={s.stop} data-state={i < active ? 'done' : i === active ? 'on' : 'next'}
        id={`etape-${step.id}`} aria-controls={`panneau-${step.id}`} aria-selected={i === active} tabIndex={i === active ? 0 : -1}
        onClick={() => setActive(i)} onKeyDown={event => navigate(event, i)}
      >
        <span className={s.number} aria-hidden="true">{i + 1}</span>
        <span className={s.verb}>{step.verb}</span>
        <span className={s.benefit}>{step.benefit}</span>
      </button>)}
    </div>
    <div className={s.panels}>
      {steps.map((step, i) => <div key={step.id} id={`panneau-${step.id}`} role="tabpanel" aria-labelledby={`etape-${step.id}`} className={s.panel} data-active={i === active}>
        {panels[i]}
        {i < steps.length - 1 && <button type="button" className={s.advance} onClick={() => advance(i + 1)}>Étape suivante : {steps[i + 1].verb.toLowerCase()}<ArrowRight size={16} aria-hidden="true" /></button>}
      </div>)}
    </div>
  </div>;
}
