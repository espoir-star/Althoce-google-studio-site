import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Calculator, Check, Compass, GraduationCap, Megaphone, MessageSquare, Package, Phone, Plus, RefreshCw, Scale, Target, Users, type LucideIcon } from 'lucide-react';
import { homeJourney, homeOffers } from '@/lib/home-content';
import Reveal from './Reveal';
import s from './JourneyStairs.module.css';

/**
 * « Votre parcours IA » en escalier. Chaque étape pose un bloc plus haut que le précédent : le diagnostic, puis
 * une rangée d’assistants, deux rangées d’agents, et La Centrale qui réunit le tout. Les blocs reprennent les
 * tuiles de /ia-souveraine/ (« Elle grandit avec vous »). Le texte est posé sous chaque bloc, et la formation
 * et le pilotage tiennent sur une ligne en dessous. Chaque étape est un lien vers la page du service.
 * Aucune animation en boucle : une apparition discrète au défilement, un léger soulèvement au survol.
 */
const agentIcons: LucideIcon[] = [Target, Megaphone, Calculator, Scale, Users, MessageSquare, Phone, Package];
const alongIcons = [GraduationCap, RefreshCw];

function LogoTiles() {
  return <>{homeJourney.tools.map(tool => <span key={tool.name} className={`${s.tile} ${s.tileLogo}`}><Image src={tool.src} alt="" width={22} height={22} loading="lazy" /></span>)}</>;
}

/** Une tuile par agent. Avec `more`, la dernière devient « + » : la plateforme en accueille d’autres. */
function AgentTiles({ more = false }: { more?: boolean }) {
  const list = more ? agentIcons.slice(0, agentIcons.length - 1) : agentIcons;
  return <>
    {list.map((Icon, k) => <span key={k} className={s.tile}><Icon size={17} strokeWidth={1.75} /></span>)}
    {more && <span className={`${s.tile} ${s.tileMore}`}><Plus size={16} strokeWidth={2} /></span>}
  </>;
}

function Step({ index, href, mark, verb, title, text, linkLabel, final = false, last = false, children }: { index: number; href: string; mark: ReactNode; verb: ReactNode; title: string; text: string; linkLabel: string; final?: boolean; last?: boolean; children?: ReactNode }) {
  return <li className={s.step} style={{ '--i': index } as CSSProperties}>
    <a className={s.stepLink} href={href}>
      <div className={s.rise}>
        <div className={`${s.block} ${final ? s.blockFinal : ''}`}>
          <p className={s.blockHead}><span className={s.mark} aria-hidden="true">{mark}</span>{verb}</p>
          {children && <div className={s.tiles} aria-hidden="true">{children}</div>}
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

const stepTiles = [<LogoTiles key="assistants" />, <AgentTiles key="agents" />, <><LogoTiles /><AgentTiles more /></>];

export default function JourneyStairs() {
  const start = homeOffers[homeJourney.start.offer];
  const lastStep = homeJourney.steps.length - 1;
  return <Reveal className={s.journey}>
    <ol className={s.stairs}>
      <Step index={0} href={start.href} mark={<Compass size={13} strokeWidth={2} />} verb={homeJourney.start.tag} title={start.title} text={homeJourney.start.text} linkLabel={homeJourney.start.label} />
      {homeJourney.steps.map((step, i) => <Step key={step.href} index={i + 1} href={step.href} mark={i + 1} verb={<><span className={s.srOnly}>Étape {i + 1} : </span>{step.verb}</>} title={step.title} text={step.text} linkLabel={step.label} final={i === lastStep} last={i === lastStep}>{stepTiles[i]}</Step>)}
    </ol>
    <div className={s.rail}>
      <p className={s.railLabel}>Tout au long du parcours</p>
      {homeJourney.along.map((item, i) => {
        const offer = homeOffers[item.offer];
        const Icon = alongIcons[i];
        return <a key={offer.href} className={s.railItem} href={offer.href}>
          <span className={s.railIcon}><Icon size={18} strokeWidth={1.75} aria-hidden="true" /></span>
          <div className={s.railCopy}><h3>{offer.title}<ArrowUpRight size={15} aria-hidden="true" /></h3><p>{item.text}<span className={s.srOnly}> {item.label}</span></p></div>
        </a>;
      })}
      <p className={s.note}><Check size={15} strokeWidth={2} aria-hidden="true" /><span>{homeJourney.note}</span></p>
    </div>
  </Reveal>;
}
