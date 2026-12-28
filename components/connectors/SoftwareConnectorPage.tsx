import { ArrowDown } from 'lucide-react';
import { commonConnectorFaq, type SoftwareConnector } from '@/lib/connectors-software';
import { nb } from '@/lib/typo';
import { BrandMark } from './BrandMark';
import { ConnectorPagesMarquee, SecuritySection, SurfacesSection } from './ConnectorBits';
import { AbilitiesSection, alternate, CompareSection, ConnectorCta, ConnectorFaq, ConnectorHero, LimitsSection, StepsSection, UsesSection } from './ConnectorSections';
import st from '../story/Story.module.css';
import s from './Connectors.module.css';

/** Gabarit des pages /connecteur-mcp/<logiciel>/ (production comptable). */
export default function SoftwareConnectorPage({ connector: c }: { connector: SoftwareConnector }) {
  const tracking = c.slug.replace(/-/g, '_');
  const generic = c.short === 'le logiciel';
  const tone = alternate();
  return <main className={st.story}>
    <ConnectorHero
      id="connecteur-title" crumbs={[{ label: 'Connecteurs MCP', href: '/connecteur-mcp/' }, { label: c.name }]} kicker={`Connecteur MCP ${c.name}`}
      title={[c.h1, c.h1Span]} lead={c.lead} connector={tracking} cta="Prendre rendez-vous"
      secondary={<a className={st.secondary} href="#capacites">Ce que fait le connecteur<ArrowDown size={17} aria-hidden="true" /></a>}
    >
      <aside className={s.permissionPanel} aria-labelledby="bref-title">
        <div className={s.panelBrand}><BrandMark name={c.name} logo={c.logo} /></div>
        <p className={s.panelLabel}>En bref</p>
        <h2 id="bref-title">{c.name}</h2>
        <ul>
          <li><span>Votre IA lit</span><strong className={s.settingOpen}>Oui</strong></li>
          <li><span>Votre IA agit</span><strong className={s.settingReview}>{c.write ? 'Sur votre accord' : 'À l’écran, sur accord'}</strong></li>
          <li><span>Utilisable dans</span><strong className={s.settingOpen}>Votre IA ou La Centrale</strong></li>
        </ul>
        <p className={s.panelNote}><strong>Pour démarrer{' '}:</strong> {nb(c.access)}</p>
      </aside>
    </ConnectorHero>

    {c.official && <CompareSection
      titleId="officiel-title" title={`${c.official.heading}|${c.official.headingSpan}`} text={c.official.text} column={c.official.column}
      caption={`Comparaison du ${c.official.column} et du connecteur Althoce`} rows={c.official.rows} note={c.official.note} className={tone()}
    />}
    <AbilitiesSection
      id="capacites" intro={`Votre IA ne voit et ne fait que ce que votre accès ${generic ? 'au logiciel' : `à ${c.short}`} permet.`} read={c.read} write={c.write} onScreen={c.onScreen}
      keep={{ title: 'Votre IA propose, vous validez.', text: 'Chaque type d’action se règle : autorisé, soumis à votre accord, ou bloqué. Nous conseillons l’accord requis pour tout ce qui écrit.' }} className={tone()}
    />
    <UsesSection demo={c.demo} target={c.short} uses={c.uses} className={tone()} />
    <LimitsSection name={c.short} limit={c.limit} cover={c.cover} className={tone()} />
    <SurfacesSection current={generic ? undefined : { name: c.short, logo: c.logo }} className={tone()} />
    <SecuritySection className={tone()} />
    <StepsSection steps={c.steps} className={tone()} />
    <ConnectorPagesMarquee current={c.slug} className={tone()} />
    <ConnectorFaq id={`faq-${c.slug}`} title={`Vos questions|sur le connecteur MCP ${c.name}.`} description="Des réponses courtes pour décider." items={[...c.faq, ...commonConnectorFaq(c.short)]} className={tone()} />
    <ConnectorCta id="connecteur-cta-title" title={['Branchez votre IA', `sur ${generic ? 'votre logiciel' : c.short}.`]} text="Votre IA propose, vous validez. Un conseiller Althoce le met en place avec vous." connector={tracking} />
  </main>;
}
