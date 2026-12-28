import { ArrowDown, ArrowUpRight, Plug } from 'lucide-react';
import { pennylane } from '@/lib/connectors-content';
import { nb } from '@/lib/typo';
import { Question, Section, Sheet, textItems, TwoTone } from '../story/Story';
import { BookingLink } from './BookingLink';
import { ConnectorPagesMarquee, SecuritySection, SurfacesSection } from './ConnectorBits';
import { AbilitiesSection, alternate, CompareSection, ConnectorCta, ConnectorFaq, ConnectorHero, StepsSection, UsesSection } from './ConnectorSections';
import st from '../story/Story.module.css';
import s from './Connectors.module.css';

const AI_TOOLS = ['Claude', 'ChatGPT', 'Copilot', 'La Centrale', 'Autres IA compatibles MCP'];

/** Page /connecteur-mcp/pennylane/ : la trame des pages logiciels, avec la comparaison d’abord et l’offre sur rendez-vous. */
export default function PennylanePage() {
  const tone = alternate();
  return <main className={st.story}>
    <ConnectorHero
      id="pennylane-title" crumbs={[{ label: 'Connecteurs MCP', href: '/connecteur-mcp/' }, { label: 'Pennylane' }]} kicker="Connecteur MCP Pennylane"
      title={['Votre IA branchée sur vos dossiers Pennylane.', 'En lecture et en écriture.']}
      lead="Avec le connecteur Althoce, votre IA ne se contente pas de lire vos dossiers. Elle catégorise, lettre, rapproche et passe les écritures dans Pennylane. Elle propose, vous validez chaque écriture."
      connector="pennylane" cta="Prendre rendez-vous"
      extra={<ul className={s.aiTools} aria-label="IA compatibles">{AI_TOOLS.map(t => <li key={t}>{t}</li>)}</ul>}
      secondary={<a className={st.secondary} href="#ecriture">Voir ce que l’écriture change<ArrowDown size={17} aria-hidden="true" /></a>}
    >
      <aside className={s.permissionPanel} aria-labelledby="permissions-title">
        <p className={s.panelLabel}>Exemple dans Claude</p>
        <h2 id="permissions-title">Chaque type d’action a son réglage.</h2>
        <ul>{pennylane.permissions.map(p => <li key={p.action}><span>{p.action}</span><strong className={p.setting === 'Toujours autorisé' ? s.settingOpen : s.settingReview}>{p.setting}</strong></li>)}</ul>
        <p className={s.panelNote}>{nb('Exemple de réglage. Nous conseillons « validation requise » pour toutes les écritures.')}</p>
      </aside>
    </ConnectorHero>

    <CompareSection
      id="ecriture" titleId="ecriture-title" title="Le connecteur officiel lit.|Le connecteur Althoce écrit aussi."
      text="Pennylane propose son propre connecteur, en lecture seule à ce jour. Votre IA peut alors analyser un dossier et dire ce qu’il faut faire. La saisie reste à faire dans Pennylane. Le connecteur Althoce ajoute l’écriture : votre IA prépare le travail dans le dossier, et vous validez."
      column="Connecteur officiel de Pennylane" caption="Comparaison du connecteur officiel de Pennylane et du connecteur Althoce" rows={pennylane.comparison} className={tone()}
    />
    <AbilitiesSection
      intro="Votre IA ne voit et ne fait que ce que l’accès Pennylane du cabinet permet." read={pennylane.read} readTitle="Lecture" write={pennylane.write} writeTitle="Écriture"
      keep={{ title: 'Votre IA propose, le cabinet valide.', text: 'Dans Claude, chaque type d’action se règle sur « toujours autorisé », « validation requise » ou « bloqué ». Nous conseillons « validation requise » pour toutes les écritures. Dans ChatGPT, les actions d’écriture demandent une confirmation par défaut.' }} className={tone()}
    />
    <UsesSection demo={pennylane.demo} target="Pennylane" uses={pennylane.uses} className={tone()} />
    <SurfacesSection current={{ name: 'Pennylane', logo: '/logos/connecteurs/pennylane.svg' }} className={tone()} />
    <SecuritySection className={tone()} />

    <Section id="rendez-vous" titleId="rdv-title" className={tone()}>
      <div className={st.split}>
        <div className={s.offerText}>
          <Question>Que recevez-vous&nbsp;?</Question>
          <h2 id="rdv-title"><TwoTone text="Sur rendez-vous,|branché avec vous." /></h2>
          <p className={st.lead}>Un conseiller Althoce branche le connecteur avec vous sur votre cabinet. Nous regardons ensemble vos dossiers, vos logiciels et le nombre de comptes.</p>
          <BookingLink placement="offre" className={st.primary}>Prendre rendez-vous avec un conseiller<ArrowUpRight size={18} aria-hidden="true" /></BookingLink>
          <p className={s.offerNote}>Choisissez un créneau dans notre calendrier dédié aux connecteurs.</p>
        </div>
        <Sheet icon={Plug} title="Le connecteur Pennylane, mis en place avec vous" items={textItems(pennylane.offer)} />
      </div>
    </Section>

    <StepsSection steps={pennylane.steps} className={tone()} />
    <ConnectorPagesMarquee current="pennylane" className={tone()} />
    <ConnectorFaq id="faq-pennylane" title="Vos questions|sur le connecteur Pennylane." description="Des réponses courtes pour décider." items={pennylane.faq} className={tone()} />
    <ConnectorCta id="pennylane-cta-title" title={['Branchez le connecteur', 'sur votre cabinet.']} text="Votre IA propose, vous validez. Un conseiller Althoce le met en place avec vous." connector="pennylane" />
  </main>;
}
