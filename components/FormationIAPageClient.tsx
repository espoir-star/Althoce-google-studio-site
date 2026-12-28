import { ArrowDown } from 'lucide-react';
import { formationFaq, type PracticalItem } from '@/lib/formations';
import { FaqSection, PreAuditCTA } from './brand/Sections';
import CourseTable from './formation/CourseTable';
import FormationCompare from './formation/FormationCompare';
import Funding from './formation/Funding';
import { Practical } from './formation/SessionInfo';
import { HubScene } from './formation/TrainingScenes';
import { TrainingCityLinks } from './formation-cities/FormationCityPage';
import Demo from './story/Demo';
import JourneyStrip from './story/JourneyStrip';
import { Question, Section, SectionHeading, StoryHero, TwoTone } from './story/Story';
import ToolCards from './story/ToolCards';
import st from './story/Story.module.css';

const practical: PracticalItem[] = [
  { icon: 'duree', title: 'Durée', text: 'Formations métier : à partir d’une journée de 7 heures, davantage si vos cas d’usage le demandent.' },
  { icon: 'groupe', title: 'Petits groupes', text: '12 participants maximum par groupe, pour accompagner chacun. Jusqu’à 5 décideurs pour Dirigeant & Associés.' },
  { icon: 'lieu', title: 'Lieu', text: 'En présentiel ou en visioconférence. Le coaching Solo est individuel, en visio.' },
  { icon: 'accessibilite', title: 'Accessibilité', text: 'Nous préparons les modalités et les besoins d’aménagement avec vous.' },
];

/** Page Formation IA : quel parcours, en équipe ou sur mesure, à quoi cela ressemble, sur quel outil, à quelles conditions. */
export default function FormationIAPageClient() {
  return <main className={st.story}>
    <StoryHero
      id="formation-title" crumbs={[{ label: 'Formation IA' }]}
      title={<>La formation IA. <span className={st.accent}>Une compétence qui se partage.</span></>}
      lead="Professions réglementées et entreprises exigeantes sur leurs données : vos équipes apprennent à utiliser l’IA sur des situations de leur métier, avec vos règles. En équipe, entre décideurs ou en individuel."
      photo={{ src: '/images/services/formation.webp', alt: 'Une formatrice accompagne une petite équipe pendant un atelier dans un bureau.', message: ['Vos cas. Vos outils.', 'Vos règles.'] }}
      cta="Parlons de votre formation"
      secondary={<a className={st.secondary} href="#formations">Choisir votre parcours<ArrowDown size={17} aria-hidden="true" /></a>}
    ><JourneyStrip path="/services/formation-ia/" /></StoryHero>

    <Section id="formations" titleId="formations-title">
      <SectionHeading id="formations-title" question="Quel parcours pour vous ?" title="Un point de départ|pour chacun."><p>En équipe ou en individuel : choisissez le parcours adapté à votre rôle et à votre pratique.</p></SectionHeading>
      <CourseTable />
    </Section>

    <FormationCompare question="Et pour une équipe ?" className={st.soft} />

    <Section id="exemple" titleId="exemple-title">
      <SectionHeading id="exemple-title" question="À quoi cela ressemble ?" title="Votre métier.|Au cœur des exercices."><p>Un document à synthétiser, un assistant à configurer, une information à vérifier : chaque parcours part de situations de travail, jamais d’une démonstration générale.</p></SectionHeading>
      <Demo moments={['Avant : nous vérifions le niveau et les attentes.', 'Pendant : vous essayez, comparez et améliorez.', 'Après : un point à J+30, ou à J+15 pour le Solo.']}><HubScene /></Demo>
    </Section>

    <Section id="formations-outils" titleId="outils-title" className={st.soft}>
      <SectionHeading id="outils-title" question="Vous avez déjà un outil ?" title="Votre outil.|Votre niveau."><p>Votre équipe utilise déjà Claude, ChatGPT, Mistral ou Copilot ? Quatre parcours dédiés, de la prise en main à la construction d’agents.</p></SectionHeading>
      <ToolCards training />
    </Section>

    <Section id="modalites" titleId="modalites-title">
      <SectionHeading id="modalites-title" question="À quelles conditions ?" title="Préparée pour vous.|Accessible à votre équipe."><p>Durée, groupe, lieu et financement : l’essentiel avant de choisir.</p></SectionHeading>
      <Practical items={practical} />
      <Funding />
    </Section>

    <TrainingCityLinks className={st.soft} />

    <FaqSection
      id="faq-formations" description="Niveau, outils et organisation : les repères utiles." items={formationFaq}
      heading={<><Question>Encore une question ?</Question><h2 id="faq-formations-title"><TwoTone text="Avant|de vous lancer." /></h2></>}
    />
    <PreAuditCTA title="Et si votre équipe passait à la pratique ?" description="Parlons de vos usages et du niveau de vos équipes lors d’un premier échange de 30 minutes offert." />
  </main>;
}
