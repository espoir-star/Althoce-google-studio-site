import { PreAuditLink } from '@/components/PreAuditLink';
import Image from 'next/image';
import TrustStrip from '@/components/brand/TrustStrip';
import Program from './Program';
import Funding from './Funding';
import { ArrowUpRight, CalendarCheck, Check, Clock3, FileText, LayoutGrid, ShieldCheck } from 'lucide-react';
import { NextCards, PracticalTiles, dirigeantCard } from './SessionInfo';
import FormationCompare from './FormationCompare';
import { TextLink, PreAuditCTA, FaqSection } from '../brand/Sections';
import type { FormationDetail, RichLinkText } from '@/lib/formations';
import b from '../brand/Brand.module.css';
import s from './Formation.module.css';
const prepIcons=[LayoutGrid,FileText,ShieldCheck];
function RichLink({data}:{data:RichLinkText}) { return <>{data.before}<a href={data.href}>{data.linkText}</a>{data.after}</>; }
export default function FormationDetailClient({formation:f}:{formation:FormationDetail}) {
 const advanced=f.slug==='ia-avancee';
 return <main className={b.page}>
  <section className={s.hero}><div className={`${b.container} ${s.grid}`}><div><nav className={b.breadcrumb} aria-label="Fil d’Ariane"><a href="/">Accueil</a><span>/</span><a href="/services/formation-ia/">Formation IA</a><span>/</span><span aria-current="page">{f.title}</span></nav><h1>{f.title}.<br /><span>{f.individual?'Vos outils. Votre autonomie.':advanced?'Construite à partir de votre audit.':'Le programme de votre profession.'}</span></h1><p className={b.lead}>{f.chapo}</p><PreAuditLink placement="hero" className={b.primary}>Parlons de votre formation<ArrowUpRight size={18} aria-hidden="true" /></PreAuditLink></div><div className={s.photo}><Image src={f.individual?'/images/services/coaching-dirigeant.webp':advanced?'/images/home/atelier-equipes.webp':'/images/services/formation.webp'} alt="Un accompagnement pour apprendre à utiliser les outils IA dans un bureau." fill priority sizes="(max-width:900px) 90vw, 50vw" /></div></div></section>
  <TrustStrip className={b.container}/>
  <div className={`${b.container} ${s.facts}`}>{f.infos.map(item=><div key={item.label}><strong>{item.label}</strong><p>{item.value}</p></div>)}</div>
  {f.prep&&<section className={b.section} id="audit" aria-labelledby="audit-title"><div className={`${b.container} ${s.prep}`}><div><h2 id="audit-title">{f.prep.title[0]}<br /><span>{f.prep.title[1]}</span></h2><p className={b.lead}>{f.prep.text}</p></div><ul className={s.prepPoints}>{f.prep.points.map((p,i)=>{const Icon=prepIcons[i%prepIcons.length];return <li key={p.title}><Icon size={22} aria-hidden="true"/><strong>{p.title}</strong><p>{p.text}</p></li>;})}</ul></div></section>}
  <section className={b.section}><div className={`${b.container} ${s.grid}`}><div><h2>Des compétences<br /><span>pour votre quotidien.</span></h2><p className={b.lead}>{f.individual?'Deux cas sont sélectionnés avant la session. Vous pratiquez sur des données autorisées, testez les résultats et apprenez à faire évoluer vos outils.':advanced?'Les objectifs de la formation découlent de l’audit. Les cas, les données autorisées et les accès sont définis avant de commencer.':'Un programme commun à votre profession pour maîtriser les fondamentaux et expérimenter des outils réutilisables. Les exercices partent de situations types, avec des données fictives, anonymisées ou autorisées.'}</p>{f.infoNote&&<p className={s.note}><RichLink data={f.infoNote}/></p>}</div><ul className={s.checks}>{f.objectifs.map(x=><li key={x}><Check size={20} aria-hidden="true"/><span>{x}</span></li>)}</ul></div></section>
  <section className={`${b.section} ${s.soft}`} id="programme"><div className={`${b.container} ${s.programGrid}`}><div><h2>Une journée<br /><span>pour passer à la pratique.</span></h2><p className={b.lead}>{f.programIntro}</p>{f.durationNote&&<div className={s.minimum}><Clock3 size={22} aria-hidden="true"/><div><strong>{f.durationNote.title}</strong><p>{f.durationNote.text}</p></div></div>}<p className={s.note}>Les exemples de formation sont des supports d’apprentissage. Un déploiement en entreprise se cadre ensuite selon vos outils et vos règles.</p></div><Program name="programme" steps={f.timeline.map(m=>({time:m.horaire,title:m.titre,points:m.contenu,outcome:m.atelier?{label:m.atelier.label,text:m.atelier.description}:undefined}))}/></div></section>
  <section className={b.section}><div className={`${b.container} ${s.grid}`}><div className={s.photo}><Image src={advanced?'/images/services/formation.webp':'/images/home/atelier-equipes.webp'} alt="Des collègues pratiquent ensemble autour d’un ordinateur et d’un carnet." fill sizes="(max-width:900px) 90vw, 50vw" /></div><div><h2>{f.individual?'La journée se termine.':'La formation se termine.'}<br /><span>Les usages commencent.</span></h2><ul className={`${s.checks} ${s.ticks}`}>{f.deliverables.map(x=><li key={x}><Check size={18} aria-hidden="true"/><span>{x}</span></li>)}</ul>{f.followup&&<div className={s.followup}><CalendarCheck size={22} aria-hidden="true"/><div><strong>{f.individual?'Après le coaching':'Après la formation'}</strong><p>{f.followup}</p></div></div>}</div></div></section>
  {!f.individual&&<FormationCompare current={f.slug}/>}
  <section className={`${b.section} ${s.soft}`} id="modalites" aria-labelledby="modalites-title"><div className={b.container}>
   <div className={b.sectionHeading}><h2 id="modalites-title">Préparons une session<br /><span>adaptée à votre activité.</span></h2><p>{f.individual?'Prérequis, données et périmètre : l’essentiel avant de réserver.':'Durée, attestation, accessibilité et financement : l’essentiel avant de réserver.'}</p></div>
   <PracticalTiles items={f.practical}/>
   {f.showFunding !== false && <Funding/>}
   <NextCards cards={[f.next, dirigeantCard]} tools/>
   <TextLink href="/services/formation-ia/">Découvrir tous les parcours</TextLink>
  </div></section>
  <FaqSection id="faq" title={`Vos questions sur ${f.title}.`} description="Niveau, ateliers et suivi : les réponses pour préparer votre formation." items={f.faq}/>
  <PreAuditCTA title={f.ctaTitle} description={f.ctaBody}/>
 </main>;
}
