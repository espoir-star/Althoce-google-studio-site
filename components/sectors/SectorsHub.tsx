import { ArrowDown } from 'lucide-react';
import { PreAuditCTA } from '@/components/brand/Sections';
import CentraleStory from '@/components/story/CentraleStory';
import CaseResults from '@/components/story/CaseResults';
import Directory from '@/components/story/Directory';
import JourneyStrip from '@/components/story/JourneyStrip';
import { InlineLinks, LinkRows, Section, SectionHeading, StoryHero, TwoTone } from '@/components/story/Story';
import { sectorPages } from '@/lib/sector-pages';
import { sectorSummaries } from '@/lib/sector-summaries';
import { sectorDirectory } from '@/lib/sectors-content';
import { metierNavigation, professionalMetierNavigation } from '@/lib/solutions-navigation';
import st from '../story/Story.module.css';

const accountant = professionalMetierNavigation[0];
const inGroup = (id: string) => sectorDirectory.filter(item => item.group === id).map(item => ({ icon: sectorPages[item.slug].icon, title: item.name, text: sectorSummaries[item.slug], href: `/secteurs/${item.slug}/` }));
const groups = [
  {
    label: 'Finance, droit et activités à fortes exigences',
    text: 'Des dossiers qui engagent votre responsabilité, des données à protéger, des validations propres à votre activité.',
    // Les experts-comptables ont leur page parmi les métiers : ils sont les premiers à la chercher ici.
    items: [{ icon: sectorPages.comptabilite.icon, title: accountant.label, text: accountant.description, href: accountant.href }, ...inGroup('professions')],
  },
  {
    label: 'Entreprises et organisations',
    text: 'Des cycles de vente, des documents techniques ou une mission collective : l’IA se construit autour du travail à accomplir.',
    items: inGroup('organisations'),
  },
];

// Page « Secteurs ». Règles : docs/plan-adn-pages-2026-12.md.
export default function SectorsHub() {
  return <main className={st.story}>
    <StoryHero
      id="secteurs-title" crumbs={[{ label: 'Secteurs' }]}
      title={<TwoTone text="Des agents IA et des formations|adaptés à votre secteur." />}
      lead="Althoce forme vos équipes et conçoit des agents IA autour des tâches propres à votre activité. Retrouvez les usages qui peuvent aider votre organisation au quotidien."
      photo={{ src: '/images/sectors/finance-formation.webp', alt: 'Des professionnels travaillent ensemble sur leurs documents lors d’un atelier.', message: ['Votre activité a ses règles.', 'Votre IA aussi.'] }}
      cta="Parlons de votre projet"
      secondary={<a className={st.secondary} href="#vos-secteurs">Trouver mon secteur<ArrowDown size={17} aria-hidden="true" /></a>}
    ><JourneyStrip path="/secteurs/" /></StoryHero>

    <Section id="vos-secteurs" titleId="vos-secteurs-title">
      <SectionHeading id="vos-secteurs-title" question="Quelle est votre activité ?" title="Les usages|de votre secteur."><p>Chaque page montre un exemple de travail préparé par un agent, et ce qui reste entre vos mains.</p></SectionHeading>
      <Directory groups={groups} titled />
    </Section>

    <Section titleId="adaptation-title" className={st.soft}>
      <SectionHeading id="adaptation-title" question="Qu’est-ce qui change d’un secteur à l’autre ?" title="Trois réglages,|avant le premier agent."><p>Nous les définissons avec vos responsables, puis nous formons vos équipes à les appliquer.</p></SectionHeading>
      <ol className={st.columns}>
        <li><h3>Les données autorisées</h3><p>Ce que l’IA peut lire, ce qui reste hors de portée, et l’endroit où tout est hébergé.</p></li>
        <li><h3>Les validations</h3><p>Ce que l’agent prépare, et la personne qui vérifie, décide ou signe dans votre organisation.</p></li>
        <li><h3>Vos logiciels</h3><p>Les outils de votre métier, reliés à votre IA par un connecteur, avec ou sans API.</p></li>
      </ol>
    </Section>

    <CentraleStory context="secteurs" question="Et vos données ?" />

    <Section titleId="case-title" className={st.soft}>
      <SectionHeading id="case-title" question="Et chez un client ?" title="Un projet réel,|avant et après."><p>L’exemple d’un cabinet d’expertise comptable, de la saisie au conseil.</p></SectionHeading>
      <CaseResults metier="finance" />
    </Section>

    <Section titleId="suite-title">
      <SectionHeading id="suite-title" question="Vous cherchez autrement ?" title="Par métier,|par outil ou par guide." />
      <LinkRows items={[
        { title: 'Les usages IA par métier', text: 'Commercial, finance, juridique, achats : un agent au travail dans chaque fonction.', href: '/agent-ia/' },
        { title: 'Les connecteurs MCP', text: 'Vos logiciels actuels, reliés à votre IA.', href: '/connecteur-mcp/' },
        { title: 'Les formations IA', text: 'Un programme commun à l’équipe, ou construit sur mesure.', href: '/services/formation-ia/' },
        { title: 'Nos guides pratiques', text: 'Des exemples à essayer avec votre équipe.', href: '/guides/' },
      ]} />
      <InlineLinks name="Usages IA par métier" label={<a href="/agent-ia/">Par métier</a>} items={metierNavigation.map(item => ({ title: item.label, href: item.href }))} />
    </Section>

    <PreAuditCTA title="Parlons de votre activité." description="Votre secteur n’est pas dans la liste ? Décrivez-nous votre activité et une tâche que vous aimeriez simplifier." />
  </main>;
}
