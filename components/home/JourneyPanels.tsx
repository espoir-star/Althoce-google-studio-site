import Image from 'next/image';
import { ArrowUpRight, Bot, Check, FileStack, GraduationCap, ListChecks, LockKeyhole, MessageSquare, Plug, RefreshCw, ShieldCheck, SlidersHorizontal, UserCheck, Users } from 'lucide-react';
import { Logo } from '@/components/ui/brand/Logo';
import { homeJourney } from '@/lib/home-content';
import JourneySteps from './JourneySteps';
import s from './JourneySteps.module.css';

const { steps, always, note, visuals } = homeJourney;

/** 1. Comprendre : la feuille de route remise après le diagnostic. */
function Priorities() {
  const { title, tag, rows } = visuals.priorities;
  return <div className={s.sheet}>
    <p className={s.sheetHead}><span className={s.icon}><ListChecks size={17} strokeWidth={1.75} /></span>{title}<small>{tag}</small></p>
    <ol className={s.priorities}>{rows.map(row => <li key={row.name}>
      <span className={s.priorityName}>{row.name}</span>
      <span className={s.status} data-tone={row.tone}>{row.tone === 'care' && <LockKeyhole size={12} strokeWidth={2.25} />}{row.status}</span>
      <span className={s.gain}><span style={{ width: `${row.gain}%` }} /></span>
    </li>)}</ol>
  </div>;
}

/** 2. Équiper : les assistants du marché, posés sur des règles d’usage. */
function Tools() {
  return <div className={s.tools}>
    <ul className={s.toolGrid}>{visuals.tools.map(tool => <li key={tool.name}><Image src={tool.src} alt="" width={30} height={30} loading="lazy" />{tool.name}</li>)}</ul>
    <div className={s.sheet}>
      <p className={s.sheetHead}><span className={s.icon}><SlidersHorizontal size={17} strokeWidth={1.75} /></span>{visuals.rules.title}</p>
      <ul className={s.checks}>{visuals.rules.items.map(item => <li key={item}><Check size={15} strokeWidth={2.5} />{item}</li>)}</ul>
    </div>
  </div>;
}

/** 3. Automatiser : une demande, le travail préparé par l’agent, puis l’accord d’une personne. */
function AgentRun() {
  const { request, name, done, approval, action } = visuals.agent;
  return <div className={s.run}>
    <p className={s.request}><span className={s.icon}><MessageSquare size={17} strokeWidth={1.75} /></span>{request}</p>
    <div className={s.sheet}>
      <p className={s.sheetHead}><span className={`${s.icon} ${s.iconFull}`}><Bot size={17} strokeWidth={1.75} /></span>{name}</p>
      <ul className={s.checks}>{done.map(item => <li key={item}><Check size={15} strokeWidth={2.5} />{item}</li>)}</ul>
    </div>
    <p className={s.approval}><span className={s.icon}><UserCheck size={17} strokeWidth={1.75} /></span>{approval}<span className={s.approve}>{action}</span></p>
  </div>;
}

/** 4. Centraliser : La Centrale, installée dans l’environnement du client. */
const environmentIcons = [Bot, Plug, FileStack, Users];
function Environment() {
  const { title, items, places } = visuals.environment;
  return <div className={s.environment}>
    <p className={s.environmentHead}><LockKeyhole size={16} strokeWidth={2} />{title}</p>
    <div className={s.environmentCore}><span className={s.logo}><Logo variant="white" size={26} /></span><strong>La Centrale</strong></div>
    <ul>{items.map((item, i) => { const Icon = environmentIcons[i]; return <li key={item}><Icon size={17} strokeWidth={1.75} />{item}</li>; })}</ul>
    <p className={s.places}><ShieldCheck size={16} strokeWidth={2} />{places.join(' ')}</p>
  </div>;
}

const illustrations = [Priorities, Tools, AgentRun, Environment];

/** Panneaux du parcours, rendus par le serveur, puis ce qui accompagne les quatre étapes. */
export default function JourneyPanels() {
  const panels = steps.map((step, i) => {
    const Illustration = illustrations[i];
    return <div key={step.id} className={s.panelGrid}>
      <div className={s.copy}>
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
