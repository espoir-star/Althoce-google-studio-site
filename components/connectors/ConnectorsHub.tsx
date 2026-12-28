import { ArrowDown, ArrowUpRight, Check, Inbox, Plug, UserCheck } from 'lucide-react';
import { hubFaq } from '@/lib/connectors-catalog';
import { Section, SectionHeading } from '../story/Story';
import Demo from '../story/Demo';
import Scene from '../story/Scene';
import { BookingLink } from './BookingLink';
import { ConnectorPagesMarquee, SecuritySection, SurfacesSection } from './ConnectorBits';
import { alternate, ConnectorCta, ConnectorFaq, ConnectorHero, StepsList } from './ConnectorSections';
import LogoWall from './LogoWall';
import st from '../story/Story.module.css';
import s from './Connectors.module.css';

/** La mise en place d’un connecteur sur mesure, dans l’ordre. */
const steps = [
  { title: 'Nous partons de vos logiciels', desc: 'Un conseiller Althoce regarde vos outils et ce que votre IA doit pouvoir y faire.' },
  { title: 'Nous choisissons la bonne voie', desc: 'Il a une API ? Nous construisons le connecteur, et nous allons souvent plus loin que celui de l’éditeur. Il n’en a pas ? Fermé, installé sur vos postes ou utilisé à distance, nous savons le brancher quand même.' },
  { title: 'Nous le branchons avec vous', desc: 'Vous choisissez ce que l’IA fait seule et ce qui demande votre accord. Puis elle se met au travail.' },
];

/**
 * Page /connecteur-mcp/ : volontairement simple (demande d'Espoir, 30/11/2026). Avec API, nous construisons le
 * connecteur ; sans API, Althoce sait quand même brancher le logiciel. Un seul mur de logos sans cases
 * (familles en filtres), sans statut, et un seul bandeau bleu en fin de page (le pied de page n'ajoute pas le sien).
 * Le récit suit celui de l'accueil : un exemple, où l'utiliser, avec quels logiciels, vos données, la mise en place.
 */
export default function ConnectorsHub() {
  const tone = alternate();
  return <main className={st.story}>
    <ConnectorHero
      id="connecteurs-title" crumbs={[{ label: 'Connecteurs MCP' }]} kicker="Connecteurs MCP sur mesure"
      title={['Vos logiciels, branchés sur l’IA.', 'Même ceux qui n’ont pas de connecteur.']}
      lead="Althoce crée les connecteurs MCP qui permettent à votre IA de travailler dans vos outils : logiciel comptable, CRM, ERP, logiciel métier. Vous l’utilisez depuis Claude, ChatGPT, Copilot, La Centrale ou toute autre solution d’IA agentique."
      connector="hub" cta="Parlons de vos logiciels"
      secondary={<a className={st.secondary} href="#catalogue">Voir les logiciels branchés<ArrowDown size={17} aria-hidden="true" /></a>}
    >
      <aside className={s.permissionPanel} aria-labelledby="api-title">
        <p className={s.panelLabel}>Une seule question</p>
        <h2 id="api-title">Votre logiciel a{'‑'}t{'‑'}il une API&nbsp;?</h2>
        <div className={s.apiCase}><span className={s.apiYes}>Oui</span><p><strong>Nous construisons votre connecteur.</strong> Votre IA consulte vos données et agit dans le logiciel, avec vos règles.</p></div>
        <div className={s.apiCase}><span className={s.apiNo}>Non</span><p><strong>Pas d’inquiétude.</strong> Althoce sait aussi brancher les logiciels qui n’ont pas d’API.</p></div>
        <p className={s.panelNote}>Comment&nbsp;? Nous vous le montrons en rendez-vous, sur votre logiciel.</p>
      </aside>
    </ConnectorHero>

    <Section titleId="exemple-title" className={tone()}>
      <SectionHeading id="exemple-title" question="À quoi cela ressemble ?" title="Vous demandez.|Votre IA va chercher la réponse."><p>Plus besoin de copier vos données d’un écran à l’autre : votre IA les lit là où elles sont, dans la limite de vos accès.</p></SectionHeading>
      <Demo moments={['Vous demandez, depuis votre IA.', 'Le connecteur ouvre les logiciels autorisés.', 'Votre IA prépare, et vous validez.']}><Scene blocks={[
        { icon: UserCheck, kind: 'bubble', title: 'Votre demande', text: 'Quels justificatifs manquent ce mois-ci ? Prépare les relances.' },
        { icon: Plug, title: 'Connecteur Althoce', full: true, pairs: [['Logiciel comptable', 'Lu', 'ok'], ['CRM', 'Lu', 'ok'], ['Paie', 'Non ouverte', 'plain']] },
        { icon: Inbox, title: 'Relances préparées', pairs: [['Justificatifs manquants', 'Listés', 'ok'], ['Envoi aux clients', 'Votre accord', 'care']], buttons: ['Valider', 'Modifier'] },
      ]} /></Demo>
    </Section>

    <SurfacesSection className={tone()} />

    <Section id="catalogue" titleId="catalogue-title" className={tone()}>
      <SectionHeading id="catalogue-title" question="Avec quels logiciels ?" title="Voici quelques logiciels|que nous avons déjà branchés."><p>Le vôtre n’y est pas ? Il peut sans doute être branché aussi.</p></SectionHeading>
      <LogoWall />
      <div className={s.otherCard}>
        <div><h3>Et tous les autres logiciels.</h3><p>CRM, ERP, logiciel métier, outil interne, base de données… Votre famille de logiciels n’est pas dans la liste&nbsp;? Elle peut sans doute être branchée aussi.</p></div>
        <ul className={s.otherPoints}>
          <li><Check size={18} aria-hidden="true" />Avec ou sans API</li>
          <li><Check size={18} aria-hidden="true" />Installé sur vos postes ou en ligne</li>
          <li><Check size={18} aria-hidden="true" />Nous regardons votre cas pendant l’échange</li>
        </ul>
        <BookingLink connector="hub" placement="autres_logiciels" className={st.primary}>Parlons de votre logiciel<ArrowUpRight size={18} aria-hidden="true" /></BookingLink>
      </div>
      <p className={s.brandNote}>Les noms et logos cités appartiennent à leurs éditeurs. Althoce n’est affilié à aucun de ces éditeurs.</p>
    </Section>

    <SecuritySection className={tone()} />

    <Section titleId="sur-mesure-title" className={tone()}>
      <SectionHeading id="sur-mesure-title" question="Comment le mettre en place ?" title="Un connecteur|fait pour vos outils."><p>Chaque entreprise a ses logiciels. Nous partons des vôtres, pas d’un catalogue figé.</p></SectionHeading>
      <StepsList steps={steps} />
    </Section>

    <ConnectorPagesMarquee className={tone()} />
    <ConnectorFaq id="faq-connecteurs" title="Vos questions|sur les connecteurs MCP." description="L’essentiel avant de brancher votre IA sur vos outils." items={hubFaq} className={tone()} />
    <ConnectorCta id="hub-cta-title" title={['Votre logiciel,', 'branché sur votre IA.']} text="Dites-nous quels outils vous utilisez. Nous vous montrons comment les brancher, avec ou sans API." connector="hub" />
  </main>;
}
