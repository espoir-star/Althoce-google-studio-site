import type { JourneyExample } from '@/components/home/JourneyScenes';
import type { StoryLink } from '@/components/story/Story';

/**
 * Ce qui est propre à chaque page « Agence IA » par ville. La page suit le récit de l’accueil : `start` ouvre le parcours,
 * `journey` remplace les exemples des étapes 1 et 3 par une situation du territoire, `activities` montre quatre activités
 * locales et une tâche dans chacune. Les activités viennent de sources publiques (docs/sources-pages-2026-12.md) : ne pas
 * les présenter comme un classement. Aucun chiffre, aucun client, aucun bureau local hors de Bordeaux.
 */
export type CityPageSetup = {
  start: string;
  journey: JourneyExample;
  activities: { title: string; intro: string; items: StoryLink[] };
  /** Cas client montré (lib/cases-content.ts) ; `local` quand le projet a été mené dans la ville. */
  caseMetier: string;
  local?: string;
};

/** Les trois lignes de la feuille de route : ce qu’on lance, la suite, et ce qui demande des précautions. */
const roadmap = (first: string, next: string, sensitive: string): JourneyExample['priorities'] => [
  { name: first, gain: 88, status: 'À lancer', tone: 'go' },
  { name: next, gain: 64, status: 'Ensuite', tone: 'next' },
  { name: sensitive, gain: 46, status: 'Données sensibles', tone: 'care' },
];

export const cityPages: Record<string, CityPageSetup> = {
  bordeaux: {
    start: 'Un négoce qui expédie, un cabinet en pleine période de bilans, un sous-traitant de l’aéronautique : le bon point de départ n’est pas le même. Nous le cherchons avec vous, sur place ou à distance.',
    journey: {
      priorities: roadmap('Documents d’expédition', 'Relances des pièces clients', 'Dossiers de sinistre'),
      agent: { request: 'Un importateur commande par mail', name: 'Votre agent export', done: ['Commande saisie en brouillon', 'Document d’expédition prérempli', 'Réponse rédigée en anglais'], approval: 'Accord du commercial', action: 'Valider' },
    },
    activities: {
      title: 'Du négoce à l’aéronautique,|vos dossiers ont leurs règles.',
      intro: 'Le vin, l’Aéroparc, l’assurance ou la santé : quatre activités bordelaises, et une tâche que l’IA peut y préparer.',
      items: [
        { title: 'Vin et négoce', text: 'Préparer le document d’accompagnement d’une expédition à partir de la commande.', href: '/secteurs/commerce-distribution/' },
        { title: 'Aéronautique et spatial', text: 'Réunir plan, certificats matière et relevés du dossier premier article.', href: '/secteurs/industrie/' },
        { title: 'Assurance et courtage', text: 'Rassembler les pièces d’un sinistre et rédiger la demande à l’assureur.', href: '/secteurs/assurance-patrimoine/' },
        { title: 'Santé et dispositifs médicaux', text: 'Tenir à jour les pièces de la documentation technique d’un dispositif.', href: '/secteurs/medical/' },
      ],
    },
    caseMetier: 'commercial', local: 'Un projet mené avec un négoce bordelais tourné vers l’export.',
  },
  paris: {
    start: 'Siège, cabinet, maison de mode ou agence : un même dossier passe entre beaucoup de mains. Nous repérons d’abord où il attend, puis ce qu’un agent peut préparer.',
    journey: {
      priorities: roadmap('Synthèses avant réunion', 'Bilans de campagne', 'Connaissance client'),
      agent: { request: 'Un comité se tient demain matin', name: 'Votre agent de préparation', done: ['Échanges et décisions retrouvés', 'Synthèse rédigée avec ses sources', 'Points à trancher listés'], approval: 'Votre relecture', action: 'Partager' },
    },
    activities: {
      title: 'Cabinets, sièges et maisons,|chacun avec ses exigences.',
      intro: 'Droit, finance, communication ou mode : quatre exemples de travail à alléger dans les équipes parisiennes.',
      items: [
        { title: 'Droit et conseil', text: 'Préparer l’approbation des comptes : ordre du jour, projet de procès-verbal, pièces.', href: '/secteurs/droit/' },
        { title: 'Banque et finance', text: 'Constituer un dossier de connaissance client et relancer les pièces manquantes.', href: '/secteurs/finance/' },
        { title: 'Communication et médias', text: 'Monter le bilan d’une campagne à partir des exports des régies.', href: '/secteurs/marketing-communication/' },
        { title: 'Mode et luxe', text: 'Compléter les fiches d’une collection et signaler les informations à vérifier.', href: '/secteurs/retail-luxe/' },
      ],
    },
    caseMetier: 'telephonique',
  },
  lyon: {
    start: 'Dans l’industrie, la santé ou un cabinet, un dossier s’arrête souvent au moment de changer de mains. Nous cherchons où, avant de parler d’outil.',
    journey: {
      priorities: roadmap('Factures et rapprochements', 'Comparaison des fournisseurs', 'Réclamations qualité'),
      agent: { request: 'Les pièces d’un client arrivent au cabinet', name: 'Votre agent comptable', done: ['Pièces classées par période', 'Écritures proposées', 'TVA à vérifier signalée'], approval: 'Contrôle du collaborateur', action: 'Valider' },
    },
    activities: {
      title: 'De la chimie aux cabinets,|un travail de précision.',
      intro: 'De la Vallée de la chimie aux cabinets lyonnais, quatre activités où une information mal rangée coûte du temps.',
      items: [
        { title: 'Santé et sciences de la vie', text: 'Tenir à jour la documentation technique d’un dispositif médical.', href: '/secteurs/medical/' },
        { title: 'Chimie et industrie', text: 'Contrôler la date et la version des fiches de données de sécurité reçues.', href: '/secteurs/industrie/' },
        { title: 'Cabinets comptables', text: 'Réunir les pièces, proposer les écritures et isoler les cas à vérifier.', href: '/secteurs/comptabilite/' },
        { title: 'Textile et distribution', text: 'Réunir compositions et certificats d’un lot avant son expédition.', href: '/secteurs/commerce-distribution/' },
      ],
    },
    caseMetier: 'finance', local: 'Un projet mené avec un cabinet d’expertise comptable lyonnais.',
  },
  marseille: {
    start: 'Un dossier de transport, une prise en charge ou une demande de séjour : quand une pièce manque, tout attend. Nous commençons par ce qui bloque le plus souvent.',
    journey: {
      priorities: roadmap('Dossiers de transport', 'Demandes de séjour', 'Prises en charge patients'),
      agent: { request: 'Une expédition est à préparer', name: 'Votre agent transit', done: ['Facture et liste de colisage lues', 'Certificat d’origine manquant repéré', 'Demande au client rédigée'], approval: 'Accord de l’exploitation', action: 'Envoyer' },
    },
    activities: {
      title: 'Du port aux laboratoires,|des dossiers complets.',
      intro: 'Autour du port de Marseille Fos et des filières de la métropole, quatre exemples de travail à préparer.',
      items: [
        { title: 'Port et logistique', text: 'Rapprocher facture, liste de colisage et connaissement avant la déclaration en douane.', href: '/secteurs/commerce-distribution/' },
        { title: 'Santé et biotechnologies', text: 'Vérifier les pièces administratives avant une admission ou un rendez-vous.', href: '/secteurs/medical/' },
        { title: 'Aéronautique', text: 'Assembler les certificats et relevés du dossier premier article.', href: '/secteurs/industrie/' },
        { title: 'Tourisme', text: 'Préparer la réponse et le devis d’un groupe, dans sa langue.', href: '/secteurs/hotellerie/' },
      ],
    },
    caseMetier: 'operations',
  },
  toulouse: {
    start: 'Dans l’aéronautique, le spatial ou la santé, une information compte seulement si sa source est connue. Nous partons de vos dossiers les plus suivis pour choisir un premier usage vérifiable.',
    journey: {
      priorities: roadmap('Dossiers premier article', 'Questionnaires clients', 'Documentation médicale'),
      agent: { request: 'Une pièce part chez le donneur d’ordre', name: 'Votre agent qualité', done: ['Plan et certificats réunis', 'Relevés de contrôle rattachés', 'Mesure absente signalée'], approval: 'Contrôle qualité', action: 'Valider' },
    },
    activities: {
      title: 'De l’atelier au laboratoire,|chaque pièce a sa preuve.',
      intro: 'Aéronautique, santé, numérique, agroalimentaire : quatre filières toulousaines, et une tâche documentaire dans chacune.',
      items: [
        { title: 'Aéronautique et spatial', text: 'Monter le dossier premier article : plan, certificats matière, relevés de contrôle.', href: '/secteurs/industrie/' },
        { title: 'Santé', text: 'Tenir à jour la documentation technique d’un dispositif.', href: '/secteurs/medical/' },
        { title: 'Numérique et cybersécurité', text: 'Préparer une réponse à un marché public à partir de vos références approuvées.', href: '/secteurs/secteur-public/' },
        { title: 'Agroalimentaire', text: 'Vérifier fiches techniques et allergènes des matières premières reçues.', href: '/secteurs/commerce-distribution/' },
      ],
    },
    caseMetier: 'service-client',
  },
  nantes: {
    start: 'Ressaisir une commande, chercher une pièce, reconstituer l’historique d’un client : la friction est souvent visible. Nous la repérons avec vos équipes et nous commençons là.',
    journey: {
      priorities: roadmap('Commandes reçues par mail', 'Traçabilité des lots', 'Dossiers qualité clients'),
      agent: { request: 'Un client demande la traçabilité d’un lot', name: 'Votre agent traçabilité', done: ['Lot et fournisseur retrouvés', 'Analyses rattachées', 'Réponse rédigée'], approval: 'Accord du responsable', action: 'Envoyer' },
    },
    activities: {
      title: 'Du naval à l’agroalimentaire,|des équipes mieux informées.',
      intro: 'De Nantes à Saint-Nazaire, quatre exemples de travail à préparer avant l’avis d’un expert.',
      items: [
        { title: 'Naval et aéronautique', text: 'Assembler le dossier qualité qui accompagne une livraison.', href: '/secteurs/industrie/' },
        { title: 'Agroalimentaire', text: 'Réunir la traçabilité d’un lot quand un client la demande.', href: '/secteurs/commerce-distribution/' },
        { title: 'Numérique et création', text: 'Rédiger le compte rendu d’un projet et la liste des actions.', href: '/secteurs/marketing-communication/' },
        { title: 'Cabinets comptables', text: 'Relancer les pièces manquantes et préparer les rapprochements.', href: '/secteurs/comptabilite/' },
      ],
    },
    caseMetier: 'operations',
  },
  lille: {
    start: 'Une commande, une question client et un retour produit n’appellent pas la même réponse. Nous définissons avec vos équipes ce qu’un agent prépare et ce qu’il transmet.',
    journey: {
      priorities: roadmap('Retours et litiges clients', 'Fiches produits', 'Dossiers de sinistre'),
      agent: { request: 'Un client signale un colis abîmé', name: 'Votre agent service client', done: ['Commande retrouvée', 'Procédure de retour vérifiée', 'Réponse préparée'], approval: 'Accord du conseiller', action: 'Répondre' },
    },
    activities: {
      title: 'De la distribution à la santé,|des demandes mieux traitées.',
      intro: 'Distribution, santé, textile, assurance : quatre activités de la métropole lilloise, et une tâche à alléger dans chacune.',
      items: [
        { title: 'Distribution et e-commerce', text: 'Rapprocher commande, bon de livraison et facture, puis préparer le litige.', href: '/secteurs/commerce-distribution/' },
        { title: 'Santé et nutrition', text: 'Tenir à jour la documentation technique d’un dispositif.', href: '/secteurs/medical/' },
        { title: 'Textile et matériaux', text: 'Réunir composition et certificats avant la mise en catalogue.', href: '/secteurs/industrie/' },
        { title: 'Banque et assurance', text: 'Lire un dossier de sinistre et lister les pièces manquantes.', href: '/secteurs/assurance-patrimoine/' },
      ],
    },
    caseMetier: 'service-client',
  },
  strasbourg: {
    start: 'Quand les échanges se font en plusieurs langues, traduire ne suffit pas : il faut garder le contexte, les références et les règles de chaque dossier. Nous partons de là.',
    journey: {
      priorities: roadmap('Échanges multilingues', 'Dossiers de transport', 'Documentation médicale'),
      agent: { request: 'Un client allemand vous écrit', name: 'Votre agent multilingue', done: ['Demande résumée en français', 'Références retrouvées', 'Réponse rédigée en allemand'], approval: 'Relecture de l’équipe', action: 'Envoyer' },
    },
    activities: {
      title: 'Santé, port et création,|dans la bonne langue.',
      intro: 'Technologies médicales, transport fluvial, culture, droit : quatre exemples de travail à préparer dans l’Eurométropole.',
      items: [
        { title: 'Technologies médicales', text: 'Suivre les versions d’une notice, langue par langue.', href: '/secteurs/medical/' },
        { title: 'Port et logistique', text: 'Rattacher ordre de transport, pièces du conteneur et facture.', href: '/secteurs/commerce-distribution/' },
        { title: 'Culture et création', text: 'Suivre les droits et autorisations des visuels d’une campagne.', href: '/secteurs/marketing-communication/' },
        { title: 'Avocats et notaires', text: 'Comparer deux versions d’un contrat en citant les passages modifiés.', href: '/secteurs/droit/' },
      ],
    },
    caseMetier: 'juridique',
  },
  nice: {
    start: 'Une demande arrive par téléphone, par mail ou par formulaire, parfois en pleine saison. Nous commençons par lui donner une suite, même quand l’équipe est occupée.',
    journey: {
      priorities: roadmap('Demandes de séjour', 'Réponses aux avis', 'Dossiers des locataires'),
      agent: { request: 'Un groupe demande un devis en anglais', name: 'Votre agent réservations', done: ['Disponibilités vérifiées', 'Devis préparé', 'Réponse rédigée en anglais'], approval: 'Accord de la réception', action: 'Envoyer' },
    },
    activities: {
      title: 'Du tourisme au parfum,|une suite à chaque demande.',
      intro: 'De Nice à Grasse, quatre activités de la Côte d’Azur, et une tâche que l’IA peut y préparer.',
      items: [
        { title: 'Hôtellerie et tourisme', text: 'Préparer la réponse et le devis d’un groupe, dans sa langue.', href: '/secteurs/hotellerie/' },
        { title: 'Immobilier', text: 'Vérifier les pièces et diagnostics d’un dossier de vente ou de location.', href: '/secteurs/immobilier/' },
        { title: 'Parfums et cosmétiques', text: 'Réunir les pièces du dossier d’information d’un produit.', href: '/secteurs/industrie/' },
        { title: 'Cabinets comptables', text: 'Relancer les pièces manquantes et préparer les rapprochements.', href: '/secteurs/comptabilite/' },
      ],
    },
    caseMetier: 'telephonique',
  },
  rennes: {
    start: 'Avant de connecter un outil, nous clarifions ce qu’il peut lire et qui valide son travail. Cette étape compte encore plus quand vos clients exigent des preuves.',
    journey: {
      priorities: roadmap('Réponses aux marchés', 'Tickets de support', 'Questionnaires de sécurité'),
      agent: { request: 'Un marché public vous intéresse', name: 'Votre agent appels d’offres', done: ['Exigences et pièces relevées', 'Références retrouvées', 'Mémoire technique en brouillon'], approval: 'Décision de répondre', action: 'Valider' },
    },
    activities: {
      title: 'Du numérique à l’agroalimentaire,|des preuves bien rangées.',
      intro: 'Cybersécurité, communication, agroalimentaire, automobile : quatre activités du bassin rennais et leurs dossiers.',
      items: [
        { title: 'Cybersécurité et marchés publics', text: 'Préparer les pièces et le mémoire technique d’une réponse.', href: '/secteurs/secteur-public/' },
        { title: 'Numérique et communication', text: 'Rédiger le compte rendu d’un projet et ses prochaines actions.', href: '/secteurs/marketing-communication/' },
        { title: 'Agroalimentaire', text: 'Vérifier certificats et fiches techniques fournisseurs avant un audit.', href: '/secteurs/commerce-distribution/' },
        { title: 'Automobile et sous-traitance', text: 'Assembler le dossier qualité d’une pièce pour un donneur d’ordre.', href: '/secteurs/industrie/' },
      ],
    },
    caseMetier: 'service-client',
  },
  montpellier: {
    start: 'Une petite équipe ne peut pas mener plusieurs projets IA à la fois. Nous choisissons un premier usage utile, nous le testons avec vous, puis nous l’étendons.',
    journey: {
      priorities: roadmap('Dossiers de financement', 'Comptes rendus de projet', 'Dossiers patients'),
      agent: { request: 'Un appel à projets vient d’ouvrir', name: 'Votre agent financements', done: ['Critères vérifiés un par un', 'Pièces du dossier réunies', 'Budget à compléter signalé'], approval: 'Votre relecture', action: 'Valider' },
    },
    activities: {
      title: 'Santé, jeu vidéo, agronomie,|des équipes à soulager.',
      intro: 'Quatre activités de la métropole de Montpellier, et une tâche à préparer dans chacune.',
      items: [
        { title: 'Santé', text: 'Préparer les pièces et les courriers avant une consultation.', href: '/secteurs/medical/' },
        { title: 'Jeu vidéo et création', text: 'Monter un dossier d’aide : budget, pièces et calendrier.', href: '/secteurs/marketing-communication/' },
        { title: 'Vin et agroalimentaire', text: 'Préparer le document d’accompagnement d’une expédition de vin.', href: '/secteurs/commerce-distribution/' },
        { title: 'Recherche et associations', text: 'Suivre les justificatifs d’un projet financé.', href: '/secteurs/associations/' },
      ],
    },
    caseMetier: 'marketing',
  },
  grenoble: {
    start: 'Une information technique doit toujours rester reliée à sa source. Nous commençons par les recherches et les comparaisons qui occupent vos experts.',
    journey: {
      priorities: roadmap('Recherche documentaire', 'Comparaison des offres', 'Projets de recherche'),
      agent: { request: 'Un composant n’est plus fabriqué', name: 'Votre agent technique', done: ['Produits touchés listés', 'Équivalences à étudier relevées', 'Message aux achats rédigé'], approval: 'Avis de l’expert', action: 'Valider' },
    },
    activities: {
      title: 'De l’électronique à la santé,|la source avant la réponse.',
      intro: 'Électronique, santé, recherche, droit : quatre exemples de travail documentaire dans l’écosystème grenoblois.',
      items: [
        { title: 'Électronique et microélectronique', text: 'Lister les produits touchés quand un composant n’est plus fabriqué.', href: '/secteurs/industrie/' },
        { title: 'Santé', text: 'Tenir à jour la documentation technique d’un dispositif.', href: '/secteurs/medical/' },
        { title: 'Recherche et innovation', text: 'Rapprocher temps passés et justificatifs d’un projet financé.', href: '/secteurs/finance/' },
        { title: 'Avocats et notaires', text: 'Comparer deux versions d’un accord de confidentialité ou de partenariat.', href: '/secteurs/droit/' },
      ],
    },
    caseMetier: 'achats',
  },
  dijon: {
    start: 'Mails, documents, logiciel métier : un même dossier est souvent dispersé. Le projet doit simplifier ce parcours, pas ajouter une saisie.',
    journey: {
      priorities: roadmap('Pièces des fournisseurs', 'Relances avant clôture', 'Documentation santé'),
      agent: { request: 'Un nouveau fournisseur envoie ses pièces', name: 'Votre agent fournisseurs', done: ['Certificats et dates vérifiés', 'Allergènes comparés', 'Pièce périmée signalée'], approval: 'Accord du responsable', action: 'Valider' },
    },
    activities: {
      title: 'De la vigne à la santé,|un dossier sans ressaisie.',
      intro: 'Agroalimentaire, santé, vin, cabinets : quatre activités dijonnaises, et une tâche à alléger dans chacune.',
      items: [
        { title: 'Agroalimentaire', text: 'Contrôler certificats et allergènes d’un nouveau fournisseur.', href: '/secteurs/industrie/' },
        { title: 'Industries de santé', text: 'Réunir les pièces d’un dossier avant la revue qualité.', href: '/secteurs/medical/' },
        { title: 'Vigne et vin', text: 'Préparer le document d’accompagnement d’une expédition.', href: '/secteurs/commerce-distribution/' },
        { title: 'Cabinets comptables', text: 'Relancer les pièces manquantes avant la clôture.', href: '/secteurs/comptabilite/' },
      ],
    },
    caseMetier: 'finance',
  },
  reims: {
    start: 'Une commande d’importateur, une admission, un bon d’apport : chaque activité a un document qui fait attendre les autres. C’est par lui que nous commençons.',
    journey: {
      priorities: roadmap('Commandes des importateurs', 'Bons d’apport et factures', 'Dossiers d’admission'),
      agent: { request: 'Un importateur confirme sa commande', name: 'Votre agent export', done: ['Cuvées et quantités relevées', 'Document d’expédition prérempli', 'Confirmation rédigée en anglais'], approval: 'Accord du service export', action: 'Valider' },
    },
    activities: {
      title: 'Champagne, santé, agro-industrie,|des dossiers prêts à contrôler.',
      intro: 'Des maisons de champagne aux coopératives du Grand Reims, quatre exemples de travail à préparer.',
      items: [
        { title: 'Maisons de champagne', text: 'Préparer le document d’accompagnement d’une expédition à partir de la commande.', href: '/secteurs/commerce-distribution/' },
        { title: 'Coopératives et agro-industrie', text: 'Rapprocher bons d’apport, analyses et factures.', href: '/secteurs/industrie/' },
        { title: 'Santé', text: 'Préparer le dossier administratif d’une admission.', href: '/secteurs/medical/' },
        { title: 'Cabinets comptables', text: 'Proposer les écritures et isoler les cas à vérifier.', href: '/secteurs/comptabilite/' },
      ],
    },
    caseMetier: 'commercial',
  },
  angers: {
    start: 'Vos équipes ont souvent déjà repéré ce qui leur fait perdre du temps. Nous partons de leurs observations pour choisir, tester et transmettre les bons réflexes.',
    journey: {
      priorities: roadmap('Documents d’un lot végétal', 'Retours de matériel', 'Dossiers d’étude'),
      agent: { request: 'Un lot de plants doit partir', name: 'Votre agent expéditions', done: ['Traçabilité du lot réunie', 'Éléments du passeport préparés', 'Origine à confirmer signalée'], approval: 'Contrôle du responsable', action: 'Valider' },
    },
    activities: {
      title: 'Du végétal à l’électronique,|un suivi plus simple.',
      intro: 'Végétal, électronique, santé, recherche : quatre activités angevines, et une tâche à préparer dans chacune.',
      items: [
        { title: 'Filières du végétal', text: 'Réunir la traçabilité et les éléments du passeport phytosanitaire d’un lot.', href: '/secteurs/commerce-distribution/' },
        { title: 'Électronique et industrie', text: 'Préparer un retour de matériel : numéro de série, garantie, historique.', href: '/secteurs/industrie/' },
        { title: 'Santé', text: 'Préparer les pièces administratives avant un rendez-vous.', href: '/secteurs/medical/' },
        { title: 'Recherche et formation', text: 'Assembler les pièces d’une demande de financement.', href: '/secteurs/associations/' },
      ],
    },
    caseMetier: 'operations',
  },
  'le-havre': {
    start: 'Sur une place portuaire, une pièce absente peut immobiliser un conteneur. Nous commençons par les documents que vos équipes cherchent le plus.',
    journey: {
      priorities: roadmap('Dossiers des conteneurs', 'Relances des pièces', 'Données de douane'),
      agent: { request: 'Un conteneur est annoncé', name: 'Votre agent transit', done: ['Facture et liste de colisage lues', 'Données de déclaration préparées', 'Écart de poids signalé'], approval: 'Contrôle du déclarant', action: 'Valider' },
    },
    activities: {
      title: 'Autour du port,|la bonne pièce au bon moment.',
      intro: 'Transit, négoce du café, industrie, cabinets : quatre exemples de travail à préparer sur la place havraise.',
      items: [
        { title: 'Port, transit et négoce', text: 'Rattacher les documents d’un conteneur et signaler ce qui bloque son enlèvement.', href: '/secteurs/commerce-distribution/' },
        { title: 'Industrie et sous-traitance', text: 'Réunir habilitations, attestations et plan de prévention avant une intervention.', href: '/secteurs/industrie/' },
        { title: 'Avocats et notaires', text: 'Classer les pièces d’un litige et en proposer la chronologie.', href: '/secteurs/droit/' },
        { title: 'Cabinets comptables', text: 'Rapprocher factures, règlements et relevés bancaires.', href: '/secteurs/comptabilite/' },
      ],
    },
    caseMetier: 'operations',
  },
  'saint-etienne': {
    start: 'Un projet IA se juge à l’usage : moins de ressaisie, une information plus accessible, un chiffrage mieux préparé. Nous fixons ces repères ensemble, dès le départ.',
    journey: {
      priorities: roadmap('Préparation des chiffrages', 'Dossiers de livraison', 'Dispositifs médicaux'),
      agent: { request: 'Un plan arrive pour chiffrage', name: 'Votre agent devis', done: ['Matière et quantités relevées', 'Pièces proches retrouvées', 'Questions au client listées'], approval: 'Décision du chiffreur', action: 'Valider' },
    },
    activities: {
      title: 'Mécanique, textile médical, design,|le savoir-faire d’abord.',
      intro: 'Quatre activités stéphanoises, et une tâche que l’IA peut préparer avant le regard de l’expert.',
      items: [
        { title: 'Mécanique et métallurgie', text: 'Préparer un chiffrage à partir du plan reçu et des devis passés.', href: '/secteurs/industrie/' },
        { title: 'Textile médical', text: 'Tenir à jour la documentation technique d’une orthèse ou d’un bas de contention.', href: '/secteurs/medical/' },
        { title: 'Design', text: 'Suivre les versions, les validations et les cessions de droits d’un projet.', href: '/secteurs/marketing-communication/' },
        { title: 'Cabinets comptables', text: 'Réunir les pièces et préparer les rapprochements.', href: '/secteurs/comptabilite/' },
      ],
    },
    caseMetier: 'achats',
  },
  toulon: {
    start: 'Une demande courante peut être préparée ; une demande inhabituelle doit revenir à une personne. Nous fixons cette limite avec vous avant de construire quoi que ce soit.',
    journey: {
      priorities: roadmap('Rapports d’intervention', 'Demandes de réservation', 'Réponses aux marchés'),
      agent: { request: 'Une intervention vient de se terminer', name: 'Votre agent rapports', done: ['Notes et photos réunies', 'Pièces remplacées listées', 'Rapport rédigé'], approval: 'Relecture du technicien', action: 'Valider' },
    },
    activities: {
      title: 'Du naval au tourisme,|la bonne suite à chaque demande.',
      intro: 'De la rade de Toulon au littoral du Var, quatre exemples de travail à préparer.',
      items: [
        { title: 'Construction et réparation navales', text: 'Assembler le rapport d’intervention et la liste des pièces remplacées.', href: '/secteurs/industrie/' },
        { title: 'Marchés publics', text: 'Réunir les pièces d’une réponse de sous-traitant.', href: '/secteurs/secteur-public/' },
        { title: 'Tourisme', text: 'Préparer les réponses aux demandes de séjour, même en pleine saison.', href: '/secteurs/hotellerie/' },
        { title: 'Immobilier et copropriété', text: 'Suivre les pièces d’une location ou les demandes d’une copropriété.', href: '/secteurs/immobilier/' },
      ],
    },
    caseMetier: 'telephonique',
  },
  nimes: {
    start: 'Mieux vaut commencer par un usage simple, que tout le monde peut observer. Nous le choisissons avec les personnes qui s’en serviront.',
    journey: {
      priorities: roadmap('Relances de devis', 'Demandes de groupes', 'Courriers médicaux'),
      agent: { request: 'Des devis restent sans réponse', name: 'Votre agent relances', done: ['Devis en attente listés', 'Derniers échanges relus', 'Relances rédigées'], approval: 'Choix du commercial', action: 'Envoyer' },
    },
    activities: {
      title: 'Commerce, santé, patrimoine,|un premier usage bien choisi.',
      intro: 'Des commerces aux sites romains, quatre activités nîmoises et une tâche à alléger dans chacune.',
      items: [
        { title: 'Commerce et services', text: 'Préparer les relances de devis et de factures en attente.', href: '/secteurs/commerce-distribution/' },
        { title: 'Santé', text: 'Préparer les courriers et les pièces avant une consultation.', href: '/secteurs/medical/' },
        { title: 'Associations et services publics', text: 'Vérifier les pièces d’un dossier de subvention.', href: '/secteurs/associations/' },
        { title: 'Tourisme et patrimoine', text: 'Préparer le devis d’une visite de groupe ou d’un séjour.', href: '/secteurs/hotellerie/' },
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
