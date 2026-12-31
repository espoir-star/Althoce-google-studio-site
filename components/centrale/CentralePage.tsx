import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Building2, Check, Cloud, Copy, Eye, FileStack, FileText, Fingerprint, History, Layers3, LockKeyhole, Mail, MessageSquare, Plus, Receipt, Server, ShieldCheck, Target, Users, X } from 'lucide-react';
import { FaqSection, PreAuditCTA } from '@/components/brand/Sections';
import { FlowDiagram, flowSoftware, softwareFlowItems, type FlowItem } from '@/components/connectors/ConnectorBits';
import LogoWall from '@/components/connectors/LogoWall';
import { PreAuditLink } from '@/components/PreAuditLink';
import JourneyStrip from '@/components/story/JourneyStrip';
import { Crumbs, LinkRows, Question, Section, SectionHeading, TwoTone } from '@/components/story/Story';
import { Logo } from '@/components/ui/brand/Logo';
import { centrale, centraleAgents, centraleBefore, centraleFaqs, centraleGrowth, centraleHero, centraleMethod, centraleRuleExample, centraleRules, centraleSectors, centraleTeams, centraleUses } from '@/lib/centrale-content';
import { nb, prose } from '@/lib/typo';
import CentraleVideo from './CentraleVideo';
import CentraleUseCases from './CentraleUseCases';
import atelier from '@/public/images/home/atelier-equipes.webp';
import cs from '@/components/connectors/Connectors.module.css';
import st from '@/components/story/Story.module.css';
import v from './CentraleVideo.module.css';
import s from './Centrale.module.css';

/**
 * Page /ia-souveraine/, refondue le 17/12/2026 : discours repris du film La Centrale, schéma des branchements, mur de
 * logos et illustrations de principe (pas des captures du produit). Accordée à l’accueil le 28/12/2026 : la question du
 * visiteur en tête de section, et la place de La Centrale dans le parcours (docs/plan-adn-pages-2026-12.md, étape 7).
 */
const beforeIcons = [Mail, FileText, Receipt, Copy];
const teamIcons = { direction: Building2, comptabilite: FileStack, relation: MessageSquare, commercial: Target };
const ruleIcons = { consulter: Eye, acces: Users, accord: Fingerprint, trace: History };
const stateClass = { open: cs.settingOpen, review: cs.settingReview, closed: s.settingClosed };

const teamItems: FlowItem[] = centraleTeams.map(t => {
  const Icon = teamIcons[t.id as keyof typeof teamIcons];
  return { key: t.id, content: <><span className={s.teamIcon}><Icon size={16} aria-hidden="true" /></span><span className={s.teamText}><strong>{t.team}</strong><small>{t.agents}</small></span></> };
});

export default function CentralePage() {
  return <main className={`${st.story} ${s.page}`}>
    <section className={s.hero} aria-labelledby="centrale-title">
      <div className={st.container}>
        <Crumbs items={[{ label: 'La Centrale' }]} />
        <div className={s.heroGrid}>
          <div className={s.heroCopy}><p className={s.signature}>La Centrale <span>by Althoce</span></p><h1 id="centrale-title">Vos agents IA, <br />chez vous, <br /><span className={s.accent}>sur une seule plateforme.</span></h1></div>
          <div className={v.heroVideo}><CentraleVideo /></div>
          <div className={s.heroCta}><p className={s.intro}>{nb(centraleHero.intro)}</p><ul className={s.heroPromises}>{centraleHero.promises.map(p => <li key={p}><Check size={15} aria-hidden="true" />{p}</li>)}</ul><div className={s.heroActions}><PreAuditLink placement="hero" className={st.primary}>Prendre rendez-vous<ArrowUpRight size={18} aria-hidden="true" /></PreAuditLink><a href="#centrale-usages" className={st.secondary}>Voir ce qu’ils préparent<ArrowDown size={17} aria-hidden="true" /></a></div><p className={s.heroNote}>Le premier échange dure trente minutes. Il est offert.</p></div>
        </div>
      </div>
      <JourneyStrip step="centraliser" path={centrale.path} />
    </section>

    <Section titleId="centrale-avant-title">
      <SectionHeading id="centrale-avant-title" question="Pourquoi une plateforme ?" title="Des outils IA partout.|Aucun ne se parle."><p>Aujourd’hui, l’IA arrive dans l’entreprise outil par outil. Chacun a son abonnement, aucun n’est branché sur vos logiciels. La Centrale réunit tous vos agents au même endroit.</p></SectionHeading>
      <div className={s.beforeAfter}>
        <article className={s.before}>
          <p className={s.baLabel}>Aujourd’hui</p>
          <ul className={s.scatter}>{centraleBefore.map((t, i) => { const Icon = beforeIcons[i % beforeIcons.length]; return <li key={t}><Icon size={17} aria-hidden="true" />{t}</li>; })}</ul>
          <p className={s.baFoot}><X size={16} aria-hidden="true" />Chacun de son côté.</p>
        </article>
        <div className={s.baArrow} aria-hidden="true"><ArrowRight size={21} /></div>
        <article className={s.after}>
          <p className={s.baLabel}>Avec La Centrale</p>
          <div className={s.window}>
            <p className={s.windowHead}><span className={s.windowLogo}><Logo variant="white" size={16} /></span>La Centrale <span>by Althoce</span></p>
            <ul className={s.agentList}>{centraleAgents.map(a => <li key={a.name}><span className={s.agentIcon}><Bot size={16} aria-hidden="true" /></span><span className={s.agentText}><strong>{a.name}</strong><small>{a.task}</small></span><span className={s.agentDot} aria-hidden="true" /></li>)}</ul>
            <p className={s.windowFoot}><ShieldCheck size={15} aria-hidden="true" />Vos règles. Vos données, chez vous.</p>
          </div>
        </article>
      </div>
      <p className={s.scopeNote}>{nb('Illustration de principe : les agents sont construits avec vous, selon vos tâches.')}</p>
    </Section>

    <Section titleId="centrale-flux-title" className={st.soft}>
      <SectionHeading id="centrale-flux-title" question="Comment ça marche ?" title="Vos logiciels d’un côté.|Vos équipes de l’autre."><p>La Centrale se branche sur vos logiciels, même les plus anciens, et met les bons agents entre les mains des bonnes personnes.</p></SectionHeading>
      <FlowDiagram inLabel="Vos logiciels" outLabel="Vos équipes" inItems={softwareFlowItems(flowSoftware)} outItems={teamItems} node={<Logo variant="white" size={30} />} nodeLabel="La Centrale" />
      <p className={s.scopeNote}>{nb('Exemple d’organisation : chaque collaborateur n’accède qu’aux agents que vous lui ouvrez.')}</p>
    </Section>

    <Section id="centrale-usages" titleId="centrale-usages-title">
      <SectionHeading id="centrale-usages-title" question="Que font-ils pour vous ?" title="Confiez-leur un dossier.|Ils préparent, vous validez."><p>Ils rassemblent les pièces, préparent la réponse et travaillent enfin ensemble. La nuit aussi, le travail se prépare. Et rien ne part sans votre accord.</p></SectionHeading>
      <CentraleUseCases cases={centraleUses} />
    </Section>

    <Section titleId="centrale-regles-title" className={st.soft}><div className={s.rulesGrid}>
      <div>
        <Question>Et qui décide&nbsp;?</Question>
        <h2 id="centrale-regles-title"><TwoTone text="C’est vous|qui fixez les règles." /></h2>
        <p className={st.lead}>{nb('Peur que l’IA n’en fasse qu’à sa tête ? Ici, chaque agent travaille dans le cadre que vous définissez.')}</p>
        <ul className={`${st.rows} ${s.rulesList}`}>{centraleRules.map(r => { const Icon = ruleIcons[r.id as keyof typeof ruleIcons]; return <li key={r.id}><span className={st.rowIcon}><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span><div><h3>{r.title}</h3><p>{nb(r.text)}</p></div></li>; })}</ul>
      </div>
      <aside className={cs.permissionPanel} aria-labelledby="centrale-reglages-title">
        <p className={cs.panelLabel}>Exemple de réglages</p>
        <h3 id="centrale-reglages-title" className={s.ruleAgent}>{centraleRuleExample.agent}</h3>
        <ul>{centraleRuleExample.rows.map(r => <li key={r.action}><span>{r.action}</span><strong className={stateClass[r.state]}>{r.label}</strong></li>)}</ul>
        <p className={s.ruleMeta}><Users size={16} aria-hidden="true" /><span><strong>Accès&nbsp;:</strong> {centraleRuleExample.access}</span></p>
        <p className={s.ruleMeta}><History size={16} aria-hidden="true" /><span>Chaque action est tracée dans le journal.</span></p>
      </aside>
    </div></Section>

    <Section titleId="centrale-logiciels-title">
      <SectionHeading id="centrale-logiciels-title" question="Et avec vos logiciels actuels ?" title="Branchée sur vos logiciels.|Même ceux qui n’ont pas d’API."><p>Vos équipes écrivent simplement à leurs agents, ou leur confient une tâche. Les agents, eux, vont chercher l’information dans vos logiciels, même les plus anciens.</p></SectionHeading>
      <LogoWall bookPreAudit />
      <p className={cs.brandNote}>{nb('Quelques logiciels déjà branchés par Althoce. Les noms et logos cités appartiennent à leurs éditeurs ; Althoce n’est affilié à aucun d’eux.')}</p>
      <a href="/connecteur-mcp/" className={st.textLink}>Voir tous les connecteurs MCP<ArrowUpRight size={18} aria-hidden="true" /></a>
    </Section>

    {/* Une seule illustration : ce que l’environnement contient, où il s’installe, et ses modèles. */}
    <Section titleId="centrale-donnees-title" className={s.hosting}><div className={s.hostingGrid}>
      <div>
        <p className={s.hostingQuestion}>Où sont vos données&nbsp;?</p>
        <h2 id="centrale-donnees-title">Souveraine. <span>Vos données restent chez vous.</span></h2>
        <p className={s.hostingLead}>{nb('La Centrale s’installe dans un environnement sécurisé, réservé à votre entreprise. Vous choisissez où : dans un cloud en France ou sur vos propres serveurs.')}</p>
        <p className={s.hostingNote}>Nous définissons ensemble l’hébergement, les accès et les validations adaptés à vos données et à votre métier.</p>
      </div>
      <div className={s.environment}>
        <div className={s.envHead} aria-hidden="true"><LockKeyhole size={18} />Votre environnement<ul><li><Layers3 size={16} />La Centrale</li><li><Bot size={16} />Vos agents</li><li><FileStack size={16} />Vos données</li></ul></div>
        <div className={s.places}>
          <div><Cloud size={24} strokeWidth={1.75} aria-hidden="true" /><h3>Dans un cloud sécurisé en France</h3><p>Un environnement d’hébergement choisi selon les exigences de votre activité.</p></div>
          <span className={s.placesOr}>ou</span>
          <div><Server size={24} strokeWidth={1.75} aria-hidden="true" /><h3>Sur vos propres serveurs</h3><p>La Centrale est installée dans votre environnement, avec vos équipes.</p></div>
        </div>
        <div className={s.models}><span aria-hidden="true"><Check size={18} strokeWidth={2.25} /></span><div><h3>Modèles open source par défaut</h3><p>Le même point de départ, quel que soit l’hébergement retenu.</p></div></div>
      </div>
    </div></Section>

    <Section titleId="centrale-evolution-title" className={st.soft}>
      <SectionHeading id="centrale-evolution-title" question="Par où commencer ?" title="Construite pour vous.|Elle grandit avec vous."><p>Ce n’est pas un outil générique. Vous commencez par une priorité, puis un nouvel agent s’ajoute, sans repartir de zéro.</p></SectionHeading>
      <ol className={s.growth}>{centraleGrowth.map((g, i) => <li key={g.title}>
        {i > 0 && <span className={s.growthArrow} aria-hidden="true"><ArrowRight size={15} /></span>}
        <span className={s.growthStep} aria-hidden="true">{i + 1}</span>
        <div className={s.platform} aria-hidden="true">
          <div className={s.platformHead}><span className={s.windowLogo}><Logo variant="white" size={13} /></span><span>La Centrale</span><span className={s.platformCount}>{g.count}</span></div>
          <div className={s.tiles}>
            {Array.from({ length: g.agents }, (_, k) => <span key={k} className={`${s.tile} ${k >= g.agents - g.added ? s.tileNew : ''}`}><Bot size={18} /></span>)}
            {g.more && <span className={`${s.tile} ${s.tileMore}`}><Plus size={18} /></span>}
          </div>
        </div>
        <div className={s.growthText}><h3>{g.title}</h3><p>{g.text}</p></div>
      </li>)}</ol>
    </Section>

    <Section titleId="centrale-secteurs-title"><div className={`${st.split} ${st.splitTop}`}>
      <div><Question>Est-ce fait pour vous&nbsp;?</Question><h2 id="centrale-secteurs-title"><TwoTone text="Votre métier exige|un contrôle total sur vos données ?" /></h2><p className={st.lead}>{nb('La Centrale est faite pour les professions réglementées et les entreprises qui partagent cette exigence : dirigeants, DSI et DAF.')}</p></div>
      <LinkRows single items={centraleSectors.map(x => ({ title: x.name, text: x.need, href: x.href }))} />
    </div></Section>

    <Section id="accompagnement-centrale" titleId="accompagnement-centrale-title" className={st.soft}>
      <SectionHeading id="accompagnement-centrale-title" question="Comment se passe la mise en place ?" title="Du premier échange|aux usages quotidiens."><p>Nous définissons le travail à confier aux agents, installons la plateforme et aidons vos équipes à l’utiliser. Althoce reste à vos côtés pour la faire évoluer.</p></SectionHeading>
      <div className={s.method}>
        <div className={s.methodPhoto}><Image src={atelier} alt="Une équipe échange autour de documents et d’un ordinateur pendant un atelier." fill sizes="(max-width: 900px) calc(100vw - 42px), 42vw" placeholder="blur" /></div>
        <ol className={s.methodSteps}>{centraleMethod.map((x, i) => <li key={x.n}><span aria-hidden="true">{i + 1}</span><div><h3>{x.title}</h3><p>{prose(x.desc)}</p></div></li>)}</ol>
      </div>
    </Section>
    <section className={s.proof} aria-labelledby="centrale-terrain-title"><div className={`${st.container} ${s.proofInner}`}><span className={st.rowIcon}><Layers3 size={20} strokeWidth={1.75} aria-hidden="true" /></span><div><h2 id="centrale-terrain-title">Déjà sur le terrain.</h2><p>La technologie est déjà en service dans des cabinets d’expertise comptable.</p></div><PreAuditLink placement="terrain" className={st.textLink}>Parlons de votre contexte<ArrowUpRight size={18} aria-hidden="true" /></PreAuditLink></div></section>

    <FaqSection
      id="questions-centrale" description="Outils, données, validation et accompagnement : les repères pour envisager votre projet." items={centraleFaqs} showContactLink={false}
      heading={<><Question>Encore une question&nbsp;?</Question><h2 id="questions-centrale-title"><TwoTone text="Vos questions,|avant de vous lancer." /></h2></>}
    />
    <PreAuditCTA id="rendez-vous-centrale" title={<>Commençons par <br />un usage concret.</>} description="Un dossier à préparer, des pièces à rassembler, des réponses qui s’accumulent. Parlez-nous de ce qui prend du temps à vos équipes : nous regarderons ensemble par où commencer." note="Le premier échange dure trente minutes, et il est offert." />
  </main>;
}
