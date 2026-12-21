---
title: "RAG entreprise : préparer tes documents avant de brancher l'IA"
description: "RAG entreprise : la grille pour préparer ton corpus avant de connecter une IA. Propriétaires, versions, droits, formats et critères de réponse, étape par étape."
slug: "rag-en-entreprise-preparer-tes-documents-avant-de-connecter-ed-17"
category: "Guide"
author: "Althoce"
publishedAt: "2026-12-21T21:39:59.909+01:00"
updatedAt: "2026-12-21T21:39:59.909+01:00"
readingTime: 10
keywords:
  - "rag entreprise"
  - "préparer documents rag"
  - "corpus documentaire rag"
  - "base documentaire ia"
  - "droits d'accès rag"
  - "rag données personnelles"
image: "/blog/covers/rag-en-entreprise-preparer-tes-documents-avant-de-connecter-ed-17-cover.png"
imageAlt: "Illustration RAG entreprise : une responsable qualité et un DSI trient dossiers et versions périmées, avec cadenas pour les droits, avant de les verser dans un entonnoir vers un assistant IA."
canonicalUrl: "https://althoce.com/blog/rag-en-entreprise-preparer-tes-documents-avant-de-connecter-ed-17/"
published: true
---

Un RAG en entreprise ne peut bien répondre que si les documents qu'on lui donne sont à jour, attribués et correctement protégés. Avant de connecter une IA à ta GED ou à SharePoint, prépare ton corpus : qui est propriétaire de chaque famille de documents, quelle version fait foi, qui a le droit de la lire, dans quel format elle se trouve et ce que l'assistant doit faire s'il ne trouve rien. Cet article te donne une grille de préparation prête à remplir, pensée pour un responsable qualité ou documentation et pour la DSI.

## Pourquoi un RAG en entreprise dépend d'abord de tes documents

Le RAG (génération augmentée par récupération) fonctionne comme un bibliothécaire. Avant de répondre, l'IA va chercher dans tes documents les passages qui semblent pertinents, puis rédige sa réponse à partir d'eux. La [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) le décrit comme l'intégration d'un mécanisme de recherche dans une base de données vectorisée. Concrètement, chaque passage est converti en une sorte de coordonnée qui permet de retrouver un texte par son sens, et pas seulement par ses mots.

Le bénéfice est réel : la [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) indique que ces données externes sont « potentiellement plus spécifiques et plus faciles à actualiser » que le modèle lui-même, et que le RAG « permet davantage de traçabilité des informations contenues dans les réponses ». Mais le bibliothécaire ne trie pas les rayons à ta place. Teste ce cas avant toute mise en service : si une procédure remplacée reste dans le corpus à côté de la bonne, vérifie laquelle l'assistant cite.

Deux rappels avant de commencer :

- Selon la [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative), les modèles génératifs ne sont pas des bases de connaissance. Ils fonctionnent de manière probabiliste et peuvent produire des résultats inexacts mais plausibles.
- Microsoft écrit lui-même, dans sa [documentation Copilot](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) mise à jour le 9 décembre 2026, que les réponses de l'IA générative ne sont pas garanties exactes à 100 % et que les utilisateurs doivent faire preuve de jugement.

Un corpus bien préparé vise à réduire les causes d'erreur évitables. Il ne supprime pas l'erreur.

## Ce que disent les sources publiques, et ce qu'elles laissent à ta charge

Trois publications publiques éclairent le sujet. Aucune ne prépare tes documents pour toi. Le cadre juridique, lui, relève notamment du RGPD et du règlement européen sur l'IA, que la [page de la CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) mentionne.

**La CNIL** (questions-réponses datées du 18 juillet 2024) précise que le déployeur qui connecte le système à sa propre base de connaissance est [responsable de ce traitement](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) si cette base contient des données personnelles. Elle recommande d'associer le DPO et, le cas échéant, de réaliser une AIPD (analyse d'impact sur la protection des données). Selon la CNIL, la mise en œuvre doit être précédée d'une analyse des risques et d'une stratégie de gouvernance claire, et l'organisme qui déploie le système doit veiller à sa conformité au RGPD. Elle recommande en plus une charte interne, la formation des utilisateurs et des contrôles réguliers. Attention : dans certains cas prévus par le RGPD, l'AIPD n'est pas facultative. C'est à ton DPO de le déterminer. La page annonçait d'autres recommandations à venir : nous n'avons pas vérifié lesquelles ont été publiées depuis, relis la page avant de cadrer ton projet.

**L'ANSSI** a publié le 29 avril 2024 des [recommandations de sécurité pour un système d'IA générative](https://messervices.cyber.gouv.fr/guides/recommandations-de-securite-pour-un-systeme-dia-generative). D'après leur présentation, elles portent sur la sécurisation d'une architecture de système d'IA générative. Elles ne traitent pas les problématiques de sécurité liées à la qualité des données et à la performance métier du modèle, ni l'éthique, la vie privée ou la protection des données personnelles. Nous nous appuyons ici sur cette présentation, pas sur le guide complet.

**La DGE** a publié le 28 novembre 2024 un [guide pratique sur le RAG](https://www.entreprises.gouv.fr/la-dge/publications/guide-de-la-generation-augmentee-par-recuperation-rag) destiné aux dirigeants. Sa présentation annonce les cas d'usage, les prérequis, les bonnes pratiques, les choix technologiques et les coûts. Nous n'en détaillons pas le contenu ici, faute de l'avoir lu en entier.

Conclusion de méthode : la préparation documentaire est un travail interne, qui mobilise les métiers, la qualité, la DSI et le DPO.

## La grille de préparation du corpus

Voici le livrable central. Une ligne par famille de documents (procédures, notices, modes opératoires, fiches techniques, notes internes). Sept colonnes. Si une case reste vide, la famille n'entre pas encore dans le corpus.

| Colonne | Question à trancher | Qui décide |
|---|---|---|
| Propriétaire métier | Qui répond du contenu de cette famille ? Un nom, pas un service. | Direction métier |
| Version qui fait foi | Quelle version est la référence ? Que devient l'ancienne (retrait, archive hors corpus) ? | Propriétaire + qualité |
| Date de validation et revue | Quand le document a-t-il été validé ? À quelle fréquence est-il relu ? | Qualité |
| Population autorisée | Qui a le droit de lire ? Dans quel système ces droits sont-ils gérés aujourd'hui ? | Propriétaire + DSI |
| Format et traitement | Natif, scan à passer en OCR puis relire, tableur à laisser hors RAG ? | DSI + qualité |
| Données personnelles ou confidentielles | Inclure, exclure ou minimiser ? | DPO |
| Critère de réponse | Passage source exigé ? Refus si aucune source ? Renvoi vers qui ? | Propriétaire métier |

Cette grille est une méthode de travail. Elle ne vaut ni certification, ni garantie de conformité, ni promesse d'exactitude. Elle reprend volontairement une logique simple : un propriétaire, une révision, une diffusion contrôlée.

## Remplir la grille en six étapes

1. **Lister les familles, pas les fichiers.** Commence par une question métier précise (par exemple : « retrouver la bonne procédure de réglage »), puis liste uniquement les familles utiles à cette question. Un périmètre étroit se prépare mieux qu'un serveur entier.
2. **Nommer un propriétaire par famille.** Une famille sans propriétaire reste dehors. Sans responsable, personne ne pourra dire si une réponse est juste.
3. **Désigner la version qui fait foi.** Écarte les brouillons, les doublons et les versions remplacées. Décide d'une règle simple : quand une nouvelle version est validée, l'ancienne sort du corpus le même jour.
4. **Cartographier les droits.** Note pour chaque famille le système qui porte déjà les droits (GED, SharePoint, partage réseau). Corrige les droits trop larges à la source, avant toute connexion.
5. **Passer par le DPO.** Pour chaque famille qui contient des données personnelles ou une documentation sensible, fais trancher : inclure, exclure, ou retirer les informations non nécessaires.
6. **Écrire le critère de réponse.** Pour chaque famille, le propriétaire écrit ce qu'il attend de l'assistant, y compris quand il doit se taire.

Sépare clairement trois couches de travail. La préparation documentaire (étapes 1 à 3, 5 et 6) est un travail humain. Les traitements automatiques (dédoublonnage, OCR, découpage, filtrage des droits) sont des opérations techniques reproductibles. La décision professionnelle (appliquer ou non une procédure, valider un réglage) reste humaine, quelle que soit la qualité de la réponse.

## Droits d'accès et formats : reprendre l'existant, relire le reste

### Les droits

Question à trancher avec ta DSI : faut-il recréer les droits dans l'outil d'IA ? La réponse dépend de l'outil, et doit être vérifiée dans sa documentation officielle.

Côté Microsoft, la [documentation Copilot](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) indique que Copilot n'affiche que les données organisationnelles que l'utilisateur a au moins le droit de consulter, et insiste sur l'importance des modèles de permissions, par exemple ceux de SharePoint. Microsoft indique que Copilot s'appuie sur les mêmes contrôles d'accès que les autres services Microsoft 365. Un dossier partagé trop largement le reste donc pour Copilot.

Pour [Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview), page mise à jour le 11 décembre 2026, Microsoft documente des contrôles qui varient selon l'approche choisie. En RAG classique : un filtrage de sécurité au niveau du document. En récupération agentique : un contrôle d'accès par source de connaissance et la reprise des permissions SharePoint pour les requêtes sur un SharePoint distant. Dans les deux cas, la page cite la reprise des métadonnées de permission Microsoft Entra ID pour le contenu indexé depuis Azure Storage, un filtrage à la requête pour les autres sources et une isolation réseau par points de terminaison privés. La même page rappelle que les utilisateurs et les agents doivent récupérer uniquement les contenus autorisés.

Pour tout autre outil, ne présume rien : demande la documentation de l'éditeur et teste avec deux comptes aux droits différents.

Si tes documents contiennent des données personnelles, la [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) juge qu'il semble « généralement plus opportun et plus sécurisé » de privilégier un déploiement sur site. En cloud, elle estime nécessaire de sécuriser le recours à l'hébergeur par un contrat de sous-traitance, qui doit préciser les périmètres de responsabilité et les accès autorisés. Nous abordons ce choix dans notre article sur [l'IA sur tes serveurs ou chez un prestataire](/blog/ia-sur-tes-serveurs-ou-chez-un-prestataire-comment-ed-16/).

### Les formats

Pour la préparation des contenus, Microsoft cite pour [Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview) : découpage automatique des documents en passages, plus de 50 analyseurs de langue, OCR (lecture du texte contenu dans une image), analyse d'image et extraction de documents, vectorisation intégrée, ainsi que des tables de synonymes et le classement sémantique. La page mentionne ailleurs l'indexation incrémentale, qui garde le contenu à jour. Elle précise aussi que la qualité du RAG dépend de la façon dont les contenus sont préparés.

Notre conseil de méthode :

- **Documents natifs** (Word, PDF texte) : ils entrent tels quels, une fois la version validée.
- **Scans** : passe-les en OCR, puis fais relire un échantillon par le propriétaire. Une valeur de couple de serrage mal lue peut être plus dangereuse qu'une absence de réponse.
- **Tableurs et plans** : par défaut, garde-les hors du RAG au démarrage et traite-les comme un sujet à part, avec leur propre test.

## Critères de réponse : décider avant de connecter

Ne néglige pas la dernière colonne : elle fixe, avant tout branchement, ce qu'est une réponse acceptable. Trois règles suffisent pour commencer :

- **Passage source exigé** : chaque réponse cite le document et le passage d'où elle vient. La CNIL cite d'ailleurs la capacité à [citer ses sources](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) et à limiter les hallucinations parmi les critères de choix d'un système.
- **Refus si aucune source** : si l'assistant ne trouve aucun passage pertinent, il doit le dire au lieu de compléter de lui-même. C'est une consigne à tester, pas un comportement à supposer.
- **Renvoi vers un humain** : chaque famille désigne la personne à contacter quand la réponse manque ou semble douteuse.

La [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) conseille aussi de ne jamais reprendre les sorties telles quelles. Le contrôle de la réponse reste une étape du travail. Pour prolonger, tu peux lire notre article sur [l'assistant documentaire en industrie](/blog/assistant-ia-documentaire-en-industrie-retrouver-la-bonne-procedure-ed-11/). La CNIL recommande par ailleurs une charte interne : nous y consacrons un article sur la [charte IA en entreprise](/blog/charte-ia-en-entreprise-definir-les-usages-les-donnees-ed-15/).

## Exemple hypothétique : un service qualité industriel

Voici un scénario fictif, proposé comme exercice à réaliser chez toi.

Une PME industrielle imaginaire veut qu'un assistant aide les techniciens de maintenance à retrouver la bonne procédure. La responsable qualité ouvre la grille avec la DSI.

- **Données utilisables** : les procédures de maintenance validées et les notices constructeurs en version courante. Les rapports d'incident, qui citent des noms, sont mis de côté en attendant l'avis du DPO.
- **Travail préparé** : les anciennes révisions sont retirées, chaque famille reçoit un propriétaire (le responsable maintenance pour les procédures), les notices scannées passent en OCR et un échantillon est relu.
- **Source à contrôler** : chaque réponse renvoie au passage de la procédure qui fait foi, que le technicien ouvre avant d'agir.
- **Qui valide** : le technicien applique, le responsable maintenance tranche en cas de doute. L'assistant ne pilote aucune machine et ne décide d'aucun réglage.

Ce type de cadrage correspond aux enjeux de [documentation et de qualité industrielle](/secteurs/industrie/). Si ton entreprise relève d'une profession réglementée, renseigne-toi auprès de ton autorité professionnelle : nous ne transposons ici aucune obligation d'un métier à un autre.

## Ce qu'apporte une approche sur mesure

Un outil connecté à un serveur entier risque de reprendre le désordre existant. Une approche sur mesure part de ta question métier et de ta grille. Comme méthode générale, elle permet de choisir le périmètre de départ, de corriger les droits dans les systèmes qui les portent, de traiter les formats difficiles un par un et d'écrire des consignes de réponse propres à chaque famille. Elle pose aussi la question de qui maintient le corpus après la mise en ligne : sans propriétaire actif, une base fiable aujourd'hui peut vieillir sans que personne ne le remarque.

Sur notre page [industrie](/secteurs/industrie/), nous décrivons cette logique : identifier les documents de référence et leur responsable, avec un agent qui doit montrer la version utilisée et signaler une référence manquante ou ambiguë. Pour le volet technique, consulte notre page [agents IA sur mesure](/services/agents-ia/).

## Questions fréquentes

### Un RAG bien préparé donne-t-il toujours la bonne réponse ?

Non. La [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) rappelle que les modèles peuvent produire des résultats inexacts mais plausibles, et [Microsoft](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) indique que les réponses ne sont pas garanties exactes à 100 %. Un corpus propre vise à réduire les erreurs évitables, la relecture humaine reste nécessaire.

### Faut-il recréer les droits d'accès dans l'outil d'IA ?

Cela dépend de l'outil. [Copilot](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) documente l'application des permissions Microsoft 365 existantes. [Azure AI Search](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview) documente la reprise de certaines permissions (SharePoint distant, Entra ID pour Azure Storage) et un filtrage à configurer pour les autres sources. Pour tout autre outil, vérifie la documentation de l'éditeur et teste avec des comptes aux droits différents.

### Que faire des PDF scannés ?

Les passer en OCR, puis faire relire un échantillon par le propriétaire métier avant de les intégrer. En cas de doute sur la lisibilité, garde-les hors du corpus.

### Faut-il impliquer le DPO ?

Oui dès que le corpus peut contenir des données personnelles. La [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) recommande de l'associer et, le cas échéant, de réaliser une AIPD.

### Qui maintient le corpus après le lancement ?

Le propriétaire métier de chaque famille, avec la qualité pour la règle de retrait des versions. Sans ce rôle, nous déconseillons d'intégrer la famille.

## Pour démarrer

Commence petit : une question métier, trois familles de documents, une grille remplie. Connecte ensuite, puis teste. Si tu veux cadrer ce travail avec ton équipe qualité et ta DSI, tu peux [nous contacter](/contact/).
