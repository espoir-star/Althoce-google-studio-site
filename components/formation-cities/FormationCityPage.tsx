import type { Metadata } from 'next';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Footer from '@/components/Footer';
import { FaqSection, PreAuditCTA } from '@/components/brand/Sections';
import CourseTable from '@/components/formation/CourseTable';
import Funding from '@/components/formation/Funding';
import { Facts } from '@/components/formation/SessionInfo';
import { CityExercise } from '@/components/formation/TrainingScenes';
import Demo from '@/components/story/Demo';
import { InlineLinks, Question, Section, SectionHeading, StoryHero, TwoTone } from '@/components/story/Story';
import { cityLocation } from '@/lib/cities-content';
import { formationCards } from '@/lib/formation-catalogue';
import { formationCities, trainingDescription, trainingFaq, type LocalTraining } from '@/lib/formation-cities';
import { toolTrainings, toolTrainingUrl } from '@/lib/formations-outils';
import st from '@/components/story/Story.module.css';
import s from '@/components/formation/Training.module.css';

const find = (slug: string) => formationCities.find(x => x.city.slug === slug)!;

export function trainingMetadata(slug: string): Metadata {
  const d = find(slug), title = `Formation IA ${cityLocation(d.city)} : équipes et dirigeants`, description = trainingDescription(d), url = `https://althoce.com/formation-ia-${slug}/`;
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, images: [{ url: `/images/cities/${slug}.webp`, alt: d.city.landmark }] },
    twitter: { card: 'summary_large_image', title, description, images: [`/images/cities/${slug}.webp`] },
  };
}

/** Page Formation IA : les dix-neuf villes. */
export function TrainingCityLinks({ className }: { className?: string }) {
  return <Section titleId="formation-villes-title" className={className}>
    <SectionHeading id="formation-villes-title" question="Et près de chez vous ?" title="Former vos équipes,|partout en France."><p>Des ateliers sur site ou à distance, selon les modalités convenues avec votre entreprise.</p></SectionHeading>
    <nav className={s.cities} aria-label="Formations IA par ville">{formationCities.map(d => <a key={d.city.slug} href={`/formation-ia-${d.city.slug}/`}>{d.city.name}<ArrowUpRight size={15} aria-hidden="true" /></a>)}</nav>
  </Section>;
}

function Schema({ d }: { d: LocalTraining }) {
  const url = `https://althoce.com/formation-ia-${d.city.slug}/`;
  const graph = [
    { '@type': 'Service', name: `Formation IA ${cityLocation(d.city)}`, url, description: trainingDescription(d), provider: { '@type': 'Organization', name: 'Althoce', '@id': 'https://althoce.com/#organization' }, areaServed: { '@type': 'City', name: d.city.name } },
    { '@type': 'BreadcrumbList', itemListElement: [['Accueil', 'https://althoce.com/'], ['Formations IA', 'https://althoce.com/services/formation-ia/'], [d.city.name, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
    { '@type': 'ItemList', name: `Parcours de formation IA ${cityLocation(d.city)}`, itemListElement: formationCards.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: `https://althoce.com/services/formation-ia/${p.slug}/` })) },
    { '@type': 'FAQPage', mainEntity: trainingFaq(d).map(x => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />;
}

const uses = (d: LocalTraining) => d.sector === 'finance' ? '/agent-ia/operations/' : d.sector === 'marketing-communication' ? '/agent-ia/marketing/' : `/secteurs/${d.sector}/`;

/** Page de formation d’une ville : ce qui lui est propre (repère, exercice, villes voisines) porte la page. */
export default function FormationCityPage({ slug }: { slug: string }) {
  const d = find(slug), place = cityLocation(d.city);
  const facts = [
    { label: 'Où', value: `${d.city.region}. Sur site ou en visio.` },
    { label: 'Durée', value: 'Formations métier : à partir d’une journée de 7 heures' },
    { label: 'Petits groupes', value: '12 personnes maximum par groupe, pour accompagner chacun' },
    { label: 'Suivi', value: 'Équipes et dirigeants à J+30 · Solo à J+15' },
  ];
  return <><Schema d={d} /><main className={st.story}>
    <StoryHero
      id="formation-title" crumbs={[{ label: 'Formations IA', href: '/services/formation-ia/' }, { label: d.city.name }]}
      title={<>Formation IA {place}. <span className={st.accent}>Sur mesure pour vos collaborateurs.</span></>}
      lead={`Professions réglementées et entreprises à fortes exigences : formez vos équipes à l’IA ${place}. Des parcours pour les équipes, les dirigeants et les indépendants, adaptés à vos outils et aux données que vous pouvez utiliser.`}
      photo={{ src: `/images/cities/${slug}.webp`, alt: `${d.city.landmark}, ${d.city.name}.`, message: [d.city.landmark, `Vos équipes se forment ${place}.`] }}
      cta="Parlons de votre formation"
      secondary={<a className={st.secondary} href="#parcours">Trouver votre parcours<ArrowDown size={17} aria-hidden="true" /></a>}
    ><Facts items={facts} /></StoryHero>

    <Section titleId="quotidien-title">
      <SectionHeading id="quotidien-title" question={`Pourquoi se former ${place} ?`} title="Votre quotidien.|Le fil conducteur de la formation."><p>{d.intro}</p></SectionHeading>
      <ul className={st.columns}>
        <li><h3>Avant</h3><p>Nous échangeons sur les participants, leur niveau et leurs tâches.</p></li>
        <li><h3>Pendant</h3><p>Vos équipes pratiquent en petits groupes, sur des documents autorisés, anonymisés ou fictifs.</p></li>
        <li><h3>Après</h3><p>Un point de suivi revient sur les usages et les difficultés rencontrées.</p></li>
      </ul>
    </Section>

    <Section id="exemple" titleId="exercice-title" className={st.soft}>
      <SectionHeading id="exercice-title" question="À quoi ressemble un exercice ?" title="Un exercice qui ressemble|à votre travail."><p>{`${d.audience} : voici un point de départ à adapter aux participants.`}</p></SectionHeading>
      <Demo caption={{ kicker: 'En atelier', title: d.exercise }} moments={['Vous réunissez des documents autorisés.', 'L’IA prépare, vos équipes vérifient.', `Vous repartez avec ${d.deliverable.charAt(0).toLowerCase()}${d.deliverable.slice(1)}`]}><CityExercise scene={d.scene} /></Demo>
      <a className={st.textLink} href={uses(d)}>Explorer les usages liés à cet exercice<ArrowUpRight size={18} aria-hidden="true" /></a>
    </Section>

    <Section id="parcours" titleId="parcours-title">
      <SectionHeading id="parcours-title" question="Quel parcours pour vous ?" title="Le bon parcours,|au bon moment."><p>Pour vos équipes, vos décisions de dirigeant ou votre activité indépendante : choisissez le programme adapté à votre rôle et à vos priorités.</p></SectionHeading>
      <CourseTable />
      <InlineLinks name="Formations par outil" label={<span>Par outil</span>} items={toolTrainings.map(t => ({ title: t.title, href: toolTrainingUrl(t.slug) }))} />
    </Section>

    <Section titleId="conditions-title" className={st.soft}>
      <SectionHeading id="conditions-title" question="À quelles conditions ?" title="Préparer aussi|les conditions de réussite."><p>Disponibilités, équipement, besoins d’accessibilité et financement : nous les abordons avant la formation.</p></SectionHeading>
      <Funding />
    </Section>

    <FaqSection
      id="faq-formation-locale" description="Les réponses pour organiser la session avec votre équipe." items={trainingFaq(d)} showContactLink={false}
      heading={<><Question>Encore une question ?</Question><h2 id="faq-formation-locale-title"><TwoTone text={`Votre formation IA|${place}.`} /></h2></>}
    />
    <Section titleId="autour-title" className={st.soft}>
      <h2 id="autour-title">Et autour de {d.city.name} ?</h2>
      <nav className={s.cities} aria-label="Autres villes de formation">{d.city.near.map(near => <a key={near} href={`/formation-ia-${near}/`}>{find(near).city.name}<ArrowUpRight size={15} aria-hidden="true" /></a>)}</nav>
      <a className={st.textLink} href={`/agence-ia-${slug}/`}>L’accompagnement Althoce {place}<ArrowUpRight size={18} aria-hidden="true" /></a>
    </Section>

    <PreAuditCTA title="Faisons le point sur votre équipe." description="En 30 minutes, parlons des participants, de leurs usages et du parcours adapté. Ce premier échange est offert, sans engagement." />
  </main><Footer showCta={false} /></>;
}
