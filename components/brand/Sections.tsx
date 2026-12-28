import type { ReactNode } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { ArrowUpRight, CalendarDays, Check, Plus } from 'lucide-react';
import ContactForm from '../ContactForm';
import { PreAuditLink } from '../PreAuditLink';
import s from './Brand.module.css';

export type Faq = { q: string; a: string };
export type MethodStep = { n: string; title: string; desc: string };

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className={s.textLink} href={href}>{children}<ArrowUpRight size={18} aria-hidden="true" /></a>;
}
/** Lien texte vers le calendrier pré-audit (même style que TextLink, nouvel onglet, mesuré). */
export function PreAuditTextLink({ placement, children }: { placement: string; children: ReactNode }) {
  return <PreAuditLink placement={placement} className={s.textLink}>{children}<ArrowUpRight size={18} aria-hidden="true" /></PreAuditLink>;
}
export function Breadcrumb({ label }: { label: string }) {
  return <nav className={s.breadcrumb} aria-label="Fil d’Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><span aria-current="page">{label}</span></nav>;
}
export function PhotoHero({ title, description, image, alt, label, children }: { title: ReactNode; description: string; image: StaticImageData; alt: string; label: string; children?: ReactNode }) {
  return <section className={s.hero}><div className={`${s.container} ${s.heroGrid}`}><div><Breadcrumb label={label} /><h1>{title}</h1><p className={s.lead}>{description}</p>{children}</div><div className={s.heroPhoto}><Image src={image} alt={alt} fill priority sizes="(max-width: 900px) calc(100vw - 40px), 48vw" placeholder="blur" /></div></div></section>;
}
export function MethodSection({ id = 'method', title, description, steps, image, alt }: { id?: string; title: string; description: string; steps: MethodStep[]; image: StaticImageData; alt: string }) {
  return <section id={id} className={`${s.section} ${s.soft}`} aria-labelledby={`${id}-title`}><div className={s.container}><div className={s.sectionHeading}><h2 id={`${id}-title`}>{title}</h2><p>{description}</p></div><div className={s.methodGrid}><div className={s.methodPhoto}><Image src={image} alt={alt} fill sizes="(max-width: 900px) calc(100vw - 40px), 48vw" placeholder="blur" /></div><ol className={s.methodSteps}>{steps.map(item => <li key={item.n}><span>{item.n}</span><div><h3>{item.title}</h3><p>{item.desc}</p></div></li>)}</ol></div></div></section>;
}
/** Le point d’interrogation ne reste jamais seul sur sa ligne. */
const glue = (text: string) => text.replace(/ ([?!:;])/g, '\u00a0$1');
export function FaqItem({ item, id, group }: { item: Faq; id: string; group: string }) {
  return <details className={s.faqItem} name={group}><summary id={id}><span>{glue(item.q)}</span><Plus size={20} aria-hidden="true" /></summary><div role="region" aria-labelledby={id}><p>{item.a}</p></div></details>;
}
/** `heading` remplace le titre simple (question et titre en deux tons, components/story/Story.tsx). */
export function FaqSection({ id, title, heading, className = '', description, items, showContactLink = true }: { id: string; title?: string; heading?: ReactNode; className?: string; description: string; items: Faq[]; showContactLink?: boolean }) {
  return <section id={id} className={`${s.section} ${className}`} aria-labelledby={`${id}-title`}><div className={`${s.container} ${s.faqGrid}`}><div>{heading ?? <h2 id={`${id}-title`}>{title}</h2>}<p className={s.lead}>{description}</p>{showContactLink && <PreAuditTextLink placement="faq">Parlons de votre projet</PreAuditTextLink>}</div><div className={s.faqList}>{items.map((item,i) => <FaqItem key={item.q} item={item} id={`${id}-${i}`} group={id} />)}</div></div></section>;
}
/**
 * Bandeau bleu de bas de page : depuis le 17/12/2026, il contient le formulaire de contact (demande d'Espoir),
 * avec un lien pour réserver directement un créneau dans le calendrier pré-audit.
 */
export function PreAuditCTA({ id = 'pre-audit', title = <>Et si l’IA renforçait<br />votre expertise&nbsp;?</>, description = 'En 30 minutes, parlons de votre métier, de vos exigences et de ce qui prend trop de place aujourd’hui. Identifions un premier pas utile pour vos équipes.', note = '30 minutes ensemble. Sans engagement.' }: { id?: string; title?: ReactNode; description?: string; note?: string }) {
  return <section id={id} className={s.callSection} aria-labelledby={`${id}-title`}><div className={`${s.container} ${s.callContent} ${s.callForm}`}>
    <div className={s.callIntro}>
      <h2 id={`${id}-title`}>{title}</h2>
      <p>{description}</p>
      <ul className={s.callPromises}><li><Check size={16} aria-hidden="true" />Réponse sous 24 heures ouvrées</li><li><Check size={16} aria-hidden="true" />{note}</li></ul>
      <p className={s.callBook}><CalendarDays size={18} aria-hidden="true" /><span>Vous préférez choisir un créneau ? <PreAuditLink placement="bandeau" className={s.callBookLink}>Réserver directement<ArrowUpRight size={15} aria-hidden="true" /></PreAuditLink></span></p>
    </div>
    <ContactForm variant="band" placement="bandeau" />
  </div></section>;
}

