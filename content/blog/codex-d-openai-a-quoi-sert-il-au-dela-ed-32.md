---
title: "OpenAI Codex : à quoi sert-il vraiment au-delà du code ?"
description: "OpenAI Codex apparaît dans ChatGPT : ce qu'il fait vraiment, ce qu'une équipe non développeuse peut en attendre, les réglages de données et qui doit valider."
slug: "codex-d-openai-a-quoi-sert-il-au-dela-ed-32"
category: "Guide"
author: "Althoce"
publishedAt: "2026-12-18T07:07:42.998+01:00"
updatedAt: "2026-12-18T07:07:42.998+01:00"
readingTime: 11
keywords:
  - "openai codex"
  - "codex chatgpt"
  - "codex au-delà du code"
  - "codex confidentialité données"
  - "codex équipe non développeuse"
  - "codex chatgpt business"
image: "/blog/covers/codex-d-openai-a-quoi-sert-il-au-dela-ed-32-cover.png"
imageAlt: "Illustration d'OpenAI Codex vu comme un atelier clôturé dans un dossier bleu : l'outil prépare des documents, une professionnelle valide chaque sortie et un administrateur garde les clés d'accès."
canonicalUrl: "https://althoce.com/blog/codex-d-openai-a-quoi-sert-il-au-dela-ed-32/"
published: true
---

OpenAI Codex est d'abord un agent de programmation : OpenAI le présente comme un outil qui aide à écrire, relire et livrer du code. Dans un [communiqué du 2 juin 2026](https://openai.com/index/codex-for-every-role-tool-workflow/), OpenAI présente aussi des usages hors code (documents, tableaux de bord, pages internes), dont la disponibilité dépend de l'offre, de l'espace de travail et de la région. Pour une équipe non développeuse, Codex peut préparer des brouillons sous contrôle, sans jamais remplacer la relecture ni la décision du professionnel.

*Informations tirées des pages officielles d'OpenAI citées ci-dessous. Ces pages peuvent évoluer : relis-les avant toute décision.*

## Ce qu'est OpenAI Codex, selon les pages d'OpenAI

La [page produit d'OpenAI](https://openai.com/codex/) présente Codex comme un « AI Coding Partner », un partenaire de programmation. Ses arguments parlent d'ingénierie logicielle : trouver des bugs difficiles, refondre du code complexe, créer de nouvelles fonctionnalités, relire automatiquement les « pull requests ». Une pull request, c'est une demande de modification du code soumise à relecture avant d'être acceptée, un peu comme un avenant qu'on fait relire avant signature.

Toujours selon cette page, Codex peut :

- faire travailler plusieurs agents en parallèle (plusieurs assistants qui avancent chacun sur une tâche) ;
- utiliser des outils d'ordinateur et de navigateur pour vérifier son travail ;
- continuer une tâche dans le cloud quand ton ordinateur est fermé ;
- se relier à d'autres outils grâce à des plugins.

On y accède depuis ChatGPT, depuis un éditeur de code, depuis le terminal (la fenêtre de commandes texte des développeurs) ou depuis le web, avec le même compte ChatGPT. L'[aide officielle d'OpenAI](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) résume : « Codex helps you write, review, and ship code ». Dans l'application ChatGPT pour ordinateur, Codex se sélectionne et dispose de son propre onglet et de son propre historique.

Une image simple : ChatGPT, c'est une conversation avec un conseiller. Codex, c'est un collaborateur à qui tu confies un dossier de travail et qui agit dedans, dans les limites que tu lui fixes.

## Comment Codex s'utilise avec ton offre ChatGPT

Si Codex apparaît dans ton ChatGPT, c'est normal. D'après l'[aide OpenAI](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), Codex est inclus dans toutes les offres ChatGPT, y compris Free et Go, avec des limites d'usage qui varient selon l'offre. Codex Cloud (les tâches exécutées sur les serveurs d'OpenAI) est réservé aux comptes éligibles Plus, Pro, Business, Enterprise, Healthcare et Education, selon le déploiement et les réglages de l'espace. Il n'est pas inclus dans Free ni Go.

Trois points à comprendre avant de laisser ton équipe s'en servir :

1. **Le quota n'est pas un nombre fixe.** Il dépend du modèle, du niveau de raisonnement, de la vitesse, des outils utilisés, du contexte et du lieu d'exécution. Une longue tâche consomme plus qu'une question courte ([source](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)).
2. **L'enveloppe peut être partagée.** Sur Pro, sur les sièges Standard et Premium des espaces Business éligibles en libre-service et sur les comptes Plus à usage partagé, ChatGPT et Codex puisent dans la même enveloppe. Un usage intensif de Codex peut donc réduire ce qui reste pour les conversations qui utilisent un raisonnement avancé ou génèrent des images. Selon l'aide OpenAI, une réponse texte en mode Instant ne consomme pas l'enveloppe et reste possible une fois la limite atteinte ([source](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)).
3. **Aucune garantie de réussite.** À la question « Codex garantit-il le succès d'une tâche ? », l'aide OpenAI répond non. Une tâche peut consommer du quota même si Codex se trompe ou ne la termine pas ([source](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)).

Un point concerne les espaces Business. La [page confidentialité de ChatGPT Business](https://help.openai.com/en/articles/8798634-managing-data-sharing-and-privacy-in-chatgpt-business) indique que, depuis le 24 juin 2026, les sièges Codex ne sont plus proposés aux nouvelles offres Business ni aux espaces qui n'en avaient jamais ajouté. Les espaces qui en avaient avant cette date peuvent continuer à les gérer. Ce qui disparaît, c'est le siège Codex dédié, facturé à l'usage : l'[aide OpenAI](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) l'appelle désormais « legacy Business Codex seat ». Sur les sièges Standard et Premium des espaces Business éligibles, Codex reste utilisable dans l'enveloppe partagée avec ChatGPT. Demande à ton administrateur quel type de siège s'applique à ton espace.

## Au-delà du code : ce qu'OpenAI annonce, et ce qui reste à vérifier

Le [communiqué d'OpenAI du 2 juin 2026](https://openai.com/index/codex-for-every-role-tool-workflow/) explique que Codex a d'abord servi au développement logiciel mais devient utile pour d'autres types de travail. OpenAI y déclare que les non-développeurs (analystes, marketeurs, designers, chercheurs, investisseurs, banquiers) représentent environ 20 % des utilisateurs de Codex. C'est un chiffre de l'éditeur, pas une mesure indépendante.

Les exemples cités par OpenAI dans ce communiqué :

- en interne chez OpenAI, des équipes non techniques créent des applications internes, des supports pour la direction, des tableaux de bord et des contenus créatifs à partir d'un brief ;
- chez Zapier, des équipes rédigent des bilans d'incident et des tickets à partir de Slack, Google Docs et Coda.

OpenAI a annoncé six plugins par métier : analyse de données, production créative, vente, design produit, investissement en actions cotées, banque d'investissement. D'autres sont annoncés « à venir », dont Corporate Finance, Strategy Consulting et Legal. Une annonce ne prouve pas qu'un plugin est disponible : la disponibilité actuelle de ces plugins en France n'est pas vérifiée. Ils sont déployés « dans les régions prises en charge », et dans les espaces Business et Enterprise, les administrateurs contrôlent les permissions des applications sous-jacentes ([source](https://openai.com/index/codex-for-every-role-tool-workflow/)).

Deux autres fonctions concernent les équipes non techniques :

- **Sites** permet de créer des pages ou applications web interactives, partagées par lien au sein de l'espace de travail. En juin 2026, la fonction était en aperçu pour les équipes Business et Enterprise ([source](https://openai.com/index/codex-for-every-role-tool-workflow/)). Selon l'[aide OpenAI](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), sa disponibilité dépend de l'offre et de l'espace, et créer ou modifier un Site consomme du quota Codex.
- **Les annotations** permettent de corriger une partie précise d'un document, d'un tableur ou de slides ([source](https://openai.com/index/codex-for-every-role-tool-workflow/)). Les formats de fichiers pris en charge ne sont pas précisés dans les pages citées.

À noter aussi : la fonction Record & Replay (sur macOS) exclut initialement l'Union européenne, la Suisse et le Royaume-Uni ([source](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)).

En résumé : rien dans ces pages ne présente Codex comme un outil de bureautique grand public. C'est un agent de code qui s'ouvre à d'autres tâches, avec des fonctions dont la disponibilité varie.

## Ce que Codex fait, ce qu'il ne fait pas, qui valide

Ce tableau s'adresse à une équipe qui n'est pas développeuse. Les deux premières colonnes s'appuient sur les pages OpenAI citées, sauf les cellules marquées « (notre conseil) ». La colonne « qui valide » est notre conseil de méthode, pas une règle d'OpenAI.

| Ce que Codex peut faire | Ce qu'il ne fait pas | Qui valide |
|---|---|---|
| Préparer un brouillon de document, de tableau de bord ou de page interne à partir de sources connectées (exemples OpenAI) | Garantir que le résultat est juste ou complet (l'aide OpenAI le dit) | Le professionnel qui signe le livrable |
| Travailler en local dans un dossier de travail | Écrire hors de ce dossier ou accéder au réseau sans approbation (préréglage Auto par défaut ; Codex peut aussi démarrer en lecture seule) | L'utilisateur, ou un relecteur IA si le mode Auto-review est activé |
| Agir via des applications et plugins autorisés | Dépasser les droits fixés dans l'espace de travail | L'administrateur de l'espace, pour les accès |
| Appeler un outil connecté pour une action déclarée destructive | Exécuter cette action sans approbation (toujours exigée quand l'outil se déclare destructif, sauf s'il se déclare aussi en lecture seule) | L'utilisateur, sauf si l'approbation est confiée au relecteur IA (Auto-review) |
| Relire du code ou des modifications | Remplacer la relecture humaine (OpenAI recommande de traiter ses propositions comme toute pull request : vérifier, relire les différences, documenter les décisions) | Un développeur ou le prestataire technique |
| Lire des pages web quand la recherche est activée | Écarter à coup sûr une consigne piégée (OpenAI demande de traiter les résultats web comme non fiables) | L'utilisateur, qui recoupe avec la source |
| Corriger une zone précise d'un document, d'un tableur ou de slides | Fournir un calcul de référence : un chiffre se recontrôle dans l'outil métier (notre conseil) | Le collaborateur qui maîtrise le dossier |
| Aider à préparer un dossier | Prendre une décision juridique, comptable ou d'investissement (notre conseil) | Toujours le professionnel responsable |

Sources : [aide OpenAI](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), [documentation sécurité](https://learn.chatgpt.com/docs/agent-approvals-security), [communiqué du 2 juin 2026](https://openai.com/index/codex-for-every-role-tool-workflow/).

Retiens trois niveaux : la préparation documentaire (Codex peut aider), le calcul exact (à vérifier avec un outil dédié), la décision professionnelle (toujours humaine).

## Confidentialité de Codex : données, accès et informations à ne pas saisir

### Quelles règles s'appliquent

Quand tu te connectes à Codex avec un compte ChatGPT existant, l'aide OpenAI indique que les conditions d'utilisation et la politique de confidentialité de ChatGPT s'appliquent aux données partagées entre Codex et ChatGPT. Pour l'API et les utilisateurs ChatGPT Enterprise, Education ou Business, c'est l'accord de services en ligne correspondant qui s'applique à ces mêmes données ([source](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)).

### Entraînement des modèles : tout dépend de l'offre

Par défaut, OpenAI n'utilise pas les entrées et sorties des offres professionnelles (Business, Enterprise, API) pour améliorer ses modèles. Pour Plus et Pro, les conversations peuvent servir à l'entraînement sauf si l'utilisateur le désactive dans ses paramètres. Ces réglages s'appliquent aussi au contenu traité par Codex, y compris les captures d'écran prises quand il utilise l'ordinateur ([source](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)). Les tâches locales s'exécutent sur ton appareil, les tâches cloud dans des environnements gérés par OpenAI.

### Qui voit quoi dans un espace Business

Selon la [page confidentialité Business](https://help.openai.com/en/articles/8798634-managing-data-sharing-and-privacy-in-chatgpt-business) : pas d'entraînement sur les données de l'espace sauf accord de l'organisation, données chiffrées en transit et au repos, historique de chats et de Codex propre à chaque membre et non visible automatiquement par les autres. Les statistiques d'usage ne donnent pas aux administrateurs l'accès aux conversations. En revanche, le propriétaire de l'espace peut exporter les données d'un membre quand l'option « Export data » est disponible. Et Business ne permet pas de désactiver les liens de partage pour tout l'espace : cette option est réservée à Enterprise.

### Droits d'accès : qui ouvre quelle porte

D'après l'[aide OpenAI](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), les administrateurs peuvent :

- ouvrir Codex à certains rôles seulement (contrôle d'accès par rôle) ;
- régler séparément Codex Local (sur le poste) et Codex Cloud ;
- gérer l'installation des plugins dans la console d'administration, les réglages des applications liées restant applicables (accès par rôle, contrôle des actions, approbations, restrictions de domaine).

L'accès cloud est désactivé par défaut dans les espaces Enterprise qui ne l'ont pas activé, et l'usage de Codex est disponible dans la Compliance API (l'interface de contrôle de conformité de l'entreprise).

### Bac à sable et approbations

La [documentation sécurité](https://learn.chatgpt.com/docs/agent-approvals-security) indique qu'en local, Codex tourne par défaut sans accès réseau, dans un bac à sable imposé par le système. Imagine une pièce fermée : il ne peut écrire que dans le dossier de travail actif (qui comprend aussi des dossiers temporaires comme /tmp) et doit obtenir un accord pour sortir de ce dossier ou aller sur internet. Cet accord vient de toi, ou d'un relecteur IA si le mode Auto-review est activé. Un mode lecture seule existe. Un mode « accès complet », sans bac à sable ni approbation, est marqué non recommandé.

La même documentation alerte sur l'injection de prompt : quand le réseau ou la recherche web est activé, l'agent peut récupérer et suivre des instructions non fiables, comme un post-it piégé glissé dans un dossier. Le mode Auto-review ne lève pas les restrictions de l'espace et ne remplace pas toutes les demandes d'approbation. La surveillance de sécurité peut mettre une tâche en pause, sans remplacer le bac à sable, les permissions ni ta relecture.

### Ce qu'il ne faut pas saisir

OpenAI recommande de ne saisir ni secrets ni données sensibles pendant un enregistrement Record & Replay ([source](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)). Notre conseil, plus large : tant que ton cadre n'est pas validé, ne confie à Codex ni mots de passe, ni identifiants d'accès, ni données clients nominatives, ni pièces couvertes par un secret professionnel.

## Professions réglementées : les questions à poser avant tout essai

Nous n'avons lu aucune position d'un ordre professionnel ni de la CNIL spécifique à Codex. Nous ne t'indiquons donc aucune règle déontologique. La localisation des données en Europe pour Codex n'est pas non plus vérifiée. Avant un essai en [cabinet d'avocats ou étude notariale](/secteurs/droit/) ou en [cabinet d'expertise comptable](/secteurs/comptabilite/), pose ces questions et fais valider les réponses par ton instance professionnelle ou ton référent conformité :

1. Quelle offre utilisons-nous, et l'option d'entraînement est-elle désactivée ?
2. Qui, dans l'équipe, a accès à Codex, en local et dans le cloud ?
3. Quels dossiers et quelles applications Codex peut-il atteindre ?
4. Le mode Auto-review est-il activé, et pour quelles approbations ?
5. Quelles catégories de données sont interdites ?
6. Qui relit et qui signe chaque livrable préparé ?

## Passer à la pratique sans se disperser

Voici un exercice **hypothétique** à réaliser, pas un cas client. Un cabinet comptable fictif veut tester Codex sur une procédure interne :

1. **Données utilisables** : une procédure interne de clôture, sans aucun nom de client, copiée dans un dossier de travail dédié.
2. **Travail préparé** : Codex produit une liste de contrôle à partir de cette procédure, en mode bac à sable, réseau coupé.
3. **Source à contrôler** : la procédure originale, ligne par ligne, face à la liste produite.
4. **Personne qui valide** : le responsable de mission, qui corrige et décide si la liste est diffusée.
5. **Bilan** : noter ce qui a été juste, ce qui manquait et le quota consommé.

Si tu veux structurer ce passage à l'action, tu peux [te former à ChatGPT et Codex avec ton équipe](/services/formation-ia/chatgpt/), avec un parcours en trois niveaux : la prise en main au quotidien, puis les projets, plugins et connecteurs, puis la construction avec Codex.

## Ce qu'apporte une approche sur mesure

Les pages d'OpenAI décrivent des fonctions générales. Ton équipe, elle, a des dossiers, des rôles et des contraintes précises. Une approche sur mesure part de là : choisir une tâche documentaire délimitée, définir les données autorisées, régler les droits avec l'administrateur et fixer qui valide. Découvre nos [formations IA pour les équipes](/services/formation-ia/). Quand le besoin dépasse les fonctions standard, par exemple relier un outil métier de façon contrôlée, le [développement IA](/services/developpement-ia/) prend le relais. Althoce n'est pas affilié à OpenAI : notre rôle est de t'aider à cadrer l'usage.

## Questions fréquentes

### Codex est-il réservé aux développeurs ?

OpenAI le présente d'abord comme un outil de code. Dans un communiqué du 2 juin 2026, l'éditeur présente des usages hors code, mais leur disponibilité dépend de l'offre, de l'espace et de la région.

### Codex est-il inclus dans mon offre ChatGPT ?

Selon l'aide OpenAI, oui, dans toutes les offres avec des limites variables. Codex Cloud n'est pas inclus dans Free ni Go.

### Nos données servent-elles à entraîner les modèles ?

Pas par défaut sur Business, Enterprise et API. Sur Plus et Pro, les conversations peuvent servir à l'entraînement, sauf si l'utilisateur désactive l'option.

### Un administrateur peut-il lire les échanges de l'équipe ?

Sur Business, l'historique est propre à chaque membre et les statistiques d'usage ne donnent pas accès aux conversations, selon OpenAI. En revanche, le propriétaire de l'espace peut exporter les données d'un membre quand l'option « Export data » est disponible.

### Peut-on laisser Codex agir seul ?

C'est techniquement possible avec le mode « accès complet », qu'OpenAI déconseille. Garde les approbations et une relecture humaine.

## Pour conclure

OpenAI Codex n'est pas un nouveau traitement de texte : c'est un agent qui agit dans un espace que tu délimites. Pour une équipe non développeuse, il peut préparer des brouillons, à condition de régler l'offre, les accès et la validation avant le premier essai. Si tu veux en parler, tu peux [nous contacter](/contact/).
