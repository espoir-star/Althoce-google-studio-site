import { Bot, FileDiff, FileText, Files, GitCompareArrows, Handshake, Headphones, Inbox, ListChecks, Megaphone, MessageSquareText, NotebookPen, PhoneIncoming, Scale, UserCheck } from 'lucide-react';
import type { SceneBlock } from '@/components/story/Scene';
import type { StoryLink } from '@/components/story/Story';

/**
 * Mise en scène des cas clients. Les textes et les chiffres du projet restent dans lib/cases-content.ts : ici, rien n’est
 * ajouté aux faits. Les démonstrations montrent le principe, sans donnée du client. « Noir|bleu » sépare les deux tons
 * d’un titre.
 */

/** Longueur d’une barre. Une fourchette donne [bas, haut] ; `open` : la valeur est un minimum (« 50 et plus »). */
export type Measure = number | [low: number, high: number] | { from: number; open: true };
export type CasePageSetup = {
  /** Fin du H1 passée en bleu. Sans valeur, la dernière phrase. */
  accent?: string;
  photo: { message: [string, string]; position?: string };
  /** Le point de départ : un titre, et le chiffre « avant » qui le résume (repris du bilan). */
  start: { title: string; value: string; label: string };
  made: { title: string; moments: [string, string, string]; blocks: [SceneBlock, SceneBlock, SceneBlock] };
  /** Une paire de barres par ligne du bilan, dans le même ordre. `max` : la valeur d’une barre pleine (100 pour une part). */
  bars: { before: Measure; after: Measure; max?: number }[];
  /** Pages du même métier et du même secteur. */
  links: StoryLink[];
  /** Trois autres projets, choisis pour leur proximité. */
  next: [string, string, string];
};

export const casePages: Record<string, CasePageSetup> = {
  'cabinet-comptable-lyon': {
    accent: 'sans perdre la proximité.',
    photo: { message: ['Moins de saisie.', 'Plus de conseil.'] },
    start: { title: 'Une demande bien là.|Des journées déjà pleines.', value: '5 h 30', label: 'de saisie par collaborateur et par jour' },
    made: {
      title: 'Deux agents préparent.|Les collaborateurs vérifient.',
      moments: ['Les factures fournisseurs arrivent.', 'Les agents les lisent et proposent les rapprochements.', 'Le collaborateur vérifie et traite les exceptions.'],
      blocks: [
        { icon: Files, title: 'Factures fournisseurs', chips: ['Énergie', 'Loyer', 'Fournitures', 'Avoir'] },
        { icon: Bot, title: 'Préparé par les agents', full: true, pairs: [['Lecture des factures', 'Faite', 'ok'], ['Paiement en banque', 'Rapproché', 'ok'], ['Un montant différent', 'À examiner', 'care']] },
        { icon: UserCheck, title: 'Vérification du collaborateur', buttons: ['Valider', 'Corriger'] },
      ],
    },
    bars: [{ before: 2100, after: 4200 }, { before: 330, after: 105 }, { before: 1.4, after: 0.3 }],
    links: [
      { title: 'L’IA pour les cabinets comptables', text: 'Collecte, rapprochement bancaire, lettrage et révision.', href: '/secteurs/comptabilite/' },
      { title: 'Finance & comptabilité interne', text: 'Factures, trésorerie et relances, côté entreprise.', href: '/agent-ia/finance/' },
    ],
    next: ['cabinet-avocats-agent-ia-telephonique', 'eti-agroalimentaire-agent-ia-juridique', 'distributeur-b2b-agent-ia-ops'],
  },
  'cabinet-avocats-agent-ia-telephonique': {
    accent: 'même quand l’équipe est occupée.',
    photo: { message: ['Chaque appel est accueilli.', 'L’équipe reste concentrée.'] },
    start: { title: 'Des appels qui arrivent|pendant tout le reste.', value: '18 %', label: 'des appels perdus' },
    made: {
      title: 'L’agent accueille l’appel.|Le cabinet garde la suite.',
      moments: ['L’agent s’annonce et demande le motif.', 'Il prépare un rendez-vous, ou transfère.', 'Le cabinet confirme et prend la suite.'],
      blocks: [
        { icon: PhoneIncoming, title: 'Appel entrant', text: '« Bonjour, je souhaite un rendez-vous au sujet d’un bail commercial. »' },
        { icon: Bot, title: 'Préparé par l’agent', full: true, pairs: [['Motif', 'Bail commercial', 'plain'], ['Créneau', 'Proposé', 'ok'], ['Conseil juridique', 'Réservé à l’avocat', 'care']] },
        { icon: UserCheck, title: 'Au cabinet', buttons: ['Confirmer', 'Rappeler'] },
      ],
    },
    bars: [{ before: 18, after: 0, max: 100 }, { before: 6, after: 14 }, { before: [6, 10], after: 0 }],
    links: [
      { title: 'L’IA pour les professions du droit', text: 'Avocats, notaires, juristes : les usages de votre activité.', href: '/secteurs/droit/' },
      { title: 'Accueil téléphonique', text: 'Accueillir, qualifier et orienter les appels.', href: '/agent-ia/telephonique/' },
    ],
    next: ['cabinet-comptable-lyon', 'eti-agroalimentaire-agent-ia-juridique', 'cabinet-recrutement-paris-agent-ia-tri-cv'],
  },
  'cabinet-recrutement-paris-agent-ia-tri-cv': {
    accent: 'pour mieux rencontrer les candidats.',
    photo: { message: ['Des dossiers préparés.', 'Des rencontres mieux menées.'] },
    start: { title: 'Beaucoup de candidatures.|Peu de temps pour les lire.', value: '5 à 10 jours', label: 'avant le premier contact avec un candidat' },
    made: {
      title: 'L’agent organise les dossiers.|Les consultants décident.',
      moments: ['Les candidatures arrivent pour un mandat.', 'L’agent réunit les informations utiles.', 'Le consultant lit et choisit qui rencontrer.'],
      blocks: [
        { icon: Files, title: 'Candidatures reçues', chips: ['CV', 'Lettre', 'Message'] },
        { icon: Bot, title: 'Fiche de lecture', full: true, pairs: [['Critères du mandat', 'Rappelés', 'plain'], ['Expérience', 'Résumée', 'ok'], ['Disponibilité', 'À demander', 'care']] },
        { icon: UserCheck, title: 'Décision du consultant', buttons: ['Rencontrer', 'Relire le CV'] },
      ],
    },
    bars: [{ before: 200, after: 700 }, { before: [5, 10], after: 1 }, { before: 8, after: 17 }],
    links: [
      { title: 'Ressources humaines', text: 'Préparer le travail RH, sans déléguer les décisions.', href: '/agent-ia/rh/' },
      { title: 'Formation personnalisée', text: 'Un programme construit à partir de vos outils et de vos situations.', href: '/services/formation-ia/ia-avancee/' },
    ],
    next: ['cabinet-avocats-agent-ia-telephonique', 'cabinet-comptable-lyon', 'saas-b2b-agent-ia-service-client'],
  },
  'eti-agroalimentaire-agent-ia-juridique': {
    photo: { message: ['Moins de première lecture.', 'Plus de négociation.'] },
    start: { title: 'Un juriste interne.|Beaucoup de contrats.', value: '3 h', label: 'de pré-analyse et de validation par contrat' },
    made: {
      title: 'L’agent prépare la revue.|Le juriste décide et signe.',
      moments: ['Un contrat fournisseur arrive.', 'L’agent le compare aux références de l’entreprise.', 'Le juriste tranche les points sensibles.'],
      blocks: [
        { icon: FileText, title: 'Contrat fournisseur', chips: ['Durée', 'Prix', 'Responsabilité', 'Résiliation'] },
        { icon: FileDiff, title: 'Pré-analyse', full: true, pairs: [['Synthèse', 'Prête', 'ok'], ['Préavis', 'Plus court que la référence', 'care'], ['Révision des prix', 'À lire', 'care']], source: 'Chaque point renvoie au contrat.' },
        { icon: Scale, title: 'Revue du juriste', buttons: ['Négocier', 'Accepter'] },
      ],
    },
    bars: [{ before: 180, after: 30 }, { before: 30, after: { from: 50, open: true }, max: 60 }, { before: 0, after: 4 }],
    links: [
      { title: 'Juridique & contrats', text: 'Comparer un contrat, préparer une note, suivre les échéances.', href: '/agent-ia/juridique/' },
      { title: 'L’IA pour les professions du droit', text: 'Avocats, notaires, juristes : les usages de votre activité.', href: '/secteurs/droit/' },
    ],
    next: ['eti-industrielle-agent-ia-achats', 'cabinet-avocats-agent-ia-telephonique', 'cabinet-comptable-lyon'],
  },
  'eti-industrielle-agent-ia-achats': {
    accent: 'les décisions d’achat.',
    photo: { message: ['Des offres comparables.', 'Une négociation préparée.'] },
    start: { title: 'Des offres à comparer.|Peu de temps pour négocier.', value: '30 %', label: 'du temps des acheteurs consacré à la négociation' },
    made: {
      title: 'L’agent aligne les offres.|Les acheteurs négocient.',
      moments: ['Les devis arrivent, chacun à son format.', 'L’agent les range selon les mêmes critères.', 'L’acheteur questionne les écarts et négocie.'],
      blocks: [
        { icon: Files, title: 'Devis reçus', chips: ['Fournisseur A', 'Fournisseur B', 'Fournisseur C'] },
        { icon: GitCompareArrows, title: 'Comparaison', full: true, pairs: [['Délais', 'Comparables', 'ok'], ['Frais de port', 'Absents du devis B', 'care'], ['Contrat actuel', 'Échéance rappelée', 'plain']] },
        { icon: Handshake, title: 'Avant la négociation', buttons: ['Demander une précision', 'Retenir'] },
      ],
    },
    // « 3 jours » : comptés en journées de 8 heures, l’hypothèse la moins flatteuse.
    bars: [{ before: 24, after: 4 }, { before: 60, after: 100, max: 100 }, { before: 30, after: 60, max: 100 }],
    links: [
      { title: 'Achats & fournisseurs', text: 'Consultations, comparaison des offres et suivi des contrats.', href: '/agent-ia/achats/' },
      { title: 'L’IA pour l’industrie', text: 'Devis, documentation technique et suivi de production.', href: '/secteurs/industrie/' },
    ],
    next: ['distributeur-b2b-agent-ia-ops', 'eti-agroalimentaire-agent-ia-juridique', 'negoce-vins-bordelais-agent-ia-sdr'],
  },
  'distributeur-b2b-agent-ia-ops': {
    accent: 'qui retrouve son rythme.',
    photo: { message: ['Les commandes avancent.', 'L’équipe garde l’arbitrage.'] },
    start: { title: 'Mails, commandes, pièces :|tout arrive au même poste.', value: '30 à 50', label: 'mails encore en attente en fin de journée' },
    made: {
      title: 'Trois usages reliés.|L’équipe valide.',
      moments: ['Un mail arrive avec une commande.', 'L’agent prépare le dossier et classe la pièce.', 'L’équipe valide, ou règle l’exception.'],
      blocks: [
        { icon: Inbox, title: 'Mail entrant', text: '« Vous trouverez notre bon de commande ci-joint. »' },
        { icon: ListChecks, kind: 'window', title: 'Dossier de commande', pairs: [['Client', 'Reconnu', 'ok'], ['Bon de commande', 'Classé', 'ok'], ['Adresse de livraison', 'Manquante', 'care']] },
        { icon: UserCheck, title: 'Administration des ventes', buttons: ['Demander l’adresse', 'Mettre en attente'] },
      ],
    },
    bars: [{ before: 80, after: 240 }, { before: 25, after: 75 }, { before: [30, 50], after: 0 }],
    links: [
      { title: 'Opérations & ADV', text: 'Mails, commandes, livraisons et réclamations.', href: '/agent-ia/operations/' },
      { title: 'L’IA pour le commerce', text: 'Distribution, négoce et vente entre professionnels.', href: '/secteurs/commerce-distribution/' },
    ],
    next: ['eti-industrielle-agent-ia-achats', 'negoce-vins-bordelais-agent-ia-sdr', 'saas-b2b-agent-ia-service-client'],
  },
  'saas-b2b-agent-ia-service-client': {
    accent: 'aux échanges qui en ont besoin.',
    photo: { message: ['Des réponses plus rapides.', 'De vraies conversations.'] },
    start: { title: 'Des questions qui reviennent.|Des cas complexes qui attendent.', value: '18 h', label: 'en moyenne avant une première réponse' },
    made: {
      title: 'L’agent répond dans son périmètre.|Le reste va aux conseillers.',
      moments: ['Un utilisateur pose une question.', 'L’agent répond à partir de la base documentaire.', 'Hors périmètre, un conseiller reprend.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Question', text: 'Comment ajouter un collègue à notre espace ?' },
        { icon: Bot, title: 'Réponse de l’agent', full: true, text: 'Ouvrez les paramètres, puis la page Équipe : vous pouvez y inviter un collègue.', source: 'Source : base documentaire' },
        { icon: Headphones, title: 'Une question de facturation ?', action: 'Reprendre', text: 'Elle est transmise au conseiller, avec son contexte.' },
      ],
    },
    bars: [{ before: 1080, after: 4 }, { before: 0, after: 70, max: 100 }, { before: 67, after: 79, max: 100 }],
    links: [
      { title: 'Service client & support', text: 'Retrouver le bon dossier et préparer la réponse.', href: '/agent-ia/service-client/' },
      { title: 'Chatbot IA', text: 'Répondre à partir de vos contenus, avec un relais humain.', href: '/services/chatbot-ia/' },
    ],
    next: ['cabinet-avocats-agent-ia-telephonique', 'saas-b2b-agent-ia-marketing', 'distributeur-b2b-agent-ia-ops'],
  },
  'negoce-vins-bordelais-agent-ia-sdr': {
    accent: 'sur plusieurs marchés.',
    photo: { message: ['Chaque marché a sa langue.', 'Chaque échange, son relais.'] },
    start: { title: 'Une prospection multilingue|qui repose sur peu de monde.', value: '18 h', label: 'avant le premier contact avec un lead entrant' },
    made: {
      title: 'L’agent prépare le contact.|Les commerciaux font la relation.',
      moments: ['Une demande arrive de l’étranger.', 'L’agent prépare la réponse dans la bonne langue.', 'Le commercial reprend l’échange qualifié.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Demande entrante', text: 'Hello, could you send us your price list for red wines?' },
        { icon: Bot, title: 'Préparé par l’agent', full: true, pairs: [['Profil', 'Importateur', 'ok'], ['Réponse', 'En anglais, à relire', 'plain'], ['Volumes souhaités', 'À demander', 'care']] },
        { icon: UserCheck, title: 'Relais du commercial', buttons: ['Proposer un rendez-vous', 'Modifier'] },
      ],
    },
    bars: [{ before: 12, after: 36 }, { before: 1080, after: 4 }, { before: 480, after: 95 }],
    links: [
      { title: 'Commercial & prospection', text: 'Préparer les rendez-vous et tenir le suivi.', href: '/agent-ia/commercial/' },
      { title: 'L’IA pour le commerce', text: 'Distribution, négoce et vente entre professionnels.', href: '/secteurs/commerce-distribution/' },
    ],
    next: ['distributeur-b2b-agent-ia-ops', 'saas-b2b-agent-ia-marketing', 'eti-industrielle-agent-ia-achats'],
  },
  'saas-b2b-agent-ia-marketing': {
    accent: 'sur chaque canal.',
    photo: { message: ['Les idées circulent.', 'La marque garde sa voix.'] },
    start: { title: 'De l’ambition éditoriale.|Et trois personnes.', value: '1 article', label: 'SEO publié par mois' },
    made: {
      title: 'Une idée, plusieurs formats.|L’équipe relit.',
      moments: ['L’équipe choisit un sujet.', 'L’agent propose les déclinaisons.', 'L’équipe relit avant de publier.'],
      blocks: [
        { icon: NotebookPen, title: 'Le sujet choisi', text: 'Un guide déjà publié, à faire vivre sur d’autres canaux.' },
        { icon: Megaphone, title: 'Déclinaisons proposées', full: true, pairs: [['Article', 'En brouillon', 'plain'], ['Publication LinkedIn', 'En brouillon', 'plain'], ['Une formulation', 'Ton à revoir', 'care']] },
        { icon: UserCheck, title: 'Relecture de l’équipe', buttons: ['Programmer', 'Corriger'] },
      ],
    },
    bars: [{ before: 1, after: 4 }, { before: 4, after: 12 }, { before: 100, after: 240 }],
    links: [
      { title: 'Marketing & communication', text: 'Contenus, bilans et présence dans les réponses des IA.', href: '/agent-ia/marketing/' },
      { title: 'L’IA pour les agences marketing', text: 'Production, suivi des clients et reporting.', href: '/secteurs/marketing-communication/' },
    ],
    next: ['negoce-vins-bordelais-agent-ia-sdr', 'saas-b2b-agent-ia-service-client', 'distributeur-b2b-agent-ia-ops'],
  },
};

/** La page « Cas clients » : deux familles, comme les deux publics d’Althoce. Le cabinet comptable ouvre la première. */
export const caseFamilies = {
  cabinets: ['cabinet-avocats-agent-ia-telephonique', 'cabinet-recrutement-paris-agent-ia-tri-cv'],
  entreprises: ['eti-agroalimentaire-agent-ia-juridique', 'eti-industrielle-agent-ia-achats', 'distributeur-b2b-agent-ia-ops', 'negoce-vins-bordelais-agent-ia-sdr', 'saas-b2b-agent-ia-service-client', 'saas-b2b-agent-ia-marketing'],
};
