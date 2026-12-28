import { ArrowUpRight } from 'lucide-react';
import { centrale } from '@/lib/centrale-content';
import { centraleLinks, type CentraleLinkContext } from '@/lib/centrale-links';
import { nb } from '@/lib/typo';
import JourneyScene from '../home/JourneyScenes';
import { Question, TwoTone } from './Story';
import st from './Story.module.css';
import s from './CentraleStory.module.css';

/** La Centrale dans les pages au style de l’accueil : le texte du contexte (lib/centrale-links.ts) et la fenêtre de l’étape 4. */
export default function CentraleStory({ context, question, className = '' }: { context: CentraleLinkContext; question: string; className?: string }) {
  const copy = centraleLinks[context];
  return <section id="decouvrir-la-centrale" className={`${st.section} ${className}`} aria-labelledby="decouvrir-la-centrale-title">
    <div className={st.container}><div className={s.card}>
      <div className={s.copy}>
        <Question>{question}</Question>
        <h2 id="decouvrir-la-centrale-title"><TwoTone text={copy.title} /></h2>
        <p>{nb(copy.description)}</p>
        <a className={`${st.outline} ${s.action}`} href={centrale.path}>Découvrir La Centrale<ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
      <JourneyScene step="centraliser" />
    </div></div>
  </section>;
}
