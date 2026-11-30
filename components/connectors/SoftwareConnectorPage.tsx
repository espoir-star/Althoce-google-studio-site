import { ArrowDown, ArrowUpRight, BookOpen, Check, FileSpreadsheet, Minus, Monitor, PenLine, ScanSearch, ShieldCheck, Link2 } from 'lucide-react';
import { FaqSection } from '../brand/Sections';
import { BookingLink } from './BookingLink';
import { BrandMark } from './BrandMark';
import { ConnectorPagesMarquee, SecuritySection, SurfacesSection } from './ConnectorBits';
import { commonConnectorFaq, type SoftwareConnector } from '@/lib/connectors-software';
import b from '../brand/Brand.module.css';
import s from './Connectors.module.css';

const useIcons = [ScanSearch, PenLine, Link2, FileSpreadsheet];

function Cell({ value, althoce }: { value: boolean | string; althoce?: boolean }) {
  const cls = `${althoce ? s.compareAlthoce : ''} ${value === false ? s.cellNo : typeof value === 'string' ? s.cellText : s.cellYes}`;
  return <td className={cls}>{value === true ? <><Check size={20} aria-hidden="true" /><span className={s.srOnly}>Oui</span></> : value === false ? <><Minus size={20} aria-hidden="true" /><span className={s.srOnly}>Non</span></> : value}</td>;
}

/** Gabarit des pages /connecteur-mcp/<logiciel>/ (production comptable). */
export default function SoftwareConnectorPage({ connector: c }: { connector: SoftwareConnector }) {
  const tracking = c.slug.replace(/-/g, '_');
  const faq = [...c.faq, ...commonConnectorFaq(c.short)];
  return <main className={b.page}>
    <section className={s.hero} aria-labelledby="connecteur-title"><div className={`${b.container} ${s.heroGrid}`}>
      <div>
        <nav className={b.breadcrumb} aria-label="Fil d’Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><a href="/connecteur-mcp/">Connecteurs MCP</a><span aria-hidden="true">/</span><span aria-current="page">{c.name}</span></nav>
        <p className={s.eyebrow}>Connecteur MCP {c.name}</p>
        <h1 id="connecteur-title">{c.h1}<br /><span>{c.h1Span}</span></h1>
        <p className={b.lead}>{c.lead}</p>
        <div className={s.heroActions}>
          <BookingLink connector={tracking} placement="hero" className={b.primary}>Prendre rendez-vous<ArrowUpRight size={18} aria-hidden="true" /></BookingLink>
          <a className={s.heroLink} href="#capacites">Ce que fait le connecteur<ArrowDown size={18} aria-hidden="true" /></a>
        </div>
      </div>
      <aside className={s.permissionPanel} aria-labelledby="bref-title">
        <div className={s.panelBrand}><BrandMark name={c.name} logo={c.logo} /></div>
        <p className={s.panelLabel}>En bref</p>
        <h2 id="bref-title">{c.name}</h2>
        <ul>
          <li><span>Votre IA lit</span><strong className={s.settingOpen}>Oui</strong></li>
          <li><span>Votre IA agit</span><strong className={s.settingReview}>{c.write ? 'Sur votre accord' : 'À l’écran, sur accord'}</strong></li>
          <li><span>Utilisable dans</span><strong className={s.settingOpen}>Votre IA ou La Centrale</strong></li>
        </ul>
        <p className={s.panelNote}><strong>Pour démarrer :</strong> {c.access}</p>
      </aside>
    </div></section>

    {c.official && <section className={b.section} aria-labelledby="officiel-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="officiel-title">{c.official.heading}<br /><span>{c.official.headingSpan}</span></h2><p>{c.official.text}</p></div>
      <div className={s.tableWrap}>
        <table className={s.compare}>
          <caption className={s.srOnly}>Comparaison du {c.official.column} et du connecteur Althoce</caption>
          <thead><tr><th scope="col">Ce que votre IA peut faire</th><th scope="col">{c.official.column}</th><th scope="col" className={s.compareAlthoce}>Connecteur Althoce</th></tr></thead>
          <tbody>{c.official.rows.map(row => <tr key={row.label}><th scope="row">{row.label}</th><Cell value={row.official} /><Cell value={row.althoce} althoce /></tr>)}</tbody>
        </table>
      </div>
      <p className={s.brandNote}>{c.official.note}</p>
    </div></section>}

    <section id="capacites" className={`${b.section} ${b.soft}`} aria-labelledby="capacites-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="capacites-title">Ce que fait<br /><span>le connecteur.</span></h2><p>Votre IA ne voit et ne fait que ce que votre accès {c.short === 'le logiciel' ? 'au logiciel' : `à ${c.short}`} permet.</p></div>
      <div className={s.capabilities}>
        <article><span className={s.capIcon}><BookOpen size={24} aria-hidden="true" /></span><h3>Votre IA consulte</h3><ul>{c.read.map(x => <li key={x}>{x}</li>)}</ul></article>
        {c.write
          ? <article className={s.capWrite}><span className={s.capIcon}><PenLine size={24} aria-hidden="true" /></span><h3>Votre IA agit, sur votre accord</h3><ul>{c.write.map(x => <li key={x}>{x}</li>)}</ul></article>
          : <article className={s.capWrite}><span className={s.capIcon}><Monitor size={24} aria-hidden="true" /></span><h3>Et directement dans le logiciel</h3><p className={s.capText}>{c.onScreen}</p></article>}
      </div>
      <div className={s.validation}><ShieldCheck size={28} aria-hidden="true" /><div><h3>Votre IA propose, vous validez.</h3><p>Chaque type d’action se règle : autorisé, soumis à votre accord, ou bloqué. Nous conseillons l’accord requis pour tout ce qui écrit.</p></div></div>
    </div></section>

    <section className={b.section} aria-labelledby="limites-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="limites-title">Là où {c.short} s’arrête,<br /><span>nous allons plus loin.</span></h2><p>Chaque logiciel a ses limites. Nous trouvons la voie qui les contourne, avec vos règles.</p></div>
      <div className={s.limitCover}>
        <article><p className={s.panelLabel}>Ce que le logiciel ne permet pas</p><p>{c.limit}</p></article>
        <article><p className={s.panelLabel}>Ce que nous faisons quand même</p><p>{c.cover}</p></article>
      </div>
    </div></section>

    <section className={`${b.section} ${b.soft}`} aria-labelledby="usages-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="usages-title">Quelques exemples<br /><span>de demandes.</span></h2><p>Des exemples d’usage, à adapter à vos dossiers.</p></div>
      <div className={s.uses}>{c.uses.map((u, i) => { const Icon = useIcons[i % useIcons.length]; return <article key={u.title}><span className={s.capIcon}><Icon size={22} aria-hidden="true" /></span><h3>{u.title}</h3><p>{u.text}</p></article>; })}</div>
    </div></section>

    <section className={b.section} aria-labelledby="etapes-title"><div className={b.container}>
      <div className={s.sectionHeading}><h2 id="etapes-title">En place<br /><span>en quatre étapes.</span></h2><p>Un conseiller Althoce fait la mise en route avec vous, en visio.</p></div>
      <ol className={s.steps}>{c.steps.map((st, i) => <li key={st.title}><span>{String(i + 1).padStart(2, '0')}</span><h3>{st.title}</h3><p>{st.desc}</p></li>)}</ol>
    </div></section>

    <SurfacesSection soft current={c.slug === 'quadratus-coala-indy' ? undefined : { name: c.short, logo: c.logo }} />
    <SecuritySection />
    <ConnectorPagesMarquee current={c.slug} soft />

    <FaqSection id={`faq-${c.slug}`} title={`Vos questions sur le connecteur MCP ${c.name}.`} description="Des réponses courtes pour décider." items={faq} showContactLink={false} />

    <section className={b.callSection} aria-labelledby="connecteur-cta-title"><div className={`${b.container} ${b.callContent}`}>
      <div><h2 id="connecteur-cta-title">Branchez votre IA<br />sur {c.short === 'le logiciel' ? 'votre logiciel' : c.short}.</h2><p>Votre IA propose, vous validez. Un conseiller Althoce le met en place avec vous.</p></div>
      <div className={b.callAction}><BookingLink connector={tracking} placement="final" className={b.primary}>Prendre rendez-vous avec un conseiller<ArrowUpRight size={18} aria-hidden="true" /></BookingLink><p>Calendrier dédié aux connecteurs.</p></div>
    </div></section>
  </main>;
}
