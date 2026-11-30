/**
 * Catalogue des connecteurs Althoce : page /connecteurs/ et page /connecteurs/demarches-officielles/.
 * Source : document « Les logiciels d'un cabinet, et comment on les branche » (prestataire technique,
 * état au 20 octobre 2026), validé par Espoir le 30/11/2026. Le prestataire n'est pas nommé sur le site
 * (CGV : identité communiquée sur demande).
 * Statuts du document : EN SERVICE → « disponible », PRÊT → « pret », SUR DEMANDE → « etude ».
 * Règle éditoriale (Espoir, 30/11/2026) : la page /connecteurs/ reste simple. Avec API, on construit le
 * connecteur ; sans API, Althoce sait quand même brancher le logiciel. Le détail se découvre en rendez-vous.
 */

export type ConnectorStatus = 'disponible' | 'pret' | 'etude';

export const statusLabel: Record<ConnectorStatus, string> = {
  disponible: 'Disponible',
  pret: 'Prêt à activer',
  etude: 'Sur étude',
};

export const statusMeaning: Record<ConnectorStatus, string> = {
  disponible: 'Déjà en service chez au moins un client.',
  pret: 'Le connecteur existe : il s’active dès que vous donnez votre accès.',
  etude: 'La voie est identifiée : nous l’ouvrons avec vous.',
};

/** Là où le connecteur s'utilise (demande d'Espoir, 30/11/2026). */
export const aiSurfaces = ['Claude', 'ChatGPT', 'Copilot', 'La Centrale', 'Autres IA agentiques'];

export interface CatalogItem { name: string; status: ConnectorStatus; href?: string; note?: string }
export interface CatalogFamily { id: string; title: string; text: string; href?: string; linkLabel?: string; items: CatalogItem[] }

export const catalogFamilies: CatalogFamily[] = [
  {
    id: 'production-comptable', title: 'Production comptable',
    text: 'Votre IA travaille dans les dossiers du cabinet : écritures, lettrage, révision, pièces.',
    items: [
      { name: 'Pennylane', status: 'disponible', href: '/connecteurs/pennylane/' },
      { name: 'ACD (i-Suite)', status: 'disponible', href: '/connecteurs/acd/' },
      { name: 'MyUnisoft', status: 'disponible', href: '/connecteurs/myunisoft/' },
      { name: 'Cegid Loop', status: 'pret', href: '/connecteurs/cegid-loop/' },
      { name: 'Sage Génération Experts', status: 'pret', href: '/connecteurs/sage/' },
      { name: 'Inqom', status: 'pret', href: '/connecteurs/inqom/' },
      { name: 'Cegid Quadra', status: 'etude', href: '/connecteurs/cegid-quadra/' },
      { name: 'Sage 100 · Sage 50', status: 'etude', href: '/connecteurs/sage/' },
      { name: 'Tiime', status: 'etude', href: '/connecteurs/tiime/' },
      { name: 'Isacompta · Fulll', status: 'etude', href: '/connecteurs/isacompta/' },
      { name: 'Quadratus · Coala · Indy', status: 'etude', href: '/connecteurs/quadratus-coala-indy/' },
      { name: 'Horus', status: 'disponible', note: 'Belgique' },
      { name: 'Marosoft', status: 'pret', note: 'Maroc' },
    ],
  },
  {
    id: 'collecte', title: 'Pré-comptabilité, collecte, conformité',
    text: 'Les pièces, les relances et la conformité, sans ressaisie.',
    items: [
      { name: 'MEG', status: 'disponible' },
      { name: 'Kanta', status: 'disponible' },
      { name: 'WhatsApp', status: 'disponible' },
      { name: 'Dext', status: 'pret' },
      { name: 'Agicap', status: 'pret' },
      { name: 'Expensya', status: 'pret' },
      { name: 'Abby', status: 'pret' },
      { name: 'Yooz', status: 'etude' },
    ],
  },
  {
    id: 'paie', title: 'Paie et social',
    text: 'Bulletins, salariés, absences et DSN, avec vos règles de validation.',
    items: [
      { name: 'ACD Paie', status: 'disponible' },
      { name: 'Silae', status: 'pret' },
      { name: 'PayFit', status: 'pret' },
      { name: 'OpenPaye', status: 'pret' },
      { name: 'France Travail', status: 'pret' },
      { name: 'ADP · Nibelis', status: 'etude' },
    ],
  },
  {
    id: 'demarches', title: 'Démarches et portails officiels',
    text: 'Vos espaces officiels consultés chaque jour. Rien n’est payé, déclaré ni signé sans vous.',
    href: '/connecteurs/demarches-officielles/', linkLabel: 'Découvrir les démarches officielles',
    items: [
      { name: 'impots.gouv', status: 'disponible' },
      { name: 'Urssaf', status: 'disponible' },
      { name: 'INPI · RNE', status: 'disponible' },
      { name: 'Infogreffe', status: 'disponible' },
      { name: 'Juriactes', status: 'disponible' },
      { name: 'net-entreprises', status: 'pret' },
      { name: 'jedeclare · jefacture', status: 'pret' },
      { name: 'Facturation électronique', status: 'pret' },
      { name: 'JeSignExpert', status: 'pret' },
      { name: 'Chorus Pro', status: 'etude' },
    ],
  },
  {
    id: 'banque', title: 'Banque, paiement, signature',
    text: 'Transactions, encaissements et signatures, pour rapprocher et suivre.',
    items: [
      { name: 'Qonto', status: 'pret' },
      { name: 'Stripe', status: 'pret' },
      { name: 'GoCardless', status: 'pret' },
      { name: 'Yousign', status: 'pret' },
      { name: 'Universign', status: 'pret' },
      { name: 'Autres banques', status: 'etude' },
      { name: 'DocuSign', status: 'etude' },
    ],
  },
  {
    id: 'bureautique', title: 'Bureautique, stockage, messagerie',
    text: 'Vos mails, vos fichiers et vos agendas, là où vous travaillez déjà.',
    items: [
      { name: 'Microsoft 365', status: 'disponible' },
      { name: 'Gmail', status: 'disponible' },
      { name: 'kDrive', status: 'disponible' },
      { name: 'Tally', status: 'disponible' },
      { name: 'Word · Excel · PDF', status: 'disponible' },
      { name: 'Google Drive · Agenda', status: 'pret' },
      { name: 'Noota', status: 'pret' },
      { name: 'NotebookLM', status: 'pret' },
      { name: 'Dropbox', status: 'etude' },
    ],
  },
  {
    id: 'sources', title: 'Sources officielles',
    text: 'Doctrine, textes et données publiques, cités à chaque réponse.',
    items: [
      { name: 'BOFiP · BOSS', status: 'disponible' },
      { name: 'Légifrance', status: 'disponible' },
      { name: 'Veille réglementaire', status: 'disponible' },
      { name: 'SIRENE · BODACC · TVA', status: 'disponible' },
      { name: 'INSEE', status: 'disponible' },
      { name: 'Francis Lefebvre · Dalloz', status: 'disponible', note: 'avec votre abonnement' },
    ],
  },
];

export const hubFaq = [
  { q: 'Qu’est-ce qu’un connecteur ?', a: 'Un lien entre votre IA et votre logiciel. Votre IA peut alors consulter vos données et, si vous l’autorisez, agir dans le logiciel, dans la limite des accès que vous lui donnez.' },
  { q: 'Mon logiciel n’a pas d’API. Est-ce possible quand même ?', a: 'Oui, c’est souvent possible. Althoce sait brancher des logiciels fermés, installés sur vos postes ou utilisés à distance. Nous regardons votre logiciel ensemble lors du rendez-vous.' },
  { q: 'Avec quelles IA fonctionnent les connecteurs ?', a: 'Avec Claude, ChatGPT, Copilot et les autres solutions d’IA agentique compatibles. Ils fonctionnent aussi dans La Centrale, la plateforme IA d’Althoce, qui réunit vos agents, vos accès et vos règles.' },
  { q: 'Que peut faire l’IA sans mon accord ?', a: 'Ce que vous autorisez, et rien de plus. Chaque type d’action se règle : autorisé, soumis à votre accord, ou bloqué. Sur les portails officiels, l’IA ne paie, ne déclare et ne signe jamais sans vous.' },
  { q: 'Mon logiciel n’est pas dans la liste.', a: 'Il peut sans doute être branché aussi : logiciel métier, CRM, ERP, outil interne. Prenons rendez-vous pour regarder votre cas.' },
  { q: 'Combien coûte un connecteur ?', a: 'Le prix dépend du logiciel, du nombre de comptes et de la façon de le brancher. Il est fixé dans l’offre remise après le rendez-vous.' },
];

/* ---------- Démarches et portails officiels ---------- */

export interface PortalItem { name: string; status: ConnectorStatus; text: string; limit?: string }
export interface PortalGroup { id: string; title: string; items: PortalItem[] }

export const portalGroups: PortalGroup[] = [
  {
    id: 'fiscal-social', title: 'Fiscal et social',
    items: [
      { name: 'impots.gouv professionnel', status: 'disponible', text: 'Messagerie sécurisée, avis (CFE, foncier), compte fiscal, synthèse des dettes et échéances, consultés chaque jour.', limit: 'Payer, déclarer et adhérer restent exclus. La double authentification est faite par une personne.' },
      { name: 'Urssaf', status: 'disponible', text: 'Compte employeur et indépendants : accès, alertes, comptes suivis sous mandat. Dépôt d’une DPAE sur votre accord, vérification d’une attestation de vigilance par son code.', limit: 'Délivrer l’attestation de vigilance d’un client n’est pas ouvert aux cabinets.' },
      { name: 'net-entreprises (DSN)', status: 'pret', text: 'Dépôt des DSN sur votre accord, accusés de réception, bilans d’anomalies, comptes rendus des organismes.', limit: 'Une DSN déposée ne se retire pas : elle se corrige par une DSN « annule et remplace ».' },
      { name: 'jedeclare · jefacture', status: 'pret', text: 'Contrôle des accès, alertes et suivi des échéances.' },
    ],
  },
  {
    id: 'facturation', title: 'Facturation',
    items: [
      { name: 'Facturation électronique', status: 'pret', text: 'Dépôt et lecture des factures, suivi de leur cycle de vie, e-reporting, annuaire des destinataires. Un seul connecteur pour toutes les plateformes agréées, grâce à leur norme commune.' },
      { name: 'Chorus Pro', status: 'etude', text: 'Dépôt et suivi des factures adressées au secteur public.' },
    ],
  },
  {
    id: 'juridique', title: 'Juridique et entreprises',
    items: [
      { name: 'INPI · RNE', status: 'disponible', text: 'Fiches RNE, comptes annuels et actes, recherche de marques, paiements et reçus du compte du cabinet.', limit: 'Payer ou déposer une formalité reste exclu.' },
      { name: 'Infogreffe', status: 'disponible', text: 'Actes, comptes déposés, annonces et procédures collectives.' },
      { name: 'Juriactes', status: 'disponible', text: 'Dossiers, sociétés, missions, formalités et leurs délais, documents.', limit: 'L’IA ne déclenche aucun acte d’elle-même : un acte se prépare sur votre accord.' },
      { name: 'JeSignExpert · extranet de l’Ordre', status: 'pret', text: 'Transactions de signature et leur statut, documents signés et preuves, attestations et appels de cotisation.', limit: 'Lancer ou signer une transaction reste exclu.' },
    ],
  },
  {
    id: 'sources', title: 'Sources officielles, citées à chaque réponse',
    items: [
      { name: 'BOFiP · BOSS', status: 'disponible', text: 'La doctrine fiscale et sociale, citée paragraphe par paragraphe.' },
      { name: 'Légifrance', status: 'disponible', text: 'Codes, Journal officiel, conventions collectives, accords d’entreprise, jurisprudence, plan comptable.' },
      { name: 'Veille réglementaire', status: 'disponible', text: 'BOFiP, BOSS, Journal officiel et ANC relevés chaque matin, chaque nouveauté lue avec sa source.' },
      { name: 'Données d’entreprises', status: 'disponible', text: 'SIRENE, BODACC, TVA intracommunautaire et Service-public : fiche entreprise, convention collective, annonces et procédures.' },
      { name: 'INSEE', status: 'disponible', text: 'Indicateurs, climat des affaires et santé des entreprises par secteur.' },
    ],
  },
];

export const portalGuardrails = [
  { title: 'Payer, déclarer, signer : jamais sans vous', text: 'Sur les portails, votre IA consulte et prépare. Les dépôts possibles passent par les canaux officiels, toujours avec votre accord.' },
  { title: 'La double authentification reste humaine', text: 'Le code reçu par SMS ou par application est saisi par une personne de votre équipe.' },
  { title: 'Des pages autorisées, et seulement celles-là', text: 'Votre IA ne consulte que la liste de pages que vous avez validée.' },
  { title: 'Chaque réponse cite sa source', text: 'Doctrine, texte ou donnée publique : vous savez toujours d’où vient l’information.' },
];

export const portalsFaq = [
  { q: 'Votre IA peut-elle déclarer à ma place ?', a: 'Non. Sur les portails, elle consulte et prépare. Les seuls dépôts possibles, comme une DSN ou une DPAE, passent par les canaux officiels et toujours avec votre accord.' },
  { q: 'Comment se connecte-t-elle à impots.gouv ?', a: 'Avec les accès de l’entreprise, ou ceux du client dans le cadre du mandat du cabinet. La double authentification est faite par une personne.' },
  { q: 'D’où viennent les informations fiscales et juridiques ?', a: 'Des sources officielles : BOFiP, BOSS, Légifrance, SIRENE, BODACC, INSEE. Chaque réponse cite sa source.' },
  { q: 'Avec quelles IA cela fonctionne-t-il ?', a: 'Avec Claude, ChatGPT, Copilot et les autres solutions d’IA agentique compatibles, ou dans La Centrale, la plateforme IA d’Althoce.' },
  { q: 'Combien cela coûte-t-il ?', a: 'Le prix dépend des portails, du nombre de comptes et de la façon de les brancher. Il est fixé dans l’offre remise après le rendez-vous.' },
];
