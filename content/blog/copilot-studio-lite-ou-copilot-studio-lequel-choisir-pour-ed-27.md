---
title: "Agent Builder, ex-Copilot Studio Lite, ou Copilot Studio ?"
description: "Copilot Studio Lite, devenu Agent Builder, ou Copilot Studio : ce que permet chaque outil, quand passer de l'un à l'autre et comment partager un agent prudemment."
slug: "copilot-studio-lite-ou-copilot-studio-lequel-choisir-pour-ed-27"
category: "Guide"
author: "Althoce"
publishedAt: "2026-11-30T07:07:25.622+01:00"
updatedAt: "2026-11-30T07:07:25.622+01:00"
readingTime: 10
keywords:
  - "copilot studio lite"
  - "agent builder microsoft 365 copilot"
  - "copilot studio lite vs copilot studio"
  - "créer un agent microsoft 365 copilot"
  - "partager un agent copilot"
image: "/blog/covers/copilot-studio-lite-ou-copilot-studio-lequel-choisir-pour-ed-27-cover.png"
imageAlt: "Illustration d'une responsable qui choisit entre une boîte à outils simple, image d'Agent Builder (ex-Copilot Studio Lite), et un atelier modulaire relié à d'autres systèmes, image de Copilot Studio."
canonicalUrl: "https://althoce.com/blog/copilot-studio-lite-ou-copilot-studio-lequel-choisir-pour-ed-27/"
published: true
---

Agent Builder, que Microsoft a appelé Copilot Studio Lite en 2025, et Copilot Studio ne répondent pas au même besoin. Si ton agent doit seulement suivre des instructions et puiser dans des documents internes, commence par l'outil léger, que [Microsoft Learn appelle aujourd'hui Agent Builder](https://learn.microsoft.com/fr-fr/plugins/copilot-studio-experience). Dès qu'il doit agir dans d'autres logiciels, suivre un circuit d'approbation ou parler à des clients externes, évalue Copilot Studio.

*Informations consultées le 30 novembre 2026 sur les pages officielles de Microsoft (Microsoft Learn et blog Microsoft Copilot).*

## Copilot Studio Lite ou Agent Builder : de quel outil parle-t-on ?

Le nom de l'outil a changé. Dans son billet du 15 octobre 2025, Microsoft présentait [« Copilot Studio lite (formerly called the Microsoft 365 agent builder) »](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/whats-new-in-copilot-studio-september-2025/), autrement dit Copilot Studio Lite, anciennement agent builder.

Au moment où nous écrivons, les pages Microsoft Learn en français n'emploient plus ce nom. La page de comparaison s'intitule [« Choisissez entre Agent Builder et Copilot Studio pour créer votre agent »](https://learn.microsoft.com/fr-fr/plugins/copilot-studio-experience), mise à jour le 17 novembre 2026. Les pages sur [la création](https://learn.microsoft.com/fr-fr/plugins/agent-builder-build-agents) et [le partage](https://learn.microsoft.com/fr-fr/plugins/agent-builder-share-manage-agents) parlent elles aussi uniquement d'Agent Builder.

Ce que nous ne savons pas avec certitude : la date exacte et la portée officielle du retour au nom Agent Builder. Nous ne l'avons pas lu sur une page Microsoft. Retiens simplement ceci : Copilot Studio Lite et Agent Builder désignent le même outil de création d'agents intégré à Microsoft 365 Copilot. Dans la suite, nous écrivons Agent Builder, le nom utilisé par la documentation actuelle.

## Ce que permet Agent Builder

Imagine une fiche de poste très précise que tu donnerais à un nouvel assistant : « voici ton rôle, voici les classeurs à consulter, voici comment répondre ». Agent Builder fabrique exactement ce type d'agent. Microsoft parle d'agent « déclaratif » : on déclare des consignes et des sources, sans programmer.

Selon la page Learn [« Créer des agents dans Agent Builder »](https://learn.microsoft.com/fr-fr/plugins/agent-builder-build-agents) :

- tu pars de « Nouvel agent » dans Microsoft 365 Copilot ;
- tu décris l'agent en langage naturel (méthode recommandée), tu le configures à la main dans l'onglet Configurer, ou tu pars d'un modèle ;
- tu le testes dans l'onglet Essayer ;
- les instructions peuvent atteindre 8 000 caractères, la description 1 000, le nom 30 ;
- les sources de connaissance possibles sont des sites web publics, des éléments SharePoint, ton contenu professionnel (conversations Teams, e-mails Outlook), des fichiers chargés et des connecteurs Copilot, selon la licence de l'utilisateur ;
- l'agent peut utiliser l'interpréteur de code et le générateur d'images, avec trois modes de réponse : Automatique, Réponse rapide, Voyez plus loin.

La limite essentielle : Agent Builder [ne permet pas de créer des actions qui intègrent des services externes](https://learn.microsoft.com/fr-fr/plugins/agent-builder-build-agents). Pour ajouter des actions, des connecteurs ou des flux de travail low-code (des enchaînements assemblés avec peu de programmation), Microsoft indique qu'il faut copier l'agent dans Copilot Studio. Concrètement, sans action externe, ton agent ne peut pas écrire dans ton logiciel métier.

## Ce que permet Copilot Studio

Si Agent Builder est une fiche de poste, Copilot Studio est un atelier complet. Microsoft le recommande [quand tu as besoin de flux de travail, d'intégrations, de publication ou de gestion du cycle de vie](https://learn.microsoft.com/fr-fr/plugins/copilot-studio-experience).

Un flux de travail, c'est un enchaînement d'étapes : la demande arrive, un responsable approuve, une fiche est créée dans un outil. Un connecteur, c'est le câble qui relie l'agent à un autre logiciel. La gestion du cycle de vie [comprend notamment des environnements structurés de développement, de test et de production, ainsi que des fonctions de déploiement et d'analyse](https://learn.microsoft.com/fr-fr/plugins/copilot-studio-experience). Image simple : une cuisine d'essai séparée de la salle où l'on sert les clients.

Un point technique à connaître : dans Copilot Studio, les fonctionnalités, les canaux et la facturation varient selon le « harnais » choisi, c'est-à-dire le cadre dans lequel l'agent fonctionne. Microsoft [conseille de vérifier le harnais avant de considérer une fonctionnalité comme disponible](https://learn.microsoft.com/fr-fr/plugins/copilot-studio-experience).

| Critère ([d'après Microsoft Learn](https://learn.microsoft.com/fr-fr/plugins/copilot-studio-experience)) | Agent Builder | Copilot Studio |
|---|---|---|
| Création | Configuration guidée en langage naturel, sans code | Logique, outils et flux de travail selon le harnais |
| Actions externes | Non | Oui, via outils et connecteurs |
| Public | Utilisateurs de l'organisation | Utilisateurs internes ou externes, selon les canaux |
| Gouvernance | Contrôles des agents Microsoft 365 et droits des sources | Contrôles Power Platform (environnements, connecteurs) en plus des contrôles Microsoft 365 |
| Exemples cités | Accueil des nouveaux arrivants, information projet | Demandes informatiques avec approbations, assistance client avec escalade |

## Tableau de décision : besoin de l'équipe, outil à choisir

Microsoft insiste sur un point : on choisit selon les fonctionnalités et le mode de fonctionnement, [« et non pas uniquement de la taille de l'audience »](https://learn.microsoft.com/fr-fr/plugins/copilot-studio-experience). Avoir des utilisateurs dans plusieurs services ne suffit pas à justifier Copilot Studio. Nous avons construit ce tableau à partir des questions et du comparatif de Learn.

| Besoin de l'équipe | Outil à évaluer en premier | Ce qu'il faut vérifier |
|---|---|---|
| Répondre à des questions à partir de procédures internes | Agent Builder | Droits SharePoint des futurs utilisateurs |
| Accueillir les nouveaux arrivants | Agent Builder | Documents à jour, aucun fichier personnel chargé |
| Résumer l'état d'un projet à partir de ses documents | Agent Builder | Accès de chacun au site du projet |
| Créer ou modifier une donnée dans un autre logiciel | Copilot Studio | Connecteurs autorisés par l'administrateur |
| Faire valider une demande par un responsable | Copilot Studio | Circuit d'approbation et personne qui valide |
| Séparer test et production | Copilot Studio | Environnements prévus |
| Répondre à des clients sur un site externe | Copilot Studio | Harnais et canal disponibles |
| Beaucoup d'utilisateurs, mais seulement des questions-réponses | Agent Builder | Mode de partage et licences |

Exemple hypothétique : un cabinet d'expertise comptable veut un agent qui répond aux collaborateurs sur ses procédures internes de clôture, rangées dans un site SharePoint. Données utilisées : les procédures internes uniquement. Travail préparé : une réponse avec renvoi au document source. Contrôle : le collaborateur ouvre la procédure citée. Validation : le responsable qualité du cabinet. Agent Builder suffit ici. Si le même cabinet voulait que l'agent crée une tâche dans son outil de production, il faudrait évaluer Copilot Studio.

## Quand passer d'Agent Builder à Copilot Studio

Le passage se fait par copie. Selon Learn, [la copie crée un instantané distinct, et non une mise à niveau synchronisée](https://learn.microsoft.com/fr-fr/plugins/copilot-studio-experience). Concrètement, tu obtiens deux agents : modifier l'un ne modifie pas l'autre. Certaines sources et fonctionnalités ne sont pas copiées ou doivent être reconfigurées, et l'agent copié doit être testé avant publication. La liste précise des éléments concernés figure sur une page Microsoft que nous n'avons pas lue : consulte-la avant de lancer la copie.

Sur les licences, retiens deux principes posés par Microsoft. Les droits du créateur se vérifient [séparément de l'accès des utilisateurs finaux](https://learn.microsoft.com/fr-fr/plugins/copilot-studio-experience). Et les licences nécessaires dépendent des fonctionnalités, des utilisateurs visés, du canal, de la facturation et du harnais. Nous ne détaillons pas les offres ici : vérifie-les avec ton administrateur Microsoft 365.

Notre conseil de méthode : commence petit dans Agent Builder, observe les questions réelles de l'équipe, puis bascule vers Copilot Studio seulement quand un besoin d'action ou d'approbation apparaît clairement. Si ce besoin dépasse ce que les outils standards couvrent, un [agent IA sur mesure](/services/agents-ia/) peut se discuter.

## Partage et gouvernance : qui voit ton agent ?

Selon la page [« Partager et gérer des agents intégrés à Agent Builder »](https://learn.microsoft.com/fr-fr/plugins/agent-builder-share-manage-agents) :

- un nouvel agent est privé : seul son créateur le voit ;
- deux rôles existent : « Peut modifier » (propriétaire) et « Peut converser » (utilisateur) ; un groupe ne peut pas être propriétaire ;
- partager avec toute l'organisation et publier au catalogue de l'organisation sont deux démarches distinctes ; le catalogue exige l'approbation d'un administrateur ;
- le partage ne permet pas d'utiliser l'agent sur d'autres canaux : cela relève de Copilot Studio ;
- les utilisateurs ont besoin du type de licence Microsoft 365 Copilot adapté aux fonctionnalités de l'agent ;
- la suppression d'un agent est définitive.

Côté administrateur, [trois réglages existent](https://learn.microsoft.com/fr-fr/plugins/agent-builder-share-manage-agents) : l'accès aux agents, le partage avec toute l'organisation (autorisé à tous par défaut) et la publication au catalogue. Attention à deux pièges : couper le partage avec l'organisation n'empêche pas le partage direct avec des personnes précises, et un changement de stratégie ne retire pas les accès déjà donnés.

## Confidentialité : sources, droits d'accès et données à ne pas saisir

### Les droits existants s'appliquent

Créer un agent ne donne aucun droit supplémentaire sur les données. Pour SharePoint et OneDrive, [les droits sur les fichiers et les étiquettes de confidentialité s'appliquent](https://learn.microsoft.com/fr-fr/plugins/agent-builder-share-manage-agents) : si un collègue n'a pas accès à un document, l'agent ne s'en sert pas pour lui répondre. Microsoft recommande de [s'appuyer sur les modèles d'autorisation, par exemple dans SharePoint](https://learn.microsoft.com/fr-fr/copilot/plan/microsoft-365-copilot-privacy). Si tes droits SharePoint sont trop larges, l'agent ne les corrigera pas.

### Les fichiers chargés changent la donne

Un fichier chargé depuis ton poste devient une connaissance incorporée à l'agent. Toute personne qui a accès à l'agent [peut obtenir des réponses tirées de ce fichier](https://learn.microsoft.com/fr-fr/plugins/agent-builder-share-manage-agents), sous réserve de ses étiquettes de confidentialité. Image simple : c'est comme photocopier un document et le poser dans une salle de réunion ouverte.

### Réglages de données côté Microsoft

Selon la page Learn [« Données, confidentialité et sécurité pour Microsoft Copilot »](https://learn.microsoft.com/fr-fr/copilot/plan/microsoft-365-copilot-privacy), mise à jour le 5 novembre 2026 :

- les requêtes, réponses et données lues via Microsoft Graph ne servent pas à entraîner les grands modèles de base ;
- l'administrateur choisit d'activer ou non les modèles tiers (Anthropic, OpenAI), et les modèles d'Anthropic sont actuellement exclus de la limite des données de l'UE (Microsoft précise « actuellement ») ;
- l'historique est chiffré et géré par les administrateurs avec Microsoft Purview, y compris les règles de conservation ;
- les réponses générées ne sont « pas garanties à 100 % » et doivent être relues.

### L'angle des professions réglementées

Avocats, notaires, experts-comptables : avant tout usage, vérifie auprès de ton ordre ou dans ta réglementation professionnelle les obligations de confidentialité qui s'appliquent à toi. Nous ne les avons pas analysées pour ces outils, et aucun réglage technique ne garantit à lui seul leur respect. Conseil de méthode : ne charge dans un agent partagé ni dossier client, ni pièce de procédure, ni donnée patrimoniale nominative. Préfère des sources SharePoint aux droits maîtrisés, garde une relecture humaine et fais valider le dispositif par ton référent Microsoft 365. Pour aller plus loin par métier, voir nos pages [droit](/secteurs/droit/) et [finance](/secteurs/finance/).

## Liste de contrôle avant de partager un agent

Ces points reprennent la page Learn [sur le partage et la gestion des agents](https://learn.microsoft.com/fr-fr/plugins/agent-builder-share-manage-agents).

1. Relis chaque fichier chargé : toute personne qui a accès à l'agent peut obtenir des réponses tirées de son contenu, sous réserve des étiquettes de confidentialité.
2. Vérifie les droits SharePoint des personnes visées.
3. Attribue les rôles « Peut converser » ou « Peut modifier » ; aucun groupe ne peut être propriétaire.
4. Choisis entre partage direct, partage avec l'organisation et catalogue (approbation d'un administrateur).
5. Remplace les URL d'exemple du site web du créateur, de la déclaration de confidentialité et des conditions d'utilisation, dans « À propos de cet agent ».
6. Vérifie que les utilisateurs ont la licence adaptée.
7. Après une mise à jour touchant des sources SharePoint, partage l'agent de nouveau.
8. Prévois la sortie : retirer quelqu'un de l'agent ne retire pas son accès aux fichiers déjà partagés.

## Ce qu'apporte une approche sur mesure

Choisir l'outil n'est qu'une étape. Un agent utile part d'une tâche précise, de données délimitées, d'une source que l'on peut contrôler et d'une personne qui valide. C'est notre positionnement chez Althoce : former les équipes, encadrer les usages, intégrer des solutions sur mesure et organiser leur suivi, pour les professions réglementées et les entreprises à fortes exigences.

Quand tu veux passer à la pratique, tu peux [apprendre à concevoir et partager un agent dans Microsoft 365 Copilot](/services/formation-ia/copilot/) avec ton équipe. Pour d'autres outils, consulte l'ensemble de nos [formations à l'IA](/services/formation-ia/).

## Questions fréquentes

### Copilot Studio Lite et Agent Builder, est-ce le même outil ?

Oui. Microsoft a employé le nom Copilot Studio lite en 2025 pour l'outil anciennement appelé agent builder. Les pages Learn consultées le 30 novembre 2026 l'appellent Agent Builder.

### Mes collègues verront-ils des documents auxquels ils n'ont pas accès ?

Pas via SharePoint ou OneDrive : leurs droits et les étiquettes de confidentialité s'appliquent. En revanche, toute personne qui a accès à l'agent peut obtenir des réponses tirées des fichiers que tu y charges, sous réserve de leurs étiquettes de confidentialité.

### Puis-je passer d'Agent Builder à Copilot Studio sans tout refaire ?

Tu peux copier l'agent. La copie est indépendante, certaines sources ou fonctionnalités doivent être reconfigurées, et il faut la tester avant publication.

### Faut-il Copilot Studio parce que plusieurs services utiliseront l'agent ?

Non. Microsoft précise qu'avoir des utilisateurs dans plusieurs services n'impose pas à lui seul Copilot Studio. Le choix dépend des fonctionnalités et du mode de fonctionnement requis : canal externe, actions vers des services externes, flux de travail, environnements séparés.

### L'administrateur peut-il bloquer le partage ?

Il peut limiter l'accès aux agents, le partage avec l'organisation et la publication au catalogue. Mais désactiver le partage avec l'organisation n'empêche pas le partage direct avec des personnes précises, et les accès déjà donnés ne sont pas retirés automatiquement.

## Conclusion

Agent Builder, anciennement appelé Copilot Studio Lite, convient aux agents qui répondent à partir d'instructions et de documents. Copilot Studio devient pertinent dès qu'il faut agir dans d'autres logiciels, faire approuver ou ouvrir un canal externe. Dans les deux cas, la qualité des droits d'accès et la relecture humaine comptent plus que l'outil. Pour en parler avec nous : [nous contacter](/contact/).
