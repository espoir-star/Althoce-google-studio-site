import type { Faq, MethodStep } from '@/components/brand/Sections';

/** Promesses issues du brief propriétaire du 10/11/2026. Pas de prix ni de compatibilité présumée. */
export const centrale = {
  name: 'La Centrale by Althoce',
  path: '/ia-souveraine/',
  url: 'https://althoce.com/ia-souveraine/',
  title: 'IA souveraine pour entreprises : La Centrale by Althoce',
  description: 'Vos agents IA sur une seule plateforme sur mesure, reliée à vos outils et hébergée en France ou sur vos serveurs, avec La Centrale by Althoce.',
};

/**
 * Film de présentation de La Centrale (studio vidéo : livrables/la-centrale-v4-youtube.mp4, 78,5 s).
 * Sur le site : version web hébergée par althoce.com (1600 x 900, 30 i/s, 3,2 Mo), lue automatiquement sans le son
 * dans la première section de /ia-souveraine/. La même vidéo est publiée sur la chaîne YouTube @Althoce.
 */
export const centraleVideo = {
  src: '/videos/la-centrale-presentation.mp4',
  youtubeId: 'sO4NaREZk6E',
  /** Date de mise en ligne sur YouTube (AAAA-MM-JJ), pour les données structurées. */
  uploadDate: '2026-11-28',
  title: 'La Centrale by Althoce : vos agents IA, chez vous, sur une seule plateforme',
  description: 'En un peu plus d’une minute : vos agents IA réunis sur une seule plateforme, reliés à vos outils, avec des accès par collaborateur, des actions tracées et des données qui restent chez vous.',
  poster: '/images/centrale/presentation-video.webp',
  duration: 'PT1M18S',
  durationLabel: '1 min 18',
};

/**
 * Refonte du 17/12/2026 : discours repris du script du film La Centrale (validé par Espoir) et du brief du 10/11/2026.
 * Les visuels de la page (avant/après, schéma, réglages, plateforme qui grandit) sont des illustrations de principe,
 * pas des captures du produit.
 */
export const centraleHero = {
  intro: 'Et si vos équipes recevaient du renfort ? Des agents IA installés chez vous, branchés sur vos logiciels, qui préparent le travail pendant que vous gardez la décision.',
  promises: ['Installée chez vous', 'Branchée sur vos logiciels', 'Construite pour vous'],
};

/** Avant : des outils IA éparpillés. Formulations génériques, sans marque citée. */
export const centraleBefore = [
  'Un outil pour rédiger les mails',
  'Un autre pour résumer les documents',
  'Un abonnement de plus à chaque besoin',
  'Du copier-coller entre chaque outil',
];

/** Après : les agents réunis sur une seule plateforme (illustration). */
export const centraleAgents = [
  { name: 'Collecte de pièces', task: 'Rassemble le dossier' },
  { name: 'Relation client', task: 'Prépare la réponse' },
  { name: 'Prospection', task: 'Prépare l’approche' },
  { name: 'Analyse', task: 'Prépare la synthèse' },
];

/** Côté droit du schéma : quelle équipe accède à quel agent (exemple). */
export const centraleTeams = [
  { id: 'direction', team: 'Direction', agents: 'Tous les agents' },
  { id: 'comptabilite', team: 'Comptabilité', agents: 'Collecte de pièces, analyse' },
  { id: 'relation', team: 'Relation client', agents: 'Réponses aux demandes' },
  { id: 'commercial', team: 'Commercial', agents: 'Prospection' },
];

/** « C'est vous qui fixez les règles » : les quatre réglages cités dans le film. */
export const centraleRules = [
  { id: 'consulter', title: 'Ce que chaque agent consulte', text: 'Vous ouvrez les outils et les dossiers utiles, un par un. Le reste lui reste fermé.' },
  { id: 'acces', title: 'Qui accède à quel agent', text: 'Chaque collaborateur ne voit que les agents que vous lui ouvrez.' },
  { id: 'accord', title: 'Rien ne part sans votre accord', text: 'Les agents préparent. L’envoi attend toujours la validation d’une personne de votre équipe.' },
  { id: 'trace', title: 'Chaque action est tracée', text: 'Vous suivez les usages : qui a demandé quoi, et ce que l’agent a fait.' },
];

/** Exemple de réglages d'un agent (illustration, pas une capture). */
export const centraleRuleExample = {
  agent: 'Agent collecte de pièces',
  rows: [
    { action: 'Lire les pièces du dossier', state: 'open' as const, label: 'Autorisé' },
    { action: 'Préparer une relance', state: 'open' as const, label: 'Autorisé' },
    { action: 'Envoyer la relance', state: 'review' as const, label: 'Sur votre accord' },
    { action: 'Modifier la comptabilité', state: 'closed' as const, label: 'Fermé' },
  ],
  access: 'Comptabilité, Direction',
};

/** « Un nouvel agent s'ajoute, sans repartir de zéro. » */
/** Illustration : 2, puis 3, puis 5 agents et plus (demande d'Espoir du 17/12/2026). `added` : agents ajoutés à l'étape. */
export const centraleGrowth = [
  { title: 'Commencer par l’utile', text: 'Deux premiers agents, sur les tâches qui prennent le plus de temps à vos équipes.', agents: 2, added: 2, count: '2 agents', more: false },
  { title: 'Ajouter sans repartir de zéro', text: 'Un nouvel agent s’ajoute sur la même plateforme, avec les mêmes accès et les mêmes règles.', agents: 3, added: 1, count: '3 agents', more: false },
  { title: 'Grandir avec vous', text: 'D’autres agents suivent, au rythme de vos besoins. Althoce les ajuste avec les retours de vos équipes.', agents: 5, added: 2, count: '5 agents et plus', more: true },
];

export type CentraleUseCase = {
  slug: string;
  title: string;
  headline: string;
  description: string;
  sources: string;
  mission: string;
  outputs: string[];
  validation: string;
};

/** Exemples éditoriaux à cadrer avec le client, pas un catalogue de modules standard. */
export const centraleUses: CentraleUseCase[] = [
  {
    slug: 'collecte', title: 'Collecte de pièces',
    headline: 'Un dossier rassemblé. Les pièces manquantes identifiées.',
    description: 'L’agent rapproche les pièces disponibles dans vos outils et prépare les demandes de complément. Votre équipe vérifie le dossier avant de relancer.',
    sources: 'Documents du dossier et échanges autorisés.',
    mission: 'Compléter un dossier client',
    outputs: ['Les pièces déjà disponibles', 'Les éléments encore à demander', 'Une demande de complément à relire'],
    validation: 'Votre équipe vérifie et valide la demande.',
  },
  {
    slug: 'prospection', title: 'Prospection',
    headline: 'Une prise de contact préparée avec le bon contexte.',
    description: 'L’agent s’appuie sur les informations de vos outils pour préparer une approche. Vous choisissez le destinataire et ajustez le message avant tout envoi.',
    sources: 'Informations commerciales auxquelles vous donnez accès.',
    mission: 'Préparer une approche commerciale',
    outputs: ['Les informations utiles sur le prospect', 'Un angle de prise de contact', 'Un message à personnaliser et valider'],
    validation: 'Vous décidez à qui écrire et quoi envoyer.',
  },
  {
    slug: 'relation-client', title: 'Relation client',
    headline: 'Le contexte retrouvé. Une réponse prête à relire.',
    description: 'L’agent rassemble les éléments utiles à une demande et propose un brouillon. Votre équipe le complète et valide la réponse.',
    sources: 'Historique d’échanges et documents autorisés.',
    mission: 'Répondre à une demande client',
    outputs: ['Le contexte de la demande', 'Les éléments à confirmer', 'Un brouillon de réponse'],
    validation: 'Votre équipe relit, complète et valide l’envoi.',
  },
  {
    slug: 'analyse', title: 'Analyse et bilan',
    headline: 'Les informations réunies pour éclairer votre décision.',
    description: 'L’agent croise les données accessibles d’un dossier et prépare une synthèse. Votre équipe apporte son analyse et valide les conclusions.',
    sources: 'Pièces du dossier et données de gestion autorisées.',
    mission: 'Faire le point sur un dossier',
    outputs: ['Les éléments à examiner', 'Une synthèse du dossier', 'Les points à approfondir'],
    validation: 'L’analyse finale et la décision vous appartiennent.',
  },
];

/** Les secteurs qui partagent cette exigence, avec leur page. */
export const centraleSectors = [
  { name: 'Santé', need: 'Des informations sensibles, des accès à encadrer.', href: '/secteurs/medical/' },
  { name: 'Juridique', need: 'Des dossiers confidentiels, une expertise à préserver.', href: '/secteurs/droit/' },
  { name: 'Finance', need: 'Des analyses à relier aux données de vos outils.', href: '/secteurs/finance/' },
  { name: 'Expertise comptable', need: 'Des pièces et des dossiers à faire circuler.', href: '/secteurs/comptabilite/' },
  { name: 'Industrie', need: 'Des savoir-faire et des processus à protéger.', href: '/secteurs/industrie/' },
  { name: 'Secteur public', need: 'Des usages à adapter à votre cadre de travail.', href: '/secteurs/secteur-public/' },
];

export const centraleMethod: MethodStep[] = [
  { n: '01', title: 'Cadrer avec vous', desc: 'Nous partons de vos priorités, de vos données et de vos exigences. Les outils à relier et les validations sont définis ensemble.' },
  { n: '02', title: 'Installer et connecter', desc: 'Nous installons La Centrale dans l’environnement retenu et raccordons les outils prévus dans votre projet.' },
  { n: '03', title: 'Former vos équipes', desc: 'Vos collaborateurs prennent en main leurs agents à partir de leurs tâches et de leurs dossiers du quotidien.' },
  { n: '04', title: 'Suivre et faire évoluer', desc: 'Nous ajustons les usages avec vos retours et ajoutons des agents ou des connexions selon vos besoins.' },
];

export const centraleFaqs: Faq[] = [
  { q: 'Comment La Centrale s’intègre-t-elle à nos logiciels actuels ?', a: 'Nous partons des logiciels que vos équipes utilisent déjà. Althoce identifie les données utiles aux agents et vérifie les possibilités de connexion avant de définir le périmètre du projet. Les raccordements sont choisis selon vos outils, vos autorisations et vos règles métier.' },
  { q: 'Les agents peuvent-ils envoyer une réponse sans notre validation ?', a: 'Les agents préparent le travail. Les envois restent soumis à votre validation. Nous définissons avec vous ce que chaque agent peut consulter et les étapes où vos équipes doivent relire et donner leur accord.' },
  { q: 'Que signifie « IA souveraine » pour La Centrale ?', a: 'Vos données restent dans un environnement sécurisé, réservé à votre entreprise : dans un cloud en France ou sur vos propres serveurs. La Centrale utilise des modèles open source par défaut. Le choix de l’environnement, les accès aux données et les validations sont définis avec vous dans le cadre du projet.' },
  { q: 'Peut-on commencer par un seul besoin ?', a: 'Oui. La Centrale est construite autour de vos priorités. Vous pouvez commencer par un usage, puis ajouter des agents et des outils au fil de vos besoins, avec l’accompagnement d’Althoce.' },
  { q: 'Qui installe la plateforme et forme nos collaborateurs ?', a: 'Althoce prend en charge le cadrage, l’installation, les connexions prévues, la formation de vos équipes et le suivi. Vos collaborateurs prennent en main les agents à partir de situations de leur quotidien. Nous ajustons ensuite les usages avec leurs retours.' },
  { q: 'Que prépare-t-on pour le premier rendez-vous ?', a: 'Venez avec un exemple de tâche qui prend du temps à vos équipes, les outils concernés et les contraintes à respecter. Nous regardons ensemble quel premier usage envisager et les points à vérifier pour le construire sur mesure.' },
];
