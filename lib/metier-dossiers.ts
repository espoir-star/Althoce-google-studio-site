import type { WorkflowExample, ExpertiseFaq } from "./expertise";
export type MetierDossier = {
  label: string;
  focus: string;
  headline: string;
  description: string;
  intro: string;
  setup: string;
  guard: string;
  cta: string;
  scenarios: WorkflowExample[];
  training: string;
  sectors: string[];
  faq: ExpertiseFaq[];
};
/**
 * Les textes de fond des pages métiers. `label`, `headline` (dans le H1) et `description` (meta) portent le référencement :
 * ne pas les changer sans mesurer. Les exemples (`scenarios`) suivent le cycle de travail du métier, moment par moment
 * (`stage`) ; ils viennent de la recherche du 28 décembre 2026 (docs/sources-pages-2026-12.md). À relire chaque année.
 */
export const metierDossiers: Record<string, MetierDossier> = {
  commercial: {
    label: "Commercial & prospection",
    focus: "Comptes rendus · Devis · Relances · Appels d’offres",
    headline:
      "Plus de temps pour vendre. Un suivi mieux préparé.",
    description:
      "Agents IA commerciaux sur mesure : préparation des comptes, comptes rendus CRM, relances et réponses aux consultations, sous le contrôle de vos commerciaux.",
    intro:
      "Votre agent IA commercial rédige les comptes rendus, met les affaires à jour, prépare les devis et les relances. Althoce le construit autour de votre CRM, de vos offres et de votre façon de vendre.",
    scenarios: [
      {
        stage: "Cibler",
        title: "Préparer une fiche compte avant le rendez-vous",
        output:
          "Historique du CRM, demandes en cours, factures en retard, actualités publiques : l’agent rassemble tout sur une page, avec ses sources et des questions à poser.",
        review: "Le commercial choisit l’angle du rendez-vous.",
      },
      {
        stage: "Cibler",
        title: "Écrire au bon moment",
        output:
          "Un recrutement, une ouverture de site, un marché publié : l’agent vérifie que l’entreprise correspond à votre cible, écarte les personnes qui ont refusé vos messages et prépare un mail personnel.",
        review: "Le commercial relit et envoie, un message à la fois.",
      },
      {
        stage: "Suivre",
        title: "Faire le compte rendu en sortant du rendez-vous",
        output:
          "Vous dictez vos notes. L’agent rédige le compte rendu, propose la mise à jour de l’affaire dans le CRM et prépare le mail de suivi.",
        review: "Le commercial corrige les champs et le message avant validation.",
      },
      {
        stage: "Suivre",
        title: "Réveiller les affaires qui dorment",
        output:
          "Avant la revue commerciale, l’agent liste les affaires sans activité ou à date dépassée, relit les derniers échanges et propose une suite.",
        review: "Le commercial décide de relancer, d’attendre ou de clore.",
      },
      {
        stage: "Proposer",
        title: "Transformer une demande en devis",
        output:
          "L’agent reprend votre catalogue, vos tarifs et vos conditions pour préparer le devis, puis liste les questions restées ouvertes.",
        review: "Le commercial fixe la remise et les délais.",
      },
      {
        stage: "Proposer",
        title: "Décider de répondre à un appel d’offres",
        output:
          "L’agent relève les exigences, les critères de notation et la date limite, les compare à vos références et signale ce qui manque pour le mémoire technique.",
        review: "La direction décide de répondre, fixe le prix et dépose l’offre.",
      },
    ],
    guard:
      "Vos commerciaux choisissent les contacts, valident les messages et gardent la main sur les prix et les engagements.",
    setup:
      "CRM, catalogue, messagerie, agenda : nous relions les sources que vos commerciaux ouvrent chaque jour, selon les droits de chacun.",
    training:
      "Vos commerciaux s’exercent sur des situations de vente : dicter un compte rendu utile, corriger une fiche, personnaliser une relance.",
    sectors: ["commerce-distribution", "industrie", "immobilier"],
    faq: [
      {
        q: "Peut-il fonctionner avec notre CRM actuel ?",
        a: "Nous vérifions d’abord ce que votre CRM permet. Si la connexion est possible, l’agent lit les affaires et propose les mises à jour selon les droits de chaque utilisateur. Sinon, le projet peut commencer par les comptes rendus et les devis.",
      },
      {
        q: "L’agent peut-il prospecter à notre place ?",
        a: "Non. Il prépare les messages et écarte les personnes qui se sont opposées. Vos commerciaux choisissent à qui écrire, puis envoient. Pour un particulier, un appel commercial demande son accord préalable depuis le 11 août 2026.",
      },
      {
        q: "Comment éviter les relances génériques ?",
        a: "L’agent s’appuie sur l’historique et les questions restées ouvertes. Le commercial relit le message, choisit le moment et ajoute ce qu’il sait du client.",
      },
      {
        q: "Peut-on l’utiliser pour nos appels d’offres ?",
        a: "Oui. Il travaille à partir de vos réponses passées et de vos références approuvées. Une exigence sans réponse doit être signalée, et votre équipe vérifie tout le dossier avant le dépôt.",
      },
    ],
    cta: "Quelle étape du suivi commercial vous ralentit ?",
  },
  finance: {
    label: "Finance & comptabilité interne",
    focus: "Factures électroniques · Changements de RIB · Clôture · Relances",
    headline:
      "Des factures prêtes à contrôler. Des écarts plus faciles à comprendre.",
    description:
      "Agent IA finance sur mesure : extraction des pièces, rapprochements documentaires et préparation des relances. Votre équipe contrôle les écritures et décisions.",
    intro:
      "Votre agent IA finance rapproche les factures des commandes, explique les rejets, prépare la clôture et les relances. Althoce l’adapte aux contrôles de votre comptabilité interne, du bon à payer au règlement.",
    scenarios: [
      {
        stage: "Rapprocher",
        title: "Comprendre une facture rejetée ou en attente",
        output:
          "L’agent rapproche facture, commande et bon de réception, trouve la cause de l’écart et prépare la réponse au fournisseur.",
        review: "Vous acceptez, refusez ou ouvrez un litige.",
      },
      {
        stage: "Sécuriser",
        title: "Contrôler un changement de RIB",
        output:
          "L’agent compare le nouvel IBAN à la fiche et aux règlements passés, retrouve le contact déjà connu et prépare l’appel de vérification.",
        review: "Une personne appelle, puis valide ou refuse la modification.",
      },
      {
        stage: "Sécuriser",
        title: "Préparer la campagne de règlements",
        output:
          "L’agent prépare la liste, écarte les doublons, les litiges et les factures sans bon à payer, et signale les coordonnées modifiées récemment.",
        review: "La personne habilitée arbitre et signe dans l’outil bancaire.",
      },
      {
        stage: "Encaisser",
        title: "Relancer chaque client avec le bon dossier",
        output:
          "L’agent croise échéances, règlements, litiges et derniers échanges, puis prépare des relances adaptées à chaque situation.",
        review: "Vous choisissez qui relancer, et quand.",
      },
      {
        stage: "Clôturer",
        title: "Avancer la clôture mensuelle",
        output:
          "L’agent liste les réceptions sans facture, les comptes à justifier et les écarts du rapprochement bancaire, puis prépare les demandes aux responsables concernés.",
        review: "La comptabilité valide les écritures.",
      },
    ],
    guard:
      "Aucun paiement et aucune écriture définitive sans votre validation.",
    setup:
      "Logiciel comptable, commandes, plateforme de factures : nous relions les sources qui servent au contrôle, en commençant par la lecture seule.",
    training:
      "Votre équipe apprend à lire un écart, vérifier une source et reprendre un dossier incomplet.",
    sectors: ["finance", "industrie", "associations"],
    faq: [
      {
        q: "L’agent peut-il déclencher un paiement ?",
        a: "Non. Il prépare la liste et les contrôles. Les règlements sont signés par les personnes habilitées, dans votre outil bancaire.",
      },
      {
        q: "Remplace-t-il notre plateforme de facturation électronique ?",
        a: "Non. Les factures électroniques passent par une plateforme agréée. L’agent intervient ensuite : il rapproche les pièces, explique les rejets et prépare les réponses.",
      },
      {
        q: "Peut-il empêcher une fraude au RIB ?",
        a: "Il signale un changement et prépare la vérification, mais aucun outil ne remplace l’appel à un contact déjà connu. La décision reste humaine.",
      },
      {
        q: "Que se passe-t-il si une pièce manque ?",
        a: "Le dossier est signalé comme incomplet, avec la pièce attendue. L’agent ne complète pas une information comptable par supposition.",
      },
      {
        q: "Les factures sont-elles accessibles à toute l’entreprise ?",
        a: "Non. Les sources et droits sont définis selon les personnes qui utilisent l’agent. Les restrictions sont testées avec votre équipe avant le déploiement.",
      },
    ],
    cta: "Quel contrôle vous oblige encore à tout rechercher ?",
  },
  operations: {
    label: "Opérations & administration des ventes",
    focus: "Commandes · Accusés de réception · Retards · Litiges",
    headline:
      "Des commandes mieux préparées. Moins de dossiers bloqués.",
    description:
      "Agent IA opérations et ADV : préparer les commandes, repérer les pièces manquantes et transmettre les exceptions, avec vos outils et vos règles de validation.",
    intro:
      "Votre agent IA opérations lit les commandes reçues, contrôle les prix et le stock, prépare l’accusé de réception et suit les retards. Vos équipes tranchent les exceptions et confirment.",
    scenarios: [
      {
        stage: "Enregistrer",
        title: "Lire une commande reçue par mail ou en PDF",
        output:
          "L’agent reconnaît le client et ses références, contrôle le tarif, le stock et le conditionnement, puis prépare la commande en brouillon.",
        review: "L’ADV confirme les lignes signalées avant l’enregistrement.",
      },
      {
        stage: "Confirmer",
        title: "Préparer l’accusé de réception",
        output:
          "L’agent compare la commande au devis : prix, remise, franco de port, délai. Il rédige l’accusé avec les points à confirmer.",
        review: "L’ADV ou le commercial accorde la dérogation, ou non.",
      },
      {
        stage: "Suivre",
        title: "« Où en est ma commande ? »",
        output:
          "L’agent lit l’ERP, le stock et le suivi du transporteur, puis prépare la réponse avec la cause du retard et une solution possible.",
        review: "L’ADV choisit entre attendre, livrer en partie ou remplacer.",
      },
      {
        stage: "Suivre",
        title: "Traiter un litige de livraison",
        output:
          "L’agent réunit la commande, le bon signé, les réserves et les photos, puis prépare la demande d’avoir ou de retour.",
        review: "Le responsable décide de la suite.",
      },
      {
        stage: "Facturer",
        title: "Débloquer une facture rejetée",
        output:
          "L’agent remonte à la donnée en cause, comme un SIREN, une adresse ou une référence de commande, et propose la correction.",
        review: "Une personne valide avant la nouvelle émission.",
      },
      {
        stage: "Facturer",
        title: "Mettre les fiches clients à niveau",
        output:
          "L’agent repère les SIREN absents, les adresses incomplètes et les doublons, puis prépare les corrections par lot.",
        review: "Le responsable accepte ou corrige chaque lot.",
      },
    ],
    guard:
      "Prix, délais, création de clients, confirmation : ce qui engage l’entreprise attend votre accord.",
    setup:
      "Messagerie, tarifs, stock, ERP : nous relions les sources qui servent à vérifier une commande, selon leurs possibilités de connexion.",
    training:
      "L’équipe ADV apprend à contrôler une commande préparée, reprendre une anomalie et faire évoluer les consignes avec les retours du terrain.",
    sectors: ["commerce-distribution", "industrie", "associations"],
    faq: [
      {
        q: "L’agent modifie-t-il directement les commandes ?",
        a: "Il prépare un brouillon. Nous définissons avec vous ce qui peut être enregistré et ce qui attend une validation, en particulier les prix, les délais et les coordonnées.",
      },
      {
        q: "Peut-on garder notre ERP et nos fichiers ?",
        a: "Oui, si leurs possibilités d’accès le permettent. Un premier essai peut s’appuyer sur des exports et des documents sélectionnés.",
      },
      {
        q: "Et nos commandes reçues par EDI ?",
        a: "Elles continuent de passer par l’EDI. L’agent s’occupe de celles qui arrivent autrement, par mail, PDF ou tableur, et des écarts à expliquer.",
      },
      {
        q: "Que se passe-t-il si une connexion ne fonctionne plus ?",
        a: "Le traitement doit être signalé comme interrompu et pouvoir être repris. Les contrôles de doublons et le suivi des incidents sont prévus dans le projet.",
      },
    ],
    cta: "Quel dossier reste trop souvent en attente ?",
  },
  juridique: {
    label: "Juridique & contrats",
    focus: "Contrats reçus · Demandes internes · Avenants · Préavis",
    headline:
      "Des contrats plus rapides à préparer pour votre revue.",
    description:
      "Agent IA juridique pour les équipes d’entreprise : comparaison contractuelle, clauses et suivi des engagements, avec sources vérifiables et revue du juriste.",
    intro:
      "Votre agent IA juridique lit les contrats reçus avec votre grille, prépare les annotations, suit les préavis et trie les demandes des équipes. Vos juristes gardent l’analyse et la décision.",
    scenarios: [
      {
        stage: "Recevoir",
        title: "Trier les demandes des équipes",
        output:
          "« Tu peux regarder cet accord ? » L’agent précise la demande, réclame les informations manquantes et retrouve le bon modèle.",
        review: "Vos juristes valident la réponse ou reprennent le dossier.",
      },
      {
        stage: "Relire",
        title: "Relire un contrat avec votre grille",
        output:
          "L’agent signale les écarts avec votre modèle, cite chaque passage et prépare les annotations avec vos positions de repli.",
        review: "Le juriste choisit ce qu’il faut négocier.",
      },
      {
        stage: "Relire",
        title: "Examiner un lot de contrats",
        output:
          "Avant une cession ou un audit, l’agent monte un tableau clause par clause, avec le renvoi au passage d’origine.",
        review: "Le juriste vérifie et conclut.",
      },
      {
        stage: "Actualiser",
        title: "Préparer une campagne d’avenants",
        output:
          "Après un nouveau texte, l’agent retrouve les contrats sans clause adaptée, puis prépare la liste et les projets d’avenant.",
        review: "Le juriste fixe les priorités et le contenu.",
      },
      {
        stage: "Suivre",
        title: "Voir venir une reconduction tacite",
        output:
          "L’agent relève les échéances et les préavis des contrats et de leurs avenants, prépare les alertes et la lettre.",
        review: "Le juriste et le métier décident de reconduire, négocier ou dénoncer.",
      },
    ],
    guard:
      "L’analyse juridique, la position de négociation et les décisions contractuelles restent humaines.",
    setup:
      "Nous organisons l’accès aux contrats signés, aux avenants et à vos modèles de référence, selon les droits de chaque personne.",
    training:
      "Vos juristes s’exercent à vérifier les passages signalés et leurs sources. Les opérationnels apprennent à préparer une demande de revue complète.",
    sectors: ["droit", "industrie", "commerce-distribution"],
    faq: [
      {
        q: "L’agent garantit-il la validité d’un contrat ?",
        a: "Non. Il prépare la lecture et montre les passages utilisés. La validité et les conséquences du contrat nécessitent l’analyse d’un professionnel.",
      },
      {
        q: "Les brouillons de l’agent sont-ils des consultations confidentielles ?",
        a: "Non, pas par eux-mêmes. Le cadre applicable depuis le 1er janvier 2027 vise les consultations d’un juriste d’entreprise qui remplit les conditions prévues, puis leur classement dans un espace séparé. Il ne joue pas en matière pénale ou fiscale. Vos juristes décident de ce qui en relève.",
      },
      {
        q: "Comment gérer les contrats confidentiels ?",
        a: "Les accès sont limités aux sources et dossiers autorisés pour l’utilisateur. Les restrictions et la séparation des documents sensibles sont testées avant utilisation.",
      },
      {
        q: "Peut-on utiliser notre propre grille de revue ?",
        a: "Oui. Les clauses, points d’attention et circuits de validation sont définis à partir de vos modèles et pratiques internes.",
      },
    ],
    cta: "Quelle étape de la revue contractuelle pourrait être allégée ?",
  },
  marketing: {
    label: "Marketing & communication",
    focus: "Visibilité dans les IA · Contenus · Campagnes · Relecture",
    headline:
      "Du brief aux contenus, une préparation qui suit votre marque.",
    description:
      "Agent IA marketing sur mesure : briefs, déclinaisons éditoriales, analyse des campagnes et veille SEO, avec vos sources et votre circuit de validation.",
    intro:
      "Votre agent IA marketing prépare les contenus, le bilan des campagnes et le suivi de votre visibilité, dans Google comme dans les réponses des IA. Althoce le construit à partir de vos messages et de vos critères éditoriaux.",
    scenarios: [
      {
        stage: "Observer",
        title: "Savoir si les IA parlent de vous",
        output:
          "Chaque mois, l’agent pose les questions de vos acheteurs aux moteurs de réponse, relève qui est cité, avec quelles sources et quelles erreurs, puis propose les pages à corriger.",
        review: "Le responsable fixe les priorités. Les réponses varient : c’est un relevé, pas un classement.",
      },
      {
        stage: "Observer",
        title: "Comprendre une page qui décroche",
        output:
          "L’agent compare requêtes, impressions et clics, repère les informations périmées et les pages en double, puis prépare une mise à jour en brouillon.",
        review: "Le responsable valide la modification avant publication.",
      },
      {
        stage: "Créer",
        title: "Décliner un contenu déjà validé",
        output:
          "Un webinaire, une étude ou un cas client devient un article, une newsletter et des publications. L’agent liste chaque chiffre avec sa source.",
        review: "L’équipe réécrit, choisit l’angle et valide.",
      },
      {
        stage: "Relire",
        title: "Contrôler avant de diffuser",
        output:
          "L’agent passe en revue la charte, les promesses, les mentions, les liens et les images générées à signaler.",
        review: "Le responsable donne le bon à tirer.",
      },
      {
        stage: "Mesurer",
        title: "Préparer le point du lundi",
        output:
          "L’agent réunit les exports des régies, du site et de l’e-mailing, aligne les périodes, calcule le coût par contact et signale les suivis qui semblent cassés.",
        review: "Le responsable vérifie les calculs et décide du budget.",
      },
    ],
    guard:
      "Vous gardez les choix créatifs, les budgets et la validation de chaque publication.",
    setup:
      "Nous réunissons vos briefs, vos exemples de ton et vos données de campagne. Les connexions à vos outils suivent le premier usage retenu.",
    training:
      "L’équipe apprend à donner un brief précis, à vérifier les faits et les chiffres, et à repérer les contenus à signaler.",
    sectors: ["marketing-communication", "commerce-distribution", "associations"],
    faq: [
      {
        q: "Pouvez-vous garantir que les IA nous citeront ?",
        a: "Non. Les réponses varient d’une question et d’un moment à l’autre. Nous relevons ce que les IA disent de vous et nous améliorons les pages qui comptent, avec des contenus originaux, exacts et à jour.",
      },
      {
        q: "Comment conserver notre ton de marque ?",
        a: "Nous utilisons vos exemples validés, messages et formulations à éviter. L’équipe teste les propositions et les corrige pour affiner les consignes.",
      },
      {
        q: "Les contenus sont-ils publiés automatiquement ?",
        a: "L’agent peut se limiter aux brouillons. La publication suit le circuit que vous avez défini et validé.",
      },
      {
        q: "Faut-il signaler les contenus créés avec l’IA ?",
        a: "Cela dépend du contenu. Depuis le 2 août 2026, une image, un son ou une vidéo qui imite le réel et peut tromper doit être signalé. Nous ajoutons ce contrôle à votre circuit de relecture ; votre conseil juridique tranche les cas particuliers.",
      },
    ],
    cta: "Quelle préparation prend le pas sur votre travail créatif ?",
  },
  "service-client": {
    label: "Service client & support",
    focus: "Commandes · Retours · Réclamations · Base de connaissances",
    headline:
      "La bonne information pour répondre à chaque client.",
    description:
      "Agent IA service client : qualification des tickets, recherche dans les procédures et réponses préparées avec leurs sources, selon vos règles de traitement.",
    intro:
      "Votre agent IA de service client retrouve la commande, vérifie la procédure et prépare la réponse. Vos conseillers gardent les cas sensibles, les gestes commerciaux et la relation.",
    scenarios: [
      {
        stage: "Répondre",
        title: "« Où est ma commande ? »",
        output:
          "L’agent reconnaît le client, lit la commande et le suivi du transporteur, puis prépare la réponse. En cas d’anomalie, il prépare aussi la réclamation au transporteur.",
        review: "Le conseiller valide. Vous choisissez ensuite les réponses qui peuvent partir seules.",
      },
      {
        stage: "Résoudre",
        title: "Monter un dossier de retour ou de garantie",
        output:
          "L’agent vérifie la date d’achat, la garantie et l’historique, demande la photo qui manque et prépare le bon de retour.",
        review: "Le conseiller accepte, refuse ou propose un geste.",
      },
      {
        stage: "Résoudre",
        title: "Traiter une rétractation en ligne",
        output:
          "L’agent vérifie le délai, les exceptions et l’état de la commande, puis prépare le message et le remboursement.",
        review: "Une personne valide avant tout mouvement d’argent.",
      },
      {
        stage: "Résoudre",
        title: "Suivre une réclamation et son échéance",
        output:
          "L’agent rassemble le contrat et les échanges, rédige une réponse et rappelle le délai que vous vous êtes fixé.",
        review: "Le responsable décide de la position à tenir.",
      },
      {
        stage: "Transmettre",
        title: "Passer la main sans tout redemander",
        output:
          "L’agent résume les échanges, liste les essais déjà faits et joint les captures pour la personne qui reprend le dossier.",
        review: "Le conseiller confirme le destinataire et les informations partagées.",
      },
      {
        stage: "Améliorer",
        title: "Écrire la réponse qui manque",
        output:
          "L’agent regroupe les questions restées sans réponse dans votre base et rédige un projet d’article.",
        review: "Le responsable corrige et publie.",
      },
    ],
    guard:
      "Les remboursements, gestes commerciaux et engagements suivent vos règles d’autorisation.",
    setup:
      "Messagerie, commandes, suivi des livraisons, procédures : nous relions ce qu’un conseiller ouvre aujourd’hui pour répondre.",
    training:
      "Les conseillers apprennent à vérifier la réponse, reprendre un cas sensible et signaler une procédure manquante ou dépassée.",
    sectors: ["commerce-distribution", "immobilier", "assurance-patrimoine"],
    faq: [
      {
        q: "Faut-il installer un chatbot visible par les clients ?",
        a: "Non. L’agent peut rester réservé aux conseillers pour préparer leurs recherches et leurs réponses. Votre équipe conserve alors tout le contact client.",
      },
      {
        q: "Un client doit-il savoir qu’il échange avec une IA ?",
        a: "Oui, si l’IA échange directement avec lui : elle s’annonce dès le premier message, et nous prévoyons un passage vers une personne. Si l’agent prépare seulement les réponses, c’est votre conseiller qui répond.",
      },
      {
        q: "Que fait l’agent s’il ne trouve pas la réponse ?",
        a: "Il signale les informations manquantes et transmet le cas à un conseiller. Cette situation fait partie des essais avant utilisation.",
      },
      {
        q: "Comment maintenir les réponses à jour ?",
        a: "Un responsable est identifié pour les procédures de référence. Les retours des conseillers servent à corriger les documents et les consignes de l’agent.",
      },
    ],
    cta: "Quelles demandes font perdre du temps à vos conseillers ?",
  },
  telephonique: {
    label: "Accueil téléphonique",
    focus: "Rendez-vous · Messages · Urgences · Suivi des demandes",
    headline:
      "Chaque appel trouve une suite, même quand l’équipe est occupée.",
    description:
      "Agent IA téléphonique sur mesure : accueil, recueil du motif, rendez-vous et transmission, avec scénario de reprise humaine et règles adaptées à votre activité.",
    intro:
      "Votre agent IA téléphonique répond quand votre équipe ne peut pas décrocher. Il s’annonce, comprend la demande, prépare le rendez-vous ou le message et transfère ce qui doit l’être.",
    scenarios: [
      {
        stage: "Accueillir",
        title: "Décrocher quand tout le monde est pris",
        output:
          "Midi, soir, heure de pointe : l’agent prend l’appel après quelques sonneries, s’annonce et comprend la demande, sans faire taper de touche.",
        review: "Vous fixez les horaires, l’accueil et les sujets autorisés.",
      },
      {
        stage: "Planifier",
        title: "Prendre, déplacer ou annuler un rendez-vous",
        output:
          "L’agent lit l’agenda et vos règles de durée ou de secteur, propose un créneau et prépare le message de confirmation.",
        review: "L’équipe reprend les exceptions et les conflits.",
      },
      {
        stage: "Répondre",
        title: "« Où en est mon dossier ? »",
        output:
          "L’agent vérifie qui appelle, lit l’avancement dans votre logiciel et donne l’information que vous avez autorisée.",
        review: "Toute autre question passe à une personne.",
      },
      {
        stage: "Transmettre",
        title: "Reconnaître une urgence",
        output:
          "Une fuite, une panne bloquante : selon vos critères, l’agent transfère l’appel à la personne d’astreinte, avec un résumé.",
        review: "Un message et un rappel sont prévus si personne ne répond.",
      },
      {
        stage: "Transmettre",
        title: "Préparer un rappel utile",
        output:
          "Nom épelé, numéro, motif, dossier retrouvé : l’agent crée la fiche et l’attribue à la bonne personne.",
        review: "La personne rappelle, dossier en main.",
      },
    ],
    guard:
      "L’appelant sait qu’il parle à une IA et peut être orienté vers une personne.",
    setup:
      "Nous vérifions votre téléphonie et votre agenda, puis nous testons les transferts, les créneaux et les solutions de rappel avec votre équipe.",
    training:
      "L’équipe teste les formulations, les noms mal compris et les demandes inhabituelles pour savoir reprendre la conversation au bon moment.",
    sectors: ["droit", "medical", "immobilier"],
    faq: [
      {
        q: "L’appelant sait-il qu’il parle à une IA ?",
        a: "Oui. L’agent s’annonce au début de l’appel, comme le règlement européen sur l’IA le demande depuis le 2 août 2026. Le scénario prévoit aussi une reprise par une personne.",
      },
      {
        q: "Faut-il enregistrer les appels ?",
        a: "Pas nécessairement : une fiche d’appel suffit souvent. Si un enregistrement ou une transcription est envisagé, sa finalité, l’information des appelants, les accès et la conservation sont définis avant le déploiement.",
      },
      {
        q: "L’agent peut-il rappeler nos clients ?",
        a: "Oui, pour un dossier en cours : confirmer un rendez-vous ou demander une pièce, par exemple, avec un numéro adapté aux appels automatisés. Nous ne proposons pas de démarchage automatique de particuliers.",
      },
      {
        q: "Peut-on l’utiliser dans un cabinet médical ?",
        a: "Un usage administratif doit être étudié avec la structure, notamment sur les données et l’hébergement. L’agent ne réalise ni triage clinique, ni diagnostic, ni gestion autonome des urgences.",
      },
    ],
    cta: "Que deviennent les appels que votre équipe ne peut pas prendre ?",
  },
  rh: {
    label: "Ressources humaines",
    focus: "Questions des salariés · Entretiens · Embauches · Paie",
    headline:
      "Moins de demandes répétitives. Plus de temps pour vos équipes.",
    description:
      "Agent IA RH sur mesure : procédures internes, préparation des arrivées et organisation documentaire, avec accès par rôle et décisions humaines.",
    intro:
      "Votre agent IA RH répond aux questions de procédure, suit les entretiens à mener, prépare les embauches et les éléments de paie. Les décisions sur les personnes restent les vôtres.",
    scenarios: [
      {
        stage: "Accueillir",
        title: "Préparer une embauche, de l’accord au premier mois",
        output:
          "Contrat à partir de votre modèle, pièces manquantes, déclaration préalable, matériel, accès, fin de période d’essai : l’agent prépare la liste de chacun.",
        review: "Chaque responsable confirme sa part, les RH valident le contrat.",
      },
      {
        stage: "Répondre",
        title: "Répondre aux questions des salariés",
        output:
          "Congés, mutuelle, télétravail : l’agent répond avec le passage de l’accord ou de la note qui s’applique et ouvre une demande pour les cas individuels.",
        review: "Les RH reprennent chaque situation personnelle.",
      },
      {
        stage: "Suivre",
        title: "Tenir le calendrier des entretiens",
        output:
          "L’agent repère qui doit être reçu, propose des créneaux, réunit les formations suivies et prépare la trame.",
        review: "Le manager mène l’entretien, les RH confirment la liste.",
      },
      {
        stage: "Suivre",
        title: "Préparer les éléments de paie",
        output:
          "Absences, primes, arrêts : l’agent réunit les variables du mois et signale les écarts avec le mois précédent.",
        review: "La personne chargée de la paie contrôle avant l’envoi.",
      },
      {
        stage: "Recruter",
        title: "Alléger l’administratif du recrutement",
        output:
          "L’agent prépare l’annonce, les créneaux, les réponses aux candidats et le dossier d’entretien, sans trier ni noter personne.",
        review: "Vos recruteurs évaluent et décident.",
      },
    ],
    guard:
      "Aucun tri, aucune note, aucun classement de personnes. Le recrutement et l’évaluation restent humains.",
    setup:
      "Nous partons de vos procédures à jour et de votre logiciel RH. Les informations générales restent séparées des dossiers individuels.",
    training:
      "Les RH et managers apprennent à vérifier une source, reprendre une situation personnelle et mettre à jour les réponses de procédure.",
    sectors: ["industrie", "associations", "marketing-communication"],
    faq: [
      {
        q: "L’agent peut-il classer les candidats ?",
        a: "Non. Il prépare l’annonce, les rendez-vous et les dossiers. Il ne sélectionne pas, ne note pas et ne décide pas : ces usages sont classés à haut risque par le règlement européen sur l’IA.",
      },
      {
        q: "Un salarié peut-il voir les données de ses collègues ?",
        a: "Les réponses générales s’appuient sur des procédures, pas sur les dossiers individuels. Les droits sont définis selon les rôles et testés avant utilisation.",
      },
      {
        q: "Faut-il en parler au CSE ?",
        a: "Dans une entreprise d’au moins cinquante salariés, l’introduction de nouvelles technologies fait partie des sujets sur lesquels le CSE est informé et consulté. Nous préparons avec vous la présentation de l’agent, de ses données et de ses limites.",
      },
      {
        q: "Qui met les réponses à jour ?",
        a: "Un responsable RH maintient les documents de référence. Lorsqu’une procédure change, sa version est actualisée pour que l’agent utilise la bonne information.",
      },
    ],
    cta: "Quelles demandes reviennent chaque semaine aux RH ?",
  },
  achats: {
    label: "Achats & fournisseurs",
    focus: "Devis · Hausses de prix · Attestations · Retards",
    headline:
      "Des devis comparables avant de négocier.",
    description:
      "Agent IA achats sur mesure : normalisation des devis, comparaison des conditions et préparation des dossiers fournisseurs, sans déléguer la décision d’achat.",
    intro:
      "Votre agent IA achats met les devis sur la même base, prépare la réponse à une hausse de prix, suit les attestations et relance les livraisons en retard. Vos acheteurs négocient et choisissent.",
    scenarios: [
      {
        stage: "Demander",
        title: "Passer d’un besoin à une demande d’achat",
        output:
          "Un besoin décrit en quelques mots suffit : l’agent retrouve l’article, le fournisseur référencé, le contrat et le budget, puis prépare la demande.",
        review: "L’acheteur valide le besoin et le circuit.",
      },
      {
        stage: "Comparer",
        title: "Comparer des devis qui ne se ressemblent pas",
        output:
          "Unités, port, options, délais, conditions de paiement : l’agent met les offres sur la même base et prépare les questions aux fournisseurs.",
        review: "L’acheteur vérifie les points non comparables et choisit.",
      },
      {
        stage: "Négocier",
        title: "Répondre à une hausse de prix",
        output:
          "L’agent reprend le contrat, la clause de révision, les indices et les volumes achetés, puis prépare une note de négociation.",
        review: "L’acheteur fixe sa position et négocie.",
      },
      {
        stage: "Suivre",
        title: "Garder les attestations à jour",
        output:
          "L’agent suit les échéances de chaque fournisseur et sous-traitant, prépare les demandes et signale une pièce périmée avant le règlement.",
        review: "Une personne vérifie la pièce et décide de la suite.",
      },
      {
        stage: "Suivre",
        title: "Relancer les livraisons en retard",
        output:
          "L’agent compare les dates confirmées aux dates demandées, prépare les relances et le message au service qui attend.",
        review: "L’acheteur décide d’attendre ou de changer de source.",
      },
    ],
    guard:
      "Le choix du fournisseur, la négociation et les engagements d’achat restent entre vos mains.",
    setup:
      "Nous partons de vos devis, de vos contrats et de vos dossiers fournisseurs pour construire les grilles utiles à vos décisions.",
    training:
      "Les acheteurs apprennent à vérifier les unités, repérer les exclusions et distinguer une différence réelle d’une information manquante.",
    sectors: ["industrie", "commerce-distribution", "medical"],
    faq: [
      {
        q: "L’agent choisit-il le fournisseur ?",
        a: "Non. Il présente les différences, exclusions et informations manquantes. La décision tient compte de vos critères, de la qualité et de votre connaissance du fournisseur.",
      },
      {
        q: "Garantit-il que nos fournisseurs sont en règle ?",
        a: "Non. Il suit les pièces, leurs dates et les relances. Votre entreprise reste responsable des vérifications et de la décision.",
      },
      {
        q: "Comment traiter un devis incomplet ?",
        a: "Les champs absents restent signalés et l’agent prépare les questions à poser. Il ne remplace pas un prix ou un délai manquant par une estimation non demandée.",
      },
      {
        q: "Peut-on utiliser nos propres critères de comparaison ?",
        a: "Oui. Les unités, critères, tolérances et conditions sont définis avec les acheteurs pour chaque type d’achat.",
      },
    ],
    cta: "Combien de temps passez-vous à rendre les devis comparables ?",
  },
};
