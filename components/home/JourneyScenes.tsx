import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Bot, ChartColumn, Check, Files, ListChecks, LockKeyhole, MessageSquare, Send, SlidersHorizontal, UserCheck } from 'lucide-react';
import { Logo } from '@/components/ui/brand/Logo';
import { homeJourney } from '@/lib/home-content';
import s from './JourneySteps.module.css';

/** Les illustrations des quatre étapes du parcours : accueil (JourneyPanels), page Services et encart La Centrale. */
const { visuals } = homeJourney;

/** Exemples propres à une page (villes) : la feuille de route de l’étape 1 et l’agent de l’étape 3. Sans valeur, ceux de l’accueil. */
export type JourneyExample = {
  priorities: { name: string; gain: number; status: string; tone: string }[];
  agent: { request: string; name: string; done: string[]; approval: string; action: string };
};
type SceneProps = { example?: JourneyExample };

/** Rang d’apparition d’un élément quand son étape s’ouvre (voir « Mise en scène » dans le CSS). */
const at = (rank: number) => ({ '--at': rank }) as CSSProperties;

/** 1. Comprendre : la feuille de route remise après le diagnostic. */
function Priorities({ example }: SceneProps) {
  const { title, tag } = visuals.priorities, rows = example?.priorities ?? visuals.priorities.rows;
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
function Tools(_: SceneProps) {
  return <div className={s.tools}>
    <ul className={s.toolGrid}>{visuals.tools.map((tool, i) => <li key={tool.name} style={at(i)}><Image src={tool.src} alt="" width={30} height={30} loading="lazy" />{tool.name}</li>)}</ul>
    <div className={s.sheet}>
      <p className={s.sheetHead}><span className={s.icon}><SlidersHorizontal size={17} strokeWidth={1.75} /></span>{visuals.rules.title}</p>
      <ul className={s.checks}>{visuals.rules.items.map((item, i) => <li key={item} style={at(i + 5)}><Check size={15} strokeWidth={2.5} />{item}</li>)}</ul>
    </div>
  </div>;
}

/** 3. Automatiser : une demande, le travail préparé par l’agent, puis l’accord d’une personne. */
function AgentRun({ example }: SceneProps) {
  const { request, name, done, approval, action } = example?.agent ?? visuals.agent;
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
function Platform(_: SceneProps) {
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

export const journeyIllustrations = { comprendre: Priorities, equiper: Tools, automatiser: AgentRun, centraliser: Platform };
export type JourneySceneId = keyof typeof journeyIllustrations;

/** Une illustration seule, sur son fond, hors du parcours de l’accueil. */
export default function JourneyScene({ step, className = '' }: { step: JourneySceneId; className?: string }) {
  const Illustration = journeyIllustrations[step];
  return <div className={`${s.journey} ${s.solo} ${className}`} aria-hidden="true"><div className={`${s.scene} ${step === 'centraliser' ? s.sceneFinal : ''}`}><Illustration /></div></div>;
}
