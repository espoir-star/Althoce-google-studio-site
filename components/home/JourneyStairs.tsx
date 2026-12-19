import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight, Bot, Check, Compass, Database, FileText, Flag, GraduationCap, Mail, Plus, RefreshCw, ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/ui/brand/Logo';
import { homeJourney, homeOffers } from '@/lib/home-content';
import Reveal from './Reveal';
import s from './JourneyStairs.module.css';

/**
 * « Votre parcours IA » en escalier : le diagnostic au départ, puis Équiper, Automatiser, Centraliser. Chaque
 * marche est plus haute que la précédente et montre ce qu’elle apporte (les assistants, un agent relié aux
 * logiciels, la plateforme). La formation et le pilotage forment le rail sous l’escalier : ils accompagnent tout
 * le parcours. Chaque marche est un lien vers la page du service. Les visuels sont des illustrations de principe.
 */
const alongIcons = [GraduationCap, RefreshCw];

function ToolsVisual() {
  return <div className={`${s.visual} ${s.vTools}`} aria-hidden="true">
    <div className={s.toolRow}>{homeJourney.tools.map(tool => <span key={tool.name} className={s.toolTile}><Image src={tool.src} alt="" width={22} height={22} loading="lazy" /></span>)}</div>
    <div className={s.prompt}><span className={s.promptLine} /><span className={s.promptSend}><ArrowUp size={13} /></span></div>
  </div>;
}

function FlowVisual() {
  return <div className={`${s.visual} ${s.vFlow}`} aria-hidden="true">
    <svg className={s.flowSvg} viewBox="0 0 100 124" preserveAspectRatio="none" focusable="false">
      {['M0 17 C30 17 24 62 50 62', 'M0 62 L50 62', 'M0 107 C30 107 24 62 50 62', 'M50 62 L100 62'].map((d, i) => <g key={d}><path className={s.track} d={d} /><path className={s.pulse} d={d} style={{ animationDelay: `${-i * 0.6}s` }} /></g>)}
    </svg>
    <div className={s.flowSources}><span><FileText size={16} /></span><span><Mail size={16} /></span><span><Database size={16} /></span></div>
    <span className={s.flowBot}><Bot size={22} /></span>
    <span className={s.flowDone}><Check size={17} /></span>
  </div>;
}

function PlatformVisual() {
  return <div className={`${s.visual} ${s.vPlatform}`} aria-hidden="true">
    <p className={s.winHead}><span className={s.winLogo}><Logo variant="white" size={13} /></span>La Centrale</p>
    <div className={s.winTiles}>
      {Array.from({ length: 7 }, (_, k) => <span key={k} className={s.winTile} style={{ '--k': k } as CSSProperties}><Bot size={17} /></span>)}
      <span className={`${s.winTile} ${s.winMore}`} style={{ '--k': 7 } as CSSProperties}><Plus size={17} /></span>
    </div>
    <p className={s.winFoot}><ShieldCheck size={14} />Vos règles. Vos données, chez vous.</p>
  </div>;
}

const stepVisuals = [ToolsVisual, FlowVisual, PlatformVisual];

function Stair({ index, href, badge, label, title, text, linkLabel, final = false, last = false, children }: { index: number; href: string; badge: ReactNode; label: ReactNode; title: string; text: string; linkLabel: string; final?: boolean; last?: boolean; children: ReactNode }) {
  return <li className={s.stair} style={{ '--i': index } as CSSProperties}>
    <a className={`${s.card} ${final ? s.cardFinal : ''}`} href={href}>
      {children}
      <div className={s.copy}>
        <p className={s.stepLabel}><span className={s.badge}>{badge}</span>{label}</p>
        <h3>{title}</h3>
        <p className={s.text}>{text}</p>
        <span className={s.link}>{linkLabel}<span className={s.arrow}><ArrowUpRight size={18} aria-hidden="true" /></span></span>
      </div>
    </a>
    {!last && <span className={s.next} aria-hidden="true"><ArrowRight size={15} /></span>}
  </li>;
}

export default function JourneyStairs() {
  const start = homeOffers[homeJourney.start.offer];
  return <Reveal className={s.journey}>
    <ol className={s.stairs}>
      <Stair index={0} href={start.href} badge={<Flag size={12} aria-hidden="true" />} label={homeJourney.start.tag} title={start.title} text={homeJourney.start.text} linkLabel={homeJourney.start.label}>
        <div className={`${s.visual} ${s.vStart}`} aria-hidden="true"><span className={s.compass}><Compass size={24} strokeWidth={1.6} /></span></div>
      </Stair>
      {homeJourney.steps.map((step, i) => {
        const Visual = stepVisuals[i];
        return <Stair key={step.href} index={i + 1} href={step.href} badge={i + 1} label={<><span className={s.srOnly}>Étape {i + 1} : </span>{step.verb}</>} title={step.title} text={step.text} linkLabel={step.label} final={i === homeJourney.steps.length - 1} last={i === homeJourney.steps.length - 1}><Visual /></Stair>;
      })}
    </ol>
    <div className={s.rail}>
      <p className={s.railLabel}>Tout au long du parcours</p>
      {homeJourney.along.map((item, i) => {
        const offer = homeOffers[item.offer];
        const Icon = alongIcons[i];
        return <a key={offer.href} className={s.railItem} href={offer.href}>
          <span className={s.railIcon}><Icon size={21} strokeWidth={1.6} aria-hidden="true" /></span>
          <div className={s.railCopy}><h3>{offer.title}</h3><p>{item.text}<span className={s.srOnly}> {item.label}</span></p></div>
          <ArrowUpRight className={s.railArrow} size={18} aria-hidden="true" />
        </a>;
      })}
    </div>
    <p className={s.note}><Check size={16} aria-hidden="true" /><span>{homeJourney.note}</span></p>
  </Reveal>;
}
