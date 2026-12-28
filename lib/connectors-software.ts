/**
 * Pages connecteurs par logiciel de production comptable (/connecteur-mcp/<slug>/).
 * Source : document « Les logiciels d'un cabinet, et comment on les branche » (état au 20 octobre 2026),
 * validé par Espoir le 30/11/2026. Uniquement les fonctions de ce document : aucun client, chiffre ou prix.
 * Ton : accessible, sans jargon (« à l'écran, comme un collaborateur » plutôt que « computer use »).
 * La page Pennylane, plus ancienne, garde son propre composant (components/connectors/PennylanePage.tsx).
 */
import type { ConnectorDemo } from '@/components/connectors/ConnectorSections';

export interface SoftwareConnector {
  slug: string;
  name: string;
  /** Nom court pour les phrases (« rien ne part dans ACD sans vous »). */
  short: string;
  /** Logo dans public/logos/connecteurs/ (absent : le nom s'affiche). */
  logo?: string;
  h1: string;
  h1Span: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** Ce que votre IA consulte. */
  read: string[];
  /** Ce que votre IA fait, sur accord. Absent quand le logiciel ne s'écrit pas par connecteur. */
  write?: string[];
  /** À défaut d'écriture par connecteur : ce que l'IA fait dans le logiciel, à l'écran. */
  onScreen?: string;
  /**
   * Quand l'éditeur propose déjà son MCP : ce que le connecteur Althoce ajoute. Sources vérifiées sur le site
   * de l'éditeur le 30/11/2026 (myu.fr, fulll.fr/mcp). Une cellule est un oui/non ou une courte précision.
   */
  official?: {
    heading: string;
    headingSpan: string;
    text: string;
    column: string;
    rows: { label: string; official: boolean | string; althoce: boolean | string }[];
    note: string;
  };
  limit: string;
  cover: string;
  access: string;
  /** L’exemple illustré de la page : une demande, ce que l’IA lit, ce qu’elle prépare. Tiré de `uses`, sans donnée réelle. */
  demo: ConnectorDemo;
  uses: { title: string; text: string }[];
  steps: { title: string; desc: string }[];
  faq: { q: string; a: string }[];
}

const screen = 'votre IA travaille directement dans le logiciel, à l’écran, comme un collaborateur. C’est plus lent qu’un connecteur classique, et chaque saisie passe par votre accord';

const commonSteps = (access: string) => [
  { title: 'Rendez-vous', desc: 'Vous choisissez un créneau avec un conseiller Althoce. Nous regardons vos dossiers et vos besoins.' },
  { title: 'Accès', desc: access },
  { title: 'Branchement', desc: 'Le connecteur s’ajoute à votre IA (Claude, ChatGPT, Copilot) ou à La Centrale, la plateforme IA d’Althoce.' },
  { title: 'Réglages', desc: 'Vous choisissez ce que l’IA fait seule et ce qui demande votre accord. Puis elle se met au travail.' },
];

export const commonConnectorFaq = (short: string) => [
  { q: 'Avec quelles IA fonctionne le connecteur ?', a: 'Avec Claude, ChatGPT, Copilot et les autres solutions d’IA agentique compatibles. Il fonctionne aussi dans La Centrale, la plateforme IA d’Althoce, qui réunit vos agents, vos accès et vos règles.' },
  { q: 'Et si l’IA se trompe ?', a: `Elle propose, vous validez. Chaque type d’action se règle : autorisé, soumis à votre accord, ou bloqué. Avec l’accord requis, rien ne part dans ${short} sans vous.` },
  { q: 'Combien coûte le connecteur ?', a: 'Le prix dépend du logiciel, du nombre de comptes et de la façon de le brancher. Il est fixé dans l’offre remise après le rendez-vous.' },
];

export const softwareConnectors: SoftwareConnector[] = [
  {
    slug: 'acd', logo: '/logos/connecteurs/acd.webp', name: 'ACD (i-Suite)', short: 'ACD',
    h1: 'Votre IA branchée sur ACD.', h1Span: 'Vos dossiers i-Suite, en lecture et en écriture.',
    lead: 'Le connecteur Althoce relie votre IA aux dossiers ACD du cabinet : balances, grands livres, journaux, tiers, GED et DSN. Elle prépare les écritures et dépose les documents en GED. Vous validez avant chaque envoi.',
    metaTitle: 'Connecteur MCP ACD (i-Suite) : votre IA lit et écrit dans vos dossiers',
    metaDescription: 'Branchez Claude, ChatGPT, Copilot ou La Centrale sur vos dossiers ACD i-Suite : balances, grands livres, GED, DSN, écritures contrôlées et validées par le cabinet.',
    keywords: ['connecteur ACD', 'ACD i-Suite IA', 'ACD Claude', 'ACD ChatGPT', 'MCP ACD', 'IA expert-comptable ACD'],
    read: ['Dossiers et exercices', 'Balances et grands livres', 'Journaux et tiers', 'FEC', 'GED', 'DSN'],
    write: ['Écritures, contrôlées avant envoi puis relues', 'Dépôt de documents en GED, documents Word compris'],
    limit: 'Les écritures en attente d’intégration venant de MEG ne sont pas accessibles par l’API d’ACD. Et ACD attribue chaque écriture au compte qui la passe.',
    cover: 'Les écritures et pièces de MEG se lisent dans ACD grâce à la liaison entre les deux logiciels. Et un collaborateur dédié, nommé « IA », permet de savoir exactement ce que votre IA a fait.',
    access: 'Le cabinet crée dans ACD un collaborateur dédié au connecteur, nommé « IA ».',
    demo: {
      ask: 'Prépare les écritures de ce dossier et montre-les-moi avant l’envoi.', reads: ['Balance', 'Grand livre', 'Journaux', 'GED'],
      result: { title: 'Écritures préparées', pairs: [['Contrôle avant envoi', 'Fait', 'ok'], ['Envoi dans ACD', 'Votre accord', 'care']], buttons: ['Valider', 'Corriger'] },
    },
    uses: [
      { title: 'Faire le point d’un dossier', text: 'Balance, grand livre et journaux : votre IA résume l’état du dossier et signale les points d’attention.' },
      { title: 'Préparer des écritures', text: 'Votre IA prépare les écritures et les contrôle avant envoi. Elles partent dans ACD avec votre accord, puis sont relues.' },
      { title: 'Classer en GED', text: 'Un courrier ou un document Word préparé par votre IA, déposé au bon endroit dans la GED du dossier.' },
      { title: 'Préparer vos contrôles DSN', text: 'Votre IA consulte les DSN du dossier pour préparer vos contrôles.' },
    ],
    steps: commonSteps('Le cabinet crée dans ACD un collaborateur dédié au connecteur, nommé « IA ». Chaque action de votre IA lui est attribuée.'),
    faq: [
      { q: 'Le connecteur fonctionne-t-il avec MEG ?', a: 'Oui. Quand le cabinet a activé la liaison entre MEG et ACD, les écritures et pièces venues de MEG se lisent dans ACD, avec leur origine « MEG ».' },
      { q: 'Comment savoir ce que l’IA a fait dans ACD ?', a: 'Le connecteur passe par un collaborateur dédié, nommé « IA ». Chaque écriture qu’il passe lui est attribuée : vous la distinguez de celles de vos équipes.' },
      { q: 'Et ACD Paie ?', a: 'ACD Paie se consulte en lecture seule : dossiers actifs, bulletins par mois, OD de paie, DSN et leurs anomalies. Aucune donnée nominative ne sort : ni nom, ni numéro de sécurité sociale, ni salaire individuel.' },
    ],
  },
  {
    slug: 'myunisoft', logo: '/logos/connecteurs/myunisoft.svg', name: 'MyUnisoft', short: 'MyUnisoft',
    h1: 'Votre IA branchée sur MyUnisoft.', h1Span: 'Dossiers, journaux, TVA et pièces en attente.',
    lead: 'Le connecteur Althoce relie votre IA à MyUnisoft : dossiers, exercices, journaux, plan de comptes, TVA, pièces en attente et portefeuilles. Les écritures passent sur votre accord.',
    metaTitle: 'Connecteur MCP MyUnisoft : dossiers, TVA et écritures',
    metaDescription: 'Branchez Claude, ChatGPT, Copilot ou La Centrale sur MyUnisoft : dossiers, journaux, TVA, pièces en attente, portefeuilles. Écritures sur accord du cabinet.',
    keywords: ['connecteur MyUnisoft', 'MyUnisoft IA', 'MyUnisoft Claude', 'MyUnisoft ChatGPT', 'MCP MyUnisoft'],
    read: ['Dossiers et exercices', 'Journaux et plan de comptes', 'TVA', 'FEC', 'Pièces en attente', 'Portefeuilles'],
    write: ['Écritures, sur votre accord'],
    official: {
      heading: 'Le MCP officiel lit.', headingSpan: 'Le connecteur Althoce écrit aussi.',
      text: 'MyUnisoft propose son propre MCP, en lecture seule à ce jour sur la production comptable. Votre IA peut alors interroger un dossier et dire ce qu’il faut faire. Le connecteur Althoce ajoute l’écriture : votre IA prépare les écritures dans le dossier, et vous validez.',
      column: 'MCP officiel de MyUnisoft',
      rows: [
        { label: 'Interroger la comptabilité, la TVA et les dossiers', official: true, althoce: true },
        { label: 'Passer des écritures, sur votre accord', official: false, althoce: true },
        { label: 'Faire arriver les pièces par WhatsApp, mail ou dépôt', official: false, althoce: true },
        { label: 'Relier aussi vos autres logiciels et les portails officiels', official: false, althoce: true },
      ],
      note: 'Source : myu.fr, page du MCP MyUnisoft, consultée le 30 novembre 2026. Les deux se complètent : le MCP officiel consulte aussi la GED, que MyUnisoft n’ouvre pas aux éditeurs tiers.',
    },
    limit: 'La GED de MyUnisoft est fermée aux éditeurs tiers. Et MyUnisoft ne donne pas accès aux temps ni aux honoraires.',
    cover: 'Les pièces arrivent par la collecte Althoce (WhatsApp, mail ou dépôt), ou s’ouvrent directement dans MyUnisoft : votre IA y travaille à l’écran, comme un collaborateur. Les temps et les honoraires se suivent dans La Centrale.',
    access: 'Le cabinet ouvre son accès MyUnisoft au connecteur.',
    demo: {
      ask: 'Quelles pièces manquent dans mon portefeuille ? Prépare la relance.', reads: ['Portefeuilles', 'Dossiers', 'Pièces en attente'],
      result: { title: 'Relance préparée', pairs: [['Pièces en attente', 'Listées', 'ok'], ['Message au client', 'À relire', 'care']], buttons: ['Valider', 'Modifier'] },
    },
    uses: [
      { title: 'Les pièces qui manquent', text: 'Votre IA liste les pièces en attente, dossier par dossier, et prépare le message de relance.' },
      { title: 'Le point TVA', text: 'Votre IA rassemble les éléments de TVA du dossier pour préparer votre contrôle.' },
      { title: 'La revue d’un portefeuille', text: 'Un résumé de votre portefeuille, dossier par dossier : exercices, journaux, points ouverts.' },
      { title: 'Des écritures préparées', text: 'Votre IA prépare les écritures. Elles ne partent dans MyUnisoft qu’avec votre accord.' },
    ],
    steps: commonSteps('Le cabinet ouvre son accès MyUnisoft au connecteur, avec le conseiller.'),
    faq: [
      { q: 'Quelle différence avec le MCP officiel de MyUnisoft ?', a: 'MyUnisoft propose son propre MCP, en lecture seule à ce jour sur la production comptable (source : myu.fr, consulté le 30 novembre 2026). Le connecteur Althoce ajoute l’écriture, toujours sur votre accord, et relie aussi vos autres logiciels. Les deux se complètent.' },
      { q: 'Votre IA peut-elle lire les pièces de la GED ?', a: 'La GED de MyUnisoft est fermée aux éditeurs tiers : pour la consulter, le MCP officiel de MyUnisoft est la bonne voie. Avec le connecteur Althoce, les nouvelles pièces arrivent par la collecte (WhatsApp, mail ou dépôt), ou votre IA les ouvre directement dans MyUnisoft, à l’écran.' },
      { q: 'Et les temps et les honoraires ?', a: 'MyUnisoft ne les ouvre pas aux tiers. Ils se suivent dans La Centrale, la plateforme IA d’Althoce.' },
    ],
  },
  {
    slug: 'cegid-loop', logo: '/logos/connecteurs/cegid.svg', name: 'Cegid Loop', short: 'Cegid Loop',
    h1: 'Votre IA branchée sur Cegid Loop.', h1Span: 'Balances, lettrage, écritures et pièces.',
    lead: 'Le connecteur Althoce relie votre IA à Cegid Loop par l’API officielle : plan de comptes, tiers, journaux, balances et lettrage. Elle importe des écritures et dépose des pièces au robot Cegid, sur votre accord.',
    metaTitle: 'Connecteur MCP Cegid Loop : balances, lettrage, écritures',
    metaDescription: 'Branchez Claude, ChatGPT, Copilot ou La Centrale sur Cegid Loop : balances de révision, lettrage, import d’écritures et dépôt de pièces, validés par le cabinet.',
    keywords: ['connecteur Cegid Loop', 'Cegid Loop IA', 'Cegid Loop API', 'Cegid Loop Claude', 'MCP Cegid Loop'],
    read: ['Plan de comptes', 'Tiers', 'Journaux', 'Balances, dont la balance de révision', 'FEC'],
    write: ['Import d’écritures', 'Dépôt de pièces au robot Cegid', 'Lettrage'],
    limit: 'Dans Cegid Loop, la GED accepte le dépôt de pièces mais pas leur lecture. Et le grand livre ne se récupère pas en un seul bloc.',
    cover: 'Pour les gros volumes, votre IA lit le FEC ; pour une recherche précise, le connecteur. Une pièce se consulte directement dans Loop, votre IA travaillant à l’écran comme un collaborateur.',
    access: 'Le cabinet ouvre l’accès à l’API officielle de Cegid Loop.',
    demo: {
      ask: 'Prépare le lettrage des comptes de tiers de ce dossier.', reads: ['Tiers', 'Journaux', 'Balance de révision'],
      result: { title: 'Lettrage préparé', pairs: [['Lettrage proposé', 'À valider', 'care'], ['Ce qui reste ouvert', 'Listé', 'ok']], buttons: ['Valider', 'Corriger'] },
    },
    uses: [
      { title: 'Préparer la révision', text: 'À partir de la balance de révision, votre IA signale les comptes à examiner.' },
      { title: 'Lettrer les comptes de tiers', text: 'Votre IA prépare le lettrage et liste ce qui reste ouvert. Vous validez.' },
      { title: 'Déposer des pièces', text: 'Les pièces reçues sont déposées au robot Cegid du bon dossier.' },
      { title: 'Importer des écritures', text: 'Votre IA prépare les écritures. Elles sont importées dans Loop avec votre accord.' },
    ],
    steps: commonSteps('Le cabinet ouvre l’accès à l’API officielle de Cegid Loop. Le connecteur est prêt : il s’active dès cet accès.'),
    faq: [
      { q: 'Faut-il un agrément Cegid ?', a: 'Non. Le connecteur passe par l’API officielle de Cegid Loop, sans agrément d’éditeur.' },
      { q: 'Votre IA peut-elle lire les pièces de la GED ?', a: 'La GED de Loop accepte le dépôt, pas la lecture. Une pièce se consulte donc directement dans Loop, votre IA travaillant à l’écran.' },
    ],
  },
  {
    slug: 'cegid-quadra', logo: '/logos/connecteurs/cegid.svg', name: 'Cegid Quadra', short: 'Quadra',
    h1: 'Votre IA branchée sur Cegid Quadra.', h1Span: 'Même sans accès à l’API.',
    lead: 'L’API de Quadra est réservée aux éditeurs agréés par Cegid. Votre IA peut quand même lire toute votre comptabilité et travailler dans Quadra, avec vous.',
    metaTitle: 'Connecteur MCP Cegid Quadra : branché même sans API',
    metaDescription: 'Branchez Claude, ChatGPT, Copilot ou La Centrale sur Cegid Quadra, même sans API : comptabilité complète par le FEC, pièces et saisie directement dans Quadra, sur votre accord.',
    keywords: ['Cegid Quadra IA', 'Quadra Claude', 'Quadra ChatGPT', 'connecteur Quadra', 'Quadra FEC IA'],
    read: ['Toute la comptabilité, par le fichier FEC', 'Balance', 'Grand livre', 'Contrôles de révision'],
    onScreen: 'Pour les pièces et la saisie, votre IA travaille directement dans Quadra, à l’écran, même en accès à distance. Chaque saisie passe par votre accord.',
    limit: 'L’API de Cegid Quadra est réservée aux éditeurs agréés par Cegid, avec une option payante côté cabinet. Et les pièces n’y sont pas lisibles.',
    cover: `Le FEC exporté dans un dossier partagé (OneDrive, par exemple) donne à votre IA toute la comptabilité. Pour les pièces et la saisie, ${screen}.`,
    access: 'Le cabinet exporte le FEC dans un dossier partagé.',
    demo: {
      ask: 'Quels comptes dois-je vérifier avant la révision ?', reads: ['Fichier FEC', 'Balance', 'Grand livre'],
      result: { title: 'Les points à vérifier', list: ['Comptes d’attente', 'Fournisseurs débiteurs', 'Clients créditeurs'], source: 'Livrés dans un fichier Excel' },
    },
    uses: [
      { title: 'Une balance commentée', text: 'Votre IA lit la balance du dossier et signale les soldes à examiner.' },
      { title: 'Les contrôles de révision', text: 'Comptes d’attente, fournisseurs débiteurs, clients créditeurs : les points à vérifier, livrés dans un fichier Excel.' },
      { title: 'Une pièce retrouvée', text: 'Votre IA ouvre la pièce dans Quadra pour répondre à votre question.' },
      { title: 'Une saisie préparée', text: 'Votre IA saisit dans Quadra, à l’écran. Chaque saisie passe par votre accord.' },
    ],
    steps: commonSteps('Le cabinet exporte le FEC dans un dossier partagé. Pour le travail à l’écran, nous préparons l’accès avec vous.'),
    faq: [
      { q: 'Faut-il l’option API de Cegid ?', a: 'Non. L’API de Quadra est réservée aux éditeurs agréés par Cegid. Votre IA passe par le FEC pour lire la comptabilité, et travaille directement dans Quadra pour les pièces et la saisie.' },
      { q: 'Et si Quadra tourne en accès à distance ?', a: 'Votre IA travaille aussi dans Quadra en accès à distance (Citrix, par exemple), comme un collaborateur.' },
    ],
  },
  {
    slug: 'sage', logo: '/logos/connecteurs/sage.svg', name: 'Sage', short: 'Sage',
    h1: 'Votre IA branchée sur Sage.', h1Span: 'Génération Experts, Sage 100 et Sage 50.',
    lead: 'Avec Sage Génération Experts, le connecteur Althoce passe par Sage Cloud Connector : dossiers, comptes, journaux, écritures, analytique, CRM et temps. Sage 100 et Sage 50 n’ont pas d’API web : votre IA y accède quand même.',
    metaTitle: 'Connecteur MCP Sage : Génération Experts, Sage 100, Sage 50',
    metaDescription: 'Branchez Claude, ChatGPT, Copilot ou La Centrale sur Sage Génération Experts (écritures, tiers, temps), Sage 100 et Sage 50, même sans API web.',
    keywords: ['connecteur Sage', 'Sage Génération Experts IA', 'Sage 100 IA', 'Sage 50 IA', 'Sage Claude', 'Sage ChatGPT'],
    read: ['Dossiers', 'Comptes et journaux', 'Écritures', 'Analytique', 'CRM', 'Temps'],
    write: ['Tiers', 'Écritures équilibrées', 'Temps'],
    limit: 'Pour Génération Experts, Sage délivre les identifiants avec son option « connecteur tiers ». Sage 100 et Sage 50 n’ont pas d’API web.',
    cover: `En attendant l’option, et pour Sage 100 et Sage 50, votre IA lit la comptabilité par le FEC. Pour la saisie, ${screen}.`,
    access: 'Le cabinet active auprès de Sage l’option « connecteur tiers », qui délivre les identifiants.',
    demo: {
      ask: 'Prépare la saisie des temps de l’équipe pour cette semaine.', reads: ['Dossiers', 'CRM', 'Temps'],
      result: { title: 'Temps préparés', pairs: [['Temps par dossier', 'Préparés', 'ok'], ['Saisie dans Sage', 'Votre accord', 'care']], buttons: ['Valider', 'Corriger'] },
    },
    uses: [
      { title: 'Saisir les temps', text: 'Votre IA prépare la saisie des temps des collaborateurs. Vous validez.' },
      { title: 'Créer un tiers', text: 'Un nouveau client ou fournisseur, créé dans Sage à partir des informations reçues.' },
      { title: 'Passer des écritures', text: 'Votre IA prépare des écritures équilibrées. Elles partent dans Sage avec votre accord.' },
      { title: 'Suivre l’analytique', text: 'Votre IA lit l’analytique du dossier et vous en fait la synthèse.' },
    ],
    steps: commonSteps('Le cabinet active auprès de Sage l’option « connecteur tiers ». Pour Sage 100 et Sage 50, le FEC est exporté dans un dossier partagé.'),
    faq: [
      { q: 'Et Sage 100 ou Sage 50 ?', a: `Ils n’ont pas d’API web. Votre IA lit la comptabilité par le FEC. Pour la saisie, ${screen}.` },
      { q: 'Faut-il une option chez Sage ?', a: 'Pour Génération Experts, oui : l’option « connecteur tiers » délivre les identifiants du connecteur. En attendant, votre IA lit la comptabilité par le FEC.' },
    ],
  },
  {
    slug: 'inqom', logo: '/logos/connecteurs/inqom.svg', name: 'Inqom', short: 'Inqom',
    h1: 'Votre IA branchée sur Inqom.', h1Span: 'Toute l’API, de l’écriture à la liasse.',
    lead: 'Le connecteur Althoce ouvre à votre IA toute l’API publique d’Inqom : écritures, lettrage, rapprochement, GED, TVA, liasse, immobilisations et facturation électronique.',
    metaTitle: 'Connecteur MCP Inqom : écritures, lettrage, TVA, liasse',
    metaDescription: 'Branchez Claude, ChatGPT, Copilot ou La Centrale sur Inqom : écritures, lettrage, rapprochement, GED, TVA, liasse, immobilisations et facturation électronique.',
    keywords: ['connecteur Inqom', 'Inqom IA', 'Inqom API', 'Inqom Claude', 'MCP Inqom'],
    read: ['Écritures', 'GED', 'TVA', 'Liasse', 'Immobilisations', 'Facturation électronique'],
    write: ['Écritures', 'Lettrage', 'Rapprochement'],
    limit: 'Les paramètres d’intégration sont délivrés par Inqom au cabinet.',
    cover: 'En attendant ces paramètres, votre IA lit la comptabilité par le FEC.',
    access: 'Le cabinet demande à Inqom ses paramètres d’intégration.',
    demo: {
      ask: 'Prépare le lettrage et le rapprochement de ce dossier.', reads: ['Écritures', 'GED', 'Facturation électronique'],
      result: { title: 'Rapprochement préparé', pairs: [['Lettrage proposé', 'À valider', 'care'], ['Ce qui reste ouvert', 'Listé', 'ok']], buttons: ['Valider', 'Corriger'] },
    },
    uses: [
      { title: 'Lettrer et rapprocher', text: 'Votre IA prépare le lettrage et le rapprochement. Vous validez.' },
      { title: 'Le point TVA', text: 'Votre IA rassemble les éléments de TVA du dossier pour préparer votre contrôle.' },
      { title: 'Les immobilisations', text: 'Votre IA lit le tableau des immobilisations et signale ce qui demande votre attention.' },
      { title: 'Préparer la liasse', text: 'Votre IA consulte la liasse et vous aide à préparer vos contrôles.' },
    ],
    steps: commonSteps('Le cabinet demande à Inqom ses paramètres d’intégration. Le connecteur est prêt : il s’active dès réception.'),
    faq: [
      { q: 'Que faut-il demander à Inqom ?', a: 'Les paramètres d’intégration du cabinet. En attendant, votre IA lit la comptabilité par le FEC.' },
    ],
  },
  {
    slug: 'tiime', logo: '/logos/connecteurs/tiime.svg', name: 'Tiime', short: 'Tiime',
    h1: 'Votre IA branchée sur Tiime.', h1Span: 'Même sans API publique.',
    lead: 'Tiime n’a pas d’API publique. Le connecteur Althoce passe par l’application Tiime Expert du cabinet pour donner à votre IA les dossiers, les balances, les transactions bancaires et la TVA.',
    metaTitle: 'Connecteur MCP Tiime : votre IA branchée sur Tiime Expert',
    metaDescription: 'Branchez Claude, ChatGPT, Copilot ou La Centrale sur Tiime Expert : dossiers, balances, transactions bancaires, rapprochement des factures et TVA.',
    keywords: ['Tiime IA', 'connecteur Tiime', 'Tiime Expert IA', 'Tiime Claude', 'Tiime ChatGPT'],
    read: ['Dossiers et exercices', 'Balances', 'Transactions bancaires', 'Rapprochement des factures et documents', 'TVA'],
    onScreen: 'Selon votre situation, votre IA peut aussi travailler directement dans Tiime, à l’écran, comme un collaborateur. Chaque saisie passe par votre accord.',
    limit: 'Tiime n’a pas d’API publique, et la double authentification est obligatoire sur le compte.',
    cover: 'Selon votre situation : le FEC, un partenariat avec Tiime, ou votre IA qui travaille directement dans Tiime, à l’écran, comme un collaborateur.',
    access: 'Nous choisissons avec vous la bonne voie pour votre cabinet.',
    demo: {
      ask: 'Quelles transactions n’ont ni facture ni document ?', reads: ['Transactions bancaires', 'Factures', 'Documents'],
      result: { title: 'À compléter', pairs: [['Transactions sans facture', 'Repérées', 'ok'], ['Documents à demander', 'Listés', 'ok']] },
    },
    uses: [
      { title: 'Le point d’un dossier', text: 'Balance et transactions bancaires : votre IA résume l’état du dossier.' },
      { title: 'Les factures à rapprocher', text: 'Votre IA repère les transactions sans facture ni document associé.' },
      { title: 'Le point TVA', text: 'Votre IA rassemble les éléments de TVA du dossier pour préparer votre contrôle.' },
    ],
    steps: commonSteps('Nous choisissons avec vous la voie adaptée : FEC, partenariat avec Tiime, ou travail directement à l’écran.'),
    faq: [
      { q: 'Et la double authentification de Tiime ?', a: 'Elle est obligatoire sur le compte. Nous en tenons compte dans la voie choisie pour votre cabinet.' },
    ],
  },
  {
    slug: 'isacompta', logo: '/logos/connecteurs/agiris.svg', name: 'Isacompta · Fulll', short: 'Isacompta',
    h1: 'Votre IA branchée sur Isacompta.', h1Span: 'Dès aujourd’hui, par le FEC.',
    lead: 'Agiris ouvre l’accès à son API cabinet par cabinet, à la demande de celui-ci. En attendant, votre IA lit déjà votre comptabilité Isacompta ou Fulll par le FEC, et peut y travailler avec vous.',
    metaTitle: 'Connecteur MCP Isacompta et Fulll : votre IA sur votre comptabilité',
    metaDescription: 'Branchez Claude, ChatGPT, Copilot ou La Centrale sur Isacompta et Fulll (Agiris) : comptabilité par le FEC dès aujourd’hui, API dès que le cabinet obtient son accès.',
    keywords: ['Isacompta IA', 'Fulll IA', 'Agiris IA', 'connecteur Isacompta', 'Isacompta Claude'],
    read: ['Toute la comptabilité, par le fichier FEC', 'Balance', 'Grand livre', 'Journaux'],
    onScreen: 'Pour consulter et saisir, votre IA peut aussi travailler directement dans le logiciel, à l’écran. Chaque saisie passe par votre accord.',
    official: {
      heading: 'Le MCP officiel de Fulll interroge.', headingSpan: 'Le connecteur Althoce agit aussi.',
      text: 'Fulll propose son propre MCP pour interroger et analyser vos données. Si vous utilisez Fulll, commencez par lui. Le connecteur Althoce le complète : votre IA peut aussi saisir dans le logiciel, sur votre accord, et travailler avec vos autres outils. Isacompta, lui, n’a pas de MCP officiel à notre connaissance.',
      column: 'MCP officiel de Fulll',
      rows: [
        { label: 'Interroger vos données', official: 'Comptabilité, paie, pilotage', althoce: 'Comptabilité, par le FEC' },
        { label: 'Saisir dans le logiciel, sur votre accord', official: false, althoce: 'À l’écran' },
        { label: 'Relier aussi vos autres logiciels et les portails officiels', official: false, althoce: true },
      ],
      note: 'Source : fulll.fr/mcp, consulté le 30 novembre 2026. D’après cette page, le MCP de Fulll sert à interroger et analyser les données auxquelles le collaborateur a accès.',
    },
    limit: 'L’accès à l’API est ouvert cabinet par cabinet, à la demande du cabinet.',
    cover: `Le FEC dès aujourd’hui. Pour consulter et saisir, ${screen}. L’API prend le relais dès que le cabinet obtient son accès.`,
    access: 'Le cabinet exporte le FEC, et peut demander son accès API à Agiris.',
    demo: {
      ask: 'Fais-moi le point sur la balance de ce dossier.', reads: ['Fichier FEC', 'Balance', 'Grand livre', 'Journaux'],
      result: { title: 'Balance commentée', pairs: [['Synthèse du dossier', 'Rédigée', 'ok'], ['Soldes à examiner', 'Signalés', 'care']] },
    },
    uses: [
      { title: 'Une balance commentée', text: 'Votre IA lit la balance du dossier et signale les soldes à examiner.' },
      { title: 'Les contrôles de révision', text: 'Comptes d’attente, fournisseurs débiteurs, clients créditeurs : les points à vérifier, livrés dans un fichier Excel.' },
      { title: 'Le grand livre passé au crible', text: 'Votre IA retrouve une écriture, un tiers ou un montant dans le grand livre.' },
    ],
    steps: commonSteps('Le cabinet exporte le FEC dans un dossier partagé. S’il le souhaite, il demande aussi son accès API à Agiris.'),
    faq: [
      { q: 'Fulll a déjà son MCP. À quoi sert le connecteur Althoce ?', a: 'Le MCP de Fulll sert à interroger et analyser vos données (source : fulll.fr/mcp, consulté le 30 novembre 2026). Le connecteur Althoce le complète : votre IA peut aussi saisir dans le logiciel, à l’écran et sur votre accord, et travailler avec vos autres logiciels et les portails officiels.' },
      { q: 'Comment obtenir l’accès API d’Agiris ?', a: 'Agiris l’ouvre cabinet par cabinet, à la demande du cabinet. En attendant, votre IA lit la comptabilité par le FEC.' },
    ],
  },
  {
    slug: 'quadratus-coala-indy', logo: '/logos/connecteurs/indy.webp', name: 'Quadratus · Coala · Indy', short: 'le logiciel',
    h1: 'Quadratus, Coala, Indy.', h1Span: 'Votre IA branchée quand même.',
    lead: 'Ces logiciels n’ouvrent pas d’API aux éditeurs tiers. Votre IA peut quand même lire votre comptabilité et travailler dans le logiciel, avec vous.',
    metaTitle: 'Connecteur MCP Quadratus, Coala, Indy : même sans API',
    metaDescription: 'Branchez Claude, ChatGPT, Copilot ou La Centrale sur Quadratus, Coala ou Indy, même sans API : comptabilité par le FEC, consultation et saisie dans le logiciel, sur votre accord.',
    keywords: ['Quadratus IA', 'Coala IA', 'Indy IA', 'Quadratus Claude', 'logiciel comptable sans API IA'],
    read: ['Toute la comptabilité, par le fichier FEC', 'Balance', 'Grand livre', 'Journaux'],
    onScreen: 'Pour consulter et saisir, votre IA travaille directement dans le logiciel, à l’écran. Chaque saisie passe par votre accord.',
    limit: 'Quadratus, Coala et Indy n’ouvrent pas d’API aux éditeurs tiers.',
    cover: `Le FEC déposé dans un dossier partagé donne la comptabilité à votre IA. Pour consulter et saisir, ${screen}.`,
    access: 'Le cabinet exporte le FEC dans un dossier partagé.',
    demo: {
      ask: 'Fais les contrôles de révision de ce dossier.', reads: ['Fichier FEC', 'Balance', 'Grand livre'],
      result: { title: 'Contrôles préparés', list: ['Comptes d’attente', 'Fournisseurs débiteurs', 'Clients créditeurs'], source: 'Livrés dans un fichier Excel' },
    },
    uses: [
      { title: 'Une balance commentée', text: 'Votre IA lit la balance du dossier et signale les soldes à examiner.' },
      { title: 'Les contrôles de révision', text: 'Comptes d’attente, fournisseurs débiteurs, clients créditeurs : les points à vérifier, livrés dans un fichier Excel.' },
      { title: 'Une saisie préparée', text: 'Votre IA saisit dans le logiciel, à l’écran. Chaque saisie passe par votre accord.' },
    ],
    steps: commonSteps('Le cabinet exporte le FEC dans un dossier partagé. Pour le travail à l’écran, nous préparons l’accès avec vous.'),
    faq: [
      { q: 'Pourquoi une seule page pour trois logiciels ?', a: 'Parce que la méthode est la même : le FEC pour lire la comptabilité, et le travail directement à l’écran pour consulter et saisir.' },
    ],
  },
];

export const softwareBySlug = (slug: string) => {
  const found = softwareConnectors.find(s => s.slug === slug);
  if (!found) throw new Error(`Connecteur inconnu : ${slug}`);
  return found;
};
