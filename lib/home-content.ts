import { faqsV2, type FAQv2Item } from './data';

// Positionnement et catalogue Drive d’octobre 2026 : voir docs/positionnement-2026-10.md.
export const homeOffers = [
  {
    title: 'Diagnostic IA',
    purpose: 'Savoir quoi faire.',
    desc: 'Clarifiez vos priorités avec un atelier ciblé, ou approfondissez vos usages et la faisabilité d’un projet avec un diagnostic adapté.',
    deliverable: 'Une synthèse et des priorités pour l’atelier ; une cartographie ou une étude de faisabilité pour le diagnostic.',
    href: '/services/audit-ia/',
    linkLabel: 'Découvrir notre audit IA',
  },
  {
    title: 'Déploiement & agents IA',
    purpose: 'Construire ce qui fait gagner du temps.',
    desc: 'Reliez l’IA à vos outils métier. Des agents et automatisations sur mesure, avec des données autorisées, des tests et des validations humaines.',
    deliverable: 'Mise en production, documentation, prise en main, correctifs initiaux pendant 30 jours et bilan à J+30.',
    href: '/services/automatisation-ia/',
    linkLabel: 'Découvrir nos automatisations IA',
  },
  {
    title: 'Pilotage & maintenance',
    purpose: 'Faire durer ce qui tourne.',
    desc: 'Gardez des solutions fiables au fil du temps. Nous suivons les usages, entretenons vos automatisations et les faisons évoluer avec vous.',
    deliverable: 'Un périmètre de maintenance et d’évolution sur devis, distinct de l’intégration initiale.',
    href: '/services/pilotage-ia/',
    linkLabel: 'Découvrir le pilotage IA',
  },
  {
    title: 'Formation IA',
    purpose: 'Monter en compétence.',
    desc: 'Apprenez à utiliser l’IA dans votre métier : vérifier les réponses, protéger les données et créer des outils pédagogiques réutilisables.',
    deliverable: 'Des formations métier et personnalisées, avec un financement à étudier selon votre situation et l’accord du financeur.',
    href: '/services/formation-ia/',
    linkLabel: 'Découvrir nos formations IA',
  },
];

export const homeMethod = [
  { n: '01', title: 'Comprendre', purpose: 'Savoir quoi faire, et dans quel ordre.', desc: 'Nous écoutons vos équipes et identifions les usages utiles, les données sensibles et vos obligations professionnelles.' },
  { n: '02', title: 'Équiper', purpose: 'Avoir les bons outils, bien cadrés.', desc: 'Nous choisissons les outils et définissons les données autorisées, les accès et les règles d’usage avec vos responsables.' },
  { n: '03', title: 'Automatiser', purpose: 'Construire ce qui fait gagner du temps.', desc: 'Nous concevons et testons sur des cas représentatifs, puis accompagnons la prise en main. Les décisions sensibles restent encadrées.' },
  { n: '04', title: 'Faire durer', purpose: 'Entretenir ce qui tourne.', desc: 'Un bilan à 30 jours accompagne l’intégration. La maintenance et les évolutions dans la durée sont définies séparément avec vous.' },
];

export const diagnosticSteps = [
  { title: 'Cadrage', desc: 'Périmètre, objectifs, critères de succès et interlocuteurs. La note de cadrage, y compris ce qui est hors périmètre, est validée par écrit.' },
  { title: 'Immersion et mesure', desc: 'Entretiens avec les personnes qui exécutent les tâches. On chronomètre, on observe les détours et les ressaisies d’un outil à l’autre.' },
  { title: 'Qualification', desc: 'Nous examinons les usages sur des exemples autorisés et vérifions les possibilités de connexion aux outils, selon le diagnostic retenu.' },
  { title: 'Priorisation et chiffrage', desc: 'Impact en heures, complexité, risque : on classe chaque cas et on chiffre le coût annuel des irritants avec vos données.' },
  { title: 'Restitution', desc: 'On vous remet le dossier et on présente les résultats. Le diagnostic recommande et chiffre ; il précise aussi ce qu’il ne traite pas.' },
];

export const homeCommitments = [
  { title: 'La prise en main est comprise.', desc: 'Chaque intégration comprend la prise en main, la documentation et des correctifs initiaux pendant 30 jours dans le périmètre convenu.' },
  { title: 'Vos exigences guident le projet.', desc: 'Nous cadrons les données, les accès et les contrôles avec vos responsables, en tenant compte de vos obligations et du secret professionnel lorsqu’il s’applique.' },
  { title: 'L’adoption se mesure dans le temps.', desc: 'Un bilan à J+30 permet d’examiner les usages. Le pilotage à plus long terme se définit selon vos besoins et les engagements convenus.' },
];

// Keep the established questions and vocabulary where relevant. Both the visible
// disclosures and FAQPage JSON-LD consume this exact array.
const faqOverrides: Record<number, FAQv2Item> = {
  0: { q: faqsV2[0].q, a: 'Un agent IA associe un modèle à des outils et à des actions autorisées. Il peut préparer un dossier, retrouver une information ou proposer une mise à jour. Nous définissons son périmètre, les accès et les validations avec votre équipe.' },
  1: { q: faqsV2[1].q, a: 'Une automatisation classique suit des règles définies. L’IA peut compléter ces règles pour interpréter un document ou qualifier une demande. Les exceptions et les décisions sensibles nécessitent des contrôles adaptés : le système ne devient pas infaillible.' },
  2: { q: faqsV2[2].q, a: 'Le prix dépend des processus, des connexions, des volumes et des risques. Le premier échange est offert. Un atelier peut clarifier les priorités ; un diagnostic technique peut être nécessaire avant de chiffrer une intégration complexe. Ces prestations ont un périmètre distinct.' },
  3: { q: faqsV2[3].q, a: 'Le calendrier dépend du périmètre, des accès et des essais avec vos équipes. Nous le définissons avant de construire. L’intégration comprend des correctifs initiaux pendant 30 jours et un bilan à J+30 ; la maintenance dans la durée se prévoit séparément.' },
  4: { q: faqsV2[4].q, a: 'Notre objectif est de soutenir votre expertise et d’alléger les tâches répétitives. Nous formons les équipes à vérifier les résultats et à garder la main. Les responsabilités et les décisions sensibles restent définies avec les personnes concernées.' },
  5: { q: faqsV2[5].q, a: 'Les fournisseurs, l’hébergement et les données autorisées sont choisis avec vous selon votre contexte. Nous examinons les accès, la confidentialité et les validations nécessaires avec vos responsables. Le secret professionnel et la réglementation applicable font partie du cadrage.' },
  6: { q: faqsV2[6].q, a: 'Les accès, la documentation et les livrables transférés sont définis au contrat, en tenant compte des licences des outils utilisés. La prise en main et les consignes de reprise manuelle font partie de l’intégration.' },
  7: { q: 'À qui s’adresse Althoce ?', a: 'Althoce accompagne les professions réglementées et les entreprises à fortes exigences de confidentialité, de sécurité et de maîtrise des usages. Le projet part de votre activité et de vos obligations, quelle que soit la taille de votre équipe.' },
  8: { q: 'Comment travaille votre cabinet de conseil et d’intégration IA ?', a: 'Nous formons les équipes, encadrons les usages et intégrons des agents IA ou des automatisations sur mesure. Un atelier, un diagnostic, une formation ou une intégration peut être choisi selon votre besoin. Une formation peut commencer sans diagnostic préalable.' },
  10: { q: 'Comment gardons-nous le contrôle sur les résultats de l’IA ?', a: 'Nous définissons les sources, les droits, les tests et les points de validation avec vos équipes. Les cas ambigus doivent pouvoir être repris par une personne. Les résultats sont vérifiés selon leur usage et le niveau de risque, sans promesse d’absence totale d’erreurs.' },
};
// Questions ajoutées après les douze questions historiques : leurs positions (0 à 11) ne changent pas.
const homeFaqAdditions: FAQv2Item[] = [
  { q: 'Faut-il choisir entre ChatGPT et une plateforme souveraine ?', a: 'Non, les deux répondent à des besoins différents. Claude, ChatGPT, Mistral ou Copilot aident vos équipes au quotidien, une fois les comptes, les réglages et les règles d’usage définis. Pour vos données les plus sensibles et vos agents sur mesure, La Centrale est hébergée en France ou sur vos serveurs, avec des modèles open source par défaut. Nous définissons avec vous ce qui relève de chaque outil.' },
];
export const homeFaqs: FAQv2Item[] = [...faqsV2.map((item, index) => faqOverrides[index] ?? item), ...homeFaqAdditions];

/**
 * Accueil de décembre 2026 : voir docs/positionnement-2026-12.md.
 * Textes propres à l’accueil. Les exports partagés ci-dessus (homeOffers, homeMethod) alimentent aussi les pages
 * villes, le hub services, À propos et les données structurées : ils ne changent pas ici.
 * Règles : les marques de logiciels ne figurent que dans la section des connecteurs (homeConnectors), aucun client inventé,
 * aucune garantie générale de conformité.
 */
export const homeHero = {
  /** Le titre nomme les deux publics ; cette ligne dit le parcours, la suivante qui est Althoce et ce que vous y gagnez. */
  promise: 'De vos premiers outils à votre plateforme souveraine.',
  lead: 'Althoce, cabinet de conseil et d’intégration IA, vous aide à gagner du temps en gardant la main sur vos données.',
  /** Phrase posée sur la photo : deux temps, le second en gras. */
  photo: ['L’IA travaille pour vos équipes.', 'Pas à leur place.'],
  toolsLabel: 'Les IA que nous déployons dans votre entreprise',
};

/**
 * Fil conducteur de l’accueil (28 décembre 2026). La page suit les questions d’un visiteur, dans l’ordre où il se
 * les pose : chaque section s’ouvre sur sa question, et son titre y répond. Lues de haut en bas, ces lignes
 * doivent suffire à raconter la page. Les métiers arrivent après les preuves, quand le visiteur sait ce que fait
 * Althoce : le titre du haut de page a déjà nommé les deux publics.
 */
export const homeStory = {
  journey: { question: 'Par où commencer ?', intro: 'Quatre étapes, à votre rythme. Cabinet ou entreprise, vous commencez là où vous en êtes.' },
  departments: { question: 'Où mène ce parcours ?', intro: 'Chaque service a ses agents IA. La Centrale est conçue pour en réunir des centaines, sur toute l’organisation.' },
  connectors: { question: 'Et avec vos logiciels actuels ?', intro: 'Althoce crée les connecteurs entre l’IA et vos outils : comptabilité, paie, CRM, ERP ou logiciel métier.' },
  principles: { question: 'Et vos données, dans tout cela ?', intro: 'À chaque étape, notre façon de travailler tient en quatre principes, pour un cabinet comme pour une entreprise.' },
  cases: { question: 'Qu’est-ce que cela change ?', intro: 'Un cabinet comptable, un cabinet d’avocats, le service juridique d’une ETI : des projets concrets, avec leurs étapes.' },
  audiences: { question: 'Et dans votre métier ?', intro: 'Secret professionnel, données clients, informations stratégiques : chaque projet part de ce que vous devez protéger.' },
  faq: { question: 'Encore une question ?', intro: 'L’accompagnement, les données et le budget : quelques réponses pour vous situer.' },
};

/**
 * Les deux publics d’Althoce, présentés à égalité dans la section « Votre activité a ses règles » : deux listes de
 * même poids. Chaque ligne tient en un nom et trois exemples d’usages, repris de la page du métier. « label » est
 * l’intitulé complet du lien, lu par les lecteurs d’écran.
 */
export const homeAudiences = [
  {
    id: 'audience-professions',
    name: 'Professions réglementées',
    items: [
      { title: 'Experts-comptables', tag: 'Au cœur de notre activité', text: 'Pièces, rapprochement bancaire, dossier de révision.', href: '/secteurs/comptabilite/', label: 'IA pour les cabinets d’expertise comptable' },
      { title: 'Avocats et notaires', text: 'Chronologie d’un dossier, pièces, comparaison de contrats.', href: '/secteurs/droit/', label: 'IA pour les avocats et les notaires' },
      { title: 'Santé', text: 'Secrétariat, questions pratiques, dossiers qualité.', href: '/secteurs/medical/', label: 'IA pour les cabinets et établissements de santé' },
      { title: 'Assurance, courtage et patrimoine', text: 'Collecte documentaire, rendez-vous, échéances.', href: '/secteurs/assurance-patrimoine/', label: 'IA pour l’assurance et le patrimoine' },
    ],
  },
  {
    id: 'audience-companies',
    name: 'Entreprises exigeantes sur leurs données',
    items: [
      { title: 'Finance', text: 'Dossiers clients, reporting, trésorerie.', href: '/secteurs/finance/' },
      { title: 'Immobilier', text: 'Transactions, demandes locatives, assemblées.', href: '/secteurs/immobilier/' },
      { title: 'Industrie', text: 'Offres fournisseurs, documentation qualité.', href: '/secteurs/industrie/' },
      { title: 'Secteur public', text: 'Courriers, dossiers et procédures.', href: '/secteurs/secteur-public/' },
    ],
  },
] satisfies { id: string; name: string; items: { title: string; tag?: string; text: string; href: string; label?: string }[] }[];

/**
 * Parcours en quatre étapes (components/home/JourneySteps.tsx). « verb » et « benefit » suffisent à comprendre le
 * chemin d’un coup d’œil ; le reste s’affiche étape par étape. Les trois premiers verbes sont ceux de homeMethod, repris
 * sur les pages services. Les titres et adresses viennent de homeOffers quand le service y figure.
 */
export const homeJourney = {
  steps: [
    { id: 'comprendre', verb: 'Comprendre', benefit: 'Savoir quoi faire', title: homeOffers[0].title, text: 'Nous repérons vos usages utiles et vos données sensibles, avant de choisir les outils.', href: homeOffers[0].href, label: 'Découvrir l’audit IA' },
    { id: 'equiper', verb: 'Équiper', benefit: 'Avoir les bons outils', title: 'Intégration IA', text: 'Claude, ChatGPT, Mistral ou Copilot, déployés avec vos réglages et vos règles d’usage.', href: '/services/integration-ia/', label: 'Découvrir l’intégration IA' },
    { id: 'automatiser', verb: 'Automatiser', benefit: 'Gagner du temps', title: homeOffers[1].title, text: 'Des agents IA sur mesure préparent le travail dans vos logiciels. Vos équipes valident.', href: homeOffers[1].href, label: 'Découvrir l’automatisation IA' },
    { id: 'centraliser', verb: 'Centraliser', benefit: 'Tout réunir', title: 'La Centrale', text: 'Tous vos agents sur une seule plateforme, hébergée en France ou sur vos serveurs.', href: '/ia-souveraine/', label: 'Découvrir La Centrale' },
  ],
  /** Ce qui accompagne les quatre étapes. */
  always: {
    label: 'À chaque étape',
    training: { title: homeOffers[3].title, text: 'Vos équipes pratiquent sur leurs situations métier.', href: homeOffers[3].href, label: 'Explorer les formations IA' },
    upkeep: { title: homeOffers[2].title, text: 'Nous suivons vos solutions et les faisons évoluer.', href: homeOffers[2].href, label: 'Découvrir le pilotage IA' },
  },
  note: 'Vous pouvez commencer à n’importe quelle étape. Une formation peut démarrer sans diagnostic.',
  /** Illustrations des étapes : des exemples de principe, sans chiffre ni client. */
  visuals: {
    priorities: { title: 'Votre feuille de route', tag: 'Exemple', rows: [
      { name: 'Relances clients', gain: 88, status: 'À lancer', tone: 'go' },
      { name: 'Comptes rendus', gain: 64, status: 'Ensuite', tone: 'next' },
      { name: 'Analyse de contrats', gain: 46, status: 'Données sensibles', tone: 'care' },
    ] },
    tools: [
      { name: 'Claude', src: '/logos/claude.svg' },
      { name: 'ChatGPT', src: '/logos/chatgpt.svg' },
      { name: 'Mistral', src: '/logos/mistral.svg' },
      { name: 'Copilot', src: '/logos/copilot.svg' },
    ],
    rules: { title: 'Vos règles d’usage', items: ['Comptes et droits réglés', 'Données autorisées définies', 'Équipes formées'] },
    agent: { request: 'Une demande client arrive', name: 'Votre agent IA', done: ['Demande comprise', 'Dossier retrouvé', 'Réponse préparée'], approval: 'Votre accord', action: 'Valider' },
    /** Les codes du film de La Centrale (/ia-souveraine/) : quatre agents, une fenêtre, le suivi de ce qu’ils font. */
    centrale: {
      environment: 'Votre environnement', title: 'La Centrale', subtitle: 'vos agents',
      agents: [
        { id: 'collecte', name: 'Collecte' },
        { id: 'relation', name: 'Relation client' },
        { id: 'analyse', name: 'Analyse' },
        { id: 'prospection', name: 'Prospection' },
      ],
      log: [
        { time: '10:42', by: 'collecte', who: 'Collecte', what: 'a réuni les pièces' },
        { time: '10:44', by: 'relation', who: 'Relation client', what: 'a préparé la réponse' },
        { time: '10:47', by: 'equipe', who: 'Votre équipe', what: 'a validé l’envoi' },
      ],
    },
  },
};

/** Un exemple de tâche par département, repris de sa page (lib/metier-dossiers.ts). Aucune marque de logiciel. */
export const homeDepartments = [
  { id: 'commercial', short: 'Commercial', task: 'Prépare les relances', href: '/agent-ia/commercial/' },
  { id: 'marketing', short: 'Marketing', task: 'Prépare les contenus', href: '/agent-ia/marketing/' },
  { id: 'finance', short: 'Finance', task: 'Compare les factures', href: '/agent-ia/finance/' },
  { id: 'juridique', short: 'Juridique', task: 'Compare les contrats', href: '/agent-ia/juridique/' },
  { id: 'rh', short: 'Ressources humaines', task: 'Prépare les arrivées', href: '/agent-ia/rh/' },
  { id: 'service-client', short: 'Service client', task: 'Prépare les réponses', href: '/agent-ia/service-client/' },
  { id: 'telephonique', short: 'Accueil téléphonique', task: 'Accueille les appels', href: '/agent-ia/telephonique/' },
  { id: 'operations', short: 'Opérations', task: 'Prépare les commandes', href: '/agent-ia/operations/' },
  { id: 'achats', short: 'Achats', task: 'Compare les devis', href: '/agent-ia/achats/' },
];

/**
 * Notre différence, montrée par la fenêtre de La Centrale (components/home/DepartmentPlatform.tsx) : les neuf
 * départements rangés au même endroit. Les quatre garanties reprennent les règles de la page /ia-souveraine/.
 * L’ordre de grandeur (« des centaines d’agents », homeStory.departments) est une capacité de conception annoncée par
 * Althoce le 18/12/2026, pas un chiffre client.
 */
export const homeDifference = {
  title: 'Vos agents ne restent pas dispersés.',
  platformNote: 'Vos règles. Vos données, chez vous.',
  proofs: [
    { id: 'acces', label: 'Vous décidez des accès' },
    { id: 'accord', label: 'Rien ne part sans votre accord' },
    { id: 'trace', label: 'Chaque action est tracée' },
    { id: 'hebergement', label: 'Hébergée en France ou sur vos serveurs' },
  ],
};

/**
 * « Et avec vos logiciels actuels ? » (components/home/ConnectorStream.tsx). Les logos viennent du catalogue
 * (lib/connectors-catalog.ts) : une ligne par famille, puis les outils que l’on branche au cas par cas. C’est la seule
 * section de l’accueil qui nomme des logiciels (demande du 28/12/2026). « Votre IA » se lit en toutes lettres : les
 * logos des assistants sont déjà dans le bandeau du haut de page.
 */
export const homeConnectors = {
  rows: [
    { id: 'comptabilite', label: 'Comptabilité', families: ['production-comptable'] },
    { id: 'collecte-paie', label: 'Collecte et paie', families: ['collecte', 'paie'] },
    { id: 'demarches', label: 'Démarches officielles', families: ['demarches'], href: '/connecteur-mcp/demarches-officielles/' },
  ],
  custom: { label: 'Et les vôtres', items: ['CRM', 'ERP', 'Logiciel métier', 'Outil interne', 'Base de données'] },
  node: 'Connecteur Althoce',
  ai: { title: 'Votre IA', text: 'Claude, ChatGPT, Copilot ou La\u00a0Centrale' },
  points: ['Avec ou sans API', 'En ligne ou installé sur vos postes', 'Avec vos règles d’accès'],
  more: { text: 'Le vôtre n’y est pas ?', link: 'Nous créons le connecteur sur mesure' },
  brandNote: 'Les noms et logos cités appartiennent à leurs éditeurs. Althoce n’est affilié à aucun d’eux.',
};

/** Notre façon de travailler : valable pour un cabinet comme pour une entreprise. */
export const homePrinciples = [
  { n: '01', title: 'La confidentialité d’abord.', text: 'Nous n’utilisons que les données autorisées. L’hébergement, les fournisseurs et les accès se choisissent avec vos responsables, secret professionnel compris lorsqu’il s’applique.' },
  { n: '02', title: 'L’IA prépare. Vous décidez.', text: 'Les agents préparent le travail. La vérification, la décision et la signature restent à vos équipes.' },
  { n: '03', title: 'Chaque usage laisse une trace.', text: 'Le suivi se prévoit dès le cadrage : qui accède à quoi, et ce que fait chaque agent.' },
  { n: '04', title: 'Des règles d’usage partagées.', text: 'Nous les définissons avec vos responsables, puis nous formons vos équipes à les appliquer et à vérifier les réponses.' },
];
