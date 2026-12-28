import Image from 'next/image';
import { ArrowDown, ArrowUpRight, ClipboardCheck, PenLine, ShieldCheck } from 'lucide-react';
import { FaqSection, PreAuditCTA } from '@/components/brand/Sections';
import ConnectorStream from '@/components/home/ConnectorStream';
import GuideShelf from '@/components/resources/GuideShelf';
import CaseResults from '@/components/story/CaseResults';
import CentraleStory from '@/components/story/CentraleStory';
import Demo from '@/components/story/Demo';
import JourneyStrip from '@/components/story/JourneyStrip';
import Scene from '@/components/story/Scene';
import WhyNow from '@/components/story/WhyNow';
import WorkCycle from '@/components/story/WorkCycle';
import { InlineLinks, LinkRows, Question, Section, SectionHeading, Sheet, StoryHero, TwoTone, textItems } from '@/components/story/Story';
import { centraleSectorContexts } from '@/lib/centrale-links';
import { homeConnectors } from '@/lib/home-content';
import { metierStories } from '@/lib/metiers-content';
import { sectorPages, withAccent } from '@/lib/sector-pages';
import { sectorFaq, type SectorStory } from '@/lib/sectors-content';
import { metierNavigation, sectorNavigation } from '@/lib/solutions-navigation';
import { nb } from '@/lib/typo';
import st from '../story/Story.module.css';
import s from './SectorPage.module.css';

// Page d’un secteur : ce qui change dans l’activité, une situation du quotidien, le travail étape par étape (par activité quand
// le secteur en réunit plusieurs), le cadre, les logiciels du cabinet, la formation, un cas client et la suite. Mise en
// scène : lib/sector-pages.ts ; textes : lib/sectors-content.ts ; règles : docs/plan-adn-pages-2026-12.md.
export default function SectorPage({ story: d }: { story: SectorStory }) {
  const page = sectorPages[d.slug];
  const isMetier = d.category === 'metier';
  const parent = isMetier ? { label: 'Métiers', href: '/agent-ia/' } : { label: 'Secteurs', href: '/secteurs/' };
  const path = `/secteurs/${d.slug}/`;
  const centraleContext = centraleSectorContexts[d.slug];
  const training = page.training ?? { src: d.trainingImage, alt: d.trainingImageAlt || `Atelier de formation IA en équipe : ${d.name.toLowerCase()}.` };
  const related = [...d.related, ...(page.also ?? [])].map(slug => metierStories.find(item => item.slug === slug)!).map(({ slug, dossier }) => ({ title: dossier.label, text: dossier.focus, href: `/agent-ia/${slug}/` }));
  const next = [
    ...related,
    page.software
      ? { title: 'Vos démarches officielles', text: 'Vos espaces consultés chaque jour. Rien n’est payé, déclaré ni signé sans vous.', href: '/connecteur-mcp/demarches-officielles/' }
      : { title: 'Vos logiciels, reliés à votre IA', text: 'Logiciel métier, CRM, ERP ou outil interne : nous créons le connecteur.', href: '/connecteur-mcp/' },
    ...(centraleContext ? [] : [{ title: 'La Centrale', text: 'Vos agents réunis dans une plateforme hébergée en France ou sur vos serveurs.', href: '/ia-souveraine/' }]),
    { title: 'Diagnostic IA', text: 'Repérer vos usages utiles et vos données sensibles avant de choisir les outils.', href: '/services/audit-ia/' },
  ];
  // Deux colonnes : la liste se termine toujours sur une ligne pleine.
  if (next.length % 2) next.push({ title: 'Formation personnalisée', text: 'Un programme construit à partir de vos outils et de vos situations.', href: '/services/formation-ia/ia-avancee/' });
  const others = isMetier
    ? { label: <a href="/agent-ia/">Autres métiers</a>, name: 'Autres usages IA par métier', items: metierNavigation }
    : { label: <a href="/secteurs/">Autres secteurs</a>, name: 'Autres secteurs', items: sectorNavigation };
  // Une section sur deux est posée sur le bleu pâle, quelles que soient les sections présentes.
  let count = 0;
  const tone = () => (count++ % 2 ? st.soft : '');

  return <main className={st.story}>
    <StoryHero
      id="secteur-title" crumbs={[parent, { label: d.name }]} audience={d.audience}
      title={<TwoTone text={withAccent(d.heading, page.accent)} />} lead={d.intro}
      photo={{ src: d.image, alt: d.imageAlt, ...page.photo }} cta="Parlons de votre projet"
      secondary={<a className={st.secondary} href="#exemple">Voir un exemple<ArrowDown size={17} aria-hidden="true" /></a>}
    ><JourneyStrip path={path} /></StoryHero>

    {page.now && <WhyNow now={page.now} className={tone()} />}

    <Section id="exemple" titleId="exemple-title" className={tone()}>
      <SectionHeading id="exemple-title" question="À quoi cela ressemble ?" title={page.demo.title}><p>Un exemple pour vous projeter. Nous construisons vos agents à partir de vos outils et de vos règles.</p></SectionHeading>
      <Demo moments={page.demo.moments}><Scene blocks={page.demo.blocks} /></Demo>
    </Section>

    <Section id="usages" titleId="usages-title" className={tone()}>
      <SectionHeading id="usages-title" question="Que peut-on vous préparer ?" title={d.usesTitle}><p>{nb(d.usesText)}</p></SectionHeading>
      {d.paths
        ? <>
          <nav className={s.jump} aria-label="Choisir votre activité"><span>Votre activité</span>{d.paths.map(item => <a key={item.id} href={`#usages-${item.id}`}>{item.label}<ArrowDown size={15} aria-hidden="true" /></a>)}</nav>
          {d.paths.map(item => <div key={item.id} id={`usages-${item.id}`} className={s.path}>
            <div className={s.pathHead}><h3>{item.title}</h3><p>{nb(item.text)}</p></div>
            <WorkCycle id={`scenarios-${item.id}`} level={4} items={d.scenarios.filter(use => use.path === item.id)} />
          </div>)}
        </>
        : <WorkCycle id={`scenarios-${d.slug}`} items={d.scenarios} />}
    </Section>

    <Section titleId="cadre-title" className={tone()}>
      <div className={s.frame}>
        <div>
          <Question>Comment cela s’installe chez vous ?</Question>
          <h2 id="cadre-title"><TwoTone text={d.approach.title} /></h2>
          <p className={st.lead}>{nb(d.approach.text)}</p>
          <a className={st.textLink} href="/services/automatisation-ia/">Comment nous déployons un agent<ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <Sheet icon={ClipboardCheck} title="Ce qui change" items={textItems(d.approach.deliverables)}>
          <div className={s.steady}><p><ShieldCheck size={20} strokeWidth={1.75} aria-hidden="true" />Ce qui ne change pas</p><p>{nb(d.boundaries)}</p></div>
        </Sheet>
      </div>
    </Section>

    {page.software && <Section id="logiciels" titleId="logiciels-title" className={tone()}>
      <SectionHeading id="logiciels-title" question="Et avec vos logiciels actuels ?" title="Vous gardez vos logiciels.|Nous y branchons l’IA."><p>Production comptable, collecte, paie, démarches officielles : votre IA travaille là où sont déjà vos dossiers.</p></SectionHeading>
      <ConnectorStream />
      <p className={s.brandNote}>{homeConnectors.brandNote}</p>
    </Section>}

    <Section titleId="formation-title" className={tone()}>
      <div className={s.training}>
        <div className={s.team}><Image src={training.src} alt={training.alt} fill sizes="(max-width: 900px) calc(100vw - 42px), 44vw" /></div>
        <div>
          <Question>Et vos équipes ?</Question>
          <h2 id="formation-title"><TwoTone text="Des formations ancrées|dans votre quotidien." /></h2>
          <p className={st.lead}>{nb(d.training)}</p>
          <ul className={s.practice}>{d.trainingPractice.map(item => <li key={item}><PenLine size={17} strokeWidth={1.75} aria-hidden="true" />{nb(item)}</li>)}</ul>
          <a className={st.textLink} href="/services/formation-ia/">Nos formations IA<ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </Section>

    {page.caseMetier && <Section titleId="case-title" className={tone()}>
      <SectionHeading id="case-title" question="Et chez un client ?" title="Un projet réel,|avant et après."><a className={st.textLink} href="/cas-clients/">Voir tous nos cas clients<ArrowUpRight size={18} aria-hidden="true" /></a></SectionHeading>
      <CaseResults metier={page.caseMetier} />
      {page.otherCase && <p className={st.caseNote}>{page.otherCase.text} <a href={page.otherCase.href}>{page.otherCase.label}</a>.</p>}
    </Section>}

    {centraleContext && <CentraleStory context={centraleContext} question="Et vos données ?" className={tone()} />}

    {d.guides.length > 0 && <GuideShelf id={`guides-${d.slug}`} slugs={d.guides} title={d.guides.length > 1 ? 'Nos guides|pour passer à la pratique.' : 'Notre guide|pour passer à la pratique.'} text="Des exemples et des méthodes à explorer avec votre équipe." className={tone()} />}

    <Section titleId="suite-title" className={tone()}>
      <SectionHeading id="suite-title" question="Et ensuite ?" title="Avancer|à votre rythme."><p>Une formation, un premier agent ou une plateforme complète : vous commencez là où vous en êtes.</p></SectionHeading>
      <LinkRows items={next} />
      <InlineLinks name={others.name} label={others.label} items={others.items.filter(item => item.href !== path).map(item => ({ title: item.label, href: item.href }))} />
    </Section>

    <FaqSection
      id={`faq-${d.slug}`} className={tone()} description="Pour préparer votre projet IA." items={sectorFaq(d)} showContactLink={false}
      heading={<><Question>Encore une question ?</Question><h2 id={`faq-${d.slug}-title`}><TwoTone text="Les questions|que vous vous posez." /></h2></>}
    />
    <PreAuditCTA title={nb(d.cta.title)} description={d.cta.description} />
  </main>;
}
