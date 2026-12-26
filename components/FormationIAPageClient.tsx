import Image from 'next/image';
import Funding from './formation/Funding';
import FormationCompare from './formation/FormationCompare';
import { PracticalTiles } from './formation/SessionInfo';
import type { PracticalItem } from '@/lib/formations';
import { ArrowUpRight } from 'lucide-react';
import { Breadcrumb, TextLink, FaqSection, PreAuditCTA } from './brand/Sections';
import TrustStrip from './brand/TrustStrip';
import { formationFaq } from '@/lib/formations';
import { formationCards } from '@/lib/formation-catalogue';
import { toolTrainings, toolTrainingUrl } from '@/lib/formations-outils';
import t from './formation/ToolTraining.module.css';
import b from './brand/Brand.module.css';
import s from './formation/Formation.module.css';
const practical: PracticalItem[] = [
  { icon: 'duree', title: 'Durée', text: 'Formations métier : à partir d’une journée de 7 heures, davantage si vos cas d’usage le demandent.' },
  { icon: 'groupe', title: 'Groupe', text: 'Jusqu’à 12 participants pour les formations métier ; 1 à 5 décideurs pour le parcours Dirigeant & Associés.' },
  { icon: 'lieu', title: 'Lieu', text: 'En présentiel ou en visioconférence. Le coaching Solo est individuel, en visio.' },
  { icon: 'accessibilite', title: 'Accessibilité', text: 'Nous préparons les modalités et les besoins d’aménagement avec vous.' },
];
export default function FormationIAPageClient() {
 return <main className={b.page}>
  <section className={s.hero}><div className={`${b.container} ${s.grid}`}><div><Breadcrumb label="Formation IA"/><h1>La formation IA.<br/><span>Une compétence qui se partage.</span></h1><p className={b.lead}>Professions réglementées et entreprises exigeantes : développez une pratique de l’IA adaptée à votre métier. Pour les équipes, un programme commun à la profession ou une formation construite après un audit de vos usages. Pour les décideurs et les indépendants, un parcours Dirigeant & Associés et un coaching Solo.</p><a className={b.primary} href="#formations">Choisir votre parcours<ArrowUpRight size={18} aria-hidden="true"/></a></div><div className={s.photo}><Image src="/images/services/formation.webp" alt="Une formatrice accompagne une petite équipe pendant un atelier dans un bureau." fill priority sizes="(max-width:900px) 90vw, 50vw"/></div></div></section>
  <TrustStrip className={b.container}/>
  <section className={b.section} id="formations"><div className={b.container}><div className={b.sectionHeading}><h2>Un point de départ<br/><span>pour chacun.</span></h2><p>En équipe ou en individuel : choisissez le parcours adapté à votre rôle et à votre pratique.</p></div><div className={s.courses}>{formationCards.map((f,i)=><article className={s.course} key={f.slug}><span className={s.courseNumber} aria-hidden="true">0{i+1}</span><h3>{f.title}</h3><p>{f.text}</p><small>{f.note}<br/>{f.duration}</small><a href={`/services/formation-ia/${f.slug}/`}>Découvrir le programme<ArrowUpRight size={20} aria-hidden="true"/></a></article>)}</div></div></section>
  <FormationCompare soft/>
  <section className={b.section} id="formations-outils" aria-labelledby="outils-title"><div className={b.container}><div className={b.sectionHeading}><h2 id="outils-title">Votre outil.<br/><span>Votre niveau.</span></h2><p>Votre équipe utilise déjà Claude, ChatGPT, Mistral ou Copilot ? Quatre parcours dédiés, de la prise en main à la construction d’agents.</p></div><div className={t.compare}>{toolTrainings.map(o=><a key={o.slug} href={toolTrainingUrl(o.slug)}><h3>{o.title}</h3><p>{o.card}</p><span className={t.compareLink}>Découvrir les trois niveaux<ArrowUpRight size={18} aria-hidden="true"/></span></a>)}</div></div></section>
  <section className={`${b.section} ${s.soft}`}><div className={`${b.container} ${s.grid}`}><div className={s.photo}><Image src="/images/home/atelier-equipes.webp" alt="Des collègues travaillent ensemble sur un cas pratique autour d’un carnet et d’un ordinateur." fill sizes="(max-width:900px) 90vw, 50vw"/></div><div><h2>Votre métier.<br/><span>Au cœur des exercices.</span></h2><p className={b.lead}>Un document à synthétiser, un assistant à configurer, une information à vérifier : chaque parcours part de situations de travail, jamais d’une démonstration générale.</p><ul className={s.checks}><li><span><strong>Avant.</strong> Comprendre les attentes et vérifier le niveau.</span></li><li><span><strong>Pendant.</strong> Essayer, comparer et améliorer sur des cas concrets.</span></li><li><span><strong>Après.</strong> Des supports et un suivi adapté au parcours, à J+30 pour les équipes et les dirigeants, à J+15 pour le Solo.</span></li></ul></div></div></section>
  <section className={b.section} id="modalites" aria-labelledby="modalites-title"><div className={b.container}><div className={b.sectionHeading}><h2 id="modalites-title">Préparée pour vous.<br/><span>Accessible à votre équipe.</span></h2><p>Durée, groupe, lieu et financement : l’essentiel avant de choisir.</p></div><PracticalTiles items={practical}/><Funding/></div></section>
  <FaqSection id="faq-formations" title="Avant de vous lancer." description="Niveau, outils et organisation : les repères utiles." items={formationFaq}/>
  <PreAuditCTA title="Et si votre équipe passait à la pratique ?" description="Parlons de vos usages et du niveau de vos équipes lors d’un premier échange de 30 minutes offert."/>
 </main>;
}
