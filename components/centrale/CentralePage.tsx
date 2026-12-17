import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Building2, Check, Cloud, Copy, Eye, FileStack, FileText, Fingerprint, History, Layers3, LockKeyhole, Mail, MessageSquare, Plus, Receipt, Server, ShieldCheck, Target, Users, X } from 'lucide-react';
import { Breadcrumb, FaqSection, MethodSection, PreAuditCTA } from '@/components/brand/Sections';
import { FlowDiagram, flowSoftware, softwareFlowItems, type FlowItem } from '@/components/connectors/ConnectorBits';
import LogoWall from '@/components/connectors/LogoWall';
import { Logo } from '@/components/ui/brand/Logo';
import { centrale, centraleAgents, centraleBefore, centraleFaqs, centraleGrowth, centraleHero, centraleMethod, centraleRuleExample, centraleRules, centraleSectors, centraleTeams, centraleUses } from '@/lib/centrale-content';
import CentraleVideo from './CentraleVideo';
import v from './CentraleVideo.module.css';
import CentraleUseCases from './CentraleUseCases';
import atelier from '@/public/images/home/atelier-equipes.webp';
import b from '@/components/brand/Brand.module.css';
import cs from '@/components/connectors/Connectors.module.css';
import s from './Centrale.module.css';

/**
 * Page /ia-souveraine/, refondue le 17/12/2026 sur le modèle de la page Connecteurs MCP : discours repris du film
 * La Centrale, schéma des branchements, mur de logos et illustrations de principe (pas des captures du produit).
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
  return <main className={`${b.page} ${s.page}`}>
    <section className={s.hero} aria-labelledby="centrale-title"><div className={b.container}>
      <Breadcrumb label="La Centrale" />
      <div className={s.heroGrid}>
        <div className={s.heroCopy}><p className={s.signature}>La Centrale <span>by Althoce</span></p><h1 id="centrale-title">Vos agents IA, <br />chez vous, <br /><span>sur une seule plateforme.</span></h1></div>
        <div className={v.heroVideo}><CentraleVideo /></div>
        <div className={s.heroCta}><p className={s.intro}>{centraleHero.intro}</p><ul className={s.heroPromises}>{centraleHero.promises.map(p => <li key={p}><Check size={15} aria-hidden="true" />{p}</li>)}</ul><div className={s.heroActions}><a href={centrale.contactHref} className={b.primary}>Prendre rendez-vous<ArrowUpRight size={18} aria-hidden="true" /></a><a href="#centrale-usages" className={s.exploreLink}>Voir ce qu’ils préparent<ArrowDown size={16} aria-hidden="true" /></a></div><p className={s.heroNote}>Le premier échange dure trente minutes. Il est offert.</p></div>
      </div>
    </div></section>

    <section className={b.section} aria-labelledby="centrale-avant-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="centrale-avant-title">Des outils IA partout. <br /><span>Aucun ne se parle.</span></h2><p>Aujourd’hui, l’IA arrive dans l’entreprise outil par outil. Chacun a son abonnement, aucun n’est branché sur vos logiciels. La Centrale réunit tous vos agents au même endroit.</p></div>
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
      <p className={s.scopeNote}>Illustration de principe : les agents sont construits avec vous, selon vos tâches.</p>
    </div></section>

    <section className={`${b.section} ${b.soft}`} aria-labelledby="centrale-flux-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="centrale-flux-title">Vos logiciels d’un côté. <br /><span>Vos équipes de l’autre.</span></h2><p>La Centrale se branche sur vos logiciels, même les plus anciens, et met les bons agents entre les mains des bonnes personnes.</p></div>
      <FlowDiagram inLabel="Vos logiciels" outLabel="Vos équipes" inItems={softwareFlowItems(flowSoftware)} outItems={teamItems} node={<Logo variant="white" size={30} />} nodeLabel="La Centrale" />
      <p className={s.scopeNote}>Exemple d’organisation : chaque collaborateur n’accède qu’aux agents que vous lui ouvrez.</p>
    </div></section>

    <section id="centrale-usages" className={b.section} aria-labelledby="centrale-usages-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="centrale-usages-title">Confiez-leur un dossier. <br /><span>Ils préparent, vous validez.</span></h2><p>Ils rassemblent les pièces, préparent la réponse et travaillent enfin ensemble. La nuit aussi, le travail se prépare. Et rien ne part sans votre accord.</p></div>
      <CentraleUseCases cases={centraleUses} contactHref={centrale.contactHref} />
    </div></section>

    <section className={`${b.section} ${b.soft}`} aria-labelledby="centrale-regles-title"><div className={`${b.container} ${s.rulesGrid}`}>
      <div>
        <h2 id="centrale-regles-title">C’est vous <br /><span>qui fixez les règles.</span></h2>
        <p className={s.rulesIntro}>Peur que l’IA n’en fasse qu’à sa tête ? Ici, chaque agent travaille dans le cadre que vous définissez.</p>
        <ul className={s.rulesList}>{centraleRules.map(r => { const Icon = ruleIcons[r.id as keyof typeof ruleIcons]; return <li key={r.id}><span className={s.ruleIcon}><Icon size={20} aria-hidden="true" /></span><div><h3>{r.title}</h3><p>{r.text}</p></div></li>; })}</ul>
      </div>
      <aside className={`${cs.permissionPanel} ${s.rulePanel}`} aria-labelledby="centrale-reglages-title">
        <p className={cs.panelLabel}>Exemple de réglages</p>
        <h3 id="centrale-reglages-title">{centraleRuleExample.agent}</h3>
        <ul>{centraleRuleExample.rows.map(r => <li key={r.action}><span>{r.action}</span><strong className={stateClass[r.state]}>{r.label}</strong></li>)}</ul>
        <p className={s.ruleMeta}><Users size={16} aria-hidden="true" /><span><strong>Accès :</strong> {centraleRuleExample.access}</span></p>
        <p className={s.ruleMeta}><History size={16} aria-hidden="true" /><span>Chaque action est tracée dans le journal.</span></p>
      </aside>
    </div></section>

    <section className={b.section} aria-labelledby="centrale-logiciels-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="centrale-logiciels-title">Branchée sur vos logiciels. <br /><span>Même ceux qui n’ont pas d’API.</span></h2><p>Vos équipes écrivent simplement à leurs agents, ou leur confient une tâche. Les agents, eux, vont chercher l’information dans vos logiciels, même les plus anciens.</p></div>
      <LogoWall moreHref={centrale.contactHref} />
      <p className={cs.brandNote}>Quelques logiciels déjà branchés par Althoce. Les noms et logos cités appartiennent à leurs éditeurs ; Althoce n’est affilié à aucun d’eux.</p>
      <a href="/connecteur-mcp/" className={s.exploreLink}>Voir tous les connecteurs MCP<ArrowUpRight size={16} aria-hidden="true" /></a>
    </div></section>

    <section className={`${b.section} ${s.hostingSection}`} aria-labelledby="centrale-donnees-title"><div className={b.container}>
      <div className={s.sovereignGrid}>
        <div className={s.hostingIntro}><ShieldCheck size={30} aria-hidden="true" /><h2 id="centrale-donnees-title">Souveraine. <br /><span>Vos données restent chez vous.</span></h2><p>La Centrale s’installe dans un environnement sécurisé, réservé à votre entreprise. Vous choisissez où : dans un cloud en France ou sur vos propres serveurs.</p></div>
        <div className={s.envVisual} aria-hidden="true">
          <p className={s.envHead}><LockKeyhole size={17} />Votre environnement</p>
          <ul><li><Layers3 size={17} />La Centrale</li><li><Bot size={17} />Vos agents</li><li><FileStack size={17} />Vos données</li><li><Check size={17} />Modèles open source</li></ul>
          <p className={s.envBadges}><span>En France ou chez vous</span><span>Réservé à votre entreprise</span></p>
        </div>
      </div>
      <div className={s.hostingGrid}><article><span className={s.hostingIcon}><Cloud size={30} aria-hidden="true" /></span><h3>Dans un cloud sécurisé en France</h3><p>Un environnement d’hébergement choisi selon les exigences de votre activité.</p></article><span className={s.hostingOr}>ou</span><article><span className={s.hostingIcon}><Server size={30} aria-hidden="true" /></span><h3>Sur vos propres serveurs</h3><p>La Centrale est installée dans votre environnement, avec vos équipes.</p></article></div>
      <div className={s.openModels}><Layers3 size={25} aria-hidden="true" /><div><h3>Modèles open source par défaut</h3><p>Le même point de départ, quel que soit l’hébergement retenu.</p></div><span>Dans les deux cas</span></div>
      <p className={s.hostingNote}>Nous définissons ensemble l’hébergement, les accès et les validations adaptés à vos données et à votre métier.</p>
    </div></section>

    <section className={`${b.section} ${s.evolutionSection}`} aria-labelledby="centrale-evolution-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="centrale-evolution-title">Construite pour vous. <br /><span>Elle grandit avec vous.</span></h2><p>Ce n’est pas un outil générique. Vous commencez par une priorité, puis un nouvel agent s’ajoute, sans repartir de zéro.</p></div>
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
    </div></section>

    <section className={b.section} aria-labelledby="centrale-secteurs-title"><div className={`${b.container} ${s.sectorsLayout}`}>
      <div><h2 id="centrale-secteurs-title">Votre métier exige <br /><span>un contrôle total sur vos données ?</span></h2><p className={b.lead}>La Centrale est faite pour les professions réglementées et les entreprises qui partagent cette exigence : dirigeants, DSI et DAF.</p></div>
      <ul className={s.sectors}>{centraleSectors.map(item => <li key={item.name}><h3>{item.name}</h3><p>{item.need}</p></li>)}</ul>
    </div></section>

    <MethodSection id="accompagnement-centrale" title="Du premier échange aux usages quotidiens." description="Nous définissons le travail à confier aux agents, installons la plateforme et aidons vos équipes à l’utiliser. Althoce reste à vos côtés pour la faire évoluer." steps={centraleMethod} image={atelier} alt="Une équipe échange autour de documents et d’un ordinateur pendant un atelier." />
    <section className={s.proof} aria-labelledby="centrale-terrain-title"><div className={`${b.container} ${s.proofInner}`}><span className={s.proofIcon}><Layers3 size={28} aria-hidden="true" /></span><div><h2 id="centrale-terrain-title">Déjà sur le terrain.</h2><p>La technologie est déjà en service dans des cabinets d’expertise comptable.</p></div><a href={centrale.contactHref}>Parlons de votre contexte<ArrowUpRight size={18} aria-hidden="true" /></a></div></section>

    <FaqSection id="questions-centrale" title="Vos questions, avant de vous lancer." description="Outils, données, validation et accompagnement : les repères pour envisager votre projet." items={centraleFaqs} showContactLink={false} />
    <PreAuditCTA id="rendez-vous-centrale" title={<>Commençons par <br />un usage concret.</>} description="Un dossier à préparer, des pièces à rassembler, des réponses qui s’accumulent. Parlez-nous de ce qui prend du temps à vos équipes : nous regarderons ensemble par où commencer." ctaLabel="Prendre rendez-vous" note="Le premier échange dure trente minutes, et il est offert." />
  </main>;
}
