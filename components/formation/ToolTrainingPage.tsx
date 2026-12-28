import { ArrowDown, ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { PreAuditLink } from '@/components/PreAuditLink';
import Demo from '@/components/story/Demo';
import { LinkRows, Question, Section, SectionHeading, Sheet, StoryHero, textItems, TwoTone } from '@/components/story/Story';
import ToolCards from '@/components/story/ToolCards';
import type { PracticalItem } from '@/lib/formations';
import type { ToolTraining } from '@/lib/formations-outils';
import { allTrainings, dirigeantLink, integrationLink, soloLink } from '@/lib/training-pages';
import { nb } from '@/lib/typo';
import { FaqSection, PreAuditCTA } from '../brand/Sections';
import Funding from './Funding';
import { Facts, Practical } from './SessionInfo';
import { toolScenes } from './TrainingScenes';
import st from '../story/Story.module.css';
import s from './Training.module.css';

const facts = [
  { label: 'Parcours', value: 'Trois niveaux, du débutant à la construction' },
  { label: 'Format', value: 'En présentiel ou en visioconférence' },
  { label: 'Petits groupes', value: 'Niveaux 1 et 2 : 12 participants maximum par groupe' },
  { label: 'Suivi', value: 'Un point à J+30 après les niveaux 1 et 2' },
];

const practical: PracticalItem[] = [
  { icon: 'duree', title: 'Durée', text: 'Niveaux 1 et 2 : à partir d’une journée de 7 heures. Niveau 3 : durée définie avec vous.' },
  { icon: 'attestation', title: 'Évaluation et attestation', text: 'Pour les niveaux 1 et 2 : évaluation des acquis et attestation de réalisation, selon les modalités de l’organisme porteur.' },
  { icon: 'accessibilite', title: 'Accessibilité', text: 'Les besoins d’accessibilité sont étudiés avant la session.' },
  { icon: 'frais', title: 'Licences et abonnements', text: 'Licences, abonnements et frais éventuels sont précisés séparément.' },
];

/** Gabarit commun des pages Formation Claude, ChatGPT, Mistral et Copilot. Contenu : lib/formations-outils.ts. */
export default function ToolTrainingPage({ training: t }: { training: ToolTraining }) {
  const Scene = toolScenes[t.slug];
  const [shown, ...others] = t.cases;
  return <main className={st.story}>
    <StoryHero
      id="formation-title" crumbs={[{ label: 'Formation IA', href: '/services/formation-ia/' }, { label: t.title }]}
      title={<>{t.title}. <span className={st.accent}>{t.heroSpan}</span></>} lead={t.chapo} photo={t.image} cta={t.cta.label}
      secondary={<a className={st.secondary} href="#niveaux">Voir les trois niveaux<ArrowDown size={17} aria-hidden="true" /></a>}
    ><Facts items={facts} /></StoryHero>

    <Section titleId="public-title">
      <SectionHeading id="public-title" question="Pour qui ?" title="Une formation|pour chaque rôle."><p>Du premier usage à la construction d’agents : chacun avance à son niveau, sur des tâches de son poste.</p></SectionHeading>
      <ul className={st.columns}>{t.audiences.map(a => <li key={a.title}><h3>{a.title}</h3><p>{nb(a.text)}</p></li>)}</ul>
    </Section>

    <Section id="niveaux" titleId="niveaux-title" className={st.soft}>
      <SectionHeading id="niveaux-title" question="Par où commencer ?" title="Trois niveaux.|Un parcours progressif."><p>Commencez là où en est votre équipe. Chaque niveau se suit séparément ; les deux premiers reprennent nos formats de formation métier.</p></SectionHeading>
      <ol className={s.levels}>{t.levels.map((level, i) => <li key={level.title}>
        <span className={s.levelNumber} aria-hidden="true">{i + 1}</span>
        <span className={st.kicker}>Niveau {i + 1} · {level.name}</span>
        <div className={s.levelIntro}><h3>{level.title}</h3><p>{nb(level.text)}</p></div>
        <ul>{level.skills.map(x => <li key={x}><Check size={17} strokeWidth={2.25} aria-hidden="true" /><span>{nb(x)}</span></li>)}</ul>
        <dl><div><dt>Prérequis</dt><dd>{nb(level.prereq)}</dd></div><div><dt>Format</dt><dd>{nb(level.format)}</dd></div></dl>
        {level.link.book ? <PreAuditLink placement="atelier" className={st.textLink}>{level.link.label}<ArrowUpRight size={18} aria-hidden="true" /></PreAuditLink> : <a className={st.textLink} href={level.link.href}>{level.link.label}<ArrowUpRight size={18} aria-hidden="true" /></a>}
      </li>)}</ol>
    </Section>

    <Section id="exemple" titleId="cas-title">
      <SectionHeading id="cas-title" question="À quoi ressemble un exercice ?" title="Des cas pratiques|tirés de votre métier."><p>{t.casesIntro}</p></SectionHeading>
      <Demo moments={t.demo} caption={{ kicker: `${shown.field} · ${shown.feature}`, title: shown.title }}><Scene /></Demo>
      <ul className={`${st.columns} ${s.cases}`}>{others.map(c => <li key={c.title}><span className={st.kicker}>{c.field} · {c.feature}</span><h3>{c.title}</h3><p>{nb(c.text)}</p></li>)}</ul>
      <p className={s.note}>Ces exemples sont des exercices de formation, adaptés à votre profession lors de la préparation.</p>
    </Section>

    <Section titleId="donnees-title" className={st.soft}>
      <div className={st.split}>
        <div>
          <Question>Et vos données ?</Question>
          <h2 id="donnees-title"><TwoTone text="Vos données.|Vos règles." /></h2>
          <p className={st.lead}>{t.dataIntro.replace(/ Nous passons en revue avec vous :$/, '')}</p>
          <p className={s.note}>Pour comparer les offres sous l’angle du RGPD, lisez notre <a href="/blog/chatgpt-claude-mistral-rgpd-guide-2026/">grille ChatGPT, Claude et Mistral</a>. Pour les données les plus sensibles, découvrez <a href="/ia-souveraine/">La Centrale</a>, notre plateforme d’IA souveraine.</p>
        </div>
        <Sheet icon={ShieldCheck} title="Ce que nous passons en revue avec vous" items={textItems(t.dataPoints.map(x => x.charAt(0).toUpperCase() + x.slice(1).replace(/ ;$/, '.')))} />
      </div>
    </Section>

    <Section titleId="comparer-title">
      <SectionHeading id="comparer-title" question="Est-ce le bon outil ?" title="Claude, ChatGPT,|Mistral ou Copilot ?"><p>Notre conseil : partir de l’outil que vos équipes utilisent déjà, puis choisir selon la tâche. Le niveau 1 peut comparer les outils sur les mêmes exercices.</p></SectionHeading>
      <ToolCards current={t.slug} />
    </Section>

    <Section id="modalites" titleId="session-title" className={st.soft}>
      <SectionHeading id="session-title" question="À quelles conditions ?" title="Préparons une session|adaptée à votre équipe."><p>Durée, attestation, accessibilité et financement : l’essentiel avant de réserver.</p></SectionHeading>
      <Practical items={practical} />
      <Funding />
    </Section>

    <Section titleId="suite-title">
      <SectionHeading id="suite-title" question="Et ensuite ?" title="Continuer|à votre rythme." />
      <LinkRows items={[integrationLink, dirigeantLink, soloLink, allTrainings]} />
    </Section>

    <FaqSection
      id="faq" className={st.soft} description="Abonnement, niveaux, données et financement : les réponses pour préparer votre formation." items={t.faq}
      heading={<><Question>Encore une question ?</Question><h2 id="faq-title"><TwoTone text={`Vos questions|sur la ${t.title.charAt(0).toLowerCase()}${t.title.slice(1)}.`} /></h2></>}
    />
    <PreAuditCTA title={t.cta.title} description={t.cta.text} />
  </main>;
}
