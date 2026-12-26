import { Accessibility, ArrowUpRight, Award, Clock3, GraduationCap, MapPin, ReceiptText, ShieldCheck, Target, Users, type LucideIcon } from 'lucide-react';
import type { NextCard, PracticalIcon, PracticalItem } from '@/lib/formations';
import { toolTrainings, toolTrainingUrl } from '@/lib/formations-outils';
import { formationCompare } from '@/lib/formation-catalogue';
import s from './Formation.module.css';

const icons: Record<PracticalIcon, LucideIcon> = {
  duree: Clock3, attestation: Award, accessibilite: Accessibility, perimetre: Target, frais: ReceiptText,
  groupe: Users, lieu: MapPin, prerequis: GraduationCap, donnees: ShieldCheck,
};

/** Informations pratiques d'une formation : une tuile par sujet, à la place d'un paragraphe. */
export function PracticalTiles({ items }: { items: PracticalItem[] }) {
  return <ul className={s.practical}>{items.map(item => {
    const Icon = icons[item.icon];
    return <li key={item.title}><Icon size={22} aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></li>;
  })}</ul>;
}

export const dirigeantCard: NextCard = { kicker: 'Vous dirigez l’entreprise ?', title: 'Formation IA Dirigeant & Associés', text: 'Pour 1 à 5 décideurs : pratiquer, encadrer les usages et préparer une feuille de route à 90 jours.', href: '/services/formation-ia/coaching-dirigeant/' };
export const soloCard: NextCard = { kicker: 'Vous êtes indépendant ?', title: 'Coaching IA Solo', text: 'Un accompagnement individuel, en visio, sur deux cas de votre métier.', href: '/services/formation-ia/coaching-independant/' };
export const hubCard: NextCard = { kicker: 'Vous hésitez encore ?', title: 'Tous les parcours de formation IA', text: 'En équipe ou en individuel : comparez les formats et choisissez votre point de départ.', href: '/services/formation-ia/' };

/** Les deux formations d'équipe, présentées comme suite d'un autre parcours. */
export const teamCards: NextCard[] = formationCompare.options.map(o => ({ kicker: o.kicker, title: o.title, text: o.tagline, href: `/services/formation-ia/${o.slug}/` }));

/** Cartes « pour aller plus loin ». `tools` ajoute la carte des formations par outil ; `pair` les place sur deux colonnes, sans libellé. */
export function NextCards({ cards, tools = false, pair = false }: { cards: NextCard[]; tools?: boolean; pair?: boolean }) {
  return <div className={pair ? s.nextPair : s.nextBlock}>
    {!pair && <p className={s.nextLabel}>Pour aller plus loin</p>}
    <div className={s.nextCards}>
      {cards.map(card => <a key={card.href} className={s.nextCard} href={card.href}>
        <small>{card.kicker}</small><h3>{card.title}</h3><p>{card.text}</p>
        <span className={s.nextArrow}>Découvrir<ArrowUpRight size={18} aria-hidden="true" /></span>
      </a>)}
      {tools && <div className={s.nextCard}>
        <small>Votre équipe utilise déjà un outil ?</small><h3>Formations par outil</h3><p>Trois niveaux par outil, de la prise en main à la construction.</p>
        <span className={s.nextChips}>{toolTrainings.map(t => <a key={t.slug} href={toolTrainingUrl(t.slug)}>{t.title}</a>)}</span>
      </div>}
    </div>
  </div>;
}
