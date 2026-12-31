import type { LucideIcon } from 'lucide-react';
import { Bot, Files, FileDiff, FilePenLine, FolderCheck, Handshake, Headphones, Inbox, ListChecks, Mail, Megaphone, MessageSquareText, NotebookPen, PhoneForwarded, PhoneIncoming, Phone, ReceiptText, Scale, ScanText, Search, Settings2, ShoppingBag, UserCheck, Users } from 'lucide-react';
import type { SceneBlock } from '@/components/story/Scene';
import type { NowStory } from '@/components/story/WhyNow';

/**
 * Mise en scène des pages métiers : photo, démonstration de l’agent au travail, pictogrammes. Les textes de fond restent
 * dans lib/metier-dossiers.ts. « Noir|bleu » sépare les deux tons d’un titre. Les démonstrations reprennent les exemples
 * du dossier : aucun chiffre, aucun client inventé.
 */
export type MetierPageSetup = {
  icon: LucideIcon;
  photo: { alt: string; message: [string, string]; position?: string };
  demo: { title: string; moments: [string, string, string]; blocks: [SceneBlock, SceneBlock, SceneBlock] };
  /** Ce qui change dans le métier : faits datés et sourcés, relus le 28 décembre 2026. */
  now: NowStory;
  /** Le cycle de travail : son titre et sa phrase. Les exemples sont dans lib/metier-dossiers.ts, rangés par moment (`stage`). */
  cycle: { title: string; text: string };
  team: { src: string; alt: string };
  /** Les outils : page des connecteurs, ou page du déploiement quand le sujet n’est pas un logiciel de gestion. */
  toolsHref: string;
  /** Cas client du même métier (lib/cases-content.ts). Sans cas pour les RH : le dossier attend une revue juridique. */
  caseMetier?: string;
};

const connectors = '/connecteur-mcp/';
const deployment = '/services/automatisation-ia/';

export const metierPages: Record<string, MetierPageSetup> = {
  commercial: {
    icon: Handshake,
    photo: { alt: 'Deux professionnels du négoce préparent leurs rendez-vous dans un bureau aux teintes ambrées.', message: ['Moins de saisie.', 'Plus de temps avec vos clients.'] },
    demo: {
      title: 'Un rendez-vous terminé.|Le suivi déjà prêt.',
      moments: ['Vous dictez vos notes en sortant.', 'L’agent prépare la fiche et la suite.', 'Vous relisez, puis vous envoyez.'],
      blocks: [
        { icon: NotebookPen, title: 'Vos notes dictées', text: '« Ils attendent la proposition avant leur comité. On a parlé d’une remise, à confirmer. »' },
        { icon: Bot, title: 'Préparé par l’agent', full: true, pairs: [['Compte rendu', 'Rédigé', 'ok'], ['Étape de l’affaire', 'Proposition', 'plain'], ['Remise évoquée', 'À confirmer', 'care']] },
        { icon: Mail, title: 'Message de suivi', text: '« Merci pour votre accueil. Voici les deux documents promis. »', buttons: ['Envoyer', 'Modifier'] },
      ],
    },
    now: {
      title: 'La prospection change de règles.|Le suivi fait la différence.',
      text: 'Appeler au hasard devient risqué. En face, vos outils permettent enfin de mieux suivre les affaires déjà ouvertes.',
      facts: [
        { when: 'Depuis le 11 août 2026', title: 'Appeler un particulier demande son accord', text: 'Un consommateur ne peut plus être démarché par téléphone sans son consentement préalable, sauf pour un contrat en cours.', source: { label: 'Légifrance, Code de la consommation', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051830285' } },
        { when: 'Juin 2026', title: 'Le mail entre professionnels garde ses conditions', text: 'Il doit être en rapport avec le métier de la personne, qui est informée et peut s’y opposer simplement.', source: { label: 'CNIL', href: 'https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique-sms-mms-et-automate-dappel' } },
        { when: 'Décembre 2026', title: 'Le CRM se pilote depuis l’assistant IA', text: 'Des logiciels commerciaux se lisent et se mettent à jour depuis Claude, ChatGPT ou Copilot, selon les droits de chacun.', source: { label: 'documentation HubSpot', href: 'https://knowledge.hubspot.com/fr/integrations/get-started-with-hubspot-ai-connectors-and-agent-cli' } },
      ],
    },
    cycle: { title: 'Du premier contact au devis,|un suivi plus simple.', text: 'Trois moments de la vente, et ce qu’un agent peut y préparer pour vos commerciaux.' },
    team: { src: '/images/services/coaching-dirigeant.webp', alt: 'Deux collègues préparent un échange autour d’un ordinateur et d’un carnet de notes.' },
    toolsHref: connectors, caseMetier: 'commercial',
  },
  marketing: {
    icon: Megaphone,
    photo: { alt: 'Une équipe marketing organise ses contenus dans un studio lumineux.', message: ['Un brief clair.', 'Des contenus qui vous ressemblent.'] },
    demo: {
      title: 'Lundi matin.|Le point de la semaine est prêt.',
      moments: ['Les résultats de la semaine arrivent.', 'L’agent monte le bilan et repère les écarts.', 'Vous décidez quoi corriger.'],
      blocks: [
        { icon: Files, title: 'Les résultats de la semaine', chips: ['Publicité', 'Site', 'E-mailing', 'Réponses des IA'] },
        { icon: Bot, title: 'Point hebdomadaire', full: true, pairs: [['Commentaire', 'En brouillon', 'plain'], ['Réponses des IA', 'Vous n’êtes pas cité', 'care'], ['Suivi des conversions', 'À vérifier', 'care']] },
        { icon: UserCheck, title: 'Votre priorité', text: 'Une page de votre offre ne répond pas à la question posée. Sa mise à jour est en brouillon.', buttons: ['Relire la page', 'Plus tard'] },
      ],
    },
    now: {
      title: 'La recherche change.|Vos contenus aussi.',
      text: 'Vos clients interrogent Google et les assistants IA. Et les contenus créés avec l’IA ont désormais leurs règles.',
      facts: [
        { when: 'Depuis le 22 juillet 2026', title: 'Google répond avec l’IA, en France aussi', text: 'Les Aperçus IA et le Mode IA proposent une réponse rédigée, directement dans la recherche.', source: { label: 'blog de Google France', href: 'https://blog.google/intl/fr-fr/nouveautes-produits/explorez-obtenez-des-reponses/recherche-ia-apercus-mode/' } },
        { when: 'Depuis le 1er décembre 2026', title: 'Cette visibilité commence à se mesurer', text: 'Search Console montre progressivement les clics obtenus depuis ces réponses, en plus des impressions.', source: { label: 'Google Search Central', href: 'https://developers.google.com/search/blog/2026/12/search-generative-ai-insights' } },
        { when: 'Depuis le 2 août 2026', title: 'Un hypertrucage doit être signalé', text: 'Une image, un son ou une vidéo qui imite le réel et peut tromper est annoncé comme généré par une IA.', source: { label: 'Commission européenne', href: 'https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act' } },
      ],
    },
    cycle: { title: 'Du brief au bilan,|votre marque garde la main.', text: 'Quatre moments du travail marketing, et ce qu’un agent peut y préparer pour votre équipe.' },
    team: { src: '/images/services/cas-equipe.webp', alt: 'Trois collègues échangent autour de visuels imprimés, dans un bureau lumineux.' },
    toolsHref: deployment, caseMetier: 'marketing',
  },
  'service-client': {
    icon: Headphones,
    photo: { alt: 'Deux conseillers préparent ensemble la réponse à un client.', message: ['Le bon dossier,', 'avant de répondre.'] },
    demo: {
      title: 'Une question posée.|Une réponse, avec sa source.',
      moments: ['Un client vous écrit.', 'L’agent retrouve le dossier et la procédure.', 'Le conseiller relit, puis répond.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Message du client', text: 'Mon colis est arrivé abîmé. Que dois-je faire ?' },
        { icon: Search, title: 'Retrouvé par l’agent', pairs: [['Commande', 'Identifiée', 'ok'], ['Procédure', 'Colis endommagé', 'plain'], ['Remboursement', 'À votre décision', 'care']] },
        { icon: Bot, title: 'Réponse préparée', full: true, text: 'Envoyez-nous une photo du colis : nous organisons le retour avec vous.', source: 'Source : procédure de retour', buttons: ['Répondre', 'Modifier'] },
      ],
    },
    now: {
      title: 'L’IA peut répondre à vos clients.|Elle doit le dire.',
      text: 'Les demandes arrivent par tous les canaux, et les règles ont changé cette année. Voici ce qui compte avant de choisir un outil.',
      facts: [
        { when: 'Depuis le 2 août 2026', title: 'Une IA qui échange avec un client s’annonce', text: 'La personne doit savoir, dès le premier échange, qu’elle ne parle pas à un conseiller.', source: { label: 'Commission européenne', href: 'https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act' } },
        { when: 'Depuis le 19 juin 2026', title: 'La rétractation se demande en ligne', text: 'Pour un contrat conclu en ligne, le consommateur doit trouver sur le site une fonction pour se rétracter.', source: { label: 'Légifrance, Code de la consommation', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053310520' } },
        { when: 'Septembre 2026', title: 'Les petites entreprises s’équipent', text: '40 % des TPE et PME déclarent utiliser l’IA, soit 14 points de plus en un an.', source: { label: 'baromètre France Num', href: 'https://www.entreprises.gouv.fr/espace-presse/barometre-france-num-2026-quatre-tpe-pme-sur-dix-utilisent-desormais-lintelligence' } },
      ],
    },
    cycle: { title: 'De la demande à la solution,|le dossier suit.', text: 'Quatre moments du service client, et ce qu’un agent peut y préparer pour vos conseillers.' },
    team: { src: '/images/services/pilotage.webp', alt: 'Trois collègues font le point autour d’un ordinateur et de documents.' },
    toolsHref: deployment, caseMetier: 'service-client',
  },
  telephonique: {
    icon: Phone,
    photo: { alt: 'Une assistante répond au téléphone à l’accueil d’un cabinet.', message: ['Un appel reçu.', 'Une suite donnée.'] },
    demo: {
      title: 'Un appel pendant une réunion.|La suite est déjà préparée.',
      moments: ['L’agent s’annonce et écoute la demande.', 'Il propose un créneau et prépare la note.', 'Votre équipe confirme, ou rappelle.'],
      blocks: [
        { icon: PhoneIncoming, title: 'Appel entrant', text: '« Bonjour, je suis l’assistant IA du cabinet. Que puis-je faire pour vous ? » « Je voudrais déplacer mon rendez-vous. »' },
        { icon: Bot, title: 'Préparé par l’agent', full: true, pairs: [['Demande', 'Rendez-vous à déplacer', 'plain'], ['Nouveau créneau', 'Accepté', 'ok'], ['Orthographe du nom', 'À vérifier', 'care']] },
        { icon: PhoneForwarded, title: 'Votre équipe', action: 'Confirmer', text: 'Les demandes inhabituelles sont transmises à une personne.' },
      ],
    },
    now: {
      title: 'On ne tape plus 1 ou 2.|On explique sa demande.',
      text: 'Un agent vocal comprend une phrase ordinaire. Trois règles cadrent son usage, et nous les prenons en compte dès le départ.',
      facts: [
        { when: 'Depuis le 2 août 2026', title: 'L’agent s’annonce au début de l’appel', text: 'Une IA qui parle avec une personne doit le dire dès le premier échange.', source: { label: 'Commission européenne', href: 'https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act' } },
        { when: 'Depuis le 11 août 2026', title: 'Pas de démarchage sans accord', text: 'Appeler un particulier pour vendre demande son consentement préalable, sauf pour un contrat en cours.', source: { label: 'Légifrance, Code de la consommation', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051830285' } },
        { when: 'Depuis 2023', title: 'Les appels automatisés ont leurs numéros', text: 'Sauf exception, ils ne peuvent pas afficher un numéro mobile ou fixe ordinaire.', source: { label: 'Arcep', href: 'https://www.arcep.fr/mes-demarches-et-services/entreprises/fiches-pratiques/plan-numerotation-professionnels.html' } },
      ],
    },
    cycle: { title: 'De la sonnerie au rappel,|votre équipe sait quoi faire.', text: 'Quatre moments d’un appel, et ce que l’agent peut y préparer selon vos consignes.' },
    team: { src: '/images/home/premier-echange-bureau.webp', alt: 'Deux personnes échangent face à face autour d’une table de bureau.' },
    toolsHref: deployment, caseMetier: 'telephonique',
  },
  rh: {
    icon: Users,
    photo: { alt: 'Une responsable des ressources humaines échange avec une personne, dans un espace chaleureux.', message: ['Moins de répétitions.', 'Plus d’écoute.'] },
    demo: {
      title: 'Des entretiens à prévoir.|Le calendrier est déjà prêt.',
      moments: ['Un manager demande où en est son équipe.', 'L’agent croise les dates et prépare les trames.', 'Les RH confirment la liste.'],
      blocks: [
        { icon: MessageSquareText, kind: 'bubble', title: 'Question du manager', text: 'Qui dois-je recevoir en entretien ce trimestre ?' },
        { icon: Bot, title: 'Préparé par l’agent', full: true, pairs: [['Créneaux', 'Proposés', 'ok'], ['Formations suivies', 'Réunies', 'ok'], ['Une date d’embauche', 'Deux versions', 'care']] },
        { icon: UserCheck, title: 'Confirmation des RH', text: 'La date est corrigée dans le dossier avant l’envoi des invitations.', buttons: ['Confirmer la liste', 'Corriger'] },
      ],
    },
    now: {
      title: 'De nouvelles échéances.|Les mêmes journées.',
      text: 'Les règles évoluent, et chacune ajoute des dates à suivre. L’agent aide à tenir le calendrier ; vos équipes gardent les échanges.',
      facts: [
        { when: 'En vigueur', title: 'Un entretien de parcours professionnel', text: 'La première année, puis tous les quatre ans, avec un état des lieux tous les huit ans. Il ne sert pas à évaluer le travail.', source: { label: 'Légifrance, Code du travail', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053279288' } },
        { when: '2 décembre 2027', title: 'L’IA de recrutement sera très encadrée', text: 'Trier ou évaluer des candidats avec une IA relève du haut risque. Les obligations s’appliqueront à cette date.', source: { label: 'Commission européenne', href: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai' } },
        { when: 'En discussion', title: 'La transparence des salaires se prépare', text: 'Un projet de loi déposé en septembre 2026 est en première lecture au Sénat. Il n’est pas encore adopté.', source: { label: 'dossier législatif du Sénat', href: 'https://www.senat.fr/dossier-legislatif/pjl25-944.html' } },
      ],
    },
    cycle: { title: 'De l’embauche à la paie,|les dossiers avancent.', text: 'Quatre moments du travail RH, et ce qu’un agent peut y préparer sans jamais juger une personne.' },
    team: { src: '/images/services/formation.webp', alt: 'Une formatrice accompagne trois collègues autour de leurs ordinateurs.' },
    toolsHref: deployment,
  },
  finance: {
    icon: ReceiptText,
    photo: { alt: 'Une équipe comptable examine des pièces et des classeurs autour d’une table.', message: ['Les pièces réunies.', 'Le contrôle reste le vôtre.'] },
    demo: {
      title: 'Un nouveau RIB arrive par mail.|Le contrôle est déjà préparé.',
      moments: ['Un fournisseur annonce un nouveau RIB.', 'L’agent compare avec votre dossier.', 'Vous appelez le contact déjà connu.'],
      blocks: [
        { icon: Inbox, title: 'Message reçu', text: '« Merci d’utiliser notre nouveau RIB pour les prochaines factures. »' },
        { icon: ScanText, title: 'Comparaison', full: true, pairs: [['Factures et commandes', 'Concordantes', 'ok'], ['IBAN reçu', 'Différent de la fiche', 'care'], ['Règlement', 'Retiré de la liste', 'plain']] },
        { icon: UserCheck, title: 'Votre décision', text: 'Appelez le numéro déjà présent au dossier, pas celui du message.', buttons: ['RIB vérifié', 'Refuser'] },
      ],
    },
    now: {
      title: 'La facture devient électronique.|Le contrôle reste le vôtre.',
      text: 'Les factures arrivent mieux structurées. Le temps se déplace vers les rejets, les écarts et les changements de coordonnées bancaires.',
      facts: [
        { when: 'Depuis le 1er septembre 2026', title: 'Chaque entreprise doit pouvoir les recevoir', text: 'Elles passent par une plateforme agréée. Un PDF envoyé par mail n’est pas une facture électronique.', source: { label: 'Service Public Entreprendre', href: 'https://entreprendre.service-public.gouv.fr/actualites/A15683' } },
        { when: '1er septembre 2027', title: 'Les PME devront aussi les émettre', text: 'Avec de nouvelles mentions, comme le SIREN du client ou l’adresse de livraison si elle diffère.', source: { label: 'Service Public Entreprendre', href: 'https://entreprendre.service-public.gouv.fr/actualites/A15683' } },
        { when: 'Depuis le 9 octobre 2025', title: 'Le nom et l’IBAN sont comparés', text: 'La banque signale un écart avant le virement. Le payeur confirme, corrige ou annule.', source: { label: 'Institut national de la consommation', href: 'https://www.inc-conso.fr/content/virements-bancaires-du-nouveau-le-9-octobre' } },
      ],
    },
    cycle: { title: 'De la facture à la clôture,|les écarts d’abord.', text: 'Quatre moments de la comptabilité interne, et ce qu’un agent peut y préparer avant votre contrôle.' },
    team: { src: '/images/home/atelier-equipes.webp', alt: 'Des collaborateurs pratiquent ensemble pendant une formation IA.' },
    toolsHref: connectors, caseMetier: 'finance',
  },
  operations: {
    icon: Settings2,
    photo: { alt: 'Deux collègues de l’administration des ventes vérifient une commande près d’un entrepôt.', message: ['Chaque commande', 'avance avec ses pièces.'] },
    demo: {
      title: 'Un mail reçu.|Une commande prête à vérifier.',
      moments: ['Un client envoie son bon de commande.', 'L’agent prépare la commande dans votre outil.', 'L’administration des ventes tranche.'],
      blocks: [
        { icon: Inbox, title: 'Un mail client', text: '« Bonjour, voici notre commande du mois en pièce jointe. »' },
        { icon: ListChecks, kind: 'window', title: 'Nouvelle commande', pairs: [['Références', 'Reconnues', 'ok'], ['Stock', 'Livraison en deux fois', 'plain'], ['Prix d’une ligne', 'Différent du tarif', 'care']] },
        { icon: UserCheck, title: 'Contrôle avant confirmation', buttons: ['Appliquer le tarif', 'Accorder le prix'] },
      ],
    },
    now: {
      title: 'Une fiche client juste.|Une facture qui passe.',
      text: 'Avec la facture électronique, une erreur de commande se voit plus vite. L’administration des ventes est en première ligne.',
      facts: [
        { when: '1er septembre 2027', title: 'Les PME émettront des factures électroniques', text: 'Les grandes entreprises et les ETI le font depuis septembre 2026, par une plateforme agréée.', source: { label: 'Service Public Entreprendre', href: 'https://entreprendre.service-public.gouv.fr/actualites/A15683' } },
        { when: 'Même calendrier', title: 'Des mentions partent de la commande', text: 'SIREN du client, adresse de livraison si elle diffère, biens ou services : ces données se préparent dès maintenant.', source: { label: 'Service Public Entreprendre', href: 'https://entreprendre.service-public.gouv.fr/actualites/A15683' } },
        { when: 'Depuis le 30 décembre 2026', title: 'Bois, café, cacao : une origine à documenter', text: 'Le règlement européen contre la déforestation s’applique aux grandes et moyennes entreprises concernées.', source: { label: 'Commission européenne', href: 'https://trade.ec.europa.eu/access-to-markets/fr/news/retard-jusquen-decembre-2026-et-autres-evolutions-dans-la-mise-en-oeuvre-du-reglement-eudr' } },
      ],
    },
    cycle: { title: 'De la commande à la facture,|vous tranchez les exceptions.', text: 'Quatre moments de l’administration des ventes, et ce qu’un agent peut y préparer.' },
    team: { src: '/images/home/reunion-bureau.webp', alt: 'Trois collègues relisent un dossier ensemble autour d’un ordinateur.' },
    toolsHref: connectors, caseMetier: 'operations',
  },
  juridique: {
    icon: Scale,
    photo: { alt: 'Une juriste examine un contrat dans un bureau calme.', message: ['L’agent prépare la lecture.', 'Vous gardez le jugement.'] },
    demo: {
      title: 'Un contrat à signer lundi.|Les écarts sont déjà relevés.',
      moments: ['Un commercial vous transfère un contrat.', 'L’agent le compare à votre grille.', 'Le juriste décide quoi négocier.'],
      blocks: [
        { icon: Files, title: 'Contrat-cadre reçu', text: '« Le client veut signer lundi. Tu peux regarder ? »' },
        { icon: FileDiff, title: 'Comparé à votre grille', full: true, pairs: [['Confidentialité', 'Identique', 'ok'], ['Plafond de responsabilité', 'Supprimé', 'care'], ['Annexe données', 'Absente', 'care']], source: 'Chaque écart renvoie au passage.' },
        { icon: Scale, title: 'Revue du juriste', text: 'Une position de repli est proposée pour chaque écart.', buttons: ['Négocier', 'Accepter'] },
      ],
    },
    now: {
      title: 'Les textes changent.|Vos contrats doivent suivre.',
      text: 'Données, cybersécurité, confidentialité : chaque nouveau texte renvoie à des contrats déjà signés. Encore faut-il savoir lesquels.',
      facts: [
        { when: 'Depuis le 1er janvier 2027', title: 'Des consultations internes confidentielles', text: 'Sous conditions, celles des juristes d’entreprise sont protégées, sauf en matière pénale ou fiscale.', source: { label: 'Journal officiel', href: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055098521' } },
        { when: '23 décembre 2026', title: 'La loi Résilience est promulguée', text: 'Elle porte sur les infrastructures critiques et la cybersécurité. Ses effets sur vos contrats sont à étudier.', source: { label: 'Journal officiel', href: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055332485' } },
        { when: 'Depuis le 12 septembre 2025', title: 'Changer de fournisseur cloud est encadré', text: 'Le règlement européen sur les données, ou Data Act, prévoit des règles pour faciliter ce changement.', source: { label: 'Commission européenne', href: 'https://digital-strategy.ec.europa.eu/en/policies/data-act' } },
      ],
    },
    cycle: { title: 'De la demande à l’échéance,|le juriste décide.', text: 'Quatre moments de la vie d’un contrat, et ce qu’un agent peut y préparer pour vos juristes.' },
    team: { src: '/images/home/cas-client-bureau.webp', alt: 'Deux collègues relisent un document devant un ordinateur portable.' },
    toolsHref: deployment, caseMetier: 'juridique',
  },
  achats: {
    icon: ShoppingBag,
    photo: { alt: 'Deux acheteurs comparent des échantillons et des offres dans un bureau donnant sur un atelier.', message: ['Des offres comparables.', 'Une décision qui vous appartient.'] },
    demo: {
      title: 'Trois devis reçus.|Une même grille de lecture.',
      moments: ['Vous déposez les devis.', 'L’agent les aligne sur vos critères.', 'L’acheteur questionne et négocie.'],
      blocks: [
        { icon: Files, title: 'Les offres reçues', chips: ['Devis A', 'Devis B', 'Devis C'] },
        { icon: ListChecks, kind: 'window', title: 'Comparaison des offres', pairs: [['Devis A', 'Complet', 'ok'], ['Devis B', 'Transport non précisé', 'care'], ['Devis C', 'Prix au lot, pas à l’unité', 'care']] },
        { icon: FilePenLine, title: 'Question au fournisseur B', text: '« Votre prix comprend-il la livraison ? »', buttons: ['Envoyer', 'Modifier'] },
      ],
    },
    now: {
      title: 'Plus de pièces à vérifier.|Autant de fournisseurs à suivre.',
      text: 'Sous-traitance, importations, traçabilité : les contrôles s’ajoutent. Mieux vaut les préparer au fil de l’eau que la veille d’un audit.',
      facts: [
        { when: 'Depuis le 26 décembre 2026', title: 'Les sous-traitants acceptés se vérifient aussi', text: 'Le maître d’ouvrage doit contrôler régulièrement la situation des sous-traitants qu’il accepte.', source: { label: 'Légifrance, Code du travail', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054335512' } },
        { when: 'Tous les six mois', title: 'L’attestation de vigilance se redemande', text: 'À la signature du contrat, puis tous les six mois jusqu’à la fin de son exécution.', source: { label: 'Légifrance, Code du travail', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046078939' } },
        { when: 'Depuis le 1er janvier 2026', title: 'Le carbone compte à l’importation', text: 'Au-delà de 50 tonnes par an de marchandises visées, comme l’acier ou l’aluminium, l’importateur doit être autorisé.', source: { label: 'Commission européenne', href: 'https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism/cbam-definitive-regime_en' } },
      ],
    },
    cycle: { title: 'Du besoin à la livraison,|vous gardez le choix.', text: 'Quatre moments du travail d’achat, et ce qu’un agent peut y préparer pour vos acheteurs.' },
    team: { src: '/images/home/collaboration-bureau.webp', alt: 'Deux collègues préparent un dossier ensemble devant un ordinateur portable.' },
    toolsHref: connectors, caseMetier: 'achats',
  },
};

/** Page « Usages IA par métier » : les métiers rangés par famille, et la démonstration commune. */
export const metierFamilies: { label: string; slugs: string[] }[] = [
  { label: 'Vendre et accueillir', slugs: ['commercial', 'marketing', 'service-client', 'telephonique'] },
  { label: 'Gérer et sécuriser', slugs: ['comptabilite', 'finance', 'juridique', 'rh'] },
  { label: 'Acheter et livrer', slugs: ['achats', 'operations'] },
];
export const metierHubDemo: { moments: string[]; blocks: SceneBlock[] } = {
  moments: ['Commercial : la relance est rédigée.', 'Achats : les devis sont comparés.', 'Administration des ventes : la pièce est retrouvée.'],
  blocks: [
    { icon: Handshake, title: 'Relance client', action: 'Relire', text: 'Rédigée à partir du dernier échange.' },
    { icon: ShoppingBag, title: 'Comparaison de devis', full: true, action: 'Examiner', pairs: [['Devis A', 'Complet', 'ok'], ['Devis B', 'Délai à préciser', 'care']] },
    { icon: FolderCheck, title: 'Pièce retrouvée', action: 'Valider', text: 'Rattachée au bon dossier, à confirmer.' },
  ],
};
