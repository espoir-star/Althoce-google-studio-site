import { Accessibility, Award, Clock3, GraduationCap, MapPin, ReceiptText, ShieldCheck, Target, Users, type LucideIcon } from 'lucide-react';
import type { PracticalIcon, PracticalItem } from '@/lib/formations';
import { nb } from '@/lib/typo';
import st from '../story/Story.module.css';
import s from './Training.module.css';

const icons: Record<PracticalIcon, LucideIcon> = {
  duree: Clock3, attestation: Award, accessibilite: Accessibility, perimetre: Target, frais: ReceiptText,
  groupe: Users, lieu: MapPin, prerequis: GraduationCap, donnees: ShieldCheck,
};

/** L’essentiel sous le titre d’une formation : durée, public, groupe, format. */
export function Facts({ items }: { items: { label: string; value: string }[] }) {
  return <dl className={`${st.container} ${s.facts}`}>{items.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{nb(item.value)}</dd></div>)}</dl>;
}

/** Informations pratiques d'une formation : une colonne par sujet, séparées par des filets. */
export function Practical({ items }: { items: PracticalItem[] }) {
  return <ul className={`${st.columns} ${st.columnsFour} ${s.practical}`}>{items.map(item => {
    const Icon = icons[item.icon];
    return <li key={item.title}><Icon size={20} strokeWidth={1.75} aria-hidden="true" /><h3>{item.title}</h3><p>{nb(item.text)}</p></li>;
  })}</ul>;
}
