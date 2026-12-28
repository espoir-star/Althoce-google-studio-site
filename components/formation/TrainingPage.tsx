import { ArrowDown, ArrowUpRight, CalendarCheck, Check, Clock3, FileCheck2 } from 'lucide-react';
import Demo from '@/components/story/Demo';
import { InlineLinks, LinkRows, Question, Section, SectionHeading, Sheet, StoryHero, TwoTone, keep } from '@/components/story/Story';
import { toolTrainings, toolTrainingUrl } from '@/lib/formations-outils';
import type { TrainingView } from '@/lib/training-pages';
import { nb } from '@/lib/typo';
import { FaqSection, PreAuditCTA } from '../brand/Sections';
import FormationCompare from './FormationCompare';
import Funding from './Funding';
import Program, { DayRibbon } from './Program';
import { Facts, Practical } from './SessionInfo';
import { trainingScenes } from './TrainingScenes';
import st from '../story/Story.module.css';
import s from './Training.module.css';

/**
 * Page d’une formation. L’ordre suit les questions du visiteur : que saurai-je faire, à quoi cela ressemble, comment se
 * passe la journée, avec quoi je repars, est-ce la bonne formule, à quelles conditions, et ensuite. Contenu et mise en
 * scène : lib/training-pages.ts.
 */
export default function TrainingPage({ view: v }: { view: TrainingView }) {
  const Scene = trainingScenes[v.slug];
  let count = 0;
  const tone = () => (count++ % 2 ? st.soft : '');

  return <main className={st.story}>
    <StoryHero
      id="formation-title" crumbs={[{ label: 'Formation IA', href: '/services/formation-ia/' }, { label: v.crumb }]}
      title={<>{v.h1.lines.map(line => <span key={line} style={{ display: 'block' }}>{line} </span>)}<span className={st.accent}>{v.h1.accent}</span></>}
      lead={v.lead} photo={v.photo} cta="Parlons de votre formation"
      secondary={<a className={st.secondary} href="#programme">Voir le programme<ArrowDown size={17} aria-hidden="true" /></a>}
    ><Facts items={v.facts} /></StoryHero>

    {v.prep && <Section id="audit" titleId="audit-title" className={tone()}>
      <SectionHeading id="audit-title" question="En quoi est-elle personnalisée ?" title={v.prep.title}><p>{v.prep.text}</p></SectionHeading>
      <ul className={st.columns}>{v.prep.points.map(point => <li key={point.title}><h3>{point.title}</h3><p>{nb(point.text)}</p></li>)}</ul>
      {v.prep.note && <p className={s.note}>{v.prep.note.before}<a href={v.prep.note.href}>{v.prep.note.linkText}</a>{v.prep.note.after}</p>}
    </Section>}

    <Section titleId="competences-title" className={tone()}>
      <div className={`${st.split} ${st.splitTop}`}>
        <div>
          <Question>Que saurez-vous faire ?</Question>
          <h2 id="competences-title"><TwoTone text={v.skills.title} /></h2>
          <p className={st.lead}>{nb(v.skills.text)}</p>
          {v.skills.note && <p className={s.note}>{v.skills.note}</p>}
        </div>
        <ul className={s.skills}>{v.skills.items.map(item => <li key={item}><Check size={18} strokeWidth={2.25} aria-hidden="true" />{item}</li>)}</ul>
      </div>
    </Section>

    <Section id="exemple" titleId="exemple-title" className={tone()}>
      <SectionHeading id="exemple-title" question="À quoi cela ressemble ?" title={v.demo.title}><p>{v.demo.note}</p></SectionHeading>
      <Demo moments={v.demo.moments}><Scene /></Demo>
    </Section>

    <Section id="programme" titleId="programme-title" className={tone()}>
      <SectionHeading id="programme-title" question="Comment se passe la journée ?" title={v.program.title}><p>{v.program.text}</p></SectionHeading>
      <DayRibbon parts={v.day} />
      <div className={`${st.split} ${st.splitTop}`}>
        <div className={s.programNotes}>
          {v.program.minimum && <div className={s.minimum}><span className={st.rowIcon}><Clock3 size={20} strokeWidth={1.75} aria-hidden="true" /></span><div><strong>{v.program.minimum.title}</strong><p>{v.program.minimum.text}</p></div></div>}
          {v.program.notes.map(note => <p key={note.text} className={s.note}>{note.title && <strong>{nb(note.title)}</strong>}{nb(note.text)}</p>)}
        </div>
        <Program name="programme" steps={v.program.steps} />
      </div>
    </Section>

    <Section titleId="bilan-title" className={tone()}>
      <div className={st.split}>
        <div>
          <Question>Avec quoi repartez-vous ?</Question>
          <h2 id="bilan-title"><TwoTone text={v.outcome.title} /></h2>
          <p className={st.lead}>{nb(v.outcome.text)}</p>
          {v.outcome.followup && <div className={s.minimum}><span className={st.rowIcon}><CalendarCheck size={20} strokeWidth={1.75} aria-hidden="true" /></span><div><strong>{v.outcome.followup.title}</strong><p>{v.outcome.followup.text}</p></div></div>}
        </div>
        <Sheet icon={FileCheck2} title="Ce que vous gardez" items={v.outcome.items.map(item => ({ key: item.text, node: item.title ? <><strong>{item.title}.</strong> {nb(item.text)}</> : nb(item.text) }))} />
      </div>
    </Section>

    {v.compare && <FormationCompare current={v.slug} question="Est-ce la bonne formule ?" className={tone()} />}

    <Section id="modalites" titleId="modalites-title" className={tone()}>
      <SectionHeading id="modalites-title" question="À quelles conditions ?" title={v.conditions.title}><p>{v.conditions.text}</p></SectionHeading>
      <Practical items={v.conditions.items} />
      {v.conditions.funding && <Funding />}
    </Section>

    <Section titleId="suite-title" className={tone()}>
      <SectionHeading id="suite-title" question="Et ensuite ?" title={v.next.title}>{v.next.text && <p>{v.next.text}</p>}</SectionHeading>
      <LinkRows items={v.next.links} />
      <InlineLinks name="Formations par outil" label={<span>Par outil</span>} items={toolTrainings.map(t => ({ title: t.title, href: toolTrainingUrl(t.slug) }))} />
    </Section>

    <FaqSection
      id={v.faq.id} className={tone()} description={v.faq.description} items={v.faq.items}
      heading={<><Question>Encore une question ?</Question><h2 id={`${v.faq.id}-title`}><TwoTone text={v.faq.title} /></h2></>}
    />
    <PreAuditCTA title={keep(v.cta.title)} description={v.cta.text} />
  </main>;
}
