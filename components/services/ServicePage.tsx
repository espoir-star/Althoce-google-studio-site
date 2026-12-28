import { ArrowDown, ArrowUpRight, Check, FileCheck2 } from 'lucide-react';
import CentraleStory from '@/components/story/CentraleStory';
import CaseBand from '@/components/story/CaseBand';
import Demo from '@/components/story/Demo';
import JourneyStrip from '@/components/story/JourneyStrip';
import { InlineLinks, LinkRows, Question, Section, SectionHeading, StoryHero, TwoTone, type StoryLink } from '@/components/story/Story';
import { centraleServiceContexts } from '@/lib/centrale-links';
import { agentMetiers } from '@/lib/data';
import { servicePages } from '@/lib/service-pages';
import { serviceStories, type ServiceStory } from '@/lib/services-content';
import { FaqSection } from '../brand/Sections';
import MarketTools from './MarketTools';
import { serviceScenes } from './ServiceScenes';
import st from '../story/Story.module.css';
import s from './Services.module.css';

// Page de service. L’ordre des sections suit les questions du visiteur : où suis-je dans le parcours, pourquoi m’en
// occuper, à quoi cela ressemble, pour quoi faire, que vais-je recevoir, qu’est-ce que cela change, et ensuite. Mise en
// scène : lib/service-pages.ts ; textes de fond : lib/services-content.ts ; règles : docs/plan-adn-pages-2026-12.md.

const more: StoryLink[] = [
  { title: 'Explorer nos cas clients', text: 'Le contexte, la solution et l’accompagnement, mission par mission.', href: '/cas-clients/' },
  { title: 'Vous situer avec le test de maturité IA', text: 'Quinze questions pour situer votre structure, sans inscription.', href: '/test-maturite-ia/' },
  { title: 'Découvrir le cabinet', text: 'Qui nous sommes et notre façon de travailler.', href: '/a-propos/' },
];

function ServiceLinks({ current }: { current: string }) {
  const items = [...serviceStories.filter(x => x.slug !== current).map(x => ({ title: x.name, text: x.accent, href: `/services/${x.slug}/` })), { title: 'Formation IA', text: 'Faire grandir les compétences.', href: '/services/formation-ia/' }];
  return <details className={s.directory}><summary>Tous nos services IA<span aria-hidden="true">+</span></summary><nav aria-label="Tous les services IA">{items.map(item => <a key={item.href} href={item.href}><strong>{item.title}</strong><small>{item.text}</small></a>)}</nav></details>;
}

export default function ServicePage({ service: d }: { service: ServiceStory }) {
  const page = servicePages[d.slug];
  const Scene = serviceScenes[d.slug];
  const centraleContext = centraleServiceContexts[d.slug];
  // Une section sur deux est posée sur le bleu pâle, quelles que soient les sections présentes.
  let count = 0;
  const tone = () => (count++ % 2 ? st.soft : '');

  return <main className={st.story}>
    <StoryHero
      id="service-title" crumbs={[{ label: 'Services', href: '/services/' }, { label: d.name }]}
      title={<>{d.title}<br /><span className={st.accent}>{d.accent}</span></>} lead={d.description} photo={page.photo} cta="Parlons de votre projet"
      secondary={<a className={st.secondary} href={`#${page.anchor}`}>Voir un exemple<ArrowDown size={17} aria-hidden="true" /></a>}
    ><JourneyStrip step={page.step} path={`/services/${d.slug}/`} /></StoryHero>

    <Section titleId="question-title" className={tone()}>
      <SectionHeading id="question-title" question={page.start.question} title={page.start.title ?? d.question}><p>{page.start.text ?? d.answer}</p></SectionHeading>
      <ul className={st.columns}>{page.start.rows.map(row => <li key={row.title}><h3>{row.title}</h3><p>{row.text}</p></li>)}</ul>
    </Section>

    {d.slug === 'integration-ia' && <MarketTools className={tone()} />}

    <Section id={page.anchor} titleId="example-title" className={tone()}>
      <SectionHeading id="example-title" question="À quoi cela ressemble ?" title={d.exampleTitle}><p>{page.demoNote}</p></SectionHeading>
      <Demo moments={d.example}><Scene /></Demo>
    </Section>

    <Section titleId="uses-title" className={tone()}>
      <div className={`${st.split} ${st.splitTop}`}>
        <div><Question>{page.uses.question}</Question><h2 id="uses-title"><TwoTone text={page.uses.title} /></h2></div>
        <ul className={st.rows}>{d.uses.map((item, i) => {
          const Icon = page.uses.icons[i];
          return <li key={item.title}><span className={st.rowIcon}><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span><div>{item.kicker && <span className={st.kicker}>{item.kicker}</span>}<h3>{item.title}</h3><p>{item.text}</p></div></li>;
        })}</ul>
      </div>
      {page.metiers && <InlineLinks name="Usages IA par métier" label={<a href="/agent-ia/">Exemples par métier</a>} items={agentMetiers} />}
    </Section>

    <Section titleId="delivery-title" className={tone()}>
      <div className={st.split}>
        <div>
          <Question>Que recevez-vous ?</Question>
          <h2 id="delivery-title"><TwoTone text={d.deliveryTitle} /></h2>
          <p className={st.lead}>{d.next}</p>
          <a className={st.textLink} href={page.deliveryLink.href}>{page.deliveryLink.label}<ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <div className={s.sheet}>
          <p className={s.sheetHead}><span className={st.rowIcon}><FileCheck2 size={20} strokeWidth={1.75} aria-hidden="true" /></span>Ce qui vous est remis</p>
          <ul>{d.delivery.map(item => <li key={item}><Check size={18} strokeWidth={2.25} aria-hidden="true" />{item}</li>)}</ul>
        </div>
      </div>
    </Section>

    {page.caseId && <Section titleId="case-title" className={tone()}>
      <SectionHeading id="case-title" question="Et chez un client ?" title="Un projet réel,|du besoin au résultat."><a className={st.textLink} href="/cas-clients/">Voir tous nos cas clients<ArrowUpRight size={18} aria-hidden="true" /></a></SectionHeading>
      <CaseBand id={page.caseId} />
    </Section>}

    {centraleContext && <CentraleStory context={centraleContext} question="Et pour réunir vos agents ?" className={tone()} />}

    <Section titleId="mission-title" className={tone()}>
      <SectionHeading id="mission-title" question="Et ensuite ?" title="Avec vous,|du début à la suite."><p>Une méthode commune, adaptée à votre besoin. Les décisions sont prises avec les personnes qui utiliseront la solution.</p></SectionHeading>
      <LinkRows items={[page.next, ...more]} />
      <ServiceLinks current={d.slug} />
    </Section>

    <FaqSection
      id="faq-service" className={tone()} description="Des repères pour décider de la prochaine étape." items={d.faq}
      heading={<><Question>Encore une question ?</Question><h2 id="faq-service-title"><TwoTone text={`Vos questions|sur ${page.faqSubject}.`} /></h2></>}
    />
  </main>;
}
