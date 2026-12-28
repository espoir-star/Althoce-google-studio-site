import { ArrowDown, ArrowUpRight, Calculator } from 'lucide-react';
import { metierFamilies, metierHubDemo, metierPages } from '@/lib/metier-pages';
import { metierHubFaq, metierStories } from '@/lib/metiers-content';
import { professionalMetierNavigation, sectorNavigation } from '@/lib/solutions-navigation';
import { dots, nb } from '@/lib/typo';
import { FaqSection, PreAuditCTA } from './brand/Sections';
import CaseResults from './story/CaseResults';
import CentraleStory from './story/CentraleStory';
import Demo from './story/Demo';
import JourneyStrip from './story/JourneyStrip';
import Scene from './story/Scene';
import { InlineLinks, Question, Section, SectionHeading, StoryHero, TwoTone } from './story/Story';
import st from './story/Story.module.css';
import s from './metiers/Metiers.module.css';

const accountant = professionalMetierNavigation[0];
/** Les dix métiers. L’expert-comptable a sa page parmi les secteurs, il est rangé ici avec les fonctions de gestion. */
const metierLink = (slug: string) => {
  if (slug === 'comptabilite') return { icon: Calculator, title: accountant.label, text: accountant.description, href: accountant.href };
  const { dossier } = metierStories.find(item => item.slug === slug)!;
  return { icon: metierPages[slug].icon, title: dossier.label, text: dossier.focus, href: `/agent-ia/${slug}/` };
};

// Page « Usages IA par métier ». Mise en scène : lib/metier-pages.ts ; règles : docs/plan-adn-pages-2026-12.md.
export default function AgentIAHubPageClient() {
  return <main className={st.story}>
    <StoryHero
      id="metiers-hub-title" crumbs={[{ label: 'Usages IA par métier' }]}
      title={<>Des agents IA <span className={st.accent}>pour le travail qui se répète.</span></>}
      lead="Préparer une relance, comparer des devis, retrouver une pièce : Althoce crée des agents sur mesure dans vos outils et forme les équipes qui les utilisent."
      photo={{ src: '/images/services/metiers-collaboration.webp', alt: 'Des collègues échangent autour de leurs documents au bureau.', message: ['Votre quotidien,', 'comme point de départ.'] }}
      cta="Parlons de votre projet"
      secondary={<a className={st.secondary} href="#metiers">Trouver les usages de mon équipe<ArrowDown size={17} aria-hidden="true" /></a>}
    ><JourneyStrip step="automatiser" path="/agent-ia/" /></StoryHero>

    <Section id="metiers" titleId="metiers-title">
      <SectionHeading id="metiers-title" question="Que fait votre équipe ?" title="Quels usages|pour votre métier ?"><p>Dix métiers, des tâches précises. Chaque page montre un agent au travail et ce que votre équipe valide.</p></SectionHeading>
      {metierFamilies.map(family => <div key={family.label} className={s.family}>
        <p className={s.familyLabel}>{family.label}</p>
        <ul>{family.slugs.map(metierLink).map(({ icon: Icon, title, text, href }) => <li key={href}><a href={href}>
          <span className={st.rowIcon}><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
          <div><h3>{title}</h3><p>{dots(text)}</p></div>
          <span className={st.arrow}><ArrowUpRight size={17} aria-hidden="true" /></span>
        </a></li>)}</ul>
      </div>)}
      <InlineLinks name="Usages IA par secteur" label={<a href="/secteurs/">Et par secteur</a>} items={sectorNavigation.map(item => ({ title: item.label, href: item.href }))} />
    </Section>

    <Section id="exemple" titleId="exemple-title" className={st.soft}>
      <SectionHeading id="exemple-title" question="À quoi cela ressemble ?" title="Le travail est préparé.|Votre équipe décide."><p>Un agent par tâche, relié à vos outils. Rien ne part sans la validation que vous avez choisie.</p></SectionHeading>
      <Demo moments={metierHubDemo.moments}><Scene blocks={metierHubDemo.blocks} /></Demo>
    </Section>

    <Section id="agents" titleId="agents-title">
      <SectionHeading id="agents-title" question="Par quoi commencer ?" title="Un premier usage utile,|puis la suite."><p>Nous commençons par une tâche prioritaire. D’autres usages s’ajoutent ensuite, quand votre équipe est prête.</p></SectionHeading>
      <ol className={st.columns}>
        <li><h3>Choisir la tâche</h3><p>Nous regardons ce qui prend du temps, les outils utilisés et le résultat attendu par votre équipe.</p></li>
        <li><h3>Construire et tester</h3><p>L’agent est adapté à vos documents et à vos règles. Votre équipe l’essaie avant sa mise en service.</p></li>
        <li><h3>Former et accompagner</h3><p>Nous transmettons la méthode d’utilisation et organisons le suivi pour ajuster l’agent aux retours du quotidien.</p></li>
      </ol>
    </Section>

    <Section titleId="case-title" className={st.soft}>
      <SectionHeading id="case-title" question="Et chez un client ?" title="Un projet réel,|avant et après."><a className={st.textLink} href="/cas-clients/">Voir tous nos cas clients<ArrowUpRight size={18} aria-hidden="true" /></a></SectionHeading>
      <CaseResults metier="operations" />
    </Section>

    <CentraleStory context="agents" question="Et pour réunir vos agents ?" />

    <FaqSection
      id="faq" className={st.soft} description="Le fonctionnement et l’accompagnement Althoce." items={metierHubFaq} showContactLink={false}
      heading={<><Question>Encore une question ?</Question><h2 id="faq-title"><TwoTone text="Avant de choisir|votre premier agent." /></h2></>}
    />
    <PreAuditCTA id="footer-pre-audit" title={nb('Quelle tâche aimeriez-vous déléguer à un agent ?')} description="Partons d’un exemple de votre quotidien. Nous vous aiderons à voir ce qui peut être simplifié et comment commencer." />
  </main>;
}
