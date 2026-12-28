import { cloneElement, isValidElement, type ReactNode } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Check, type LucideIcon } from 'lucide-react';
import { PreAuditLink } from '@/components/PreAuditLink';
import { dots, nb, prose } from '@/lib/typo';
import s from './Story.module.css';

/**
 * L’ADN de l’accueil pour les autres pages : question en tête de section, titre en deux tons, listes à filets.
 * Plan et règles : docs/plan-adn-pages-2026-12.md.
 */

/** La question à laquelle la section répond. */
export function Question({ children }: { children: ReactNode }) {
  return <p className={s.question}>{children}</p>;
}

/**
 * Titre en deux tons. « Noir|bleu » fixe la coupure ; sinon la dernière phrase passe en bleu. Une phrase unique reste
 * noire.
 */
/** « faut-il » ne se coupe pas au trait d’union. */
export const keep = (text: string) => nb(text).split(/(\S+-\S+)/).map((part, i) => i % 2 ? <span key={i} style={{ whiteSpace: 'nowrap' }}>{part}</span> : part);
export function TwoTone({ text }: { text: string }) {
  const [, first, last] = text.match(/^([^|]+)\|(.+)$/) ?? text.match(/^(.+[.?!])\s+([^.?!]+[.?!])$/) ?? [];
  return last ? <>{keep(first)}{' '}<span className={s.accent}>{keep(last)}</span></> : <>{keep(text)}</>;
}

export function Section({ id, titleId, className = '', children }: { id?: string; titleId: string; className?: string; children: ReactNode }) {
  return <section id={id} className={`${s.section} ${className}`} aria-labelledby={titleId}><div className={s.container}>{children}</div></section>;
}

/** Un paragraphe de texte simple reçoit les espaces insécables du français. */
const tidy = (node: ReactNode) => isValidElement<{ children?: ReactNode }>(node) && typeof node.props.children === 'string' ? cloneElement(node, {}, nb(node.props.children)) : node;

export function SectionHeading({ id, question, title, children }: { id: string; question: string; title: string; children?: ReactNode }) {
  return <div className={s.heading}>
    <div><Question>{nb(question)}</Question><h2 id={id}><TwoTone text={title} /></h2></div>
    {children && <div>{tidy(children)}</div>}
  </div>;
}

export type Crumb = { label: string; href?: string };
export function Crumbs({ items }: { items: Crumb[] }) {
  return <nav className={s.breadcrumb} aria-label="Fil d’Ariane">
    <a href="/">Accueil</a>
    {items.map(item => <span key={item.label} style={{ display: 'contents' }}><span aria-hidden="true">/</span>{item.href ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}</span>)}
  </nav>;
}

type HeroProps = {
  id: string; crumbs: Crumb[]; /** À qui la page s’adresse. */ audience?: string; title: ReactNode; lead: string;
  photo: { src: string; alt: string; message: [string, string]; position?: string };
  cta: string; secondary?: ReactNode; children?: ReactNode;
};
/** Haut de page : le message à gauche, une photo et une phrase à droite, puis ce qui suit (parcours, partenaires). */
export function StoryHero({ id, crumbs, audience, title, lead, photo, cta, secondary, children }: HeroProps) {
  return <section className={s.hero} aria-labelledby={id}>
    <div className={`${s.container} ${s.heroGrid}`}>
      <div>
        <Crumbs items={crumbs} />
        {audience && <p className={s.audience}>{dots(audience)}</p>}
        <h1 id={id}>{title}</h1>
        <p className={s.lead}>{nb(lead)}</p>
        <div className={s.actions}><PreAuditLink placement="hero" className={s.primary}>{cta}<ArrowUpRight size={18} aria-hidden="true" /></PreAuditLink>{secondary}</div>
        <p className={s.note}><Check size={16} aria-hidden="true" />Pré-audit offert · 30 min · Sans engagement</p>
      </div>
      <div className={s.photo}>
        <Image src={photo.src} alt={photo.alt} fill priority sizes="(max-width: 900px) calc(100vw - 42px), (max-width: 1280px) 48vw, 573px" style={photo.position ? { objectPosition: photo.position } : undefined} />
        <p className={s.message}>{photo.message[0]} <strong>{photo.message[1]}</strong></p>
      </div>
    </div>
    {children}
  </section>;
}

export type StoryLink = { title: string; text: string; href: string };
/** Liste de liens à filets fins. */
export function LinkRows({ items, single = false }: { items: StoryLink[]; single?: boolean }) {
  return <ul className={`${s.links} ${single ? s.linksOne : ''}`}>{items.map(item => <li key={item.href}>
    <a className={s.link} href={item.href}><div><h3>{item.title}</h3><p>{nb(item.text)}</p></div><span className={s.arrow}><ArrowUpRight size={17} aria-hidden="true" /></span></a>
  </li>)}</ul>;
}

/** Une ligne discrète de liens, sous une section. */
export function InlineLinks({ label, name, items }: { label: ReactNode; name: string; items: { title: string; href: string }[] }) {
  return <nav className={s.inline} aria-label={name}>{label}<ul>{items.map(item => <li key={item.href}><a href={item.href}>{item.title}</a></li>)}</ul></nav>;
}

/** « Ce qui vous est remis » : une feuille à cocher. */
export function Sheet({ icon: Icon, title, items, children }: { icon: LucideIcon; title: string; items: { key: string; node: ReactNode }[]; children?: ReactNode }) {
  return <div className={s.sheet}>
    <p className={s.sheetHead}><span className={s.rowIcon}><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>{title}</p>
    <ul>{items.map(item => <li key={item.key}><Check size={18} strokeWidth={2.25} aria-hidden="true" /><span>{item.node}</span></li>)}</ul>
    {children}
  </div>;
}
export const textItems = (items: readonly string[]) => items.map(item => ({ key: item, node: prose(item) }));
