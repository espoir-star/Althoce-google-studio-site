import { Fragment } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, ShieldCheck } from 'lucide-react';
import CaseResults from '@/components/story/CaseResults';
import CentraleStory from '@/components/story/CentraleStory';
import Demo from '@/components/story/Demo';
import JourneyStrip from '@/components/story/JourneyStrip';
import Scene from '@/components/story/Scene';
import WhyNow from '@/components/story/WhyNow';
import WorkCycle from '@/components/story/WorkCycle';
import { InlineLinks, LinkRows, Question, Section, SectionHeading, StoryHero, TwoTone } from '@/components/story/Story';
import { centraleMetierContexts } from '@/lib/centrale-links';
import { metierPages } from '@/lib/metier-pages';
import { type MetierStory } from '@/lib/metiers-content';
import { metierGuideSlugs } from '@/lib/resources';
import { sectorSummaries } from '@/lib/sector-summaries';
import { sectorStories } from '@/lib/sectors-content';
import { metierNavigation } from '@/lib/solutions-navigation';
import { nb } from '@/lib/typo';
import { FaqSection, PreAuditCTA } from '../brand/Sections';
import GuideShelf from '../resources/GuideShelf';
import st from '../story/Story.module.css';
import s from './Metiers.module.css';

/** Une phrase par ligne, tant que la largeur le permet. */
const sentences = (text: string) => text.split(/(?<=\.) /).map((part, i) => <Fragment key={part}>{i > 0 && ' '}<span className={s.sentence}>{nb(part)}</span></Fragment>);

// Page d’un métier : ce qui change dans le métier, l’agent au travail sur une situation, puis tout le cycle de travail (ce que
// l’agent prépare, ce que l’équipe garde), l’installation, un cas client et la suite. Mise en scène : lib/metier-pages.ts ;
// textes : lib/metier-dossiers.ts ; règles : docs/plan-adn-pages-2026-12.md.
export default function MetierPage({ story: d }: { story: MetierStory }) {
  const f = d.dossier;
  const page = metierPages[d.slug];
  const guides = metierGuideSlugs[d.slug];
  const centraleContext = centraleMetierContexts[d.slug];
  const sectors = f.sectors.map(slug => sectorStories.find(item => item.slug === slug)!).map(item => ({ title: item.name, text: sectorSummaries[item.slug], href: `/secteurs/${item.slug}/` }));
  // Une section sur deux est posée sur le bleu pâle, quelles que soient les sections présentes.
  let count = 0;
  const tone = () => (count++ % 2 ? st.soft : '');

  return <main className={st.story}>
    <StoryHero
      id="metier-title" crumbs={[{ label: 'Usages IA par métier', href: '/agent-ia/' }, { label: f.label }]}
      title={<>{d.name} sur mesure. <span className={`${st.accent} ${s.headline}`}>{sentences(f.headline)}</span></>} lead={d.intro}
      photo={{ src: `/images/services/${d.image}.webp`, ...page.photo }} cta="Parlons de votre projet"
      secondary={<a className={st.secondary} href="#exemple">Voir l’agent au travail<ArrowDown size={17} aria-hidden="true" /></a>}
    ><JourneyStrip step="automatiser" path={`/agent-ia/${d.slug}/`} /></StoryHero>

    <WhyNow now={page.now} className={tone()} />

    <Section id="exemple" titleId="exemple-title" className={tone()}>
      <SectionHeading id="exemple-title" question="À quoi cela ressemble ?" title={page.demo.title}><p>Un exemple pour vous projeter. Nous construisons votre agent à partir de vos outils et de vos règles.</p></SectionHeading>
      <Demo moments={page.demo.moments}><Scene blocks={page.demo.blocks} /></Demo>
    </Section>

    <Section id="agents" titleId="agents-title" className={tone()}>
      <SectionHeading id="agents-title" question="Où l’IA vous aide-t-elle ?" title={page.cycle.title}><p>{nb(page.cycle.text)}</p></SectionHeading>
      <WorkCycle id={`scenarios-${d.slug}`} items={f.scenarios} />
      <p className={s.guard}><ShieldCheck size={20} strokeWidth={1.75} aria-hidden="true" /><span>{nb(f.guard)}</span></p>
    </Section>

    <Section titleId="installation-title" className={tone()}>
      <div className={s.setup}>
        <div className={s.team}><Image src={page.team.src} alt={page.team.alt} fill sizes="(max-width: 900px) calc(100vw - 42px), 44vw" /></div>
        <div>
          <Question>Comment l’installons-nous ?</Question>
          <h2 id="installation-title"><TwoTone text="Installé avec vous.|Adopté par votre équipe." /></h2>
          <div className={s.steps}><LinkRows single items={[
            { title: 'Dans vos outils', text: f.setup, href: page.toolsHref },
            { title: 'Avec la formation nécessaire', text: f.training, href: '/services/formation-ia/' },
            { title: 'Avec un suivi après l’installation', text: 'Nous testons l’agent avec votre équipe, documentons son utilisation et organisons les ajustements au fil des retours.', href: '/services/pilotage-ia/' },
          ]} /></div>
        </div>
      </div>
    </Section>

    {page.caseMetier && <Section titleId="case-title" className={tone()}>
      <SectionHeading id="case-title" question="Et chez un client ?" title="Un projet réel,|avant et après."><a className={st.textLink} href="/cas-clients/">Voir tous nos cas clients<ArrowUpRight size={18} aria-hidden="true" /></a></SectionHeading>
      <CaseResults metier={page.caseMetier} />
    </Section>}

    {centraleContext && <CentraleStory context={centraleContext} question="Et pour réunir vos agents ?" className={tone()} />}

    {guides && <GuideShelf id={`guides-${d.slug}`} slugs={guides} title={guides.length > 1 ? 'Des guides|pour commencer.' : 'Un guide|pour commencer.'} text="Des exemples à explorer avec votre équipe." className={tone()} />}

    <Section titleId="secteurs-title" className={tone()}>
      <SectionHeading id="secteurs-title" question="Et dans votre secteur ?" title="Le même métier,|avec vos règles."><p>Les données, les accès et les validations changent d’une activité à l’autre. Voici comment nous les prenons en compte.</p></SectionHeading>
      <LinkRows items={[...sectors, { title: 'Tous les secteurs', text: 'Formations et agents IA, activité par activité.', href: '/secteurs/' }]} />
      <InlineLinks name="Autres usages IA par métier" label={<a href="/agent-ia/">Autres métiers</a>} items={metierNavigation.filter(item => item.href !== `/agent-ia/${d.slug}/`).map(item => ({ title: item.label, href: item.href }))} />
    </Section>

    <FaqSection
      id="faq" className={tone()} description="Sur l’installation et l’utilisation de votre agent." items={d.faq} showContactLink={false}
      heading={<><Question>Encore une question ?</Question><h2 id="faq-title"><TwoTone text="Vos questions,|avant de démarrer." /></h2></>}
    />
    <PreAuditCTA id="footer-pre-audit" title={nb(f.cta)} description="Décrivez-nous une tâche, les outils que vous utilisez et ce que vous aimeriez simplifier. Nous vous aidons à choisir un premier usage utile." />
  </main>;
}
