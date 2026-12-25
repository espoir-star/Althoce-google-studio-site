import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Bot, Briefcase, Calculator, Check, Compass, GraduationCap, Megaphone, MessageSquare, Package, Phone, Presentation, RefreshCw, Scale, SlidersHorizontal, Target, User, Users, type LucideIcon } from 'lucide-react';
import { centraleAgents } from '@/lib/centrale-content';
import { homeJourney, homeOffers } from '@/lib/home-content';
import Reveal from './Reveal';
import s from './JourneyStairs.module.css';

/**
 * « Votre parcours IA » en escalier. Chaque étape pose un bloc plus haut que le précédent : le diagnostic, puis
 * une rangée d’assistants, deux rangées d’agents, et La Centrale avec sa liste d’agents en service. Chaque bloc
 * a son propre visuel, sans répétition : les logos des assistants n’apparaissent qu’à l’étape « Équiper ». Les
 * tuiles et la liste reprennent celles de /ia-souveraine/. Le texte est posé sous chaque bloc. La formation, qui
 * accompagne toutes les étapes, a son propre bloc de la largeur de l’escalier, avec ses quatre formats ; le
 * pilotage tient sur une ligne en dessous. Chaque bloc est un lien vers la page du service.
 * Aucune animation en boucle : une apparition discrète au défilement, un léger soulèvement au survol.
 */
const agentIcons: LucideIcon[] = [Target, Megaphone, Calculator, Scale, Users, MessageSquare, Phone, Package];
const formatIcons: LucideIcon[] = [Presentation, SlidersHorizontal, Briefcase, User];

function LogoTiles() {
  return <div className={s.tiles} aria-hidden="true">{homeJourney.tools.map(tool => <span key={tool.name} className={`${s.tile} ${s.tileLogo}`}><Image src={tool.src} alt="" width={22} height={22} loading="lazy" /></span>)}</div>;
}

/** Une tuile par agent, avec l’icône de son département. */
function AgentTiles() {
  return <div className={s.tiles} aria-hidden="true">{agentIcons.map((Icon, k) => <span key={k} className={s.tile}><Icon size={17} strokeWidth={1.75} /></span>)}</div>;
}

/** La Centrale : les agents réunis et en service, comme dans la fenêtre « Avec La Centrale » de /ia-souveraine/. */
function AgentList() {
  return <ul className={s.agents} aria-hidden="true">{centraleAgents.slice(0, 3).map(agent => <li key={agent.name}><span className={s.agentIcon}><Bot size={15} strokeWidth={1.75} /></span><span className={s.agentName}>{agent.name}</span><span className={s.agentDot} /></li>)}</ul>;
}

function Step({ index, href, mark, verb, title, text, linkLabel, final = false, last = false, children }: { index: number; href: string; mark: ReactNode; verb: ReactNode; title: string; text: string; linkLabel: string; final?: boolean; last?: boolean; children?: ReactNode }) {
  return <li className={s.step} style={{ '--i': index } as CSSProperties}>
    <a className={s.stepLink} href={href}>
      <div className={s.rise}>
        <div className={`${s.block} ${final ? s.blockFinal : ''}`}>
          <p className={s.blockHead}><span className={s.mark} aria-hidden="true">{mark}</span>{verb}</p>
          {children}
        </div>
      </div>
      <div className={s.copy}>
        <h3>{title}</h3>
        <p className={s.text}>{text}</p>
        <span className={s.link}>{linkLabel}<ArrowUpRight size={16} aria-hidden="true" /></span>
      </div>
    </a>
    {!last && <span className={s.next} aria-hidden="true"><ArrowRight size={15} /></span>}
  </li>;
}

const stepVisuals = [<LogoTiles key="assistants" />, <AgentTiles key="agents" />, <AgentList key="centrale" />];

export default function JourneyStairs() {
  const start = homeOffers[homeJourney.start.offer];
  const lastStep = homeJourney.steps.length - 1;
  const training = homeOffers[homeJourney.training.offer];
  const upkeep = homeOffers[homeJourney.upkeep.offer];
  return <Reveal className={s.journey}>
    <ol className={s.stairs}>
      <Step index={0} href={start.href} mark={<Compass size={13} strokeWidth={2} />} verb={homeJourney.start.tag} title={start.title} text={homeJourney.start.text} linkLabel={homeJourney.start.label} />
      {homeJourney.steps.map((step, i) => <Step key={step.href} index={i + 1} href={step.href} mark={i + 1} verb={<><span className={s.srOnly}>Étape {i + 1} : </span>{step.verb}</>} title={step.title} text={step.text} linkLabel={step.label} final={i === lastStep} last={i === lastStep}>{stepVisuals[i]}</Step>)}
    </ol>
    <a className={s.training} href={training.href}>
      <div className={s.trainingCopy}>
        <p className={s.blockHead}><span className={s.mark} aria-hidden="true"><GraduationCap size={13} strokeWidth={2} /></span>{homeJourney.training.tag}</p>
        <h3>{training.title}</h3>
        <p className={s.text}>{homeJourney.training.text}</p>
        <span className={s.link}>{homeJourney.training.label}<ArrowUpRight size={16} aria-hidden="true" /></span>
      </div>
      <ul className={s.formats} aria-hidden="true">{homeJourney.training.formats.map((name, k) => { const Icon = formatIcons[k]; return <li key={name}><span className={s.formatIcon}><Icon size={15} strokeWidth={1.75} /></span><span className={s.formatName}>{name}</span></li>; })}</ul>
    </a>
    <div className={s.rail}>
      <a className={s.railItem} href={upkeep.href}>
        <span className={s.railIcon}><RefreshCw size={18} strokeWidth={1.75} aria-hidden="true" /></span>
        <div className={s.railCopy}><h3>{upkeep.title}<ArrowUpRight size={15} aria-hidden="true" /></h3><p>{homeJourney.upkeep.text}<span className={s.srOnly}> {homeJourney.upkeep.label}</span></p></div>
      </a>
      <p className={s.note}><Check size={15} strokeWidth={2} aria-hidden="true" /><span>{homeJourney.note}</span></p>
    </div>
  </Reveal>;
}
