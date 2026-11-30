import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { FaqSection } from '../brand/Sections';
import { BookingLink } from './BookingLink';
import { OtherConnectors, StatusBadge, SurfacesSection } from './ConnectorBits';
import { portalGroups, portalGuardrails, portalsFaq } from '@/lib/connectors-catalog';
import b from '../brand/Brand.module.css';
import s from './Connectors.module.css';

/** Page /connecteurs/demarches-officielles/ : portails et sources officiels. */
export default function OfficialPortalsPage() {
  return <main className={b.page}>
    <section className={s.hero} aria-labelledby="demarches-title"><div className={`${b.container} ${s.heroGrid}`}>
      <div>
        <nav className={b.breadcrumb} aria-label="Fil d’Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><a href="/connecteurs/">Connecteurs</a><span aria-hidden="true">/</span><span aria-current="page">Démarches officielles</span></nav>
        <p className={s.eyebrow}>Démarches et portails officiels</p>
        <h1 id="demarches-title">Vos démarches officielles,<br /><span>préparées par votre IA.</span></h1>
        <p className={b.lead}>Votre IA consulte chaque jour vos espaces officiels : impots.gouv, Urssaf, net-entreprises, INPI. Elle vous alerte, prépare les démarches et cite ses sources. Elle ne paie, ne déclare et ne signe jamais sans vous.</p>
        <div className={s.heroActions}>
          <BookingLink connector="demarches_officielles" placement="hero" className={b.primary}>Prendre rendez-vous<ArrowUpRight size={18} aria-hidden="true" /></BookingLink>
          <a className={s.heroLink} href="#portails">Voir les portails<ArrowDown size={18} aria-hidden="true" /></a>
        </div>
      </div>
      <aside className={s.permissionPanel} aria-labelledby="garde-fous-title">
        <p className={s.panelLabel}>Vous gardez la main</p>
        <h2 id="garde-fous-title">Ce que votre IA ne fait jamais seule.</h2>
        <ul className={s.guardrails}>{portalGuardrails.map(g => <li key={g.title}><strong>{g.title}</strong><span>{g.text}</span></li>)}</ul>
      </aside>
    </div></section>

    <section id="portails" className={`${b.section} ${b.soft}`} aria-labelledby="portails-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="portails-title">Les portails<br /><span>que votre IA consulte.</span></h2><p>Pour une entreprise, avec ses propres accès. Pour un cabinet, avec les accès de ses clients, dans le cadre de son mandat.</p></div>
      {portalGroups.map(group => <div key={group.id} className={s.portalGroup}>
        <h3 className={s.groupTitle}>{group.title}</h3>
        <div className={s.portals}>{group.items.map(p => <article key={p.name} className={s.portal}>
          <header><h4>{p.name}</h4><StatusBadge value={p.status} /></header>
          <p>{p.text}</p>
          {p.limit && <p className={s.portalLimit}><strong>À savoir :</strong> {p.limit}</p>}
        </article>)}</div>
      </div>)}
      <p className={s.brandNote}>Statuts : « Disponible », déjà en service chez au moins un client ; « Prêt à activer », il s’active avec votre accès ; « Sur étude », la voie est identifiée et nous l’ouvrons avec vous.</p>
    </div></section>

    <SurfacesSection />
    <OtherConnectors current="demarches-officielles" />

    <FaqSection id="faq-demarches" title="Vos questions sur les démarches officielles." description="Ce que votre IA fait, et ce qu’elle ne fait pas." items={portalsFaq} showContactLink={false} />

    <section className={b.callSection} aria-labelledby="demarches-cta-title"><div className={`${b.container} ${b.callContent}`}>
      <div><h2 id="demarches-cta-title">Moins de temps sur les portails,<br />plus de temps pour vos clients.</h2><p>Un conseiller Althoce regarde avec vous les portails à brancher et vos règles.</p></div>
      <div className={b.callAction}><BookingLink connector="demarches_officielles" placement="final" className={b.primary}>Prendre rendez-vous avec un conseiller<ArrowUpRight size={18} aria-hidden="true" /></BookingLink><p>Calendrier dédié aux connecteurs.</p></div>
    </div></section>
  </main>;
}
