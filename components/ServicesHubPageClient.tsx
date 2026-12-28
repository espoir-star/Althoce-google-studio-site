import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { homeJourney } from '@/lib/home-content';
import { hubExpertises, hubFaq, hubMission, hubSteps, hubTeam } from '@/lib/services-content';
import { FaqSection } from './brand/Sections';
import TrustStrip from './brand/TrustStrip';
import JourneyScene, { type JourneySceneId } from './home/JourneyScenes';
import { LinkRows, Question, Section, SectionHeading, StoryHero, TwoTone } from './story/Story';
import st from './story/Story.module.css';
import h from './services/ServicesHub.module.css';

// Page Services : le parcours de l’accueil déroulé en grand, puis les expertises, le déroulé d’une mission et les équipes.
// Textes : lib/services-content.ts ; règles : docs/plan-adn-pages-2026-12.md.
export default function ServicesHubPageClient() {
  return <main className={st.story}>
    <StoryHero
      id="services-title" crumbs={[{ label: 'Services' }]}
      title={<>Vos projets IA.<br /><span className={st.accent}>Un cap, une équipe,<br />du concret.</span></>}
      lead="Conseil, formations et intégration IA pour les professions réglementées et les entreprises à fortes exigences. Nous partons de vos outils, de vos données et de vos responsabilités pour construire le bon accompagnement."
      photo={{ src: '/images/home/equipe-cabinet.webp', alt: 'Quatre collègues échangent autour d’une table, dans un bureau lumineux.', message: ['Votre besoin', 'donne la direction.'] }}
      cta="Parlons de votre projet" secondary={<a className={st.secondary} href="#orientation">Trouver mon point de départ<ArrowRight size={17} aria-hidden="true" /></a>}
    ><TrustStrip className={`${st.container} ${h.trust}`} inset /></StoryHero>

    <Section id="orientation" titleId="offers-title" className={st.soft}>
      <SectionHeading id="offers-title" question="Par où commencer ?" title="Le bon accompagnement. Au bon moment."><p>Quatre étapes, à votre rythme. Cabinet ou entreprise, vous commencez là où vous en êtes.</p></SectionHeading>
      <ol className={h.steps}>{homeJourney.steps.map((step, i) => {
        const copy = hubSteps[i];
        return <li key={step.id} id={step.id === 'centraliser' ? 'decouvrir-la-centrale' : undefined} className={h.step}>
          <span className={h.number} aria-hidden="true">{i + 1}</span>
          <div className={h.panel}>
            <div className={h.copy}>
              <p className={h.verb}>{step.verb}</p>
              <h3>{step.title}</h3>
              <p>{copy.text}</p>
              <p className={h.receive}><Check size={18} strokeWidth={2.25} aria-hidden="true" />{copy.receive}</p>
              <a className={`${st.outline} ${h.action}`} href={step.href}>{step.label}<ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <JourneyScene step={step.id as JourneySceneId} />
          </div>
        </li>;
      })}</ol>
    </Section>

    <Section titleId="expertises-title">
      <SectionHeading id="expertises-title" question="Une solution précise en tête ?" title="Nos expertises,|pour vos projets sur mesure."><p>La forme de la solution vient après le besoin. Ces expertises servent l’étape « Automatiser ».</p></SectionHeading>
      <LinkRows items={hubExpertises} />
    </Section>

    <Section titleId="method-title" className={st.soft}>
      <SectionHeading id="method-title" question="Comment se passe une mission ?" title="Du premier échange|à l’usage quotidien."><p>Votre métier, vos obligations et vos équipes guident le projet. Les accès, les validations et les critères de réussite sont définis avant de construire.</p></SectionHeading>
      <ol className={`${st.columns} ${st.columnsFour}`}>{hubMission.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol>
    </Section>

    <Section titleId="formation-title">
      <div className={st.split}>
        <div className={h.team}><Image src="/images/services/formation.webp" alt="Une formatrice accompagne trois collègues autour de leurs ordinateurs." fill sizes="(max-width: 900px) calc(100vw - 42px), 44vw" /></div>
        <div>
          <Question>Et vos équipes ?</Question>
          <h2 id="formation-title"><TwoTone text="La technologie compte.|Ceux qui l’utilisent, encore plus." /></h2>
          <p className={st.lead}>Nous transmettons autant que nous construisons. Formation, prise en main et suivi donnent à votre équipe les moyens d’avancer en confiance.</p>
          <div className={h.teamLinks}><LinkRows single items={hubTeam} /></div>
        </div>
      </div>
    </Section>

    <FaqSection id="faq-services" className={st.soft} description="Quelques réponses avant notre premier échange." items={hubFaq} showContactLink={false}
      heading={<><Question>Encore une question ?</Question><h2 id="faq-services-title"><TwoTone text="Trouvons|le bon point de départ." /></h2></>} />
  </main>;
}
