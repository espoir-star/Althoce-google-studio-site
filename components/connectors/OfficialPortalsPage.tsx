import { ArrowDown, ArrowUpRight, Check, Lock, ShieldCheck, Sunrise } from 'lucide-react';
import { FaqSection } from '../brand/Sections';
import { BookingLink } from './BookingLink';
import { ConnectorPagesMarquee, SecuritySection, SurfacesSection } from './ConnectorBits';
import { portalBrief, portalDoes, portalGroups, portalNever, portalsFaq } from '@/lib/connectors-catalog';
import b from '../brand/Brand.module.css';
import s from './Connectors.module.css';

const toneClass = { info: s.briefInfo, accord: s.briefAccord, calme: s.briefCalm };

/** Page /connecteur-mcp/demarches-officielles/ : portails et sources officiels. */
export default function OfficialPortalsPage() {
  return <main className={b.page}>
    <section className={s.hero} aria-labelledby="demarches-title"><div className={`${b.container} ${s.heroGrid}`}>
      <div>
        <nav className={b.breadcrumb} aria-label="Fil d’Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><a href="/connecteur-mcp/">Connecteurs MCP</a><span aria-hidden="true">/</span><span aria-current="page">Démarches officielles</span></nav>
        <p className={s.eyebrow}>Démarches et portails officiels</p>
        <h1 id="demarches-title">Vos démarches officielles,<br /><span>préparées par votre IA.</span></h1>
        <p className={b.lead}>Votre IA consulte chaque jour vos espaces officiels : impots.gouv, Urssaf, net-entreprises, INPI. Elle vous alerte, prépare les démarches et cite ses sources. Elle ne paie, ne déclare et ne signe jamais sans vous.</p>
        <div className={s.heroActions}>
          <BookingLink connector="demarches_officielles" placement="hero" className={b.primary}>Prendre rendez-vous<ArrowUpRight size={18} aria-hidden="true" /></BookingLink>
          <a className={s.heroLink} href="#portails">Voir les portails<ArrowDown size={18} aria-hidden="true" /></a>
        </div>
      </div>
      <aside className={`${s.permissionPanel} ${s.brief}`} aria-labelledby="point-title">
        <div className={s.briefHead}><span className={s.briefIcon}><Sunrise size={20} aria-hidden="true" /></span><div><p className={s.panelLabel}>Exemple de point du matin</p><h2 id="point-title">Ce que votre IA a relevé.</h2></div></div>
        <ul className={s.briefList}>{portalBrief.map(item => <li key={item.portal}>
          <div><strong>{item.portal}</strong><span>{item.text}</span></div>
          <em className={toneClass[item.tone]}>{item.tag}</em>
        </li>)}</ul>
        <p className={s.briefFoot}><ShieldCheck size={16} aria-hidden="true" />Rien n’a été payé, déclaré ni signé.</p>
      </aside>
    </div></section>

    <section className={b.section} aria-labelledby="main-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="main-title">Elle prépare.<br /><span>Vous décidez.</span></h2><p>Sur les portails officiels, votre IA consulte et prépare. Tout ce qui engage votre entreprise ou vos clients passe par vous.</p></div>
      <div className={s.guard}>
        <article className={s.guardDoes}>
          <p className={s.panelLabel}>Ce que votre IA fait pour vous</p>
          <ul>{portalDoes.map(x => <li key={x.title}><span className={s.guardCheck}><Check size={15} aria-hidden="true" /></span><div><strong>{x.title}</strong><span>{x.text}</span></div></li>)}</ul>
        </article>
        <article className={s.guardNever}>
          <p className={s.panelLabel}>Jamais sans vous</p>
          <ul>{portalNever.map(x => <li key={x.title}><span className={s.guardLock}><Lock size={15} aria-hidden="true" /></span><div><strong>{x.title}</strong><span>{x.text}</span></div></li>)}</ul>
        </article>
      </div>
      <p className={s.guardNote}>Votre IA ne consulte que les pages que vous avez autorisées.</p>
    </div></section>

    <section id="portails" className={`${b.section} ${b.soft}`} aria-labelledby="portails-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="portails-title">Les portails<br /><span>que votre IA consulte.</span></h2><p>Pour une entreprise, avec ses propres accès. Pour un cabinet, avec les accès de ses clients, dans le cadre de son mandat.</p></div>
      {portalGroups.map((group, i) => <div key={group.id} className={s.sheet}>
        <div className={s.sheetHead}><span className={s.sheetNumber} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{group.title}</h3><p>{group.text}</p></div>
        <ul className={s.sheetRows}>{group.items.map(p => <li key={p.name}>
          <h4>{p.name}</h4>
          <div><p>{p.text}</p>{p.limit && <p className={s.sheetLimit}><Lock size={14} aria-hidden="true" /><span>{p.limit}</span></p>}</div>
        </li>)}</ul>
      </div>)}
    </div></section>

    <SurfacesSection />
    <SecuritySection soft />
    <ConnectorPagesMarquee current="demarches-officielles" />

    <FaqSection id="faq-demarches" title="Vos questions sur les démarches officielles." description="Ce que votre IA fait, et ce qu’elle ne fait pas." items={portalsFaq} showContactLink={false} />

    <section className={b.callSection} aria-labelledby="demarches-cta-title"><div className={`${b.container} ${b.callContent}`}>
      <div><h2 id="demarches-cta-title">Moins de temps sur les portails,<br />plus de temps pour vos clients.</h2><p>Un conseiller Althoce regarde avec vous les portails à brancher et vos règles.</p></div>
      <div className={b.callAction}><BookingLink connector="demarches_officielles" placement="final" className={b.primary}>Prendre rendez-vous avec un conseiller<ArrowUpRight size={18} aria-hidden="true" /></BookingLink><p>Calendrier dédié aux connecteurs.</p></div>
    </div></section>
  </main>;
}
