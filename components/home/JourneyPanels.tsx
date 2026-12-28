import type { CSSProperties } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Bot, ChartColumn, Check, Files, GraduationCap, ListChecks, LockKeyhole, MessageSquare, RefreshCw, Send, SlidersHorizontal, UserCheck } from 'lucide-react';
import { Logo } from '@/components/ui/brand/Logo';
import { homeJourney } from '@/lib/home-content';
import JourneySteps from './JourneySteps';
import s from './JourneySteps.module.css';

const { steps, always, note, visuals } = homeJourney;

/** Rang d’apparition d’un élément quand son étape s’ouvre (voir « Mise en scène » dans le CSS). */
const at = (rank: number) => ({ '--at': rank }) as CSSProperties;

/** 1. Comprendre : la feuille de route remise après le diagnostic. */
function Priorities() {
  const { title, tag, rows } = visuals.priorities;
  return <div className={s.sheet}>
    <p className={s.sheetHead}><span className={s.icon}><ListChecks size={17} strokeWidth={1.75} /></span>{title}<small>{tag}</small></p>
    <ol className={s.priorities}>{rows.map((row, i) => <li key={row.name} style={at(i)}>
      <span className={s.priorityName}>{row.name}</span>
      <span className={s.status} data-tone={row.tone}>{row.tone === 'care' && <LockKeyhole size={12} strokeWidth={2.25} />}{row.status}</span>
      <span className={s.gain}><span style={{ width: `${row.gain}%` }} /></span>
    </li>)}</ol>
  </div>;
}

/** 2. Équiper : les assistants du marché, posés sur des règles d’usage. */
function Tools() {
  return <div className={s.tools}>
    <ul className={s.toolGrid}>{visuals.tools.map((tool, i) => <li key={tool.name} style={at(i)}><Image src={tool.src} alt="" width={30} height={30} loading="lazy" />{tool.name}</li>)}</ul>
    <div className={s.sheet}>
      <p className={s.sheetHead}><span className={s.icon}><SlidersHorizontal size={17} strokeWidth={1.75} /></span>{visuals.rules.title}</p>
      <ul className={s.checks}>{visuals.rules.items.map((item, i) => <li key={item} style={at(i + 5)}><Check size={15} strokeWidth={2.5} />{item}</li>)}</ul>
    </div>
  </div>;
}

/** 3. Automatiser : une demande, le travail préparé par l’agent, puis l’accord d’une personne. */
function AgentRun() {
  const { request, name, done, approval, action } = visuals.agent;
  return <div className={s.run}>
    <p className={s.request} style={at(0)}><span className={s.icon}><MessageSquare size={17} strokeWidth={1.75} /></span>{request}</p>
    <div className={s.sheet}>
      <p className={s.sheetHead}><span className={`${s.icon} ${s.iconFull}`}><Bot size={17} strokeWidth={1.75} /></span>{name}</p>
      <ul className={s.checks}>{done.map((item, i) => <li key={item} style={at(i * 3 + 4)}><Check size={15} strokeWidth={2.5} />{item}</li>)}</ul>
    </div>
    <p className={s.approval} style={at(14)}><span className={s.icon}><UserCheck size={17} strokeWidth={1.75} /></span>{approval}<span className={s.approve}>{action}</span></p>
  </div>;
}

/** 4. Centraliser : les agents réunis dans La Centrale, et le suivi de ce qu’ils font, chez le client. */
const agentIcons = { collecte: Files, relation: MessageSquare, analyse: ChartColumn, prospection: Send };
function Platform() {
  const { environment, title, subtitle, agents, log } = visuals.centrale;
  return <div className={s.environment}>
    <p className={s.environmentHead}><LockKeyhole size={15} strokeWidth={2} />{environment}</p>
    <div className={s.window}>
      <p className={s.windowHead}><span className={s.logo}><Logo variant="white" size={18} /></span>{title}<small>{subtitle}</small></p>
      <ul className={s.agents}>{agents.map((agent, i) => {
        const Icon = agentIcons[agent.id as keyof typeof agentIcons];
        return <li key={agent.id} data-agent={agent.id} style={at(i * 2)}><span className={s.agentIcon}><Icon size={15} strokeWidth={2} /></span>{agent.name}</li>;
      })}</ul>
      <ol className={s.log}>{log.map((line, i) => <li key={line.time} style={at(i * 4 + 10)}><time>{line.time}</time><span><strong data-agent={line.by}>{line.who}</strong> {line.what}</span></li>)}</ol>
    </div>
  </div>;
}

const illustrations = [Priorities, Tools, AgentRun, Platform];

/** Panneaux du parcours, rendus par le serveur, puis ce qui accompagne les quatre étapes. */
export default function JourneyPanels() {
  const panels = steps.map((step, i) => {
    const Illustration = illustrations[i];
    return <div key={step.id} className={s.panelGrid}>
      <div className={s.copy} data-reading>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
        <a className={s.discover} href={step.href}>{step.label}<ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
      <div className={`${s.scene} ${i === steps.length - 1 ? s.sceneFinal : ''}`} aria-hidden="true"><Illustration /></div>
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
