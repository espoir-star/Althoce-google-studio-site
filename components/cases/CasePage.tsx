import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PreAuditCTA } from '@/components/brand/Sections';
import CaseResults from '@/components/story/CaseResults';
import Demo from '@/components/story/Demo';
import JourneyStrip from '@/components/story/JourneyStrip';
import Scene from '@/components/story/Scene';
import { LinkRows, Question, Section, SectionHeading, StoryHero, TwoTone } from '@/components/story/Story';
import { caseFamilies, casePages } from '@/lib/case-pages';
import { caseDetails, caseStories, type CaseStory } from '@/lib/cases-content';
import { withAccent } from '@/lib/sector-pages';
import { nb } from '@/lib/typo';
import st from '../story/Story.module.css';
import BeforeAfter from './BeforeAfter';
import s from './Cases.module.css';

// Cas clients : le point de départ, ce qui a été mis en place, le déroulé, l’avant et l’après, puis la suite pour le lecteur.
// Textes et chiffres : lib/cases-content.ts ; mise en scène : lib/case-pages.ts ; règles : docs/plan-adn-pages-2026-12.md.

const bySlug = (slug: string) => caseStories.find(story => story.slug === slug)!;
const photoOf = (story: CaseStory) => ({ src: `/images/services/${caseDetails[story.metier].image}.webp`, alt: `${caseDetails[story.metier].alt}.` });

/** Une photo, un titre, un chiffre : le reste se lit sur la page du projet. */
function CaseCards({ slugs, level = 3, wide = false }: { slugs: string[]; level?: 3 | 4; wide?: boolean }) {
  const Title = `h${level}` as const;
  return <ul className={`${s.cards} ${wide ? s.cardsTwo : ''}`}>{slugs.map(bySlug).map(story => {
    const photo = photoOf(story), key = caseDetails[story.metier].highlights[0];
    return <li key={story.slug}><a href={`/cas-clients/${story.slug}/`} className={s.card}>
      <span className={s.cardPhoto}><Image src={photo.src} alt={photo.alt} fill sizes={wide ? '(max-width: 700px) calc(100vw - 42px), 50vw' : '(max-width: 700px) calc(100vw - 42px), (max-width: 1100px) 46vw, 30vw'} /></span>
      <span className={s.cardName}>{story.name}</span>
      <Title>{nb(story.title)}</Title>
      <span className={s.cardResult}><strong>{nb(key.value)}</strong><span>{nb(key.label)}</span><span className={st.arrow}><ArrowUpRight size={17} aria-hidden="true" /></span></span>
    </a></li>;
  })}</ul>;
}

export function CaseSchema({ story: d }: { story?: CaseStory }) {
  const url = `https://althoce.com/cas-clients/${d ? `${d.slug}/` : ''}`;
  const crumbs = [{ name: 'Accueil', url: 'https://althoce.com/' }, { name: 'Cas clients', url: 'https://althoce.com/cas-clients/' }, ...(d ? [{ name: d.name, url }] : [])];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      d
        ? { '@type': 'Article', headline: d.title, description: d.challenge, url, mainEntityOfPage: url, author: { '@type': 'Organization', name: 'Althoce', url: 'https://althoce.com/' } }
        : { '@type': 'CollectionPage', name: 'Cas clients Althoce', url, mainEntity: { '@type': 'ItemList', itemListElement: caseStories.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: `https://althoce.com/cas-clients/${x.slug}/` })) } },
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: x.url })) },
    ],
  }) }} />;
}

export default function CasePage({ story: d }: { story: CaseStory }) {
  const page = casePages[d.slug], detail = caseDetails[d.metier];
  return <main className={st.story}>
    <StoryHero
      id="cas-title" crumbs={[{ label: 'Cas clients', href: '/cas-clients/' }, { label: d.name }]} audience={d.sector}
      title={<TwoTone text={withAccent(d.title, page.accent)} />} lead={d.context}
      photo={{ ...photoOf(d), ...page.photo }} cta="Parlons de votre projet"
      secondary={<a className={st.secondary} href="#resultats">Voir l’avant et l’après<ArrowDown size={17} aria-hidden="true" /></a>}
    >
      <div className={`${st.container} ${s.keys}`}>
        <p>{nb(detail.period)}</p>
        <ul>{detail.highlights.map(item => <li key={item.label}><strong>{nb(item.value)}</strong><span>{nb(item.label)}</span></li>)}</ul>
      </div>
    </StoryHero>

    <Section id="terrain" titleId="terrain-title" className={st.soft}>
      <div className={s.start}>
        <div>
          <Question>Quel était le point de départ ?</Question>
          <h2 id="terrain-title"><TwoTone text={page.start.title} /></h2>
          <p className={st.lead}>{nb(d.challenge)}</p>
        </div>
        <div className={s.figure}>
          <p>Avant le projet</p>
          <p><strong>{nb(page.start.value)}</strong>{nb(page.start.label)}</p>
          <p>Dossier anonymisé.</p>
        </div>
      </div>
    </Section>

    <Section titleId="solution-title">
      <SectionHeading id="solution-title" question="Qu’avons-nous mis en place ?" title={page.made.title}><p>{nb(d.solution)}</p></SectionHeading>
      <Demo moments={page.made.moments}><Scene blocks={page.made.blocks} /></Demo>
      <p className={s.note}>Illustration du principe, sans donnée du client.</p>
    </Section>

    <Section titleId="deroule-title" className={st.soft}>
      <SectionHeading id="deroule-title" question="Comment le projet s’est-il déroulé ?" title="Avec l’équipe,|du premier jour à la prise en main." />
      <ol className={s.steps}>{d.steps.map((text, i) => <li key={text}>
        <span className={s.number} aria-hidden="true">{i + 1}</span>
        <h3>{['Comprendre', 'Construire', 'Transmettre'][i]}</h3>
        <p>{nb(text)}</p>
      </li>)}</ol>
    </Section>

    <Section id="resultats" titleId="resultats-title">
      <SectionHeading id="resultats-title" question="Qu’est-ce qui a changé ?" title="L’avant et l’après,|en chiffres."><p>{nb(detail.takeaway)}</p></SectionHeading>
      <BeforeAfter detail={detail} bars={page.bars} learning={d.learning} />
      <p className={s.note}>Résultats observés dans le contexte de cette mission, sur le périmètre et la période présentés.</p>
    </Section>

    <Section titleId="suite-title" className={st.soft}>
      <SectionHeading id="suite-title" question="Et chez vous ?" title="Un besoin proche ?|Partez de votre métier."><p>Votre solution se construit à partir de vos outils et de vos habitudes, pas d’un projet recopié.</p></SectionHeading>
      <LinkRows items={[
        ...page.links,
        { title: 'Diagnostic IA', text: 'Repérer vos usages utiles et vos données sensibles avant de choisir les outils.', href: '/services/audit-ia/' },
        { title: 'Formations IA', text: 'Donner à votre équipe les bons réflexes, avant ou pendant le projet.', href: '/services/formation-ia/' },
      ]} />
    </Section>

    <Section titleId="autres-title">
      <SectionHeading id="autres-title" question="D’autres projets ?" title="D’autres contextes.|La même écoute."><a className={st.textLink} href="/cas-clients/">Tous les cas clients<ArrowUpRight size={18} aria-hidden="true" /></a></SectionHeading>
      <CaseCards slugs={page.next} />
    </Section>

    <PreAuditCTA />
  </main>;
}

export function CasesHub() {
  return <main className={st.story}>
    <StoryHero
      id="cas-title" crumbs={[{ label: 'Cas clients' }]}
      title={<>Des équipes.<br />Des défis concrets.<br /><span className={st.accent}>Une IA à leur mesure.</span></>}
      lead="Cabinets et entreprises : découvrez comment leurs contraintes métier ont guidé la conception d’agents IA et d’automatisations sur mesure."
      photo={{ src: '/images/services/cas-equipe.webp', alt: 'Une dirigeante et deux collègues échangent autour d’un bilan de travail.', message: ['Tout commence', 'par une conversation.'] }}
      cta="Parlons de votre projet"
      secondary={<a className={st.secondary} href="#dossiers">Voir les projets<ArrowDown size={17} aria-hidden="true" /></a>}
    ><div className={s.heroEnd} /></StoryHero>

    <Section id="dossiers" titleId="cabinets-title" className={st.soft}>
      <SectionHeading id="cabinets-title" question="Dans un cabinet ?" title="Plus de temps|pour l’expertise."><p>Des missions anonymisées, des résultats observés dans leur contexte et les équipes qui les rendent possibles.</p></SectionHeading>
      <CaseResults metier="finance" />
      <div className={s.more}><CaseCards slugs={caseFamilies.cabinets} wide /></div>
    </Section>

    <Section titleId="entreprises-title">
      <SectionHeading id="entreprises-title" question="Dans une entreprise ?" title="À chaque entreprise,|son point de départ."><p>Contrats, achats, commandes, prospection, support ou contenus : le projet part du poste qui déborde.</p></SectionHeading>
      <CaseCards slugs={caseFamilies.entreprises} />
    </Section>

    <section className={`${st.section} ${st.soft}`} aria-labelledby="parcours-title">
      <div className={st.container}>
        <SectionHeading id="parcours-title" question="Et si votre projet ne ressemble à aucun autre ?" title="Votre contexte ne rentre|pas dans une case."><p>Ces usages ouvrent la discussion. Votre solution se construit à partir de vos outils, de vos habitudes et de ce que vous souhaitez changer.</p></SectionHeading>
      </div>
      <div className={s.path}><JourneyStrip path="/cas-clients/" /></div>
    </section>

    <PreAuditCTA />
  </main>;
}
