import type { LucideIcon } from 'lucide-react';
import { BedDouble, Bot, Building2, Calculator, CalendarClock, ClipboardCheck, ClipboardList, Factory, FileDiff, FilePenLine, FileSearch, FileText, Files, FolderCheck, FolderSearch, Gem, Gift, GitCompareArrows, HandCoins, HeartHandshake, Inbox, Landmark, Layers, ListChecks, ListTree, Mail, Megaphone, MessageCircleQuestion, MessageSquareQuote, MessageSquareText, MessagesSquare, NotebookPen, PackageCheck, PackageSearch, Scale, Search, Shield, ShoppingBag, SquareCheckBig, Stethoscope, Store, TrendingUp, TriangleAlert, UserCheck, Users, Vote, Wallet, Wrench } from 'lucide-react';
import type { SceneBlock } from '@/components/story/Scene';

/**
 * Mise en scène des pages secteurs : photo, démonstration, pictogrammes, teinte des titres. Les textes restent dans
 * lib/sectors-content.ts et lib/sector-additions.ts. Les démonstrations sont des situations de principe : aucun chiffre,
 * aucun client, et la décision revient toujours à une personne.
 */
export type SectorPageSetup = {
  icon: LucideIcon;
  /** Sans `src`, la photo du secteur. */
  photo: { src?: string; alt?: string; message: [string, string]; position?: string };
  /** Fin du titre passée en bleu. Sans valeur, la dernière phrase. */
  accents?: { heading?: string; approach?: string; uses?: string };
  demo: { title: string; moments: [string, string, string]; blocks: [SceneBlock, SceneBlock, SceneBlock] };
  /** Un pictogramme par exemple d’agent. */
  uses: LucideIcon[];
  training?: { src: string; alt: string };
  /** Cas client du même métier (lib/cases-content.ts). */
  caseMetier?: string;
  /** Pages métiers à proposer en plus de celles du dossier. */
  also?: string[];
  /** Les logos des logiciels de cabinet, sur la page des experts-comptables. */
  software?: boolean;
};

export const sectorPages: Record<string, SectorPageSetup> = {
  comptabilite: {
    icon: Calculator,
    photo: { message: ['Des dossiers prêts', 'pour votre expertise.'] },
    accents: { heading: 'la production de votre cabinet.', approach: 'à votre production comptable.', uses: 'des agents IA utiles au cabinet.' },
    demo: {
      title: 'Un dossier à réviser.|Pièces et écarts, déjà réunis.',
      moments: ['L’agent pointe les pièces reçues et attendues.', 'Il rapproche la banque des écritures.', 'Le collaborateur traite les exceptions.'],
      blocks: [
        { icon: FolderCheck, title: 'Pièces du dossier', pairs: [['Relevé bancaire', 'Reçu', 'ok'], ['Facture fournisseur', 'À demander', 'care']] },
        { icon: GitCompareArrows, title: 'Rapprochement bancaire', full: true, pairs: [['Virement client', 'Rapproché', 'ok'], ['Règlement groupé', 'Proposition', 'plain'], ['Opération non pointée', 'À examiner', 'care']] },
        { icon: UserCheck, title: 'Revue du collaborateur', buttons: ['Valider', 'Corriger'] },
      ],
    },
    uses: [FolderCheck, GitCompareArrows, Layers, ListChecks, NotebookPen],
    caseMetier: 'finance', software: true, also: ['telephonique'],
  },
  droit: {
    icon: Scale,
    photo: { message: ['Préparer les pièces.', 'Préserver votre jugement.'] },
    accents: { approach: 'avant l’analyse du dossier.', uses: 'qui précèdent votre analyse.' },
    demo: {
      title: 'Des pièces à lire.|La chronologie est déjà prête.',
      moments: ['Vous déposez les pièces du dossier.', 'L’agent relève les faits et leurs dates.', 'L’avocat vérifie et en mesure la portée.'],
      blocks: [
        { icon: Files, title: 'Pièces du dossier', chips: ['Contrat', 'Courriers', 'Mise en demeure'] },
        { icon: ListTree, title: 'Chronologie', full: true, pairs: [['Signature du contrat', 'Pièce 1', 'plain'], ['Mise en demeure', 'Pièce 4', 'plain'], ['Réponse adverse', 'Date à vérifier', 'care']], source: 'Chaque fait renvoie à sa pièce.' },
        { icon: Scale, title: 'Analyse du professionnel', buttons: ['Retenir le fait', 'Écarter'] },
      ],
    },
    uses: [ListTree, FolderCheck, FileDiff, NotebookPen],
    caseMetier: 'telephonique',
  },
  medical: {
    icon: Stethoscope,
    photo: { message: ['Alléger l’organisation', 'autour du soin.'] },
    accents: { heading: 'l’administratif autour du soin.', approach: 'à votre organisation de santé.', uses: 'des besoins différents.' },
    demo: {
      title: 'Une question au secrétariat.|La réponse est déjà préparée.',
      moments: ['Une demande administrative arrive.', 'L’agent retrouve la consigne de l’accueil.', 'Le secrétariat relit, puis répond.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Message reçu', text: 'Bonjour, quels documents dois-je apporter pour mon rendez-vous ?' },
        { icon: Bot, title: 'Préparé par l’agent', full: true, pairs: [['Motif', 'Administratif', 'plain'], ['Consigne d’accueil', 'Retrouvée', 'ok'], ['Réponse', 'À relire', 'care']] },
        { icon: UserCheck, title: 'Secrétariat', text: 'Une question de soin est toujours transmise à un professionnel.', buttons: ['Répondre', 'Transmettre'] },
      ],
    },
    uses: [Inbox, MessageCircleQuestion, ClipboardCheck, ListChecks],
  },
  'assurance-patrimoine': {
    icon: Shield,
    photo: { message: ['Préparer les dossiers.', 'Consacrer l’échange au client.'] },
    accents: { heading: 'et mieux servir vos clients.', approach: 'avant chaque échange.', uses: 'du suivi de vos dossiers.' },
    demo: {
      title: 'Un rendez-vous demain.|Ce qu’il manque est déjà repéré.',
      moments: ['L’agent réunit les échanges et les pièces.', 'Il prépare une fiche datée.', 'Le conseiller confirme avec son client.'],
      blocks: [
        { icon: Files, title: 'Dossier du client', chips: ['Derniers échanges', 'Pièces', 'Questions ouvertes'] },
        { icon: NotebookPen, title: 'Fiche de préparation', full: true, pairs: [['Contrat en cours', 'Retrouvé', 'ok'], ['Échéance', 'À confirmer', 'plain'], ['Justificatif', 'À actualiser', 'care']] },
        { icon: Mail, title: 'Message au client', text: '« Pouvez-vous nous transmettre votre justificatif avant notre rendez-vous ? »', buttons: ['Envoyer', 'Modifier'] },
      ],
    },
    uses: [FolderCheck, NotebookPen, CalendarClock],
    training: { src: '/images/home/reunion-bureau.webp', alt: 'Trois collègues d’un cabinet s’exercent ensemble sur leurs dossiers.' },
  },
  immobilier: {
    icon: Building2,
    photo: { message: ['Un dossier suivi.', 'Un interlocuteur disponible.'] },
    accents: { heading: 'vos dossiers et vos clients.', approach: 'au bon bien.', uses: 'vos trois activités.' },
    demo: {
      title: 'Un locataire signale une fuite.|L’historique est déjà là.',
      moments: ['Le signalement arrive.', 'L’agent réunit l’historique du logement.', 'Le gestionnaire décide de l’intervention.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Signalement', text: 'Bonjour, il y a une fuite sous l’évier de la cuisine.' },
        { icon: Building2, title: 'Historique du logement', full: true, pairs: [['Bien et locataire', 'Retrouvés', 'ok'], ['Dernière intervention', 'Retrouvée', 'ok'], ['Urgence', 'À apprécier', 'care']] },
        { icon: FilePenLine, title: 'Réponse préparée', text: '« Votre signalement est bien reçu. Pouvez-vous nous envoyer une photo ? »', buttons: ['Envoyer', 'Modifier'] },
      ],
    },
    uses: [FolderCheck, Wrench, Vote],
  },
  'commerce-distribution': {
    icon: Store,
    photo: { message: ['Plus de temps', 'pour faire avancer vos affaires.'] },
    accents: { heading: 'et faire avancer vos ventes.', approach: 'autour de votre cycle de vente.', uses: 'à la commande.' },
    demo: {
      title: 'Un appel d’offres arrive.|La trame de réponse est prête.',
      moments: ['L’agent relève les exigences du dossier.', 'Il réunit vos références et vos pièces.', 'L’équipe décide de répondre et chiffre.'],
      blocks: [
        { icon: FileSearch, title: 'Dossier de consultation', chips: ['Exigences', 'Pièces à fournir', 'Date limite'] },
        { icon: FileText, kind: 'window', title: 'Trame de réponse', pairs: [['Références', 'Réunies', 'ok'], ['Mémoire technique', 'À relire', 'plain'], ['Attestation', 'À fournir', 'care']] },
        { icon: UserCheck, title: 'Décision de l’équipe', text: 'Le chiffrage et les engagements restent les vôtres.', buttons: ['Répondre', 'Passer'] },
      ],
    },
    uses: [Search, HandCoins, FileText, PackageCheck],
    caseMetier: 'commercial',
  },
  industrie: {
    icon: Factory,
    photo: { message: ['Le bon document,', 'pour la bonne décision.'] },
    accents: { heading: 'le travail documentaire de votre industrie.', approach: 'plus faciles à exploiter.', uses: 'la qualité et les offres.' },
    demo: {
      title: 'Une non-conformité relevée.|La synthèse est déjà prête.',
      moments: ['Les constats arrivent de l’atelier.', 'L’agent les ordonne et signale les manques.', 'La qualité établit les causes.'],
      blocks: [
        { icon: TriangleAlert, title: 'Remontée de l’atelier', chips: ['Constats', 'Photos', 'Échanges'] },
        { icon: ClipboardList, title: 'Synthèse chronologique', full: true, pairs: [['Constat', 'Daté', 'ok'], ['Procédure', 'Version approuvée', 'ok'], ['Photo du lot', 'Manquante', 'care']] },
        { icon: UserCheck, title: 'Revue qualité', text: 'Les causes et les mesures se décident en équipe.', buttons: ['Ouvrir la revue', 'Compléter'] },
      ],
    },
    uses: [GitCompareArrows, ClipboardList, FileSearch, FilePenLine],
    caseMetier: 'achats',
  },
  'marketing-communication': {
    icon: Megaphone,
    photo: { message: ['Garder du temps', 'pour les idées et les clients.'] },
    accents: { heading: 'la production de votre agence.', approach: 'entre le brief et la livraison.', uses: 'répétitives de la production.' },
    demo: {
      title: 'Des retours de tous côtés.|Une seule liste à arbitrer.',
      moments: ['Les retours du client arrivent.', 'L’agent les regroupe sur la bonne version.', 'Le chef de projet arbitre.'],
      blocks: [
        { icon: MessagesSquare, title: 'Retours du client', chips: ['Mails', 'Commentaires', 'Compte rendu'] },
        { icon: ListChecks, kind: 'window', title: 'Retours regroupés', pairs: [['Titre', 'Demande claire', 'ok'], ['Visuel', 'Avis contradictoires', 'care'], ['Mentions', 'À confirmer', 'care']] },
        { icon: UserCheck, title: 'Chef de projet', buttons: ['Arbitrer', 'Interroger le client'] },
      ],
    },
    uses: [FileText, TrendingUp, MessagesSquare, Layers],
  },
  associations: {
    icon: HeartHandshake,
    photo: { message: ['Moins de suivi dispersé.', 'Plus de place pour votre mission.'] },
    accents: { heading: 'plus de temps à votre mission.', approach: 'peuvent partager.', uses: 'de votre association.' },
    demo: {
      title: 'Une subvention à demander.|Le dossier prend forme.',
      moments: ['L’agent lit les critères du financeur.', 'Il réunit les pièces et signale les manques.', 'Vos responsables valident les montants.'],
      blocks: [
        { icon: FileSearch, title: 'Appel à projets', chips: ['Critères', 'Pièces demandées', 'Date limite'] },
        { icon: FolderCheck, title: 'Dossier préparé', full: true, pairs: [['Statuts', 'Retrouvés', 'ok'], ['Budget du projet', 'À relire', 'plain'], ['Bilan d’activité', 'À compléter', 'care']] },
        { icon: UserCheck, title: 'Validation des responsables', buttons: ['Valider', 'Compléter'] },
      ],
    },
    uses: [Users, HandCoins, ClipboardCheck, HeartHandshake],
  },
  finance: {
    icon: TrendingUp,
    photo: { src: '/images/home/cas-client-bureau.webp', alt: 'Deux professionnels de la finance relisent un dossier devant un ordinateur portable.', message: ['Des informations réunies.', 'Des décisions qui restent les vôtres.'] },
    accents: { approach: 'sans perdre la trace des chiffres.', uses: 'à la revue financière.' },
    demo: {
      title: 'Un comité à préparer.|La note s’appuie sur ses sources.',
      moments: ['L’agent rassemble les documents autorisés.', 'Il prépare la note dans votre trame.', 'L’analyste vérifie et porte son appréciation.'],
      blocks: [
        { icon: Files, title: 'Documents du dossier', chips: ['Comptes', 'Échanges', 'Justificatifs'] },
        { icon: FileText, kind: 'window', title: 'Note pour le comité', pairs: [['Faits', 'Sources liées', 'ok'], ['Données', 'Période indiquée', 'ok'], ['Point ouvert', 'À traiter', 'care']] },
        { icon: UserCheck, title: 'Appréciation de l’analyste', buttons: ['Compléter la note', 'Présenter'] },
      ],
    },
    uses: [FolderCheck, NotebookPen, TrendingUp, Wallet],
    training: { src: '/images/home/atelier-equipes.webp', alt: 'Des collaborateurs s’exercent sur leurs documents pendant une formation IA.' },
  },
  hotellerie: {
    icon: BedDouble,
    photo: { message: ['Une équipe disponible,', 'un séjour mieux préparé.'] },
    accents: { approach: 'aux informations de chaque séjour.', uses: 'quatre points de départ.' },
    demo: {
      title: 'Une arrivée tardive.|La transmission est déjà prête.',
      moments: ['Un client annonce son arrivée.', 'L’agent retrouve le séjour et prépare le relais.', 'La réception confirme.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Message du client', text: 'Nous arriverons après minuit. Est-ce possible ?' },
        { icon: ClipboardList, title: 'Fiche de transmission', full: true, pairs: [['Réservation', 'Retrouvée', 'ok'], ['Demande particulière', 'Lit bébé', 'plain'], ['Accueil de nuit', 'À confirmer', 'care']] },
        { icon: UserCheck, title: 'Réponse de la réception', buttons: ['Confirmer', 'Modifier'] },
      ],
    },
    uses: [MessageCircleQuestion, ClipboardList, Users, MessageSquareQuote],
  },
  'retail-luxe': {
    icon: Gem,
    photo: { message: ['Des informations cohérentes.', 'Une relation qui reste personnelle.'] },
    accents: { heading: 'du catalogue à la relation client.', approach: 'de la boutique au service client.', uses: 'du produit et de la relation.' },
    demo: {
      title: 'Une collection à présenter.|Les fiches sont déjà préparées.',
      moments: ['Vous validez les données du produit.', 'L’agent prépare la fiche, dans votre ton.', 'La marque relit et publie.'],
      blocks: [
        { icon: Files, title: 'Sources validées', chips: ['Fiche fournisseur', 'Photos', 'Ton de la maison'] },
        { icon: ShoppingBag, kind: 'window', title: 'Fiche produit', pairs: [['Matière', 'Source retrouvée', 'ok'], ['Description', 'À relire', 'plain'], ['Origine', 'À confirmer', 'care']] },
        { icon: UserCheck, title: 'Validation de la marque', buttons: ['Publier', 'Corriger'] },
      ],
    },
    uses: [FileText, Gift, PackageSearch, Store],
  },
  'secteur-public': {
    icon: Landmark,
    photo: { message: ['Des dossiers mieux préparés,', 'des équipes qui gardent la main.'] },
    accents: { approach: 'relier vos informations.', uses: 'du travail des services.' },
    demo: {
      title: 'Un dossier déposé.|Les pièces manquantes, déjà repérées.',
      moments: ['Un usager dépose sa demande.', 'L’agent IA vérifie la liste du service.', 'Le service instructeur garde la décision.'],
      blocks: [
        { icon: Inbox, title: 'Demande d’un usager', text: 'Occupation du domaine public' },
        { icon: SquareCheckBig, title: 'État de complétude', full: true, pairs: [['Formulaire', 'Reçu', 'ok'], ['Plan de situation', 'Reçu', 'ok'], ['Attestation d’assurance', 'À demander', 'care']], source: 'Selon la liste définie par le service' },
        { icon: UserCheck, title: 'Service instructeur', text: 'La complétude ne vaut ni recevabilité ni autorisation.', buttons: ['Demander la pièce', 'Modifier'] },
      ],
    },
    uses: [Mail, SquareCheckBig, NotebookPen, FolderSearch],
  },
};

/** « Noir|bleu » : la fin du titre passe en bleu, sans changer un mot du texte. */
export const withAccent = (text: string, accent?: string) => {
  if (!accent) return text;
  if (!text.endsWith(` ${accent}`)) throw new Error(`Titre et accent ne correspondent pas : « ${text} » / « ${accent} »`);
  return `${text.slice(0, -accent.length - 1)}|${accent}`;
};
