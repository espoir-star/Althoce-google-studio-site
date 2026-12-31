import { ArrowDown, Check, Lock, ShieldCheck, Sunrise, UserCheck } from 'lucide-react';
import { portalBrief, portalDoes, portalGroups, portalNever, portalsFaq } from '@/lib/connectors-catalog';
import { nb } from '@/lib/typo';
import { Section, SectionHeading } from '../story/Story';
import { ConnectorPagesMarquee, SecuritySection, SurfacesSection } from './ConnectorBits';
import { alternate, ConnectorCta, ConnectorFaq, ConnectorHero } from './ConnectorSections';
import st from '../story/Story.module.css';
import s from './Connectors.module.css';

const toneClass = { info: s.briefInfo, accord: s.briefAccord, calme: s.briefCalm };

/** Page /connecteur-mcp/demarches-officielles/ : portails et sources officiels. */
export default function OfficialPortalsPage() {
  const tone = alternate();
  return <main className={st.story}>
    <ConnectorHero
      id="demarches-title" crumbs={[{ label: 'Connecteurs MCP', href: '/connecteur-mcp/' }, { label: 'Démarches officielles' }]} kicker="Démarches et portails officiels"
      title={['Vos démarches officielles,', 'préparées par votre IA.']}
      lead="Votre IA consulte chaque jour vos espaces officiels : impots.gouv, Urssaf, net-entreprises, INPI. Elle vous alerte, prépare les démarches et cite ses sources. Elle ne paie, ne déclare et ne signe jamais sans vous."
      connector="demarches_officielles" cta="Prendre rendez-vous"
      secondary={<a className={st.secondary} href="#portails">Voir les portails<ArrowDown size={17} aria-hidden="true" /></a>}
    >
      <aside className={`${s.permissionPanel} ${s.brief}`} aria-labelledby="point-title">
        <div className={s.briefHead}><span className={s.briefIcon}><Sunrise size={20} aria-hidden="true" /></span><div><p className={s.panelLabel}>Exemple de point du matin</p><h2 id="point-title">Ce que votre IA a relevé.</h2></div></div>
        <ul className={s.briefList}>{portalBrief.map(item => <li key={item.portal}>
          <div><strong>{item.portal}</strong><span>{item.text}</span></div>
          <em className={toneClass[item.tone]}>{item.tag}</em>
        </li>)}</ul>
        <p className={s.briefFoot}><ShieldCheck size={16} aria-hidden="true" />Rien n’a été payé, déclaré ni signé.</p>
      </aside>
    </ConnectorHero>

    <Section titleId="main-title" className={tone()}>
      <SectionHeading id="main-title" question="Qui garde la main ?" title="Elle prépare.|Vous décidez."><p>Sur les portails officiels, votre IA consulte et prépare. Tout ce qui engage votre entreprise ou vos clients passe par vous.</p></SectionHeading>
      <div className={s.guard}>
        <div>
          <h3><span className={st.rowIcon}><Check size={20} strokeWidth={1.75} aria-hidden="true" /></span>Ce que votre IA fait pour vous</h3>
          <ul>{portalDoes.map(x => <li key={x.title}><strong>{x.title}</strong> <span>{nb(x.text)}</span></li>)}</ul>
        </div>
        <div className={s.guardNever}>
          <h3><span className={`${st.rowIcon} ${s.guardIcon}`}><UserCheck size={20} strokeWidth={1.75} aria-hidden="true" /></span>Jamais sans vous</h3>
          <ul>{portalNever.map(x => <li key={x.title}><strong>{x.title}</strong> <span>{nb(x.text)}</span></li>)}</ul>
        </div>
      </div>
      <p className={s.guardNote}>Votre IA ne consulte que les pages que vous avez autorisées.</p>
    </Section>

    <Section id="portails" titleId="portails-title" className={tone()}>
      <SectionHeading id="portails-title" question="Quels portails suit-elle ?" title="Les portails|que votre IA consulte."><p>Pour une entreprise, avec ses propres accès. Pour un cabinet, avec les accès de ses clients, dans le cadre de son mandat.</p></SectionHeading>
      {portalGroups.map(group => <div key={group.id} className={s.portal}>
        <div className={s.portalHead}><h3>{group.title}</h3><p>{group.text}</p></div>
        <ul className={s.portalRows}>{group.items.map(p => <li key={p.name}>
          <h4>{p.name}</h4>
          <div><p>{nb(p.text)}</p>{p.limit && <p className={s.portalLimit}><Lock size={14} aria-hidden="true" /><span>{nb(p.limit)}</span></p>}</div>
        </li>)}</ul>
      </div>)}
    </Section>

    <SurfacesSection className={tone()} />
    <SecuritySection className={tone()} />
    <ConnectorPagesMarquee current="demarches-officielles" className={tone()} />
    <ConnectorFaq id="faq-demarches" title="Vos questions|sur les démarches officielles." description="Ce que votre IA fait, et ce qu’elle ne fait pas." items={portalsFaq} className={tone()} />
    <ConnectorCta id="demarches-cta-title" title={['Moins de temps sur les portails,', 'plus de temps pour vos clients.']} text="Un conseiller Althoce regarde avec vous les portails à brancher et vos règles." connector="demarches_officielles" />
  </main>;
}
