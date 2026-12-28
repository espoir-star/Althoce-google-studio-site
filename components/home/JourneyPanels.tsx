import { ArrowUpRight, GraduationCap, RefreshCw } from 'lucide-react';
import { homeJourney } from '@/lib/home-content';
import JourneySteps from './JourneySteps';
import { journeyIllustrations, type JourneyExample } from './JourneyScenes';
import s from './JourneySteps.module.css';

const { steps, always, note } = homeJourney;
const { comprendre, equiper, automatiser, centraliser } = journeyIllustrations;
const illustrations = [comprendre, equiper, automatiser, centraliser];

/** Panneaux du parcours, rendus par le serveur, puis ce qui accompagne les quatre étapes. `example` remplace les exemples de
 *  l’accueil par ceux de la page (villes). */
export default function JourneyPanels({ example }: { example?: JourneyExample }) {
  const panels = steps.map((step, i) => {
    const Illustration = illustrations[i];
    return <div key={step.id} className={s.panelGrid}>
      <div className={s.copy} data-reading>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
        <a className={s.discover} href={step.href}>{step.label}<ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
      <div className={`${s.scene} ${i === steps.length - 1 ? s.sceneFinal : ''}`} aria-hidden="true"><Illustration example={example} /></div>
    </div>;
  });
  return <>
    <JourneySteps steps={steps.map(({ id, verb, benefit }) => ({ id, verb, benefit }))} panels={panels} />
    <div className={s.always}>
      <p className={s.alwaysLabel}>{always.label}</p>
      <a href={always.training.href}>
        <span className={s.alwaysIcon}><GraduationCap size={22} strokeWidth={1.75} aria-hidden="true" /></span>
        <div className={s.alwaysCopy}><h3>{always.training.title}</h3><p>{always.training.text}<span className={s.srOnly}> {always.training.label}</span></p></div>
        <ArrowUpRight className={s.alwaysArrow} size={18} aria-hidden="true" />
      </a>
      <a href={always.upkeep.href}>
        <span className={s.alwaysIcon}><RefreshCw size={20} strokeWidth={1.75} aria-hidden="true" /></span>
        <div className={s.alwaysCopy}><h3>{always.upkeep.title}</h3><p>{always.upkeep.text}<span className={s.srOnly}> {always.upkeep.label}</span></p></div>
        <ArrowUpRight className={s.alwaysArrow} size={18} aria-hidden="true" />
      </a>
    </div>
    <p className={s.note}>{note}</p>
  </>;
}
