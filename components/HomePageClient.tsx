import { PreAuditLink } from '@/components/PreAuditLink';
import Image from 'next/image';
import { ArrowUpRight, ArrowRight, Check, Plus } from 'lucide-react';
import TrustStrip from './brand/TrustStrip';
import { PreAuditCTA, FaqItem as SharedFaqItem } from './brand/Sections';
import { homeAudiences, homeConnectors, homeFaqs, homeHero, homeDepartments, homeDifference, homePrinciples, homeStory } from '@/lib/home-content';
import { caseStories } from '@/lib/cases-content';
import CaseStudyCarousel from './home/CaseStudyCarousel';
import ConnectorStream from './home/ConnectorStream';
import DepartmentPlatform from './home/DepartmentPlatform';
import JourneyPanels from './home/JourneyPanels';
import cs from './home/CaseStudyCarousel.module.css';
import { centrale } from '@/lib/centrale-content';
import meetingImage from '@/public/images/home/reunion-bureau.webp';
import workingImage from '@/public/images/home/collaboration-bureau.webp';
import accountingArt from '@/public/images/cases/comptabilite-editorial.webp';
import contractArt from '@/public/images/cases/juridique-editorial.webp';
import phoneArt from '@/public/images/cases/accueil-telephonique-editorial.webp';
import s from './HomePage.module.css';

// Accueil de décembre 2026. La page suit les questions d’un visiteur, dans l’ordre où il se les pose : par où
// commencer (le parcours), où il mène (les départements réunis dans La Centrale), ce que deviennent ses logiciels (les
// connecteurs) puis ses données
// (notre façon de travailler), ce que cela change (les cas clients), et dans son métier (les deux publics). Chaque
// section s’ouvre sur sa question (homeStory, lib/home-content.ts) ; voir docs/positionnement-2026-12.md.

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className={s.textLink} href={href}>{children}<ArrowUpRight size={18} aria-hidden="true" /></a>;
}

/** La question à laquelle la section répond : c’est le fil conducteur de la page. */
function Question({ children }: { children: React.ReactNode }) {
  return <p className={s.question}>{children}</p>;
}

function Hero() {
  return <section className={s.hero} aria-labelledby="hero-h1">
    <div className={`${s.container} ${s.heroGrid}`}>
      <div className={s.heroCopy}>
        <h1 id="hero-h1">L’IA des professions réglementées{' '}<span>et des entreprises exigeantes sur leurs données.</span></h1>
        <p className={s.heroPromise}>{homeHero.promise}</p>
        <p className={s.lead}>{homeHero.lead}</p>
        <div className={s.actions}>
          <PreAuditLink placement="hero" className={s.primary}>Réserver mon pré-audit offert<ArrowUpRight size={18} aria-hidden="true" /></PreAuditLink>
          <a className={s.secondary} href="#services">Découvrir nos accompagnements<ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <p className={s.heroNote}><Check size={16} aria-hidden="true" /><span>30 min offertes</span><span aria-hidden="true">·</span><span>Sans engagement</span><span className={s.noteBreak} aria-hidden="true">·</span><span>Échange confidentiel</span></p>
      </div>
      <figure className={s.heroFigure}>
        <div className={s.heroPhoto}>
          <Image src={meetingImage} alt="Trois collègues échangent autour d’un projet dans un bureau lumineux." fill priority sizes="(max-width: 900px) calc(100vw - 40px), (max-width: 1280px) 48vw, 576px" placeholder="blur" />
          <div className={s.photoMessage}><p>{homeHero.photo[0]}<br /><strong>{homeHero.photo[1]}</strong></p></div>
        </div>
      </figure>
    </div>
    <TrustStrip className={`${s.container} ${s.trustStrip}`} inset toolsLabel={homeHero.toolsLabel} />
  </section>;
}

function Audiences() {
  return <section id="professions" className={s.section} aria-labelledby="professions-title">
    <div className={s.container}>
      <div className={s.sectionHeading}>
        <div><Question>{homeStory.audiences.question}</Question><h2 id="professions-title">Votre activité a ses règles.<br /><span>Votre IA aussi.</span></h2></div>
        <div><p>{homeStory.audiences.intro}</p><TextLink href="/secteurs/">Voir tous les secteurs</TextLink></div>
      </div>
      <div className={s.audiences}>
        {homeAudiences.map(audience => <div key={audience.id} role="group" aria-labelledby={audience.id}>
          <p id={audience.id} className={s.audienceLabel}>{audience.name}</p>
          <ul className={s.sectors}>{audience.items.map(item => <li key={item.href}>
            <a className={s.sector} href={item.href}>
              <div>
                <div className={s.sectorHead}><h3>{item.title}</h3>{'tag' in item && <span className={s.sectorTag}>{item.tag}</span>}</div>
                <p>{item.text}{'label' in item && <span className={s.srOnly}> {item.label}</span>}</p>
              </div>
              <span className={s.cardArrow}><ArrowUpRight size={17} aria-hidden="true" /></span>
            </a>
          </li>)}</ul>
        </div>)}
      </div>
    </div>
  </section>;
}

function Journey() {
  return <section id="services" className={`${s.section} ${s.soft}`} aria-labelledby="services-title">
    <div className={s.container}>
      <div id="approche" className={s.sectionHeading}>
        <div><Question>{homeStory.journey.question}</Question><h2 id="services-title">Votre parcours IA.<br /><span>Un partenaire à chaque étape.</span></h2></div>
        <div><p>{homeStory.journey.intro}</p><TextLink href="/services/">Explorer tous nos services</TextLink></div>
      </div>
      <JourneyPanels />
    </div>
  </section>;
}

function Departments() {
  return <section id="agents" className={s.section} aria-labelledby="agents-title">
    <div className={s.container}>
      <div id="decouvrir-la-centrale" className={s.platformGrid}>
        <div className={s.platformCopy}>
          <Question>{homeStory.departments.question}</Question>
          <h2 id="agents-title">Tous vos départements.<br /><span>Une seule plateforme.</span></h2>
          <p className={s.lead}>{homeStory.departments.intro}</p>
          <h3 id="decouvrir-la-centrale-title">{homeDifference.title}</h3>
          <ul className={s.proofs}>{homeDifference.proofs.map(proof => <li key={proof.id}><Check size={17} strokeWidth={2.25} aria-hidden="true" />{proof.label}</li>)}</ul>
          <div className={s.platformActions}>
            <a className={s.outline} href={centrale.path}>Découvrir La Centrale<ArrowUpRight size={17} aria-hidden="true" /></a>
            <TextLink href="/agent-ia/">Tous les usages par métier</TextLink>
          </div>
        </div>
        <DepartmentPlatform />
      </div>
      {/* La fenêtre est une illustration : les liens vers les pages des départements vivent ici. */}
      <nav className={s.departmentLinks} aria-label="Agents IA par département">
        <span>Par département</span>
        <ul>{homeDepartments.map(d => <li key={d.id}><a href={d.href}>{d.short}</a></li>)}</ul>
      </nav>
    </div>
  </section>;
}

function Connectors() {
  return <section id="connecteurs" className={`${s.section} ${s.soft}`} aria-labelledby="connecteurs-title">
    <div className={s.container}>
      <div className={s.sectionHeading}>
        <div><Question>{homeStory.connectors.question}</Question><h2 id="connecteurs-title">Vous gardez vos logiciels.<br /><span>Nous y branchons l’IA.</span></h2></div>
        <div><p>{homeStory.connectors.intro}</p><TextLink href="/connecteur-mcp/">Voir tous les connecteurs MCP</TextLink></div>
      </div>
      <ConnectorStream />
      <p className={s.brandNote}>{homeConnectors.brandNote}</p>
    </div>
  </section>;
}

// Les étapes affichées résument les « steps » de chaque fiche (lib/cases-content.ts) : rien n’est ajouté.
const caseOverview = [
  { slug: 'cabinet-comptable-lyon', label: 'Cabinet comptable', image: accountingArt, alt: 'Des factures reliées aux lignes d’un registre comptable, illustrées en bleu.', title: 'Plus de dossiers. La même attention aux clients.', summary: 'La préparation des factures et des rapprochements laisse davantage de place à la vérification et au conseil.', steps: ['Cartographie des traitements', 'Tests sur les pièces', 'Formation des collaborateurs'], result: 'de capacité, à effectif constant sur quatre mois' },
  { slug: 'cabinet-avocats-agent-ia-telephonique', label: 'Cabinet d’avocats', image: phoneArt, alt: 'Un téléphone, un agenda et un dossier illustrent l’accueil d’un cabinet.', summary: 'Les appels sont accueillis, les besoins recueillis et les rendez-vous préparés, même lorsque l’équipe est déjà occupée.', steps: ['Cadrage des motifs d’appel', 'Tests des scénarios', 'Ajustements avec l’équipe'], result: 'libérées par semaine pour l’équipe' },
  { slug: 'eti-agroalimentaire-agent-ia-juridique', label: 'Service juridique', image: contractArt, alt: 'Deux contrats dont les clauses repérées sont reliées à une grille de lecture, illustrés en bleu.', summary: 'La pré-analyse des contrats prépare la revue : synthèse, repérage des clauses et comparaison avec les références. Le juriste décide et signe.', steps: ['Grille de lecture', 'Tests des synthèses', 'Revue juridique organisée'], result: 'libérés par mois pour la stratégie' },
];

function CaseStudies() {
  return <section id="cases" className={`${s.section} ${s.soft}`} aria-labelledby="cases-title">
    <div className={s.container}>
      <div className={s.sectionHeading}><div><Question>{homeStory.cases.question}</Question><h2 id="cases-title">Ce que l’IA change,<br /><span>en cabinet comme en entreprise.</span></h2></div><div><p>{homeStory.cases.intro}</p><TextLink href="/cas-clients/">Découvrir nos cas clients</TextLink></div></div>
      <CaseStudyCarousel labels={caseOverview.map(item => item.label)}>
        {caseOverview.map(item => {
          const story = caseStories.find(story => story.slug === item.slug)!;
          return <a key={item.slug} href={`/cas-clients/${item.slug}/`} className={cs.card}>
            <div className={cs.art}><Image src={item.image} alt={item.alt} sizes="(max-width: 800px) calc(100vw - 64px), (max-width: 1280px) 48vw, 554px" placeholder="blur" /></div>
            <div className={cs.body}>
              <p className={cs.client}>{story.name}</p>
              <h3>{'title' in item ? item.title : story.title}</h3>
              <p className={cs.summary}>{item.summary}</p>
              <ol className={cs.steps} aria-label="Étapes du projet">{item.steps.map(step => <li key={step}>{step}</li>)}</ol>
              <div className={cs.result}><strong>{story.metric}</strong><span>{item.result}<small>Résultat observé dans ce projet.</small></span></div>
              <span className={cs.link}>Découvrir leur projet<span className={cs.linkIcon}><ArrowUpRight size={19} aria-hidden="true" /></span></span>
            </div>
          </a>;
        })}
      </CaseStudyCarousel>
      {/* Les deux cas sortis du carrousel gardent un lien depuis l’accueil. */}
      <p className={s.casesNote}>D’autres projets en entreprise : <a href="/cas-clients/negoce-vins-bordelais-agent-ia-sdr/">prospection à l’export</a> et <a href="/cas-clients/saas-b2b-agent-ia-service-client/">service client</a>.</p>
    </div>
  </section>;
}

function Principles() {
  return <section id="method" className={s.section} aria-labelledby="method-title">
    <div className={`${s.container} ${s.methodGrid}`}>
      <div id="cabinet" className={s.methodFigure}>
        <div className={s.methodPhoto}><Image src={workingImage} alt="Deux collègues étudient un projet sur ordinateur dans un bureau." fill sizes="(max-width: 900px) calc(100vw - 40px), 44vw" placeholder="blur" /></div>
        <TextLink href="/a-propos/">Découvrir le cabinet Althoce</TextLink>
      </div>
      <div><Question>{homeStory.principles.question}</Question><h2 id="method-title">Vos exigences sont<br /><span>notre cahier des charges.</span></h2><p className={s.lead}>{homeStory.principles.intro}</p>
        <ol className={s.methodSteps}>{homePrinciples.map(item => <li key={item.n}><span className={s.stepNumber} aria-hidden="true">{item.n}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol>
      </div>
    </div>
  </section>;
}

function FaqItem({ index }: { index: number }) {
  return <SharedFaqItem item={homeFaqs[index]} id={`faq-question-${index}`} group="home-faq" />;
}
function FAQ() {
  return <section id="faq" className={`${s.section} ${s.faqSection}`} aria-labelledby="faq-title">
    <div className={`${s.container} ${s.faqGrid}`}>
      <div><Question>{homeStory.faq.question}</Question><h2 id="faq-title">Avant de<br /><span>faire le premier pas.</span></h2><p className={s.lead}>{homeStory.faq.intro}</p></div>
      <div className={s.faqList}>
        {[7, 12, 5, 8, 2].map(i => <FaqItem key={i} index={i} />)}
        <details className={s.moreFaq}><summary>D’autres questions sur l’IA en entreprise<Plus size={18} aria-hidden="true" /></summary>{[0, 1, 3, 4, 6, 9, 10, 11].map(i => <FaqItem key={i} index={i} />)}</details>
      </div>
    </div>
  </section>;
}

export default function HomePageClient() {
  return <main id="home-content" className={s.home}>
    <a href="#services" className={s.skipLink}>Aller au contenu</a>
    <Hero /><Journey /><Departments /><Connectors /><Principles /><CaseStudies /><Audiences /><FAQ /><PreAuditCTA id="pricing" />
  </main>;
}
