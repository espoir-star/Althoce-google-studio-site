import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { caseCards, type CaseCardId } from '@/lib/case-cards';
import { caseStories } from '@/lib/cases-content';
import cs from '../home/CaseStudyCarousel.module.css';

/** Un cas client, avec la carte de l’accueil. À poser seulement quand le cas illustre vraiment la page. */
export default function CaseBand({ id }: { id: CaseCardId }) {
  const item = caseCards[id];
  const story = caseStories.find(entry => entry.slug === item.slug)!;
  return <a href={`/cas-clients/${item.slug}/`} className={cs.card}>
    <div className={cs.art}><Image src={item.image} alt={item.alt} sizes="(max-width: 800px) calc(100vw - 42px), (max-width: 1280px) 48vw, 585px" placeholder="blur" /></div>
    <div className={cs.body}>
      <p className={cs.client}>{story.name}</p>
      <h3>{item.title ?? story.title}</h3>
      <p className={cs.summary}>{item.summary}</p>
      <ol className={cs.steps} aria-label="Étapes du projet">{item.steps.map(step => <li key={step}>{step}</li>)}</ol>
      <div className={cs.result}><strong>{story.metric}</strong><span>{item.result}<small>Résultat observé dans ce projet.</small></span></div>
      <span className={cs.link}>Découvrir leur projet<span className={cs.linkIcon}><ArrowUpRight size={19} aria-hidden="true" /></span></span>
    </div>
  </a>;
}
