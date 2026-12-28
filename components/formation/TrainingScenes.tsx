import type { ReactNode } from 'react';
import { BookOpen, Bot, CalendarCheck, Check, ClipboardCheck, ClipboardList, FileText, Flag, FlaskConical, FolderOpen, Mail, ScrollText, ShieldCheck, Sparkles, UserCheck, Workflow } from 'lucide-react';
import { Block, demoStyles as s } from '../story/Demo';
import type { ToolSlug } from '@/lib/formations-outils';
import type { TrainingSlug } from '@/lib/training-pages';
import type { CityScene } from '@/lib/formation-cities';

/** Une illustration par page de formation : un exercice, en trois blocs. Des situations fictives, sans client ni chiffre. */
const Tick = () => <Check size={15} strokeWidth={2.5} />;
const List = ({ items }: { items: readonly string[] }) => <ul className={s.list}>{items.map(item => <li key={item}><Tick />{item}</li>)}</ul>;
const Pairs = ({ children }: { children: ReactNode }) => <ul className={s.pairs}>{children}</ul>;
const Pill = ({ tone, children }: { tone?: 'go' | 'ok' | 'care'; children: ReactNode }) => <span className={s.pill} data-tone={tone}>{children}</span>;
const Ok = ({ children }: { children: ReactNode }) => <Pill tone="ok"><Check size={12} strokeWidth={2.5} />{children}</Pill>;
const Chips = ({ items }: { items: readonly string[] }) => <ul className={s.chips}>{items.map(item => <li key={item}>{item}</li>)}</ul>;

/** Page Formation IA : avant, pendant, après. */
export function HubScene() {
  return <>
    <Block n={1} icon={ClipboardCheck} title="Préparation"><Pairs>
      <li>Niveau du groupe<Ok>Vérifié</Ok></li>
      <li>Données d’exercice<Ok>Autorisées</Ok></li>
    </Pairs></Block>
    <Block n={2} icon={FileText} title="L’exercice" full>
      <p className={s.text}>« Résume ce document et cite les passages utilisés. »</p>
      <ul className={`${s.pairs} ${s.never}`}><li>Informations clés<Ok>Contrôlées</Ok></li><li>Une date<Pill tone="care">À corriger</Pill></li></ul>
    </Block>
    <Block n={3} icon={CalendarCheck} title="Point de suivi"><List items={['Ce qui est adopté', 'Ce qui bloque encore']} /></Block>
  </>;
}

function Metier() {
  return <>
    <Block n={1} icon={ScrollText} title="Compte rendu de rendez-vous"><Chips items={['Points à relever', 'Présentation', 'Ton à garder']} /></Block>
    <Block n={2} icon={Bot} title="L’assistant de l’équipe" full><Pairs>
      <li>Consignes<Ok>Rédigées</Ok></li>
      <li>Exemples<Ok>Ajoutés</Ok></li>
      <li>Données<Pill>Fictives</Pill></li>
    </Pairs></Block>
    <Block n={3} icon={FlaskConical} title="Premier essai"><Pairs>
      <li>Décisions du rendez-vous<Ok>Complètes</Ok></li>
      <li>Date du prochain point<Pill tone="care">À corriger</Pill></li>
    </Pairs></Block>
  </>;
}

function Perso() {
  return <>
    <Block n={1} icon={ClipboardList} title="Les cas retenus"><Pairs>
      <li>Relances des pièces<Pill tone="go">Cas principal</Pill></li>
      <li>Synthèse de dossier<Pill>Second cas</Pill></li>
    </Pairs></Block>
    <Block n={2} icon={Bot} title="Votre assistant" full><List items={['Votre procédure, traduite en consignes', 'Vos critères de validation']} /></Block>
    <Block n={3} icon={FlaskConical} title="Deux essais"><Pairs>
      <li>Situation courante<Ok>Conforme</Ok></li>
      <li>Exception<Pill tone="care">Consigne à revoir</Pill></li>
    </Pairs></Block>
  </>;
}

function Solo() {
  return <>
    <Block n={1} icon={ClipboardList} title="Vos deux cas"><List items={['Rédiger mes comptes rendus', 'Suivre les demandes reçues']} /></Block>
    <Block n={2} icon={Bot} title="Votre assistant" full><Chips items={['Instructions', 'Exemples', 'Essai corrigé']} /></Block>
    <Block n={3} icon={Workflow} title="Votre prototype" action="Valider"><List items={['Une demande arrive', 'Une réponse est préparée']} /></Block>
  </>;
}

function Dirigeant() {
  return <>
    <Block n={1} icon={ClipboardList} title="Vos trois opportunités"><Pairs>
      <li>Relances clients<Pill tone="go">Premier pilote</Pill></li>
      <li>Comptes rendus<Pill>Ensuite</Pill></li>
      <li>Analyse de contrats<Pill>Plus tard</Pill></li>
    </Pairs></Block>
    <Block n={2} icon={ShieldCheck} title="Votre cadre d’usage" full><Pairs>
      <li>Reformuler un courrier<Ok>Autorisé</Ok></li>
      <li>Résumer un dossier client<Pill tone="care">Sensible</Pill></li>
      <li>Partager un mot de passe<Pill tone="care">Interdit</Pill></li>
    </Pairs></Block>
    <Block n={3} icon={Flag} title="Votre plan à 90 jours"><Chips items={['Un responsable', 'Des jalons', 'Trois indicateurs']} /></Block>
  </>;
}

export const trainingScenes: Record<TrainingSlug, () => ReactNode> = {
  'ia-fondamentaux': Metier, 'ia-avancee': Perso, 'coaching-independant': Solo, 'coaching-dirigeant': Dirigeant,
};

function Claude() {
  return <>
    <Block n={1} icon={BookOpen} title="Le Skill du cabinet"><Chips items={['Trame de la note', 'Ton', 'Contrôles']} /></Block>
    <Block n={2} icon={FileText} title="Note de synthèse" full><List items={['Activité de l’exercice rédigée', 'Points à signaler au client']} /></Block>
    <Block n={3} icon={UserCheck} title="Relecture"><Pairs>
      <li>Chiffre d’affaires<Ok>Vérifié</Ok></li>
      <li>Charges<Pill tone="care">À vérifier</Pill></li>
    </Pairs></Block>
  </>;
}
function ChatGpt() {
  return <>
    <Block n={1} icon={FolderOpen} title="Le projet « Annonces »"><Chips items={['Charte de l’agence', 'Consignes', 'Fiche du bien']} /></Block>
    <Block n={2} icon={FileText} title="Annonce proposée" full><p className={s.text}>« Appartement traversant, séjour lumineux, au calme sur cour. »</p></Block>
    <Block n={3} icon={UserCheck} title="Relecture"><Pairs>
      <li>Surface<Ok>Vérifiée</Ok></li>
      <li>Étage<Pill tone="care">À confirmer</Pill></li>
    </Pairs></Block>
  </>;
}
function Mistral() {
  return <>
    <Block n={1} icon={BookOpen} title="Le Skill de l’étude"><Chips items={['Formules', 'Présentation', 'Mentions']} /></Block>
    <Block n={2} icon={FileText} title="Courrier préparé" full><List items={['Destinataire repris du dossier', 'Pièces à fournir listées']} /></Block>
    <Block n={3} icon={UserCheck} title="Relecture du clerc"><Pairs>
      <li>Formule d’appel<Ok>Conforme</Ok></li>
      <li>Référence du dossier<Pill tone="care">À confirmer</Pill></li>
    </Pairs></Block>
  </>;
}
function Copilot() {
  return <>
    <Block n={1} icon={Mail} title="Derniers échanges"><List items={['Demandes en attente', 'Pièces déjà reçues']} /></Block>
    <Block n={2} icon={CalendarCheck} title="Ordre du jour" full><List items={['Point sur le dossier', 'Pièces à compléter']} /></Block>
    <Block n={3} icon={UserCheck} title="Après la réunion"><Pairs>
      <li>Compte rendu<Ok>Relu</Ok></li>
      <li>Actions<Pill tone="care">À attribuer</Pill></li>
    </Pairs></Block>
  </>;
}
export const toolScenes: Record<ToolSlug, () => ReactNode> = { claude: Claude, chatgpt: ChatGpt, mistral: Mistral, copilot: Copilot };

/** Pages par ville : l’exercice propre à la ville (lib/formation-cities.ts). */
export function CityExercise({ scene }: { scene: CityScene }) {
  return <>
    <Block n={1} icon={FolderOpen} title="Les documents de l’exercice"><Chips items={scene.sources} /></Block>
    <Block n={2} icon={Sparkles} title="L’IA prépare" full><List items={scene.prepared} /></Block>
    <Block n={3} icon={UserCheck} title="Vos équipes vérifient"><Pairs>
      <li>{scene.check}<Pill tone="care">À confirmer</Pill></li>
    </Pairs></Block>
  </>;
}
