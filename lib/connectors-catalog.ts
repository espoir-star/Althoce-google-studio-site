/**
 * Catalogue des connecteurs Althoce : page /connecteur-mcp/ et page /connecteur-mcp/demarches-officielles/.
 * Source : document « Les logiciels d'un cabinet, et comment on les branche » (prestataire technique,
 * état au 20 octobre 2026). Le prestataire n'est pas nommé sur le site (CGV : identité communiquée sur demande).
 * Règles d'Espoir (30/11/2026) :
 * - la page /connecteur-mcp/ reste simple : avec API, on construit le connecteur ; sans API, Althoce sait quand
 *   même brancher le logiciel. Le détail se découvre en rendez-vous ;
 * - aucun statut (disponible, prêt, sur étude) sur le site : l'information ne concerne pas le client ;
 * - un seul mur de logos sans cases (deux rangées qui défilent en sens inverse), familles en filtres ;
 *   chaque logo mène à sa page quand elle existe (choix d'Espoir du 30/11/2026, après rejet des bandeaux empilés) ;
 * - seulement les logiciels difficiles à brancher : pas de solution qui a déjà un bon MCP (Stripe, Qonto…),
 *   ni bureautique, ni sources officielles, ni WhatsApp.
 * Logos : sites des éditeurs, ou Wikimedia Commons (Sage, ADP, PayFit), dans public/logos/connecteurs/.
 * Portails : logos Urssaf, net-entreprises et INPI (mot « inpi » isolé, sans le bloc Marianne). Les autres n'ont pas de logo
 * exploitable hors bloc Marianne (ou leur site bloque l'accès) : marque typographique à la place.
 */

/** Là où le connecteur s'utilise (demande d'Espoir, 30/11/2026). */
export const aiSurfaces = ['Claude', 'ChatGPT', 'Copilot', 'La Centrale', 'Autres IA agentiques'];

export interface LogoItem {
  name: string;
  /** Logo dans public/logos/connecteurs/. Sans logo, le nom s'affiche en toutes lettres. */
  logo?: string;
  /** Petite légende, seulement pour distinguer deux variantes d'un même logo (« Loop », « Paie ») ou nommer un sigle. */
  caption?: string;
  href?: string;
}
export interface CatalogFamily { id: string; title: string; /** Libellé du filtre. */ short: string; text: string; items: LogoItem[]; pages?: { label: string; href: string }[]; more?: string }

const L = (file: string) => `/logos/connecteurs/${file}`;

export const catalogFamilies: CatalogFamily[] = [
  {
    id: 'production-comptable', title: 'Production comptable', short: 'Comptabilité',
    text: 'Votre IA travaille dans les dossiers : écritures, lettrage, révision, pièces.',
    items: [
      { name: 'Pennylane', logo: L('pennylane.svg'), href: '/connecteur-mcp/pennylane/' },
      { name: 'ACD', logo: L('acd.webp'), caption: 'i-Suite', href: '/connecteur-mcp/acd/' },
      { name: 'MyUnisoft', logo: L('myunisoft.svg'), href: '/connecteur-mcp/myunisoft/' },
      { name: 'Cegid Loop', logo: L('cegid.svg'), caption: 'Loop', href: '/connecteur-mcp/cegid-loop/' },
      { name: 'Cegid Quadra', logo: L('cegid.svg'), caption: 'Quadra', href: '/connecteur-mcp/cegid-quadra/' },
      { name: 'Sage', logo: L('sage.svg'), href: '/connecteur-mcp/sage/' },
      { name: 'Inqom', logo: L('inqom.svg'), href: '/connecteur-mcp/inqom/' },
      { name: 'Tiime', logo: L('tiime.svg'), href: '/connecteur-mcp/tiime/' },
      { name: 'Isacompta', logo: L('agiris.svg'), caption: 'Isacompta', href: '/connecteur-mcp/isacompta/' },
      { name: 'Fulll', logo: L('fulll.webp'), href: '/connecteur-mcp/isacompta/' },
      { name: 'Quadratus', href: '/connecteur-mcp/quadratus-coala-indy/' },
      { name: 'Coala', href: '/connecteur-mcp/quadratus-coala-indy/' },
      { name: 'Indy', logo: L('indy.webp'), href: '/connecteur-mcp/quadratus-coala-indy/' },
      { name: 'Horus', logo: L('horus.svg') },
      { name: 'Marosoft' },
    ],
    pages: [
      { label: 'Pennylane', href: '/connecteur-mcp/pennylane/' },
      { label: 'ACD', href: '/connecteur-mcp/acd/' },
      { label: 'MyUnisoft', href: '/connecteur-mcp/myunisoft/' },
      { label: 'Cegid Loop', href: '/connecteur-mcp/cegid-loop/' },
      { label: 'Cegid Quadra', href: '/connecteur-mcp/cegid-quadra/' },
      { label: 'Sage', href: '/connecteur-mcp/sage/' },
      { label: 'Inqom', href: '/connecteur-mcp/inqom/' },
      { label: 'Tiime', href: '/connecteur-mcp/tiime/' },
      { label: 'Isacompta · Fulll', href: '/connecteur-mcp/isacompta/' },
      { label: 'Quadratus · Coala · Indy', href: '/connecteur-mcp/quadratus-coala-indy/' },
    ],
  },
  {
    id: 'collecte', title: 'Pré-comptabilité, collecte, conformité', short: 'Collecte',
    text: 'Les pièces, les relances et la conformité, sans ressaisie.',
    items: [
      { name: 'MEG', logo: L('rca.svg'), caption: 'MEG' },
      { name: 'Kanta', logo: L('kanta.svg'), caption: 'Kanta' },
      { name: 'Dext', logo: L('dext.svg') },
      { name: 'Yooz', logo: L('yooz.svg') },
      { name: 'Agicap', logo: L('agicap.svg') },
      { name: 'Expensya', logo: L('expensya.svg') },
      { name: 'Abby', logo: L('abby.svg') },
    ],
    more: 'Un autre outil de collecte ou de pré-comptabilité ? Nous le branchons aussi.',
  },
  {
    id: 'paie', title: 'Paie et social', short: 'Paie',
    text: 'Bulletins, salariés, absences et DSN, avec vos règles de validation.',
    items: [
      { name: 'ACD Paie', logo: L('acd.webp'), caption: 'Paie' },
      { name: 'Silae', logo: L('silae.svg') },
      { name: 'PayFit', logo: L('payfit.webp') },
      { name: 'OpenPaye', logo: L('openpaye.webp') },
      { name: 'ADP', logo: L('adp.webp') },
      { name: 'Nibelis', logo: L('nibelis.webp') },
    ],
    more: 'Un autre logiciel de paie ? Nous le branchons aussi.',
  },
  {
    id: 'demarches', title: 'Démarches et portails officiels', short: 'Démarches officielles',
    text: 'Vos espaces officiels consultés chaque jour. Rien n’est payé, déclaré ni signé sans vous.',
    items: [
      { name: 'Urssaf', logo: L('urssaf.svg'), href: '/connecteur-mcp/demarches-officielles/' },
      { name: 'net-entreprises', logo: L('net-entreprises.webp'), href: '/connecteur-mcp/demarches-officielles/' },
      { name: 'INPI', logo: L('inpi.svg'), href: '/connecteur-mcp/demarches-officielles/' },
      { name: 'impots.gouv', href: '/connecteur-mcp/demarches-officielles/' },
      { name: 'Facturation électronique', href: '/connecteur-mcp/demarches-officielles/' },
      { name: 'Infogreffe', href: '/connecteur-mcp/demarches-officielles/' },
      { name: 'Juriactes', href: '/connecteur-mcp/demarches-officielles/' },
      { name: 'jedeclare', href: '/connecteur-mcp/demarches-officielles/' },
      { name: 'JeSignExpert', href: '/connecteur-mcp/demarches-officielles/' },
      { name: 'Chorus Pro', href: '/connecteur-mcp/demarches-officielles/' },
    ],
    pages: [{ label: 'Démarches et portails officiels', href: '/connecteur-mcp/demarches-officielles/' }],
  },
];

export const hubFaq = [
  { q: 'Qu’est-ce qu’un connecteur MCP ?', a: 'MCP (Model Context Protocol) est le standard qui permet à une IA de se brancher sur un logiciel. Un connecteur MCP est donc le lien entre votre IA et votre logiciel : votre IA peut consulter vos données et, si vous l’autorisez, agir dans le logiciel, dans la limite des accès que vous lui donnez.' },
  { q: 'Mon logiciel n’a pas d’API. Est-ce possible quand même ?', a: 'Oui, c’est souvent possible. Althoce sait brancher des logiciels fermés, installés sur vos postes ou utilisés à distance. Nous regardons votre logiciel ensemble lors du rendez-vous.' },
  { q: 'Avec quelles IA fonctionnent les connecteurs ?', a: 'Avec Claude, ChatGPT, Copilot et les autres solutions d’IA agentique compatibles. Ils fonctionnent aussi dans La Centrale, la plateforme IA d’Althoce, qui réunit vos agents, vos accès et vos règles.' },
  { q: 'Que peut faire l’IA sans mon accord ?', a: 'Ce que vous autorisez, et rien de plus. Chaque type d’action se règle : autorisé, soumis à votre accord, ou bloqué. Sur les portails officiels, l’IA ne paie, ne déclare et ne signe jamais sans vous.' },
  { q: 'Mon logiciel n’est pas dans la liste.', a: 'Il peut sans doute être branché aussi : logiciel métier, CRM, ERP, outil interne. Prenons rendez-vous pour regarder votre cas.' },
  { q: 'Combien coûte un connecteur MCP ?', a: 'Le prix dépend du logiciel, du nombre de comptes et de la façon de le brancher. Il est fixé dans l’offre remise après le rendez-vous.' },
];

/* ---------- Démarches et portails officiels ---------- */

export interface PortalItem { name: string; text: string; limit?: string }
export interface PortalGroup { id: string; title: string; /** Une phrase qui situe le domaine. */ text: string; items: PortalItem[] }

export const portalGroups: PortalGroup[] = [
  {
    id: 'fiscal-social', title: 'Fiscal et social', text: 'Là où arrivent les avis, les messages et les échéances.',
    items: [
      { name: 'impots.gouv professionnel', text: 'Messagerie sécurisée, avis (CFE, foncier), compte fiscal, synthèse des dettes et échéances, consultés chaque jour.', limit: 'Payer, déclarer et adhérer restent exclus. La double authentification est faite par une personne.' },
      { name: 'Urssaf', text: 'Compte employeur et indépendants : accès, alertes, comptes suivis sous mandat. Dépôt d’une DPAE sur votre accord, vérification d’une attestation de vigilance par son code.', limit: 'Délivrer l’attestation de vigilance d’un client n’est pas ouvert aux cabinets.' },
      { name: 'net-entreprises (DSN)', text: 'Dépôt des DSN sur votre accord, accusés de réception, bilans d’anomalies, comptes rendus des organismes.', limit: 'Une DSN déposée ne se retire pas : elle se corrige par une DSN « annule et remplace ».' },
      { name: 'jedeclare · jefacture', text: 'Contrôle des accès, alertes et suivi des échéances.' },
    ],
  },
  {
    id: 'facturation', title: 'Facturation', text: 'La facturation électronique, vers le privé comme vers le secteur public.',
    items: [
      { name: 'Facturation électronique', text: 'Dépôt et lecture des factures, suivi de leur cycle de vie, e-reporting, annuaire des destinataires. Un seul connecteur pour toutes les plateformes agréées, grâce à leur norme commune.' },
      { name: 'Chorus Pro', text: 'Dépôt et suivi des factures adressées au secteur public.' },
    ],
  },
  {
    id: 'juridique', title: 'Juridique et entreprises', text: 'Les registres, les formalités et les signatures.',
    items: [
      { name: 'INPI · RNE', text: 'Fiches RNE, comptes annuels et actes, recherche de marques, paiements et reçus du compte du cabinet.', limit: 'Payer ou déposer une formalité reste exclu.' },
      { name: 'Infogreffe', text: 'Actes, comptes déposés, annonces et procédures collectives.' },
      { name: 'Juriactes', text: 'Dossiers, sociétés, missions, formalités et leurs délais, documents.', limit: 'L’IA ne déclenche aucun acte d’elle-même : un acte se prépare sur votre accord.' },
      { name: 'JeSignExpert · extranet de l’Ordre', text: 'Transactions de signature et leur statut, documents signés et preuves, attestations et appels de cotisation.', limit: 'Lancer ou signer une transaction reste exclu.' },
    ],
  },
  {
    id: 'sources', title: 'Sources officielles', text: 'La doctrine, les textes et les données publiques.',
    items: [
      { name: 'BOFiP · BOSS', text: 'La doctrine fiscale et sociale, citée paragraphe par paragraphe.' },
      { name: 'Légifrance', text: 'Codes, Journal officiel, conventions collectives, accords d’entreprise, jurisprudence, plan comptable.' },
      { name: 'Veille réglementaire', text: 'BOFiP, BOSS, Journal officiel et ANC relevés chaque matin, chaque nouveauté lue avec sa source.' },
      { name: 'Données d’entreprises', text: 'SIRENE, BODACC, TVA intracommunautaire et Service-public : fiche entreprise, convention collective, annonces et procédures.' },
      { name: 'INSEE', text: 'Indicateurs, climat des affaires et santé des entreprises par secteur.' },
    ],
  },
];

/**
 * Exemple de « point du matin » affiché en tête de page : illustration des fonctions du document
 * (messagerie impots.gouv, alertes Urssaf, DSN déposée sur accord, comptes annuels au RNE). Pas un cas client.
 */
export const portalBrief = [
  { portal: 'impots.gouv', text: 'Un nouveau message dans la messagerie sécurisée', tag: 'À lire', tone: 'info' },
  { portal: 'Urssaf', text: 'Une alerte sur un compte employeur', tag: 'À regarder', tone: 'info' },
  { portal: 'net-entreprises', text: 'Une DSN est prête à déposer', tag: 'Votre accord', tone: 'accord' },
  { portal: 'INPI', text: 'Des comptes annuels sont disponibles au RNE', tag: 'Pour info', tone: 'calme' },
] as const;

/** Ce que l'IA fait sur les portails, et ce qui ne se fait jamais sans le client. */
export const portalDoes = [
  { title: 'Consulter', text: 'Vos espaces officiels, chaque jour.' },
  { title: 'Alerter', text: 'Nouveau message, avis, échéance ou anomalie.' },
  { title: 'Préparer', text: 'Les démarches et les dépôts, prêts à valider.' },
  { title: 'Citer ses sources', text: 'Chaque réponse renvoie au texte officiel.' },
];
export const portalNever = [
  { title: 'Payer', text: 'Aucun paiement ne part d’elle-même.' },
  { title: 'Déclarer ou déposer', text: 'Un dépôt, comme une DSN, attend toujours votre accord.' },
  { title: 'Signer', text: 'Aucune signature n’est lancée à votre place.' },
  { title: 'Passer la double authentification', text: 'Le code est saisi par une personne de votre équipe.' },
];

export const portalsFaq = [
  { q: 'Votre IA peut-elle déclarer à ma place ?', a: 'Non. Sur les portails, elle consulte et prépare. Les seuls dépôts possibles, comme une DSN ou une DPAE, passent par les canaux officiels et toujours avec votre accord.' },
  { q: 'Comment se connecte-t-elle à impots.gouv ?', a: 'Avec les accès de l’entreprise, ou ceux du client dans le cadre du mandat du cabinet. La double authentification est faite par une personne.' },
  { q: 'D’où viennent les informations fiscales et juridiques ?', a: 'Des sources officielles : BOFiP, BOSS, Légifrance, SIRENE, BODACC, INSEE. Chaque réponse cite sa source.' },
  { q: 'Avec quelles IA cela fonctionne-t-il ?', a: 'Avec Claude, ChatGPT, Copilot et les autres solutions d’IA agentique compatibles, ou dans La Centrale, la plateforme IA d’Althoce.' },
  { q: 'Combien cela coûte-t-il ?', a: 'Le prix dépend des portails, du nombre de comptes et de la façon de les brancher. Il est fixé dans l’offre remise après le rendez-vous.' },
];
