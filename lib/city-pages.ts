import { Boxes, CalendarClock, ClipboardList, FileSearch, FileText, Files, FolderCheck, Inbox, Languages, ListChecks, Mail, MessageSquareText, NotebookPen, PackageCheck, Phone, Search, UserCheck } from 'lucide-react';
import type { SceneBlock } from '@/components/story/Scene';

/**
 * Mise en scène des pages « Agence IA » par ville : une situation de travail propre à chacune, tirée des usages écrits
 * dans lib/cities-content.ts. Des exemples de principe : aucun chiffre, aucun client, et une personne décide toujours.
 */
export type CityPageSetup = {
  demo: { title: string; moments: [string, string, string]; blocks: [SceneBlock, SceneBlock, SceneBlock] };
  /** Cas client montré (lib/cases-content.ts) ; `local` quand le projet a été mené dans la ville. */
  caseMetier: string;
  local?: string;
};

export const cityPages: Record<string, CityPageSetup> = {
  bordeaux: {
    demo: {
      title: 'Un importateur vous écrit.|La réponse est déjà préparée.',
      moments: ['Une demande arrive en anglais.', 'L’agent la résume et prépare la réponse.', 'Le commercial relit, puis envoie.'],
      blocks: [
        { icon: Mail, title: 'Message reçu', text: 'Catalogue et conditions de livraison demandés, en anglais.' },
        { icon: Languages, title: 'Préparé par l’agent', full: true, pairs: [['Demande', 'Résumée', 'ok'], ['Réponse', 'Rédigée en anglais', 'ok'], ['Délai de livraison', 'À confirmer', 'care']] },
        { icon: UserCheck, title: 'Relecture du commercial', buttons: ['Envoyer', 'Modifier'] },
      ],
    },
    caseMetier: 'commercial', local: 'Un projet mené avec un négoce bordelais tourné vers l’export.',
  },
  paris: {
    demo: {
      title: 'Une réunion dans une heure.|La synthèse est déjà prête.',
      moments: ['L’agent retrouve les échanges utiles.', 'Il prépare une note avec ses sources.', 'Le consultant la complète.'],
      blocks: [
        { icon: Files, title: 'Connaissances internes', chips: ['Comptes rendus', 'Propositions', 'Échanges'] },
        { icon: FileText, kind: 'window', title: 'Note de préparation', pairs: [['Contexte du client', 'Sources liées', 'ok'], ['Dernières décisions', 'Retrouvées', 'ok'], ['Point en suspens', 'À trancher', 'care']] },
        { icon: UserCheck, title: 'Regard du consultant', buttons: ['Compléter', 'Partager'] },
      ],
    },
    caseMetier: 'telephonique',
  },
  lyon: {
    demo: {
      title: 'Des factures à saisir.|Les écritures sont déjà proposées.',
      moments: ['Les factures arrivent au cabinet.', 'L’agent prépare les écritures.', 'Le collaborateur contrôle et valide.'],
      blocks: [
        { icon: Inbox, title: 'Factures reçues', chips: ['PDF', 'Scan', 'Pièce jointe'] },
        { icon: ListChecks, title: 'Écritures proposées', full: true, pairs: [['Fournisseur', 'Reconnu', 'ok'], ['Compte', 'Proposition', 'plain'], ['TVA', 'À vérifier', 'care']] },
        { icon: UserCheck, title: 'Contrôle du collaborateur', buttons: ['Valider', 'Corriger'] },
      ],
    },
    caseMetier: 'finance', local: 'Un projet mené avec un cabinet d’expertise comptable lyonnais.',
  },
  marseille: {
    demo: {
      title: 'Un dossier de transport arrive.|La pièce manquante est déjà signalée.',
      moments: ['Les pièces arrivent en ordre dispersé.', 'L’agent les rattache au bon dossier.', 'L’exploitation demande ce qui manque.'],
      blocks: [
        { icon: Inbox, title: 'Pièces reçues', chips: ['Facture', 'Liste de colisage', 'Mail du client'] },
        { icon: FolderCheck, title: 'État du dossier', full: true, pairs: [['Facture', 'Rattachée', 'ok'], ['Liste de colisage', 'Rattachée', 'ok'], ['Certificat d’origine', 'À demander', 'care']] },
        { icon: UserCheck, title: 'Exploitation', buttons: ['Demander la pièce', 'Modifier'] },
      ],
    },
    caseMetier: 'operations',
  },
  toulouse: {
    demo: {
      title: 'Une consultation technique.|Les références sont déjà retrouvées.',
      moments: ['Un donneur d’ordre envoie son dossier.', 'L’agent retrouve vos références.', 'Le bureau d’études examine.'],
      blocks: [
        { icon: Files, title: 'Dossier reçu', chips: ['Plan', 'Cahier des charges', 'Exigences'] },
        { icon: FileSearch, title: 'Références retrouvées', full: true, pairs: [['Plan', 'Indice identifié', 'ok'], ['Pièce similaire', 'Retrouvée', 'ok'], ['Tolérance', 'À confirmer', 'care']] },
        { icon: UserCheck, title: 'Bureau d’études', buttons: ['Examiner', 'Poser une question'] },
      ],
    },
    caseMetier: 'service-client',
  },
  nantes: {
    demo: {
      title: 'Une commande par mail.|Le bon est prêt à valider.',
      moments: ['Un client commande par mail.', 'L’agent prépare le bon de commande.', 'L’administration des ventes valide.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Message du client', text: 'Bonjour, même commande que la dernière fois, livrée jeudi si possible.' },
        { icon: PackageCheck, title: 'Bon de commande', full: true, pairs: [['Client', 'Retrouvé', 'ok'], ['Articles', 'Repris de l’historique', 'ok'], ['Livraison jeudi', 'À confirmer', 'care']] },
        { icon: UserCheck, title: 'Administration des ventes', buttons: ['Valider', 'Corriger'] },
      ],
    },
    caseMetier: 'operations',
  },
  lille: {
    demo: {
      title: 'Où en est ma commande ?|La réponse est déjà préparée.',
      moments: ['Un client demande des nouvelles.', 'L’agent consulte la commande et son suivi.', 'Le conseiller répond ou reprend la main.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Message du client', text: 'Bonjour, ma commande devait arriver hier. Où en est-elle ?' },
        { icon: Search, title: 'Recherche de l’agent', full: true, pairs: [['Commande', 'Retrouvée', 'ok'], ['Suivi du transporteur', 'Consulté', 'ok'], ['Geste commercial', 'À décider', 'care']] },
        { icon: UserCheck, title: 'Service client', buttons: ['Répondre', 'Appeler le client'] },
      ],
    },
    caseMetier: 'service-client',
  },
  strasbourg: {
    demo: {
      title: 'Un courrier en allemand.|La synthèse française est prête.',
      moments: ['Un partenaire propose une modification.', 'L’agent traduit et compare les versions.', 'La personne en charge du contrat examine.'],
      blocks: [
        { icon: Mail, title: 'Courrier reçu', text: 'Proposition d’avenant à un contrat, en allemand.' },
        { icon: Languages, title: 'Synthèse en français', full: true, pairs: [['Objet', 'Résumé', 'ok'], ['Version signée', 'Retrouvée', 'ok'], ['Clause modifiée', 'À examiner', 'care']] },
        { icon: UserCheck, title: 'Responsable du contrat', buttons: ['Préparer la réponse', 'Demander un avis'] },
      ],
    },
    caseMetier: 'juridique',
  },
  nice: {
    demo: {
      title: 'Un appel en plein service.|La demande est déjà notée.',
      moments: ['Un client appelle, l’équipe est occupée.', 'L’agent recueille sa demande.', 'L’équipe confirme quand elle est disponible.'],
      blocks: [
        { icon: Phone, title: 'Appel reçu', text: 'Réservation pour un groupe, samedi soir.' },
        { icon: ClipboardList, title: 'Fiche préparée', full: true, pairs: [['Coordonnées', 'Notées', 'ok'], ['Langue', 'Italien', 'plain'], ['Salle pour le groupe', 'À confirmer', 'care']] },
        { icon: UserCheck, title: 'Votre équipe', buttons: ['Confirmer', 'Rappeler'] },
      ],
    },
    caseMetier: 'telephonique',
  },
  rennes: {
    demo: {
      title: 'Un ticket de support.|Les réponses connues sont réunies.',
      moments: ['Un utilisateur signale un problème.', 'L’agent cherche dans vos connaissances.', 'Le technicien répond ou approfondit.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Ticket reçu', text: 'Bonjour, je n’arrive plus à exporter mes données depuis ce matin.' },
        { icon: Search, title: 'Base de connaissances', full: true, pairs: [['Article d’aide', 'Retrouvé', 'ok'], ['Cas similaire', 'Retrouvé', 'ok'], ['Version utilisée', 'À vérifier', 'care']] },
        { icon: UserCheck, title: 'Support technique', buttons: ['Répondre', 'Approfondir'] },
      ],
    },
    caseMetier: 'service-client',
  },
  montpellier: {
    demo: {
      title: 'Un rendez-vous terminé.|Le compte rendu est rédigé.',
      moments: ['Vous déposez vos notes.', 'L’agent les met au propre, dans votre trame.', 'Vous relisez avant de partager.'],
      blocks: [
        { icon: NotebookPen, title: 'Matière du rendez-vous', chips: ['Notes', 'Documents remis', 'Trame du cabinet'] },
        { icon: FileText, kind: 'window', title: 'Compte rendu', pairs: [['Décisions', 'Listées', 'ok'], ['Actions', 'Proposées', 'plain'], ['Échéance', 'À préciser', 'care']] },
        { icon: UserCheck, title: 'Votre relecture', buttons: ['Partager', 'Modifier'] },
      ],
    },
    caseMetier: 'marketing',
  },
  grenoble: {
    demo: {
      title: 'Une question technique.|La réponse cite sa source.',
      moments: ['Un collègue cherche une valeur.', 'L’agent ouvre la bonne documentation.', 'L’ingénieur vérifie dans la source.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Question posée', text: 'Quel couple de serrage est prévu sur cet assemblage ?' },
        { icon: FileSearch, title: 'Documentation technique', full: true, pairs: [['Notice', 'Version en vigueur', 'ok'], ['Passage', 'Page citée', 'ok'], ['Ancienne fiche', 'Valeur différente', 'care']], source: 'La réponse renvoie au document d’origine.' },
        { icon: UserCheck, title: 'Vérification de l’ingénieur', buttons: ['Ouvrir la source', 'Valider'] },
      ],
    },
    caseMetier: 'achats',
  },
  dijon: {
    demo: {
      title: 'Une demande de prix.|Le devis est déjà préparé.',
      moments: ['Un client demande plusieurs références.', 'L’agent prépare le devis.', 'Le commercial fixe ses conditions.'],
      blocks: [
        { icon: Mail, title: 'Demande reçue', text: 'Prix et disponibilité pour plusieurs références du catalogue.' },
        { icon: Boxes, title: 'Devis préparé', full: true, pairs: [['Références', 'Retrouvées', 'ok'], ['Tarif du client', 'Appliqué', 'ok'], ['Remise', 'À décider', 'care']] },
        { icon: UserCheck, title: 'Décision du commercial', buttons: ['Envoyer le devis', 'Ajuster'] },
      ],
    },
    caseMetier: 'finance',
  },
  reims: {
    demo: {
      title: 'Un distributeur vous relance.|Son dossier est déjà ouvert.',
      moments: ['Un partenaire étranger écrit.', 'L’agent retrouve sa commande et ses pièces.', 'Votre équipe répond avec le contexte.'],
      blocks: [
        { icon: Mail, title: 'Relance reçue', text: 'Question sur la dernière expédition, en anglais.' },
        { icon: FolderCheck, title: 'Dossier du partenaire', full: true, pairs: [['Commande', 'Retrouvée', 'ok'], ['Documents d’export', 'Réunis', 'ok'], ['Date d’expédition', 'À confirmer', 'care']] },
        { icon: UserCheck, title: 'Équipe commerciale', buttons: ['Répondre', 'Modifier'] },
      ],
    },
    caseMetier: 'commercial',
  },
  angers: {
    demo: {
      title: 'Un catalogue à mettre à jour.|Les changements sont déjà listés.',
      moments: ['Vos fournisseurs envoient leurs fiches.', 'L’agent les compare à votre catalogue.', 'L’équipe accepte ou corrige.'],
      blocks: [
        { icon: Files, title: 'Documents à comparer', chips: ['Catalogue actuel', 'Fiches fournisseurs', 'Tarifs'] },
        { icon: ListChecks, kind: 'window', title: 'Changements repérés', pairs: [['Variété', 'Fiche retrouvée', 'ok'], ['Conditionnement', 'Modification proposée', 'plain'], ['Disponibilité', 'À confirmer', 'care']] },
        { icon: UserCheck, title: 'Votre équipe', buttons: ['Mettre à jour', 'Corriger'] },
      ],
    },
    caseMetier: 'operations',
  },
  'le-havre': {
    demo: {
      title: 'Un conteneur attendu.|Les écarts sont déjà repérés.',
      moments: ['Les documents d’expédition arrivent.', 'L’agent les compare entre eux.', 'Le transit traite l’écart.'],
      blocks: [
        { icon: Inbox, title: 'Documents d’expédition', chips: ['Connaissement', 'Facture', 'Liste de colisage'] },
        { icon: ClipboardList, title: 'Contrôle du dossier', full: true, pairs: [['Conteneur', 'Numéros concordants', 'ok'], ['Marchandise', 'Désignation concordante', 'ok'], ['Poids déclaré', 'Écart à vérifier', 'care']] },
        { icon: UserCheck, title: 'Service transit', buttons: ['Interroger le chargeur', 'Corriger'] },
      ],
    },
    caseMetier: 'operations',
  },
  'saint-etienne': {
    demo: {
      title: 'Une pièce à chiffrer.|Le dossier technique est prêt.',
      moments: ['Un client envoie un plan.', 'L’agent retrouve les fabrications proches.', 'Le chargé d’affaires chiffre.'],
      blocks: [
        { icon: Files, title: 'Demande de devis', chips: ['Plan', 'Matière', 'Quantités'] },
        { icon: FolderCheck, title: 'Dossier technique', full: true, pairs: [['Pièce proche', 'Retrouvée', 'ok'], ['Gamme de fabrication', 'Proposition', 'plain'], ['Traitement de surface', 'À préciser', 'care']] },
        { icon: UserCheck, title: 'Chargé d’affaires', buttons: ['Chiffrer', 'Interroger le client'] },
      ],
    },
    caseMetier: 'achats',
  },
  toulon: {
    demo: {
      title: 'Une demande d’intervention.|Le rendez-vous est déjà préparé.',
      moments: ['Un client demande un entretien.', 'L’agent retrouve son historique et vos créneaux.', 'Le planning reste entre vos mains.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Message du client', text: 'Bonjour, pouvez-vous passer cette semaine pour l’entretien du bateau ?' },
        { icon: CalendarClock, title: 'Rendez-vous préparé', full: true, pairs: [['Client', 'Retrouvé', 'ok'], ['Dernier entretien', 'Retrouvé', 'ok'], ['Créneau', 'À confirmer', 'care']] },
        { icon: UserCheck, title: 'Responsable du planning', buttons: ['Confirmer', 'Proposer une date'] },
      ],
    },
    caseMetier: 'telephonique',
  },
  nimes: {
    demo: {
      title: 'Les messages du week-end.|Ils sont déjà triés.',
      moments: ['Les demandes s’accumulent.', 'L’agent les classe et prépare les réponses.', 'Lundi, l’équipe commence par l’essentiel.'],
      blocks: [
        { icon: Inbox, title: 'Reçus ce week-end', chips: ['Mails', 'Formulaires', 'Messages vocaux'] },
        { icon: ListChecks, title: 'Demandes classées', full: true, pairs: [['Questions pratiques', 'Réponses préparées', 'ok'], ['Demandes de rendez-vous', 'Créneaux proposés', 'plain'], ['Réclamation', 'À traiter d’abord', 'care']] },
        { icon: UserCheck, title: 'Votre équipe', buttons: ['Répondre', 'Attribuer'] },
      ],
    },
    caseMetier: 'telephonique',
  },
};

/** Les villes de la page « Althoce en France », du siège vers le reste du pays. */
export const cityRegions: { label: string; slugs: string[] }[] = [
  { label: 'Sud-Ouest', slugs: ['bordeaux', 'toulouse'] },
  { label: 'Ouest et Normandie', slugs: ['nantes', 'rennes', 'angers', 'le-havre'] },
  { label: 'Paris, Nord et Est', slugs: ['paris', 'lille', 'reims', 'strasbourg', 'dijon'] },
  { label: 'Rhône et Alpes', slugs: ['lyon', 'saint-etienne', 'grenoble'] },
  { label: 'Méditerranée', slugs: ['marseille', 'nice', 'toulon', 'montpellier', 'nimes'] },
];
