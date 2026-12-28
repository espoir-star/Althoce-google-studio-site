import { ArrowUpRight } from 'lucide-react';
import { homeJourney } from '@/lib/home-content';
import base from './Story.module.css';
import s from './JourneyStrip.module.css';

const { steps, always } = homeJourney;
export type JourneyStepId = 'comprendre' | 'equiper' | 'automatiser' | 'centraliser';

/**
 * Le parcours de l’accueil, rappelé sous le haut d’une page : quatre étapes, celle de la page ouverte en plein, et ce qui
 * les accompagne. `path` est l’adresse de la page : elle n’est jamais un lien vers elle-même.
 */
export default function JourneyStrip({ step, path }: { step?: JourneyStepId; path: string }) {
  return <nav className={`${base.container} ${s.strip}`} aria-label="Votre parcours IA">
    <ol className={s.path}>{steps.map((item, i) => {
      const here = item.id === step;
      const content = <>
        <span className={s.number} aria-hidden="true">{i + 1}</span>
        {here && <><span className={s.badge}>Vous êtes ici</span>{' '}</>}
        <span className={s.verb}>{item.verb}</span>{' '}
        <span className={s.benefit}>{item.benefit}</span>
        <span className={s.srOnly}> : {item.title}</span>
      </>;
      return <li key={item.id} aria-current={here ? 'step' : undefined}>
        {item.href === path ? <span className={s.stop} data-here={here}>{content}</span> : <a className={s.stop} data-here={here} href={item.href}>{content}</a>}
      </li>;
    })}</ol>
    <p className={s.always}>
      <span>{always.label}</span>
      {[always.training, always.upkeep].map(item => item.href === path
        ? <strong key={item.href} aria-current="page">{item.title}</strong>
        : <a key={item.href} href={item.href}>{item.title}<ArrowUpRight size={15} aria-hidden="true" /></a>)}
    </p>
  </nav>;
}
