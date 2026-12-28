import type { ReactNode } from 'react';
import { Bot, CalendarCheck, Check, CheckCheck, ClipboardList, FileCheck, FileText, Flag, FolderCheck, Gauge, GraduationCap, Lightbulb, ListChecks, LockKeyhole, MessageSquare, PackageCheck, ScanText, SlidersHorizontal, Sparkles, TrendingUp, UserCheck, Wrench } from 'lucide-react';
import { Block, demoRank, demoStyles as s } from '../story/Demo';

/**
 * Une illustration par page de service, en trois blocs : un bloc par temps de l’exemple (`example`,
 * lib/services-content.ts). Des situations de principe, sans chiffre, sans client et sans promesse.
 */
const Tick = () => <Check size={15} strokeWidth={2.5} />;
const List = ({ items }: { items: string[] }) => <ul className={s.list}>{items.map(item => <li key={item}><Tick />{item}</li>)}</ul>;
const Pairs = ({ children }: { children: ReactNode }) => <ul className={s.pairs}>{children}</ul>;
const Pill = ({ tone, children }: { tone?: 'go' | 'ok' | 'care'; children: ReactNode }) => <span className={s.pill} data-tone={tone}>{children}</span>;

function Audit() {
  return <>
    <Block n={1} icon={ClipboardList} title="Relancer les pièces manquantes"><Pairs>
      <li>À quel rythme<em>Chaque semaine</em></li>
      <li>Avec quels outils<em>Messagerie et tableur</em></li>
    </Pairs></Block>
    <Block n={2} icon={Gauge} title="Effort et contraintes"><Pairs>
      <li>Temps passé<span className={s.gauge}><span style={{ width: '82%' }} /></span></li>
      <li>Difficulté du projet<span className={s.gauge}><span style={{ width: '30%' }} /></span></li>
      <li>Données<Pill tone="care"><LockKeyhole size={12} strokeWidth={2.25} />À protéger</Pill></li>
    </Pairs></Block>
    <Block n={3} icon={Flag} title="Votre décision" full><Pairs>
      <li>Relances des pièces<Pill tone="go">À lancer en premier</Pill></li>
      <li>Comptes rendus<Pill>Ensuite</Pill></li>
    </Pairs></Block>
  </>;
}

function Integration() {
  return <>
    <Block n={1} icon={ListChecks} title="L’IA retenue pour l’équipe"><Pairs>
      <li>Rédaction et documents<em>Offre professionnelle</em></li>
    </Pairs></Block>
    <Block n={2} icon={SlidersHorizontal} title="Vos réglages">
      <Pairs>
        <li>Comptes nominatifs<span className={s.toggle} /></li>
        <li>Droits par équipe<span className={s.toggle} /></li>
        <li>Conservation limitée<span className={s.toggle} /></li>
      </Pairs>
      <ul className={`${s.chips} ${s.never}`}><li data-label>À ne jamais saisir</li><li data-tone="never">Mots de passe</li><li data-tone="never">Données bancaires</li></ul>
    </Block>
    <Block n={3} icon={GraduationCap} title="Équipe formée" full><List items={['Règles d’usage partagées', 'Point sur les usages à 30 jours']} /></Block>
  </>;
}

function Automation() {
  return <>
    <Block n={1} icon={FileText} title="Une facture arrive par mail" />
    <Block n={2} icon={ScanText} title="Informations relevées" full><Pairs>
      <li>Fournisseur<Pill tone="ok"><Check size={12} strokeWidth={2.5} />Reconnu</Pill></li>
      <li>Échéance<Pill tone="ok"><Check size={12} strokeWidth={2.5} />Relevée</Pill></li>
      <li>Référence du dossier<Pill tone="care">À confirmer</Pill></li>
    </Pairs></Block>
    <Block n={3} icon={FolderCheck} title="Dossier prêt" action="Vérifier"><p className={s.text}>Une information attend votre confirmation avant la mise à jour.</p></Block>
  </>;
}

function Agent() {
  return <>
    <Block n={1} icon={MessageSquare} title="Une demande client"><p className={s.text}>« Bonjour, il me faudrait l’attestation de mon dossier pour vendredi. »</p></Block>
    <Block n={2} icon={Bot} title="Votre agent IA" full><List items={['Demande comprise : une attestation', 'Dossier retrouvé dans votre logiciel', 'Réponse rédigée, pièce jointe ajoutée']} /></Block>
    <Block n={3} icon={UserCheck} title="Votre accord"><div className={s.buttons}><span className={s.button}>Valider l’envoi</span><span className={`${s.button} ${s.buttonLight}`}>Modifier</span></div></Block>
  </>;
}

function Development() {
  return <>
    <Block n={1} icon={Lightbulb} title="Le besoin"><p className={s.text}>« Voir d’un coup d’œil les dossiers incomplets, sans ouvrir trois logiciels. »</p></Block>
    <div className={`${s.block} ${s.window}`} style={demoRank(1)}>
      <div className={s.windowBar}><i /><i /><i /><p>Suivi des dossiers</p><span className={s.n}>2</span></div>
      <div className={`${s.body} ${s.windowBody}`}><Pairs>
        <li>Dossier A<Pill tone="ok">Complet</Pill></li>
        <li>Dossier B<Pill tone="care">Pièce manquante</Pill></li>
        <li>Dossier C<Pill>À relire</Pill></li>
      </Pairs></div>
    </div>
    <Block n={3} icon={PackageCheck} title="Mis en service, puis transmis" full><List items={['Testé sur vos cas réels', 'Documentation et prise en main']} /></Block>
  </>;
}

function Chatbot() {
  return <>
    <div className={`${s.block} ${s.bubble}`} style={demoRank(0)}><p>Quelles pièces faut-il pour ouvrir un dossier ?</p></div>
    <Block n={2} icon={ScanText} title="Passages retrouvés"><ul className={s.chips}><li>Procédure d’accueil</li><li>Liste des pièces</li></ul></Block>
    <Block n={3} icon={Sparkles} title="Réponse de l’assistant" full>
      <p className={s.text}>Une pièce d’identité, un justificatif de domicile et le formulaire signé.</p>
      <p className={s.source}><FileCheck size={14} strokeWidth={2} />Source : procédure d’accueil</p>
      <div className={s.buttons} style={{ marginTop: 13 }}><span className={`${s.button} ${s.buttonLight}`}>Parler à une personne</span></div>
    </Block>
  </>;
}

function Employee() {
  return <>
    <Block n={1} icon={FolderCheck} title="Réuni ce matin"><List items={['Pièces du dossier rassemblées', 'Échanges de la veille résumés']} /></Block>
    <Block n={2} icon={CheckCheck} title="Prêt à partir" full><List items={['Relance rédigée', 'Créneau de rendez-vous proposé']} /></Block>
    <Block n={3} icon={UserCheck} title="À vous de décider" action="Répondre"><p className={s.text}>Un client demande un délai supplémentaire.</p></Block>
  </>;
}

function Upkeep() {
  const dots = (care: number[]) => <span className={s.dots}>{[0, 1, 2, 3, 4].map(i => <i key={i} data-care={care.includes(i) || undefined} />)}</span>;
  return <>
    <Block n={1} icon={CalendarCheck} title="Point de suivi"><Pairs>
      <li>Tri des demandes{dots([])}<Pill tone="ok">Adopté</Pill></li>
      <li>Relances{dots([2, 4])}<Pill tone="care">À ajuster</Pill></li>
    </Pairs></Block>
    <Block n={2} icon={Wrench} title="Ce qui est corrigé" full><List items={['Règle de relance ajustée', 'Essai refait avec l’équipe']} /></Block>
    <Block n={3} icon={TrendingUp} title="La suite, décidée ensemble"><p className={s.text}>Ouvrir le tri des demandes à une deuxième équipe.</p></Block>
  </>;
}

export const serviceScenes: Record<string, () => ReactNode> = {
  'audit-ia': Audit, 'integration-ia': Integration, 'automatisation-ia': Automation, 'agents-ia': Agent,
  'developpement-ia': Development, 'chatbot-ia': Chatbot, 'employe-ia': Employee, 'pilotage-ia': Upkeep,
};
