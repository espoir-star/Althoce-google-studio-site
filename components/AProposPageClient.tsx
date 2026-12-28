import Image from 'next/image';
import { ArrowDown, ArrowUpRight, MapPin, MonitorSmartphone } from 'lucide-react';
import { aboutFaqs } from '@/lib/cabinet-content';
import { founder } from '@/lib/organization';
import { FaqSection, PreAuditCTA } from './brand/Sections';
import TrustStrip from './brand/TrustStrip';
import JourneyStrip from './story/JourneyStrip';
import { LinkRows, Question, Section, SectionHeading, StoryHero, TwoTone } from './story/Story';
import st from './story/Story.module.css';
import { LinkedInIcon } from './ui/brand/SocialIcons';
import s from './AboutStory.module.css';

const demands = [
  { title: 'Utile.', text: 'La bonne solution répond à un vrai besoin. Parfois, elle est déjà dans vos outils.' },
  { title: 'Clair.', text: 'Un cap partagé, un périmètre défini. Vous savez où nous allons, et pourquoi.' },
  { title: 'Fiable.', text: 'Vos données, vos contraintes et votre cadre réglementaire guident le choix des outils.' },
  { title: 'Durable.', text: 'Prise en main, documentation et bilan à 30 jours accompagnent le déploiement. Le suivi dans la durée se construit avec vous.' },
];
const learning = [
  { title: 'Comprendre', text: 'Des repères simples.' },
  { title: 'Essayer', text: 'Vos situations réelles.' },
  { title: 'S’approprier', text: 'Des équipes autonomes.' },
];

// À propos : qui, pourquoi, comment, où. Règles : docs/plan-adn-pages-2026-12.md.
export default function AProposPageClient() {
  return <main className={st.story}>
    <StoryHero
      id="apropos-title" crumbs={[{ label: 'À propos' }]}
      title={<>Un cabinet IA.<br /><span className={st.accent}>Des personnes engagées.</span></>}
      lead="Althoce est un cabinet de conseil et d’intégration IA. Nous accompagnons les professions réglementées et les entreprises dont les données, les décisions et les processus demandent un cadre exigeant."
      photo={{ src: '/images/home/collaboration-bureau.webp', alt: 'Deux professionnels échangent sur un projet dans un bureau.', message: ['À Bordeaux,', 'et partout en France.'] }}
      cta="Faisons connaissance"
      secondary={<a className={st.secondary} href="#fondateur">Qui est derrière Althoce<ArrowDown size={17} aria-hidden="true" /></a>}
    ><TrustStrip className={`${st.container} ${s.trust}`} inset tools={false} /></StoryHero>

    <Section id="fondateur" titleId="fondateur-title" className={st.soft}>
      <div className={s.founder}>
        <div className={s.portrait}><Image src={founder.photo} alt={`${founder.name}, fondateur d’Althoce.`} fill sizes="(max-width: 900px) calc(100vw - 42px), 440px" /></div>
        <div>
          <Question>Qui est derrière Althoce ?</Question>
          <h2 id="fondateur-title"><TwoTone text={`${founder.name}.|À l’origine d’Althoce.`} /></h2>
          <p className={st.lead}>Althoce a été fondé par {founder.name}, formé en data et en machine learning, avec une équipe d’ingénieurs IA passionnés, prêts à vous accompagner au quotidien.</p>
          <a className={st.textLink} href={founder.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${founder.name} sur LinkedIn (nouvel onglet)`}><LinkedInIcon size={18} />Le profil LinkedIn de {founder.name}<ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </Section>

    <Section titleId="equipes-title">
      <div className={s.conviction}>
        <div>
          <Question>Qu’est-ce qui nous anime ?</Question>
          <h2 id="equipes-title"><TwoTone text="Faire de vos équipes|le moteur de la transformation." /></h2>
          <p className={st.lead}>L’IA prend sa place quand chacun sait s’en servir avec discernement. Nos formations relient les usages métier à la confidentialité, à la vérification des réponses et à la responsabilité de chacun.</p>
          <ol className={s.learning} aria-label="La progression des équipes">{learning.map((item, i) => <li key={item.title}><span className={s.number} aria-hidden="true">{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol>
          <a className={st.textLink} href="/services/formation-ia/">Découvrir nos formations IA<ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <div className={s.workshop}><Image src="/images/home/atelier-equipes.webp" alt="Quatre collègues apprennent ensemble autour d’un ordinateur et d’un carnet dans un bureau." fill sizes="(max-width: 900px) calc(100vw - 42px), 50vw" /></div>
      </div>
    </Section>

    <Section titleId="engagements-title" className={st.soft}>
      <SectionHeading id="engagements-title" question="Et nos exigences ?" title="Ce qui guide|nos choix."><p>Quatre exigences. À chaque projet.</p></SectionHeading>
      <ul className={s.demands}>{demands.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
    </Section>

    <section className={st.section} aria-labelledby="methode-title">
      <div className={st.container}>
        <SectionHeading id="methode-title" question="Comment travaillons-nous ?" title="De la première question|aux habitudes qui restent."><p>Un même fil conducteur, du début à la suite. Vous commencez là où vous en êtes.</p></SectionHeading>
      </div>
      <div className={s.path}><JourneyStrip path="/a-propos/" /></div>
      <div className={`${st.container} ${s.next}`}>
        <a className={st.textLink} href="/services/">Découvrir nos accompagnements<ArrowUpRight size={18} aria-hidden="true" /></a>
        <a className={st.textLink} href="/cas-clients/">Voir nos cas clients<ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
    </section>

    <Section titleId="ancrage-title" className={st.soft}>
      <div className={s.territory}>
        <div>
          <Question>Où nous trouver ?</Question>
          <h2 id="ancrage-title"><TwoTone text="Bordelais d’origine.|À vos côtés, partout en France." /></h2>
          <p className={st.lead}>Notre point d’ancrage est à Bordeaux. Nous accompagnons vos équipes sur l’ensemble du territoire français.</p>
          <ul className={s.presence}>
            <li><MonitorSmartphone size={20} strokeWidth={1.75} aria-hidden="true" />À distance, au quotidien.</li>
            <li><MapPin size={20} strokeWidth={1.75} aria-hidden="true" />Sur place, selon vos besoins.</li>
          </ul>
        </div>
        <div>
          <LinkRows single items={[
            { title: 'Découvrir notre présence en France', text: 'Les villes où nous accompagnons les équipes.', href: '/agences/' },
            { title: 'Notre ancrage à Bordeaux', text: 'Le cabinet, là où il est né.', href: '/agence-ia-bordeaux/' },
          ]} />
          <div className={s.recognition}>
            <Image src="/logos/Althoce-Activateur-francenum.png" alt="Althoce, Activateur France Num" width={66} height={60} />
            <div><p>Engagés dans la transformation numérique des entreprises.</p><a href="https://www.francenum.gouv.fr/activateurs/althoce-conseil" target="_blank" rel="noopener noreferrer">Activateur France Num<ArrowUpRight size={16} aria-hidden="true" /><span className={st.srOnly}> (nouvel onglet)</span></a></div>
          </div>
        </div>
      </div>
    </Section>

    <FaqSection id="faq-cabinet" description="Le cabinet, les personnes et la suite." items={aboutFaqs}
      heading={<><Question>Encore une question ?</Question><h2 id="faq-cabinet-title"><TwoTone text="Quelques repères|sur Althoce." /></h2></>} />
    <PreAuditCTA />
  </main>;
}
