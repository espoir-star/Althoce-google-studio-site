import { ArrowDown, ArrowUpRight, Check, Puzzle, ShieldCheck, Unplug, UserCheck } from 'lucide-react';
import { Breadcrumb, FaqSection } from '../brand/Sections';
import { BookingLink } from './BookingLink';
import { StatusBadge, SurfacesSection } from './ConnectorBits';
import { catalogFamilies, hubFaq, statusMeaning, type ConnectorStatus } from '@/lib/connectors-catalog';
import b from '../brand/Brand.module.css';
import s from './Connectors.module.css';

const legend: ConnectorStatus[] = ['disponible', 'pret', 'etude'];

/**
 * Page /connecteurs/ : volontairement simple (demande d'Espoir, 30/11/2026). Avec API, nous construisons le
 * connecteur ; sans API, Althoce sait quand même brancher le logiciel. Le détail se découvre en rendez-vous.
 */
export default function ConnectorsHub() {
  return <main className={b.page}>
    <section className={s.hero} aria-labelledby="connecteurs-title"><div className={`${b.container} ${s.heroGrid}`}>
      <div>
        <Breadcrumb label="Connecteurs" />
        <p className={s.eyebrow}>Connecteurs IA sur mesure</p>
        <h1 id="connecteurs-title">Vos logiciels, branchés sur l’IA.<br /><span>Même ceux qui n’ont pas de connecteur.</span></h1>
        <p className={b.lead}>Althoce crée les connecteurs qui permettent à votre IA de travailler dans vos outils : logiciel comptable, CRM, ERP, logiciel métier. Vous l’utilisez depuis Claude, ChatGPT, Copilot, La Centrale ou toute autre solution d’IA agentique.</p>
        <div className={s.heroActions}>
          <BookingLink connector="hub" placement="hero" className={b.primary}>Parlons de vos logiciels<ArrowUpRight size={18} aria-hidden="true" /></BookingLink>
          <a className={s.heroLink} href="#catalogue">Voir les logiciels déjà branchés<ArrowDown size={18} aria-hidden="true" /></a>
        </div>
      </div>
      <aside className={`${s.permissionPanel} ${s.apiPanel}`} aria-labelledby="api-title">
        <p className={s.panelLabel}>Une seule question</p>
        <h2 id="api-title">Votre logiciel a‑t‑il une API&nbsp;?</h2>
        <div className={s.apiCase}><span className={s.apiYes}>Oui</span><p><strong>Nous construisons votre connecteur.</strong> Votre IA consulte vos données et agit dans le logiciel, avec vos règles.</p></div>
        <div className={s.apiCase}><span className={s.apiNo}>Non</span><p><strong>Pas d’inquiétude.</strong> Althoce sait aussi brancher les logiciels qui n’ont pas d’API.</p></div>
        <p className={s.panelNote}>Comment ? Nous vous le montrons en rendez-vous, sur votre logiciel.</p>
      </aside>
    </div></section>

    <section className={b.section} aria-labelledby="sur-mesure-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="sur-mesure-title">Un connecteur<br /><span>fait pour vos outils.</span></h2><p>Chaque entreprise a ses logiciels. Nous partons des vôtres, pas d’un catalogue figé.</p></div>
      <div className={s.rights}>
        <article><Puzzle size={24} aria-hidden="true" /><h3>Avec une API</h3><p>Nous construisons le connecteur qui permet à votre IA de lire vos données et d’agir dans le logiciel. Souvent plus loin que le connecteur officiel, quand il existe.</p></article>
        <article><Unplug size={24} aria-hidden="true" /><h3>Sans API</h3><p>Logiciel fermé, installé sur vos postes ou utilisé à distance : n’ayez pas peur, nous savons le brancher quand même.</p></article>
        <article><UserCheck size={24} aria-hidden="true" /><h3>Mis en place avec vous</h3><p>Un conseiller Althoce regarde vos outils, choisit la bonne voie et branche le connecteur avec vous.</p></article>
      </div>
    </div></section>

    <SurfacesSection soft />

    <section className={b.section} aria-labelledby="main-title"><div className={b.container}>
      <div className={s.validation}><ShieldCheck size={28} aria-hidden="true" /><div><h3 id="main-title">Vous gardez la main.</h3><p>Votre IA propose, vous validez. Chaque action se règle : autorisée, soumise à votre accord, ou bloquée. Sur les portails officiels, elle ne paie, ne déclare et ne signe jamais sans vous.</p></div></div>
    </div></section>

    <section id="catalogue" className={`${b.section} ${b.soft}`} aria-labelledby="catalogue-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="catalogue-title">Des logiciels déjà branchés.<br /><span>Et tous les autres, sur étude.</span></h2><p>Voici les logiciels pour lesquels un connecteur existe déjà ou est prêt à activer. Le vôtre n’y est pas ? Il peut sans doute être branché aussi.</p></div>
      <ul className={s.legend} aria-label="Statuts des connecteurs">{legend.map(v => <li key={v}><StatusBadge value={v} /><span>{statusMeaning[v]}</span></li>)}</ul>
      <div className={s.families}>
        {catalogFamilies.map((f, i) => <article key={f.id} id={f.id} className={`${s.family} ${i === 0 ? s.familyMain : ''}`}>
          <h3>{f.title}</h3>
          <p>{f.text}</p>
          <ul className={s.familyItems}>{f.items.map(item => <li key={item.name}>
            {item.href
              ? <a href={item.href}><span className={s.itemName}>{item.name}{item.note && <small>{item.note}</small>}<ArrowUpRight size={14} aria-hidden="true" /></span><StatusBadge value={item.status} /></a>
              : <span className={s.itemRow}><span className={s.itemName}>{item.name}{item.note && <small>{item.note}</small>}</span><StatusBadge value={item.status} /></span>}
          </li>)}</ul>
          {f.href && <a className={s.hubMore} href={f.href}>{f.linkLabel}<ArrowUpRight size={18} aria-hidden="true" /></a>}
        </article>)}
        <article className={`${s.family} ${s.familyOther}`}>
          <h3>Autres logiciels</h3>
          <p>CRM, ERP, logiciel métier, outil interne, base de données… Votre famille de logiciels n’est pas dans la liste ? Elle peut sans doute être branchée aussi.</p>
          <ul className={s.otherPoints}>
            <li><Check size={18} aria-hidden="true" />Avec ou sans API</li>
            <li><Check size={18} aria-hidden="true" />Installé sur vos postes ou en ligne</li>
            <li><Check size={18} aria-hidden="true" />Nous regardons votre cas pendant l’échange</li>
          </ul>
          <BookingLink connector="hub" placement="autres_logiciels" className={s.hubMore}>Parlons de votre logiciel<ArrowUpRight size={18} aria-hidden="true" /></BookingLink>
        </article>
      </div>
      <p className={s.brandNote}>Les noms cités sont des marques de leurs éditeurs. Althoce n’est affilié à aucun de ces éditeurs.</p>
    </div></section>

    <FaqSection id="faq-connecteurs" title="Vos questions sur les connecteurs." description="L’essentiel avant de brancher votre IA sur vos outils." items={hubFaq} showContactLink={false} />

    <section className={b.callSection} aria-labelledby="hub-cta-title"><div className={`${b.container} ${b.callContent}`}>
      <div><h2 id="hub-cta-title">Votre logiciel,<br />branché sur votre IA.</h2><p>Dites-nous quels outils vous utilisez. Nous vous montrons comment les brancher, avec ou sans API.</p></div>
      <div className={b.callAction}><BookingLink connector="hub" placement="final" className={b.primary}>Prendre rendez-vous avec un conseiller<ArrowUpRight size={18} aria-hidden="true" /></BookingLink><p>Calendrier dédié aux connecteurs.</p></div>
    </div></section>
  </main>;
}
