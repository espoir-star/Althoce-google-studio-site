import type { LucideIcon } from 'lucide-react';
import { BedDouble, Bot, Building2, Calculator, ClipboardList, Factory, FileDiff, FilePenLine, FileText, Files, FolderCheck, Gem, GitCompareArrows, HeartHandshake, Inbox, Landmark, ListChecks, MailCheck, Megaphone, MessageSquareText, PackageCheck, PackageSearch, Palette, Scale, Shield, SquareCheckBig, Stethoscope, Store, TrendingUp, TriangleAlert, UserCheck } from 'lucide-react';
import type { SceneBlock } from '@/components/story/Scene';
import type { NowStory } from '@/components/story/WhyNow';

/**
 * Mise en scène des pages secteurs : photo, faits du moment, démonstration. Les textes restent dans lib/sectors-content.ts
 * et lib/sector-additions.ts. Les démonstrations sont des situations de principe : aucun chiffre, aucun client, et la
 * décision revient toujours à une personne.
 */
export type SectorPageSetup = {
  icon: LucideIcon;
  /** Sans `src`, la photo du secteur. */
  photo: { src?: string; alt?: string; message: [string, string]; position?: string };
  /** Fin du titre principal passée en bleu. Sans valeur, la dernière phrase. */
  accent?: string;
  /** Ce qui change dans le secteur : faits datés et sourcés, relus le 28 décembre 2026 (docs/sources-pages-2026-12.md). */
  now?: NowStory;
  demo: { title: string; moments: [string, string, string]; blocks: [SceneBlock, SceneBlock, SceneBlock] };
  training?: { src: string; alt: string };
  /** Cas client du même métier (lib/cases-content.ts). */
  caseMetier?: string;
  /** Un second projet du même secteur, signalé sous le premier. */
  otherCase?: { text: string; label: string; href: string };
  /** Pages métiers à proposer en plus de celles du dossier. */
  also?: string[];
  /** Les logos des logiciels de cabinet, sur la page des experts-comptables. */
  software?: boolean;
};

const invoices = { label: 'Service Public Entreprendre', href: 'https://entreprendre.service-public.gouv.fr/actualites/A15683' };
/** Fiche F39785, mise à jour le 7 août 2026. */
const invoiceGuide = { label: 'Service Public Entreprendre', href: 'https://entreprendre.service-public.gouv.fr/vosdroits/F39785' };
const carbon = {
  when: 'Depuis le 1er janvier 2026', title: 'Acier, aluminium : le carbone se déclare',
  text: 'Le mécanisme carbone aux frontières s’applique pleinement aux importateurs, au-delà de 50 tonnes par an.',
  source: { label: 'Commission européenne', href: 'https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism/cbam-definitive-regime_en' },
};
const article50 = { label: 'Commission européenne', href: 'https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act' };
const highRisk = { label: 'AI Act, annexe III', href: 'https://ai-act-service-desk.ec.europa.eu/fr/ai-act/annex-3' };

export const sectorPages: Record<string, SectorPageSetup> = {
  comptabilite: {
    icon: Calculator,
    photo: { message: ['Des dossiers prêts', 'pour votre expertise.'] },
    accent: 'la production de votre cabinet.',
    now: {
      title: 'La facture électronique est là.|Vos dossiers évoluent.',
      text: 'Les factures arrivent dans un format structuré. Restent les contrôles, les écarts et le conseil à vos clients.',
      facts: [
        { when: 'Depuis le 1er septembre 2026', title: 'Vos clients reçoivent en électronique', text: 'Chaque entreprise assujettie à la TVA doit pouvoir recevoir ses factures par une plateforme agréée.', source: invoiceGuide },
        { when: '1er septembre 2027', title: 'TPE et PME émettront à leur tour', text: 'Les données de leurs ventes aux particuliers et à l’étranger seront aussi transmises à l’administration.', source: invoices },
        { when: 'À chaque réception', title: 'Une facture reçue se contrôle', text: 'Elle se vérifie, puis se valide. Une anomalie se signale directement sur la plateforme.', source: invoiceGuide },
      ],
    },
    demo: {
      title: 'Un dossier à réviser.|Pièces et écarts, déjà réunis.',
      moments: ['L’agent pointe les pièces reçues et attendues.', 'Il rapproche la banque des écritures.', 'Le collaborateur traite les exceptions.'],
      blocks: [
        { icon: FolderCheck, title: 'Pièces du dossier', pairs: [['Relevé bancaire', 'Reçu', 'ok'], ['Facture fournisseur', 'À demander', 'care']] },
        { icon: GitCompareArrows, title: 'Rapprochement bancaire', full: true, pairs: [['Virement client', 'Rapproché', 'ok'], ['Règlement groupé', 'Proposition', 'plain'], ['Opération non pointée', 'À examiner', 'care']] },
        { icon: UserCheck, title: 'Revue du collaborateur', buttons: ['Valider', 'Corriger'] },
      ],
    },
    caseMetier: 'finance', software: true, also: ['telephonique'],
  },
  droit: {
    icon: Scale,
    photo: { message: ['Préparer les pièces.', 'Préserver votre jugement.'] },
    now: {
      title: 'Vos professions fixent leurs repères.|Vos dossiers peuvent avancer.',
      text: 'Avocats et notaires savent mieux où l’IA a sa place. Reste à le traduire dans le travail de chaque jour.',
      facts: [
        { when: 'Mars 2026', title: 'Les avocats ont leur guide', text: 'Secret professionnel, information du client, honoraires : le Conseil national des barreaux répond aux questions que pose l’IA générative.', source: { label: 'Conseil national des barreaux', href: 'https://cnb.avocat.fr/actualite/le-cnb-adopte-un-guide-sur-la-deontologie-et-l-intelligence-artificielle' } },
        { when: 'Été 2026', title: 'Le notariat ouvre son assistant', text: 'Le Conseil supérieur du notariat donne progressivement accès à un assistant IA aux études, pour dix-huit mois.', source: { label: 'Petites Affiches', href: 'https://www.petitesaffiches.fr/actualites,069/droit,044/le-notariat-mise-sur-une-ia,44669.html' } },
        { when: 'Depuis le 1er janvier 2027', title: 'Vos clients gagnent en confidentialité', text: 'Sous conditions, les consultations des juristes d’entreprise sont protégées, sauf en matière pénale ou fiscale.', source: { label: 'Journal officiel', href: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055098521' } },
      ],
    },
    demo: {
      title: 'Des conclusions reçues le soir.|La comparaison est déjà prête.',
      moments: ['Le confrère notifie ses conclusions.', 'L’agent compare, relève et contrôle.', 'L’avocat choisit sa réplique.'],
      blocks: [
        { icon: Files, title: 'Notification reçue', chips: ['Conclusions', 'Nouvelles pièces', 'Bordereau'] },
        { icon: FileDiff, title: 'Comparé au jeu précédent', full: true, pairs: [['Pièces nouvelles', 'Inventoriées', 'ok'], ['Moyens nouveaux', 'Repérés', 'ok'], ['Arrêt cité', 'Introuvable', 'care']], source: 'Chaque point renvoie à sa page.' },
        { icon: Scale, title: 'Stratégie de l’avocat', text: 'L’arrêt cité ne figure pas dans les bases consultées. À vérifier avant de répondre.', buttons: ['Préparer la réplique', 'Écarter'] },
      ],
    },
    caseMetier: 'telephonique',
  },
  medical: {
    icon: Stethoscope,
    photo: { message: ['Alléger l’organisation', 'autour du soin.'] },
    accent: 'l’administratif autour du soin.',
    now: {
      title: 'L’IA en santé a ses repères.|L’administratif peut avancer.',
      text: 'Les autorités précisent comment l’utiliser autour du soin. Nos agents restent du côté de l’organisation.',
      facts: [
        { when: 'Novembre 2026', title: 'Un guide pour le bon usage de l’IA', text: 'En contexte de soins, la HAS et la CNIL recommandent de former aussi les équipes administratives et d’informer les patients.', source: { label: 'HAS et CNIL', href: 'https://www.cnil.fr/sites/default/files/2026-11/guide_ia_en_contexte_de_soin.pdf' } },
        { when: 'Juillet 2026', title: 'L’IA entre dans le code de déontologie', text: 'Le médecin qui s’en sert veille à la sécurité des soins et à la confidentialité des données de santé.', source: { label: 'Ordre des médecins', href: 'https://www.conseil-national.medecin.fr/code-deontologie/devoirs-generaux-medecins-art-2-31/article-13-1-numerique-ia-innovations' } },
        { when: 'Depuis septembre 2025', title: 'La certification change de cycle', text: 'Les visites des établissements suivent un nouveau dispositif, plus attentif aux risques numériques.', source: { label: 'Haute Autorité de santé', href: 'https://www.has-sante.fr/jcms/p_3579049/fr/certification-des-etablissements-de-sante-un-6e-cycle-s-ouvre-en-2025' } },
      ],
    },
    demo: {
      title: 'Lundi matin au secrétariat.|Les demandes sont déjà triées.',
      moments: ['Les messages du week-end attendent.', 'L’agent trie ce qui est administratif.', 'Le secrétariat confirme, le soignant lit.'],
      blocks: [
        { icon: Inbox, title: 'Messages du week-end', chips: ['Rendez-vous', 'Certificats', 'Courriers'] },
        { icon: Bot, title: 'Préparé par l’agent', full: true, pairs: [['Rendez-vous', 'Créneaux proposés', 'plain'], ['Courriers', 'Rattachés', 'ok'], ['Douleur évoquée', 'Transmis tel quel', 'care']] },
        { icon: UserCheck, title: 'Secrétariat', text: 'Le message transmis est lu en premier, par un soignant.', buttons: ['Confirmer', 'Modifier'] },
      ],
    },
  },
  'assurance-patrimoine': {
    icon: Shield,
    photo: { message: ['Préparer les dossiers.', 'Consacrer l’échange au client.'] },
    accent: 'et mieux servir vos clients.',
    now: {
      title: 'Le conseil se justifie davantage.|Sa préparation peut s’alléger.',
      text: 'Recueillir, expliquer, actualiser : le suivi du client s’étend dans la durée. L’IA, elle, est déjà chez vos confrères.',
      facts: [
        { when: 'Depuis le 31 décembre 2025', title: 'Le conseil se suit dans le temps', text: 'L’ACPR recommande de recueillir les besoins, de justifier la préconisation et de la revoir pendant la vie du contrat.', source: { label: 'ACPR', href: 'https://acpr.banque-france.fr/fr/actualites/publication-de-la-recommandation-sur-le-devoir-de-conseil-en-assurance' } },
        { when: 'Septembre 2026', title: 'L’IA s’installe chez les conseillers', text: '72 % des conseillers en gestion de patrimoine l’utilisent, contre 56 % un an plus tôt.', source: { label: 'baromètre Kantar', href: 'https://www.kantar.com/fr/inspirations/research-services/2026-barometre-cgp' } },
        { when: '2 décembre 2027', title: 'Certains usages seront à haut risque', text: 'En assurance vie et santé, évaluer le risque ou le tarif d’un particulier sera strictement encadré. Nos agents n’y touchent pas.', source: highRisk },
      ],
    },
    demo: {
      title: 'Un renouvellement à préparer.|Les offres sont déjà comparables.',
      moments: ['Un client professionnel renouvelle ses contrats.', 'L’agent met les offres au même format.', 'Le courtier choisit et conseille.'],
      blocks: [
        { icon: Files, title: 'Dossier du client', chips: ['Véhicules', 'Locaux', 'Sinistres passés'] },
        { icon: GitCompareArrows, title: 'Offres comparées', full: true, pairs: [['Garanties, franchises', 'Alignées', 'ok'], ['Besoins du client', 'Repris', 'ok'], ['Stock en extérieur', 'Exclu d’une offre', 'care']] },
        { icon: UserCheck, title: 'Conseil du courtier', text: 'L’exclusion est à clarifier avec la compagnie avant de recommander.', buttons: ['Interroger', 'Préparer le conseil'] },
      ],
    },
    training: { src: '/images/home/reunion-bureau.webp', alt: 'Trois collègues d’un cabinet s’exercent ensemble sur leurs dossiers.' },
  },
  immobilier: {
    icon: Building2,
    photo: { message: ['Un dossier suivi.', 'Un interlocuteur disponible.'] },
    accent: 'vos dossiers et vos clients.',
    now: {
      title: 'Plus de pièces à suivre.|Autant de clients à informer.',
      text: 'Diagnostics, justificatifs, factures : les règles s’ajoutent aux demandes du quotidien.',
      facts: [
        { when: 'Depuis le 1er janvier 2026', title: 'Le DPE collectif s’étend aux petites copropriétés', text: 'En métropole, il concerne aussi celles de 50 lots au plus, si le permis de construire est antérieur à 2013.', source: { label: 'Service Public', href: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F37504' } },
        { when: 'Octobre 2025', title: 'Le dossier du locataire a ses limites', text: 'Relevé bancaire, carte Vitale, livret de famille : la CNIL rappelle ce qu’une agence ne peut pas demander.', source: { label: 'CNIL', href: 'https://cnil.fr/fr/location-dun-bien-immobilier-quels-justificatifs' } },
        { when: 'Depuis le 1er septembre 2026', title: 'Les factures arrivent en électronique', text: 'Chaque entreprise doit pouvoir les recevoir. Les PME les émettront à leur tour au 1er septembre 2027.', source: invoices },
      ],
    },
    demo: {
      title: 'Une panne un vendredi soir.|Le dossier est déjà ouvert.',
      moments: ['Le locataire écrit.', 'L’agent retrouve le bail et l’entretien.', 'Le gestionnaire engage l’intervention.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Signalement', text: 'Bonjour, nous n’avons plus d’eau chaude depuis ce soir.' },
        { icon: Building2, title: 'Dossier du logement', full: true, pairs: [['Contrat d’entretien', 'Actif', 'ok'], ['Dernière intervention', 'Retrouvée', 'ok'], ['À la charge de', 'À vérifier', 'care']] },
        { icon: FilePenLine, title: 'Ordre de service préparé', text: '« Merci d’intervenir sur le chauffe-eau. Le locataire est prévenu de votre passage. »', buttons: ['Envoyer', 'Modifier'] },
      ],
    },
  },
  'commerce-distribution': {
    icon: Store,
    photo: { message: ['Plus de temps', 'pour faire avancer vos affaires.'] },
    accent: 'et faire avancer vos ventes.',
    now: {
      title: 'Plus de contrôles à chaque commande.|Moins de temps pour vendre.',
      text: 'Factures, origine des produits, importations : le négoce reçoit de nouvelles vérifications. Une partie peut être préparée.',
      facts: [
        { when: 'Depuis le 1er septembre 2026', title: 'La facture électronique est là', text: 'Toutes les entreprises doivent pouvoir la recevoir. Les PME l’émettront au 1er septembre 2027.', source: invoices },
        { when: 'Depuis le 30 décembre 2026', title: 'Bois, café, cacao : l’origine se trace', text: 'Le règlement européen contre la déforestation s’applique aux grandes et moyennes entreprises.', source: { label: 'Commission européenne', href: 'https://trade.ec.europa.eu/access-to-markets/fr/news/retard-jusquen-decembre-2026-et-autres-evolutions-dans-la-mise-en-oeuvre-du-reglement-eudr' } },
        carbon,
      ],
    },
    demo: {
      title: 'Une commande arrive par mail.|Elle est prête à valider.',
      moments: ['Le client écrit avec ses mots.', 'L’agent retrouve les articles et le tarif.', 'Votre équipe lève le doute et confirme.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Mail du client', text: 'Bonjour, comme le mois dernier, avec un carton de bleu en plus.' },
        { icon: PackageCheck, title: 'Commande préparée', full: true, pairs: [['Articles habituels', 'Retrouvés', 'ok'], ['Tarif du client', 'Appliqué', 'ok'], ['« Carton de bleu »', 'À préciser', 'care']] },
        { icon: UserCheck, title: 'Administration des ventes', text: 'Deux articles peuvent correspondre. Lequel faut-il livrer ?', buttons: ['Choisir l’article', 'Appeler'] },
      ],
    },
    caseMetier: 'operations',
    otherCase: { text: 'Et pour ouvrir de nouveaux marchés :', label: 'le projet d’un négoce de vins bordelais', href: '/cas-clients/negoce-vins-bordelais-agent-ia-sdr/' },
  },
  industrie: {
    icon: Factory,
    photo: { message: ['Le bon document,', 'pour la bonne décision.'] },
    accent: 'le travail documentaire de votre industrie.',
    now: {
      title: 'La documentation change de règles.|Vos dossiers suivent.',
      text: 'Notices, cybersécurité, importations : autour de vos produits, les documents prennent de la place.',
      facts: [
        { when: 'Dès le 20 janvier 2027', title: 'La notice peut devenir numérique', text: 'Le nouveau règlement machines l’autorise, avec un accès en ligne durable et une version papier gratuite sur demande.', source: { label: 'INRS', href: 'https://www.inrs.fr/publications/juridique/focus-juridiques/nouveau-reglement-machines.html' } },
        { when: 'Depuis le 11 septembre 2026', title: 'Une faille exploitée se signale', text: 'Les fabricants de produits numériques ou connectés déclarent les vulnérabilités activement exploitées.', source: { label: 'Commission européenne', href: 'https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act' } },
        carbon,
      ],
    },
    demo: {
      title: 'Une réclamation arrive.|Le lot est déjà retrouvé.',
      moments: ['Le client envoie ses photos.', 'L’agent remonte le lot et ses contrôles.', 'La qualité décide et répond.'],
      blocks: [
        { icon: TriangleAlert, title: 'Réclamation client', chips: ['Photos', 'Numéro de lot', 'Bon de livraison'] },
        { icon: ClipboardList, title: 'Dossier 8D préparé', full: true, pairs: [['Lot et certificat', 'Retrouvés', 'ok'], ['Cas similaire', 'Joint', 'ok'], ['Relevé de contrôle', 'Manquant', 'care']] },
        { icon: UserCheck, title: 'Revue qualité', text: 'Les causes et les mesures se décident en équipe.', buttons: ['Ouvrir la revue', 'Compléter'] },
      ],
    },
    caseMetier: 'achats',
  },
  'marketing-communication': {
    icon: Megaphone,
    photo: { message: ['Garder du temps', 'pour les idées et les clients.'] },
    accent: 'la production de votre agence.',
    now: {
      title: 'Vos clients vous interrogent sur l’IA.|Soyez prêts à répondre.',
      text: 'Étiquetage, publicité, contenus générés : l’année a fixé de nouveaux repères pour les agences.',
      facts: [
        { when: 'Depuis le 2 août 2026', title: 'Un hypertrucage doit être signalé', text: 'Une image, un son ou une vidéo qui imite le réel et peut tromper est annoncé comme généré par une IA.', source: article50 },
        { when: 'Août 2026', title: 'L’ARPP aide à choisir la mention', text: 'Sa fiche guide la décision selon le rôle de l’IA, le réalisme et ce que le public peut croire.', source: { label: 'ARPP', href: 'https://www.arpp.org/actualite/arpp-fiche-pratique-etiquetage-contenus-publicitaires-intelligence-artificielle/' } },
        { when: 'Depuis le 1er janvier 2027', title: 'L’ultra fast-fashion perd la publicité', text: 'La loi du 8 juillet 2026 interdit sa promotion, influenceurs compris.', source: { label: 'ministère de la Transition écologique', href: 'https://www.ecologie.gouv.fr/politiques-publiques/reduire-limpact-environnemental-lindustrie-textile-loi-du-8-juillet-2026' } },
      ],
    },
    demo: {
      title: 'Un visuel part en validation.|La part de l’IA est déjà notée.',
      moments: ['Un visuel est prêt pour le client.', 'L’agent retrace ce qui a été généré.', 'La direction de création tranche.'],
      blocks: [
        { icon: Palette, title: 'Visuel de campagne', chips: ['Photo', 'Décor généré', 'Retouche'] },
        { icon: ListChecks, kind: 'window', title: 'Avant le bon à tirer', pairs: [['Outils et sources', 'Notés', 'ok'], ['Mentions légales', 'Présentes', 'ok'], ['Décor réaliste', 'Mention à choisir', 'care']] },
        { icon: UserCheck, title: 'Direction de création', text: 'Le décor peut passer pour réel. Une mention est proposée.', buttons: ['Garder la mention', 'Revoir'] },
      ],
    },
  },
  associations: {
    icon: HeartHandshake,
    photo: { message: ['Moins de suivi dispersé.', 'Plus de place pour votre mission.'] },
    accent: 'plus de temps à votre mission.',
    now: {
      title: 'L’IA est déjà dans vos équipes.|Donnez-lui un cadre.',
      text: 'Des règles simples protègent vos bénéficiaires. Le temps gagné revient aux dossiers qui financent votre mission.',
      facts: [
        { when: 'Juin 2026', title: 'L’IA s’utilise souvent sans cadre', text: 'Dans les organismes qui font appel aux dons, 86 % des professionnels interrogés s’en servent, et 47 % hors d’un cadre défini.', source: { label: 'étude France générosités, Carenews', href: 'https://www.carenews.com/carenews-info/news/ia-dans-les-associations-et-fondations-un-usage-massif-mais-encore-peu-encadre' } },
        { when: 'Chaque année', title: 'Une subvention se justifie', text: 'Le compte rendu financier est attendu dans les six mois qui suivent la fin de l’exercice.', source: { label: 'associations.gouv.fr', href: 'https://associations.gouv.fr/saisir-les-comptes-rendus-financiers' } },
        { when: 'Chaque année', title: 'Les reçus fiscaux se déclarent', text: 'Une association qui en délivre déclare le montant des dons et le nombre de reçus émis.', source: { label: 'associations.gouv.fr', href: 'https://associations.gouv.fr/organismes-beneficiaires-de-dons-obligations-declaratives' } },
      ],
    },
    demo: {
      title: 'Le financeur attend votre bilan.|Le tableau est déjà rempli.',
      moments: ['La subvention arrive à son terme.', 'L’agent répartit les dépenses par action.', 'La trésorerie vérifie et signe.'],
      blocks: [
        { icon: FileText, title: 'Compte rendu à rendre', chips: ['Budget prévu', 'Écritures', 'Justificatifs'] },
        { icon: FolderCheck, title: 'Tableau préparé', full: true, pairs: [['Dépenses justifiées', 'Rattachées', 'ok'], ['Rapport d’activité', 'Joint', 'ok'], ['Salaires du projet', 'Part à vérifier', 'care']] },
        { icon: UserCheck, title: 'Trésorerie', text: 'La part des salaires affectée au projet reste à confirmer.', buttons: ['Corriger', 'Signer'] },
      ],
    },
  },
  finance: {
    icon: TrendingUp,
    photo: { src: '/images/home/cas-client-bureau.webp', alt: 'Deux professionnels de la finance relisent un dossier devant un ordinateur portable.', message: ['Des informations réunies.', 'Des décisions qui restent les vôtres.'] },
    now: {
      title: 'Les usages avancent vite.|La preuve reste votre règle.',
      text: 'L’IA entre dans les métiers financiers par les tâches internes. C’est là qu’un chiffre doit garder sa source.',
      facts: [
        { when: 'Février 2026', title: 'Neuf entités financières sur dix s’y mettent', text: '90 % des entités interrogées par l’AMF utilisent l’IA ou le prévoient à court terme, surtout en interne.', source: { label: 'AMF', href: 'https://www.amf-france.org/sites/institutionnel/files/private/2026-02/202602-rapport-amf-ia-et-acteurs-des-marches-financiers-fr.pdf' } },
        { when: 'Depuis le 1er septembre 2026', title: 'La facture électronique est là', text: 'Toutes les entreprises doivent pouvoir la recevoir. Les PME l’émettront au 1er septembre 2027.', source: invoices },
        { when: '2 décembre 2027', title: 'Noter un emprunteur sera à haut risque', text: 'L’évaluation de la solvabilité d’un particulier sera strictement encadrée. Nos agents ne calculent aucun score.', source: highRisk },
      ],
    },
    demo: {
      title: 'Le comité approche.|Les écarts sont déjà expliqués.',
      moments: ['Les chiffres du mois sont arrêtés.', 'L’agent explique les écarts, pièces à l’appui.', 'Le contrôle de gestion valide le message.'],
      blocks: [
        { icon: Files, title: 'Données du mois', chips: ['Balance', 'Budget', 'Année précédente'] },
        { icon: FileText, kind: 'window', title: 'Commentaire de gestion', pairs: [['Chiffre d’affaires', 'Rapproché', 'ok'], ['Frais de personnel', 'Expliqués', 'ok'], ['Sous-traitance', 'Facture attendue', 'care']] },
        { icon: UserCheck, title: 'Contrôle de gestion', text: 'Une provision est à vérifier avant le comité.', buttons: ['Valider', 'Interroger l’équipe'] },
      ],
    },
    training: { src: '/images/home/atelier-equipes.webp', alt: 'Des collaborateurs s’exercent sur leurs documents pendant une formation IA.' },
  },
  hotellerie: {
    icon: BedDouble,
    photo: { message: ['Une équipe disponible,', 'un séjour mieux préparé.'] },
    now: {
      title: 'La réservation directe a sa chance.|À condition de répondre vite.',
      text: 'Vous êtes plus libre de vos tarifs, et vos clients peuvent dialoguer avec un assistant. Encore faut-il des réponses exactes.',
      facts: [
        { when: 'Septembre 2026', title: 'Vos tarifs vous appartiennent', text: 'Sur votre site, vos prix et vos conditions peuvent différer de ceux de Booking.com, rappelle la Commission européenne.', source: { label: 'Commission européenne', href: 'https://digital-markets-act.ec.europa.eu/factsheet-how-dma-ensures-businesses-using-bookingcom-are-free-set-their-prices-and-bookingcom-2026-09-28_en' } },
        { when: 'Depuis le 2 août 2026', title: 'Un assistant IA doit se présenter', text: 'Votre client doit savoir, dès le premier échange, qu’il parle à une IA.', source: article50 },
        { when: 'Depuis le 1er septembre 2026', title: 'Les factures arrivent en électronique', text: 'Chaque établissement doit pouvoir les recevoir. Les PME les émettront à leur tour au 1er septembre 2027.', source: invoices },
      ],
    },
    demo: {
      title: 'Une demande en anglais, tard le soir.|La réponse attend votre accord.',
      moments: ['Un couple écrit pour samedi.', 'L’agent lit vos disponibilités et prépare l’offre.', 'La réception confirme au matin.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Message du client', text: 'Hello, do you have a double room this Saturday, with a baby cot?' },
        { icon: BedDouble, title: 'Offre préparée', full: true, pairs: [['Chambre double', 'Disponible', 'ok'], ['Conditions', 'Jointes', 'ok'], ['Lit bébé', 'À confirmer', 'care']], source: 'Lu dans votre logiciel hôtelier.' },
        { icon: UserCheck, title: 'Réponse de la réception', text: 'Les étages confirment le lit bébé, puis l’offre part en anglais.', buttons: ['Envoyer', 'Modifier'] },
      ],
    },
  },
  'retail-luxe': {
    icon: Gem,
    photo: { message: ['Des informations cohérentes.', 'Une relation qui reste personnelle.'] },
    accent: 'du catalogue à la relation client.',
    now: {
      title: 'Vos clients demandent à l’IA.|Vos fiches doivent répondre juste.',
      text: 'Les assistants comparent les produits, la loi demande plus de transparence. Tout part d’une information fiable.',
      facts: [
        { when: 'Septembre 2026', title: 'L’IA conseille déjà des acheteurs', text: '31 % des acheteurs en ligne français utilisent l’IA générative pour leurs achats.', source: { label: 'KPMG et Fevad', href: 'https://kpmg.com/fr/fr/media/press-releases/2026/09/e-commerce-ia-agentique.html' } },
        { when: 'Juillet 2026', title: 'Le textile devra montrer ses origines', text: 'Une nouvelle loi prévoit l’affichage des lieux de fabrication sur les sites de vente. Ses textes d’application sont attendus.', source: { label: 'ministère de la Transition écologique', href: 'https://www.ecologie.gouv.fr/politiques-publiques/reduire-limpact-environnemental-lindustrie-textile-loi-du-8-juillet-2026' } },
        { when: 'Depuis le 19 juin 2026', title: 'Se rétracter en ligne devient simple', text: 'Un site marchand propose une fonction dédiée pour exercer son droit de rétractation.', source: { label: 'Légifrance, Code de la consommation', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053310520' } },
      ],
    },
    demo: {
      title: 'Où en est ma réparation ?|La réponse est déjà documentée.',
      moments: ['Une cliente prend des nouvelles de son sac.', 'L’agent retrouve le bon et le suivi d’atelier.', 'Le conseiller appelle et propose un geste.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Message de la cliente', text: 'Bonjour, mon sac est chez vous depuis plusieurs semaines. Avez-vous des nouvelles ?' },
        { icon: PackageSearch, title: 'Dossier de réparation', full: true, pairs: [['Arrivée à l’atelier', 'Confirmée', 'ok'], ['Devis', 'Accepté', 'ok'], ['Date de retour', 'À vérifier', 'care']] },
        { icon: UserCheck, title: 'Conseiller', text: 'L’atelier confirme la date avant toute promesse.', buttons: ['Appeler la cliente', 'Relancer l’atelier'] },
      ],
    },
  },
  'secteur-public': {
    icon: Landmark,
    photo: { message: ['Des dossiers mieux préparés,', 'des équipes qui gardent la main.'] },
    now: {
      title: 'L’administration pose ses repères.|Vos services peuvent s’en saisir.',
      text: 'Usage, achat, accessibilité : les textes de l’année aident à choisir un premier projet utile et maîtrisé.',
      facts: [
        { when: 'Août 2026', title: 'Un guide d’usage pour les agents de l’État', text: 'Responsabilité, données sensibles, transparence : des repères sans valeur réglementaire, utiles aussi à une collectivité.', source: { label: 'Weka', href: 'https://www.weka.fr/actualite/fonction-publique/article/ia-un-guide-pour-accompagner-les-agents-de-l-etat-217862/' } },
        { when: 'Novembre 2026', title: 'Un guide pour acheter de l’IA', text: 'Le premier volet s’adresse aux acheteurs publics, collectivités comprises.', source: { label: 'marche-public.fr', href: 'https://www.marche-public.fr/contrats-publics/Guide-pratique-achats-ia-volet1.htm' } },
        { when: 'Juin 2026', title: 'L’accessibilité se contrôle', text: 'L’Arcom met un ministère en demeure pour un service en ligne inaccessible, document PDF compris.', source: { label: 'Arcom', href: 'https://www.arcom.fr/se-documenter/espace-juridique/decisions/decision-du-24-juin-2026-mettant-en-demeure-le-ministere-de-laction-et-des-comptes-publics' } },
      ],
    },
    demo: {
      title: 'Un commerçant demande une terrasse.|Les pièces sont déjà vérifiées.',
      moments: ['La demande arrive au service.', 'L’agent IA vérifie la liste des pièces.', 'Le service instructeur contrôle et décide.'],
      blocks: [
        { icon: Inbox, title: 'Demande de terrasse', chips: ['Formulaire', 'Plan', 'Photo'] },
        { icon: SquareCheckBig, title: 'État du dossier', full: true, pairs: [['Formulaire et plan', 'Reçus', 'ok'], ['Assurance', 'Demande prête', 'plain'], ['Place sur le trottoir', 'À voir sur place', 'care']], source: 'Selon la liste définie par le service.' },
        { icon: MailCheck, title: 'Service instructeur', text: 'Un dossier complet ne vaut pas autorisation.', buttons: ['Demander la pièce', 'Modifier'] },
      ],
    },
  },
};

/** « Noir|bleu » : la fin du titre passe en bleu, sans changer un mot du texte. */
export const withAccent = (text: string, accent?: string) => {
  if (!accent) return text;
  if (!text.endsWith(` ${accent}`)) throw new Error(`Titre et accent ne correspondent pas : « ${text} » / « ${accent} »`);
  return `${text.slice(0, -accent.length - 1)}|${accent}`;
};
