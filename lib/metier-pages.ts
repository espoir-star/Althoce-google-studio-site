import type { LucideIcon } from 'lucide-react';
import { Bell, Bot, CalendarClock, CalendarPlus, Files, FileDiff, FilePenLine, FileText, FolderCheck, GitCompareArrows, Handshake, Headphones, Inbox, Layers, ListChecks, Mail, Megaphone, MessageCircleQuestion, MessageSquareText, NotebookPen, PhoneForwarded, PhoneIncoming, Phone, ReceiptText, Route, Scale, ScanText, Search, SearchCheck, Settings2, ShoppingBag, TriangleAlert, UserCheck, UserPlus, Users } from 'lucide-react';
import type { SceneBlock } from '@/components/story/Scene';

/**
 * Mise en scène des pages métiers : photo, démonstration de l’agent au travail, pictogrammes. Les textes de fond restent
 * dans lib/metier-dossiers.ts. « Noir|bleu » sépare les deux tons d’un titre. Les démonstrations reprennent les exemples
 * du dossier : aucun chiffre, aucun client inventé.
 */
export type MetierPageSetup = {
  icon: LucideIcon;
  photo: { alt: string; message: [string, string]; position?: string };
  demo: { title: string; moments: [string, string, string]; blocks: [SceneBlock, SceneBlock, SceneBlock] };
  /** Un pictogramme par tâche du dossier. */
  uses: [LucideIcon, LucideIcon, LucideIcon];
  team: { src: string; alt: string };
  /** Les outils : page des connecteurs, ou page du déploiement quand le sujet n’est pas un logiciel de gestion. */
  toolsHref: string;
  /** Cas client du même métier (lib/cases-content.ts). Sans cas pour les RH : le dossier attend une revue juridique. */
  caseMetier?: string;
  caseSummary?: string;
};

const connectors = '/connecteur-mcp/';
const deployment = '/services/automatisation-ia/';

export const metierPages: Record<string, MetierPageSetup> = {
  commercial: {
    icon: Handshake,
    photo: { alt: 'Deux professionnels du négoce préparent leurs rendez-vous dans un bureau aux teintes ambrées.', message: ['Moins de saisie.', 'Plus de temps avec vos clients.'] },
    demo: {
      title: 'Un rendez-vous terminé.|Le suivi déjà prêt.',
      moments: ['Vous notez l’essentiel après le rendez-vous.', 'L’agent prépare la fiche et la relance.', 'Vous relisez, puis vous envoyez.'],
      blocks: [
        { icon: NotebookPen, title: 'Vos notes de rendez-vous', text: '« Intéressés par l’offre. Ils reviennent vers nous après leur comité. »' },
        { icon: Bot, title: 'Préparé par l’agent', full: true, pairs: [['Compte rendu', 'Rédigé', 'ok'], ['Prochaine étape', 'Relance après le comité', 'plain'], ['Budget du client', 'À compléter', 'care']] },
        { icon: Mail, title: 'Message de suivi', text: 'Rédigé à partir de vos notes et de l’historique.', buttons: ['Envoyer', 'Modifier'] },
      ],
    },
    uses: [SearchCheck, NotebookPen, Files],
    team: { src: '/images/services/coaching-dirigeant.webp', alt: 'Deux collègues préparent un échange autour d’un ordinateur et d’un carnet de notes.' },
    toolsHref: connectors, caseMetier: 'commercial',
  },
  marketing: {
    icon: Megaphone,
    photo: { alt: 'Une équipe marketing organise ses contenus dans un studio lumineux.', message: ['Un brief clair.', 'Des contenus qui vous ressemblent.'] },
    demo: {
      title: 'Un brief validé.|Les brouillons suivent.',
      moments: ['Vous validez le brief.', 'L’agent le décline, dans votre ton.', 'L’équipe corrige et publie.'],
      blocks: [
        { icon: FileText, title: 'Brief approuvé', chips: ['Message clé', 'Public visé', 'Mots à éviter'] },
        { icon: Bot, title: 'Premiers brouillons', full: true, pairs: [['Article', 'À relire', 'plain'], ['Newsletter', 'À relire', 'plain'], ['Publication', 'Source à vérifier', 'care']] },
        { icon: UserCheck, title: 'Relecture de l’équipe', buttons: ['Valider', 'Corriger'] },
      ],
    },
    uses: [Layers, Megaphone, Search],
    team: { src: '/images/services/cas-equipe.webp', alt: 'Trois collègues échangent autour de visuels imprimés, dans un bureau lumineux.' },
    toolsHref: deployment, caseMetier: 'marketing',
  },
  'service-client': {
    icon: Headphones,
    photo: { alt: 'Deux conseillers préparent ensemble la réponse à un client.', message: ['Le bon dossier,', 'avant de répondre.'] },
    demo: {
      title: 'Une question posée.|Une réponse, avec sa source.',
      moments: ['Un client vous écrit.', 'L’agent retrouve le dossier et la procédure.', 'Le conseiller relit, puis répond.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Message du client', text: 'Mon colis est arrivé abîmé. Que dois-je faire ?' },
        { icon: Search, title: 'Retrouvé par l’agent', pairs: [['Commande', 'Identifiée', 'ok'], ['Procédure', 'Colis endommagé', 'plain']] },
        { icon: Bot, title: 'Réponse préparée', full: true, text: 'Envoyez-nous une photo du colis : nous organisons le retour avec vous.', source: 'Source : procédure de retour', buttons: ['Répondre', 'Modifier'] },
      ],
    },
    uses: [Route, FileText, FolderCheck],
    team: { src: '/images/services/pilotage.webp', alt: 'Trois collègues font le point autour d’un ordinateur et de documents.' },
    toolsHref: deployment, caseMetier: 'service-client',
  },
  telephonique: {
    icon: Phone,
    photo: { alt: 'Une assistante répond au téléphone à l’accueil d’un cabinet.', message: ['Un appel reçu.', 'Une suite donnée.'] },
    demo: {
      title: 'Un appel pendant une réunion.|Le rappel est déjà préparé.',
      moments: ['L’agent s’annonce et écoute la demande.', 'Il prépare le message et le créneau.', 'Votre équipe rappelle, dossier en main.'],
      blocks: [
        { icon: PhoneIncoming, title: 'Appel entrant', text: '« Bonjour, vous êtes en ligne avec l’assistant automatique du cabinet. Quel est le motif de votre appel ? »' },
        { icon: Bot, title: 'Message préparé', full: true, pairs: [['Motif', 'Prendre rendez-vous', 'plain'], ['Coordonnées', 'Confirmées', 'ok'], ['Créneau', 'Proposé selon l’agenda', 'plain']] },
        { icon: PhoneForwarded, title: 'Votre équipe', action: 'Rappeler', text: 'Les demandes inhabituelles sont transmises à une personne.' },
      ],
    },
    uses: [PhoneForwarded, CalendarPlus, Route],
    team: { src: '/images/home/premier-echange-bureau.webp', alt: 'Deux personnes échangent face à face autour d’une table de bureau.' },
    toolsHref: deployment, caseMetier: 'telephonique',
  },
  rh: {
    icon: Users,
    photo: { alt: 'Une responsable des ressources humaines échange avec une personne, dans un espace chaleureux.', message: ['Moins de répétitions.', 'Plus d’écoute.'] },
    demo: {
      title: 'Une arrivée prévue.|Chacun sait quoi préparer.',
      moments: ['Vous annoncez une arrivée.', 'L’agent prépare la liste de chacun.', 'Chaque responsable confirme sa part.'],
      blocks: [
        { icon: UserPlus, title: 'Un collègue arrive lundi', text: 'Votre liste d’accueil sert de point de départ.' },
        { icon: Bot, title: 'Préparé par l’agent', full: true, pairs: [['RH', 'Dossier d’accueil', 'plain'], ['Manager', 'Première semaine', 'plain'], ['Informatique', 'Poste et accès', 'plain']] },
        { icon: UserCheck, title: 'Confirmations', pairs: [['Dossier d’accueil', 'Prêt', 'ok'], ['Accès informatiques', 'À autoriser', 'care']] },
      ],
    },
    uses: [MessageCircleQuestion, UserPlus, FolderCheck],
    team: { src: '/images/services/formation.webp', alt: 'Une formatrice accompagne trois collègues autour de leurs ordinateurs.' },
    toolsHref: deployment,
  },
  finance: {
    icon: ReceiptText,
    photo: { alt: 'Une équipe comptable examine des pièces et des classeurs autour d’une table.', message: ['Les pièces réunies.', 'Le contrôle reste le vôtre.'] },
    demo: {
      title: 'Une facture arrive.|L’écart est déjà repéré.',
      moments: ['Facture, commande et réception sont réunies.', 'L’agent les compare, ligne à ligne.', 'Vous tranchez sur l’écart.'],
      blocks: [
        { icon: Files, title: 'Les trois pièces', chips: ['Facture', 'Commande', 'Bon de réception'] },
        { icon: ScanText, title: 'Comparaison', full: true, pairs: [['Référence', 'Identique', 'ok'], ['Prix', 'Identique', 'ok'], ['Quantité', 'Écart relevé', 'care']] },
        { icon: UserCheck, title: 'Votre décision', text: 'La quantité facturée ne correspond pas au bon de réception.', buttons: ['Demander un avoir', 'Accepter'] },
      ],
    },
    uses: [ScanText, GitCompareArrows, Bell],
    team: { src: '/images/home/atelier-equipes.webp', alt: 'Des collaborateurs pratiquent ensemble pendant une formation IA.' },
    toolsHref: connectors, caseMetier: 'finance',
  },
  operations: {
    icon: Settings2,
    photo: { alt: 'Deux collègues de l’administration des ventes vérifient une commande près d’un entrepôt.', message: ['Chaque commande', 'avance avec ses pièces.'] },
    demo: {
      title: 'Un mail reçu.|Une commande prête à vérifier.',
      moments: ['Un client commande par mail.', 'L’agent remplit les champs attendus.', 'L’administration des ventes confirme.'],
      blocks: [
        { icon: Inbox, title: 'Un mail client', text: '« Bonjour, même commande que la dernière fois, à livrer au dépôt. »' },
        { icon: ListChecks, kind: 'window', title: 'Nouvelle commande', pairs: [['Client', 'Reconnu', 'ok'], ['Références', 'Retrouvées', 'ok'], ['Adresse de livraison', 'À confirmer', 'care']] },
        { icon: UserCheck, title: 'Contrôle avant saisie', buttons: ['Confirmer', 'Demander l’adresse'] },
      ],
    },
    uses: [Inbox, FolderCheck, TriangleAlert],
    team: { src: '/images/home/reunion-bureau.webp', alt: 'Trois collègues relisent un dossier ensemble autour d’un ordinateur.' },
    toolsHref: connectors, caseMetier: 'operations',
  },
  juridique: {
    icon: Scale,
    photo: { alt: 'Une juriste examine un contrat dans un bureau calme.', message: ['L’agent prépare la lecture.', 'Vous gardez le jugement.'] },
    demo: {
      title: 'Deux versions d’un contrat.|Les écarts, clause par clause.',
      moments: ['Vous déposez le contrat reçu.', 'L’agent le compare à votre modèle.', 'Le juriste décide de la suite.'],
      blocks: [
        { icon: Files, title: 'Les deux versions', chips: ['Contrat reçu', 'Votre modèle'] },
        { icon: FileDiff, title: 'Écarts relevés', full: true, pairs: [['Confidentialité', 'Identique', 'ok'], ['Résiliation', 'Modifiée', 'care'], ['Responsabilité', 'Passage ajouté', 'care']], source: 'Chaque écart renvoie aux deux passages.' },
        { icon: Scale, title: 'Revue du juriste', buttons: ['Négocier la clause', 'Accepter'] },
      ],
    },
    uses: [FileDiff, Users, CalendarClock],
    team: { src: '/images/home/cas-client-bureau.webp', alt: 'Deux collègues relisent un document devant un ordinateur portable.' },
    toolsHref: deployment, caseMetier: 'juridique',
  },
  achats: {
    icon: ShoppingBag,
    photo: { alt: 'Deux acheteurs comparent des échantillons et des offres dans un bureau donnant sur un atelier.', message: ['Des offres comparables.', 'Une décision qui vous appartient.'] },
    demo: {
      title: 'Trois devis reçus.|Une même grille de lecture.',
      moments: ['Vous déposez les devis.', 'L’agent les aligne sur vos critères.', 'L’acheteur questionne et négocie.'],
      blocks: [
        { icon: Files, title: 'Les offres reçues', chips: ['Devis A', 'Devis B', 'Devis C'] },
        { icon: ListChecks, kind: 'window', title: 'Comparaison des offres', pairs: [['Devis A', 'Complet', 'ok'], ['Devis B', 'Transport non précisé', 'care'], ['Devis C', 'Option exclue', 'plain']] },
        { icon: FilePenLine, title: 'Question au fournisseur B', text: '« Votre prix comprend-il la livraison ? »', buttons: ['Envoyer', 'Modifier'] },
      ],
    },
    uses: [ListChecks, GitCompareArrows, FolderCheck],
    team: { src: '/images/home/collaboration-bureau.webp', alt: 'Deux collègues préparent un dossier ensemble devant un ordinateur portable.' },
    toolsHref: connectors, caseMetier: 'achats',
    caseSummary: 'Les offres sont structurées et leurs écarts mis en évidence. Les critères, la négociation et la décision restent aux acheteurs.',
  },
};

/** Page « Usages IA par métier » : les métiers rangés par famille, et la démonstration commune. */
export const metierFamilies: { label: string; slugs: string[] }[] = [
  { label: 'Vendre et accueillir', slugs: ['commercial', 'marketing', 'service-client', 'telephonique'] },
  { label: 'Gérer et sécuriser', slugs: ['comptabilite', 'finance', 'juridique', 'rh'] },
  { label: 'Acheter et livrer', slugs: ['achats', 'operations'] },
];
export const metierHubDemo: { moments: string[]; blocks: SceneBlock[] } = {
  moments: ['Commercial : la relance est rédigée.', 'Achats : les devis sont comparés.', 'Administration des ventes : la pièce est retrouvée.'],
  blocks: [
    { icon: Handshake, title: 'Relance client', action: 'Relire', text: 'Rédigée à partir du dernier échange.' },
    { icon: ShoppingBag, title: 'Comparaison de devis', full: true, action: 'Examiner', pairs: [['Devis A', 'Complet', 'ok'], ['Devis B', 'Délai à préciser', 'care']] },
    { icon: FolderCheck, title: 'Pièce retrouvée', action: 'Valider', text: 'Rattachée au bon dossier, à confirmer.' },
  ],
};
