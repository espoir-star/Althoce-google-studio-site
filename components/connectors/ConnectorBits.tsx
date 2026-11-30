import { ArrowUpRight, BookOpen, Bot, LayoutGrid, MapPin, MessagesSquare, ShieldCheck } from 'lucide-react';
import { statusLabel, type ConnectorStatus } from '@/lib/connectors-catalog';
import { softwareConnectors } from '@/lib/connectors-software';
import b from '../brand/Brand.module.css';
import s from './Connectors.module.css';

const statusClass: Record<ConnectorStatus, string> = { disponible: s.statusDisponible, pret: s.statusPret, etude: s.statusEtude };

export function StatusBadge({ value }: { value: ConnectorStatus }) {
  return <span className={`${s.status} ${statusClass[value]}`}>{statusLabel[value]}</span>;
}

/** Où s'utilise un connecteur : l'IA du client, La Centrale ou toute autre IA agentique. */
export function SurfacesSection({ id = 'utiliser', soft = false }: { id?: string; soft?: boolean }) {
  return <section className={`${b.section} ${soft ? b.soft : ''}`} aria-labelledby={`${id}-title`}><div className={b.container}>
    <div className={s.sectionHeading}><h2 id={`${id}-title`}>Utilisez-le<br /><span>là où vous travaillez.</span></h2><p>Le même connecteur s’utilise depuis l’IA de vos équipes, depuis La Centrale ou depuis votre solution d’IA agentique.</p></div>
    <div className={s.surfaces}>
      <article><span className={s.capIcon}><MessagesSquare size={22} aria-hidden="true" /></span><h3>Dans votre IA</h3><p>Le connecteur s’ajoute à l’IA que vos équipes utilisent déjà.</p><ul className={s.aiTools} aria-label="IA compatibles"><li>Claude</li><li>ChatGPT</li><li>Copilot</li></ul></article>
      <article className={s.surfaceMain}><span className={s.capIcon}><LayoutGrid size={22} aria-hidden="true" /></span><h3>Dans La Centrale</h3><p>La plateforme IA d’Althoce réunit vos agents, vos connecteurs, vos accès et vos règles au même endroit.</p><a className={s.inlineLink} href="/ia-souveraine/">Découvrir La Centrale<ArrowUpRight size={16} aria-hidden="true" /></a></article>
      <article><span className={s.capIcon}><Bot size={22} aria-hidden="true" /></span><h3>Dans toute autre IA agentique</h3><p>Votre plateforme d’agents accepte les connecteurs standard ? Le nôtre s’y branche aussi.</p></article>
    </div>
  </div></section>;
}

/** Vos données et vos droits, commun aux pages connecteurs. */
export function RightsSection({ soft = false }: { soft?: boolean }) {
  return <section className={`${b.section} ${soft ? b.soft : ''}`} aria-labelledby="donnees-title"><div className={b.container}>
    <div className={s.sectionHeading}><h2 id="donnees-title">Vos données<br /><span>et vos droits.</span></h2><p>Vous gardez la main sur ce que l’IA voit et sur ce qu’elle fait.</p></div>
    <div className={s.rights}>
      <article><ShieldCheck size={24} aria-hidden="true" /><h3>L’accès que vous donnez</h3><p>Votre IA ne voit et ne fait que ce que votre accès permet. Chaque action se règle : autorisée, soumise à votre accord, ou bloquée.</p></article>
      <article><BookOpen size={24} aria-hidden="true" /><h3>Des données personnelles&nbsp;?</h3><p>Nous conseillons une offre professionnelle de votre IA, avec un contrat de traitement des données. Claude Team en fait partie.</p></article>
      <article><MapPin size={24} aria-hidden="true" /><h3>Tout doit rester chez vous&nbsp;?</h3><p>Avec La Centrale, vos agents et vos connecteurs fonctionnent sur une plateforme installée en France ou sur vos serveurs.</p><a className={s.inlineLink} href="/ia-souveraine/">Découvrir La Centrale</a></article>
    </div>
  </div></section>;
}

/** Liens vers les autres pages connecteurs de production comptable. */
export function OtherConnectors({ current }: { current?: string }) {
  const links = [{ slug: 'pennylane', name: 'Pennylane' }, ...softwareConnectors.map(c => ({ slug: c.slug, name: c.name }))].filter(l => l.slug !== current);
  return <section className={b.section} aria-labelledby="autres-title"><div className={b.container}>
    <div className={s.sectionHeading}><h2 id="autres-title">Les autres logiciels<br /><span>que nous branchons.</span></h2><p>Paie, banque, messagerie, démarches officielles : retrouvez tout le catalogue sur la page Connecteurs.</p></div>
    <ul className={s.otherLinks}>
      {links.map(l => <li key={l.slug}><a href={`/connecteurs/${l.slug}/`}>{l.name}<ArrowUpRight size={15} aria-hidden="true" /></a></li>)}
      <li><a href="/connecteurs/demarches-officielles/">Démarches officielles<ArrowUpRight size={15} aria-hidden="true" /></a></li>
      <li><a className={s.otherAll} href="/connecteurs/">Tous les connecteurs<ArrowUpRight size={15} aria-hidden="true" /></a></li>
    </ul>
  </div></section>;
}
