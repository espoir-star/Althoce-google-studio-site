import { PreAuditLink } from '@/components/PreAuditLink';
import Image from 'next/image';
import { ArrowUpRight, ArrowRight, Check, Plus } from 'lucide-react';
import TrustStrip from './brand/TrustStrip';
import { PreAuditCTA, FaqItem as SharedFaqItem } from './brand/Sections';
import { homeAudiences, homeFaqs, homeHero, homeProfessions, homeSectorLinks, homeDepartments, homeDifference, homePrinciples } from '@/lib/home-content';
import { caseStories } from '@/lib/cases-content';
import CaseStudyCarousel from './home/CaseStudyCarousel';
import DepartmentHub from './home/DepartmentHub';
import JourneyStairs from './home/JourneyStairs';
import cs from './home/CaseStudyCarousel.module.css';
import { centrale } from '@/lib/centrale-content';
import meetingImage from '@/public/images/home/reunion-bureau.webp';
import workingImage from '@/public/images/home/collaboration-bureau.webp';
import accountingArt from '@/public/images/cases/comptabilite-editorial.webp';
import contractArt from '@/public/images/cases/juridique-editorial.webp';
import phoneArt from '@/public/images/cases/accueil-telephonique-editorial.webp';
import s from './HomePage.module.css';

// Accueil de décembre 2026. Le fil : pour qui (professions réglementées et entreprises exigeantes sur leurs
// données), comment (le parcours), ce qui nous distingue (La Centrale), notre façon de travailler, les preuves.
// Les textes vivent dans lib/home-content.ts ; voir docs/positionnement-2026-12.md.

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className={s.textLink} href={href}>{children}<ArrowUpRight size={18} aria-hidden="true" /></a>;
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

function Professions() {
  const [lead, ...others] = homeProfessions;
  return <section id="professions" className={s.section} aria-labelledby="professions-title">
    <div className={s.container}>
      <div className={s.sectionHeading}>
        <div><h2 id="professions-title">Votre activité a ses règles.<br /><span>Votre IA aussi.</span></h2></div>
        <div><p>{homeAudiences.intro}</p><TextLink href="/secteurs/">Voir tous les secteurs</TextLink></div>
      </div>
      <p id="audience-professions" className={s.audienceLabel}>{homeAudiences.professions}</p>
      <div className={s.professions} role="group" aria-labelledby="audience-professions">
        <article className={s.professionLead}>
          <p className={s.professionTag}>Au cœur de notre activité</p>
          <h3>{lead.title}</h3>
          <p>{lead.text}</p>
          <a className={s.professionLeadLink} href={lead.href}>{lead.label}<span className={s.cardArrow}><ArrowUpRight size={19} aria-hidden="true" /></span></a>
          <a className={s.professionAside} href="/connecteur-mcp/">Relier vos logiciels de cabinet à l’IA<ArrowUpRight size={16} aria-hidden="true" /></a>
        </article>
        {others.map(item => <a key={item.href} className={s.profession} href={item.href}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <span className={s.offerLink}>{item.label}<span className={s.cardArrow}><ArrowUpRight size={19} aria-hidden="true" /></span></span>
        </a>)}
      </div>
      <div className={s.companies} role="group" aria-labelledby="audience-companies">
        <div className={s.companiesHead}><p id="audience-companies" className={s.audienceLabel}>{homeAudiences.companies}</p><p>{homeAudiences.companiesText}</p></div>
        <div className={s.companyGrid}>{homeSectorLinks.map(item => <a key={item.href} className={s.company} href={item.href}>
          <div><h3>{item.label}</h3><p>{item.text}</p></div>
          <span className={s.cardArrow}><ArrowUpRight size={18} aria-hidden="true" /></span>
        </a>)}</div>
      </div>
    </div>
  </section>;
}

function Journey() {
  return <section id="services" className={`${s.section} ${s.soft}`} aria-labelledby="services-title">
    <div className={s.container}>
      <div id="approche" className={s.sectionHeading}>
        <div><h2 id="services-title">Votre parcours IA.<br /><span>Un partenaire à chaque étape.</span></h2></div>
        <div><p>Cabinet ou entreprise, nos services IA suivent votre rythme. Nous restons à vos côtés à chaque étape.</p><TextLink href="/services/">Explorer tous nos services</TextLink></div>
      </div>
      <JourneyStairs />
    </div>
  </section>;
}

function Departments() {
  return <section id="agents" className={s.section} aria-labelledby="agents-title">
    <div className={s.container}>
      <div className={s.sectionHeading}>
        <div><h2 id="agents-title">Tous vos départements.<br /><span>Une seule plateforme.</span></h2></div>
        <div><p>Chaque service a ses logiciels et ses tâches répétitives. Nous y relions des agents IA sur mesure, puis nous les réunissons au même endroit.</p><TextLink href="/agent-ia/">Tous les usages par métier</TextLink></div>
      </div>
      <DepartmentHub departments={homeDepartments} difference={homeDifference} centralePath={centrale.path} />
      {/* Le schéma est une illustration : les liens vers les pages des départements vivent ici. */}
      <nav className={s.departmentLinks} aria-label="Agents IA par département">
        <span>Par département</span>
        <ul>{homeDepartments.map(d => <li key={d.id}><a href={d.href}>{d.short}</a></li>)}</ul>
      </nav>
      <p className={s.departmentsNote}>Un logiciel sans connexion prête à l’emploi ? <a href="/connecteur-mcp/">Nous créons le connecteur sur mesure</a>.</p>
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
      <div className={s.sectionHeading}><h2 id="cases-title">Ce que l’IA change,<br /><span>en cabinet comme en entreprise.</span></h2><div><p>Un cabinet comptable, un cabinet d’avocats, le service juridique d’une ETI : des projets concrets, avec leurs étapes.</p><TextLink href="/cas-clients/">Découvrir nos cas clients</TextLink></div></div>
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
      <div><h2 id="method-title">Vos exigences sont<br /><span>notre cahier des charges.</span></h2><p className={s.lead}>Notre façon de travailler tient en quatre principes, pour un cabinet comme pour une entreprise.</p>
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
      <div><h2 id="faq-title">Avant de<br /><span>faire le premier pas.</span></h2><p className={s.lead}>L’accompagnement, les données et le budget : quelques réponses pour vous situer.</p></div>
      <div className={s.faqList}>
        {[7, 12, 5, 8, 2].map(i => <FaqItem key={i} index={i} />)}
        <details className={s.moreFaq}><summary>D’autres questions sur l’IA en entreprise<Plus size={18} aria-hidden="true" /></summary>{[0, 1, 3, 4, 6, 9, 10, 11].map(i => <FaqItem key={i} index={i} />)}</details>
      </div>
    </div>
  </section>;
}

export default function HomePageClient() {
  return <main id="home-content" className={s.home}>
    <a href="#professions" className={s.skipLink}>Aller au contenu</a>
    <Hero /><Professions /><Journey /><Departments /><Principles /><CaseStudies /><FAQ /><PreAuditCTA id="pricing" />
  </main>;
}
