---
title: "IA on premise ou prestataire : choisir la bonne architecture"
description: "IA on premise, cloud ou API : un arbre de décision en cinq étapes pour choisir ton architecture, clarifier les responsabilités et anticiper ta sortie."
slug: "ia-sur-tes-serveurs-ou-chez-un-prestataire-comment-ed-16"
category: "Guide"
author: "Althoce"
publishedAt: "2026-12-02T07:07:36.178+01:00"
updatedAt: "2026-12-02T07:07:36.178+01:00"
readingTime: 10
keywords:
  - "ia on premise"
  - "ia sur site ou cloud"
  - "déploiement ia générative entreprise"
  - "llm on premise"
  - "hébergement ia données sensibles"
  - "réversibilité cloud ia"
image: "/blog/covers/ia-sur-tes-serveurs-ou-chez-un-prestataire-comment-ed-16-cover.png"
imageAlt: "Illustration d'un arbre de décision à cinq branches pour choisir entre une IA on premise et un hébergement chez un prestataire, avec deux responsables qui étudient un plan."
canonicalUrl: "https://althoce.com/blog/ia-sur-tes-serveurs-ou-chez-un-prestataire-comment-ed-16/"
published: true
---

Choisir une **IA on premise** ou passer par un prestataire ne se résume pas à « mes serveurs ou le cloud ». Il faut répondre à quatre questions distinctes : où sont stockées les données, où tourne le modèle, qui exploite l'ensemble au quotidien et de quels tiers tu dépends. Nous te proposons un arbre de décision en cinq étapes (données, ressources d'exploitation, modèle, dépendances, reprise) pour trancher avec ton DPO et ta DSI.

## Serveur du client ne veut pas dire modèle local

Prends une image simple. Une application installée sur ton serveur, c'est un guichet ouvert dans tes locaux. Mais si l'agent du guichet téléphone à un expert extérieur pour chaque dossier, le dossier sort quand même de chez toi.

C'est ce qui peut se passer avec l'IA. Ton outil de recherche documentaire peut tourner sur ta machine tout en envoyant chaque question, et chaque extrait de document, à un modèle hébergé ailleurs via une API (une prise de branchement qui permet à un logiciel d'en appeler un autre à distance).

Avant de parler d'architecture, sépare donc quatre questions :

- **Où sont les données ?** Les documents, mais aussi l'index (le catalogue qui permet de retrouver vite un passage) et l'historique des questions.
- **Où tourne le modèle ?** C'est le moteur qui lit et rédige. Il peut être chez toi, chez un hébergeur ou chez son éditeur.
- **Qui exploite ?** Mises à jour, supervision, sauvegardes, gestion des incidents.
- **De qui dépends-tu ?** Hébergeur, fournisseur du modèle, intégrateur.

Conseil de méthode : demande à chaque fournisseur un schéma qui suit une requête type, du clavier de ton collaborateur jusqu'à la réponse, en nommant chaque lieu traversé. Tant que ce schéma n'existe pas, « on premise » reste une étiquette.

## Les trois modes de déploiement décrits par la CNIL

Dans ses [questions-réponses sur l'utilisation d'un système d'IA générative](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative), la CNIL distingue trois modes : sur site (« on premise »), sur une infrastructure cloud hébergée, ou à la requête via des API. Elle précise que le choix dépend du cas d'usage et des données utilisées en entrée.

| Mode | Où tourne le système | Ce que signale la CNIL |
|---|---|---|
| Sur site | Sur ton infrastructure | Le fournisseur ne peut pas réutiliser les données : les interdictions de saisie ne sont plus nécessaires pour ce motif. Le coût d'installation et d'exploitation oriente souvent vers une infrastructure distante. |
| Cloud hébergé | Chez un hébergeur | Contrat de sous-traitance avec l'hébergeur et, le cas échéant, avec le fournisseur du système d'IA, qui précise les périmètres de responsabilité et les accès autorisés aux données. |
| API | Chez le fournisseur du modèle | Maîtrise « quasi exclusivement » entre les mains du fournisseur. Éviter autant que possible la saisie de données personnelles et examiner les conditions contractuelles, notamment les transferts hors UE. |

Toutes ces indications viennent de la [même page de la CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative). Elle est datée du 18 juillet 2024 et annonçait d'autres publications : vérifie celles parues depuis avant de figer ton choix.

## IA on premise : ce qu'elle change et ce qu'elle ne change pas

Le RAG mérite une explication, car il pèse lourd dans la décision. C'est la technique qui consiste à faire chercher par l'IA les passages utiles dans tes propres documents avant de répondre, comme un collaborateur qui ouvre le bon classeur avant de rédiger.

Selon la [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative), dès que des données personnelles ou une documentation sensible ou stratégique sont fournies au système (par exemple pour un RAG), il « semble généralement plus opportun et plus sécurisé » de privilégier une solution sur site, qui limite les risques d'extraction de données auprès d'un tiers. C'est une **recommandation, pas une obligation**.

La même source reconnaît que le coût d'installation et d'exploitation d'un système sur site conduit souvent à préférer une infrastructure distante. Elle ajoute que rien n'interdit aux petites entreprises aux ressources limitées d'utiliser une infrastructure mutualisée, à condition d'encadrer les transferts de données et d'en assurer la sécurité.

Ce que le sur site ne change pas :

- **La responsabilité de l'usage.** Dans le cas général, c'est l'organisme utilisateur qui engage sa responsabilité légale en cas de mauvaise utilisation de l'IA par son personnel, [indique la CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative).
- **La qualité des réponses.** Un modèle installé chez toi peut se tromper comme un autre. La [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) évoque les hallucinations (des réponses plausibles mais fausses) des systèmes génératifs et recommande de vérifier leurs sorties.
- **L'exploitation.** Quelqu'un doit mettre à jour, surveiller et sauvegarder. Si ce n'est pas ton équipe, c'est un prestataire, et tu retrouves alors une dépendance à encadrer.

## L'arbre de décision en cinq nœuds

Parcours ces cinq étapes dans l'ordre. Une réponse négative ne condamne pas une option : elle désigne le point à traiter avant de signer.

1. **Données.** Quelles données entreront dans le système ?
   - Usage non confidentiel : la CNIL indique qu'un service grand public peut s'envisager avec des garanties appropriées, comme des adresses électroniques professionnelles dédiées et, le cas échéant, la désactivation de la réutilisation des données par le fournisseur ([source](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)).
   - Données personnelles, documentation sensible ou stratégique : le repère CNIL penche vers le sur site. La décision revient au responsable de traitement, avec le DPO, que la CNIL recommande d'associer, et le cas échéant une analyse d'impact (AIPD).
2. **Ressources d'exploitation.** Qui installe, met à jour, supervise, sauvegarde et gère les incidents ? Si personne n'est identifié, ni en interne ni chez un prestataire mandaté, le sur site reste théorique. Une infrastructure distante encadrée reste alors une piste légitime.
3. **Modèle.** La CNIL décrit plusieurs approches : modèle « sur étagère » (propriétaire ou open source), RAG, fine-tuning (réentraîner partiellement le modèle sur tes exemples, comme former un stagiaire à tes modèles de lettres) ou entraînement d'un modèle propre. Elle note que le fine-tuning demande d'importantes capacités de calcul et que très peu d'acteurs peuvent entraîner leur propre modèle ([source](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)).
4. **Dépendances.** Liste chaque tiers : hébergeur, fournisseur du modèle, intégrateur. Pour chacun, vérifie le contrat de sous-traitance, les accès autorisés, les conditions de réutilisation des données et les éventuels transferts hors UE, que l'entité utilisatrice doit encadrer.
5. **Reprise.** Peux-tu récupérer tes données d'entrée et de sortie, avec leurs métadonnées, dans un format exploitable ? Sous quelles conditions et à quelle date ? Ce nœud est détaillé plus bas.

À la fin, tu obtiens une fiche par option envisagée, avec les points ouverts. C'est cette fiche, et non l'étiquette « sur site » ou « cloud », que la direction valide.

## Qui répond de quoi selon le modèle choisi

Le nœud « modèle » modifie la répartition des responsabilités. D'après la [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) :

- un déployeur qui connecte le système à sa propre base de connaissance (RAG) est responsable de ce traitement lorsque la base contient des données personnelles ;
- un déployeur qui ajuste le modèle avec ses propres données en devient responsable, y compris comme fournisseur au sens du règlement sur l'IA, mais seulement pour cet ajustement ;
- la mise en œuvre doit être précédée d'une analyse des risques et d'une gouvernance claire, en clarifiant ton rôle et celui du fournisseur : contrat de sous-traitance, accord de responsabilité conjointe, encadrement des transferts.

La CNIL rappelle aussi que le règlement européen sur l'IA est entré en vigueur le 1er août 2024. Le calendrier détaillé de ses obligations n'est pas traité ici.

Un point de vigilance : les obligations propres à chaque profession (secret professionnel, exigences des autorités financières, hébergement de données de santé) ne se transposent pas d'un métier à l'autre. Vérifie-les auprès de l'autorité ou de l'ordre compétent. Nous abordons une partie de ces enjeux (secret professionnel, hébergement de données de santé, SecNumCloud) dans notre article sur [l'IA souveraine et les données sensibles](/blog/ia-souveraine-donnees-sensibles-hds-secret-professionnel/).

## Prévoir la sortie dès l'entrée : le nœud reprise

Une architecture se juge aussi à la facilité d'en sortir. Le règlement européen sur les données (Data Act) apporte des repères, résumés par la Commission sur sa page [Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained) :

- publié au Journal officiel de l'UE le 22 décembre 2023, il s'applique depuis le 12 septembre 2025 ;
- son chapitre VI encadre le changement de fournisseur de services de traitement de données (cloud et edge), avec des exigences minimales d'interopérabilité et des clauses contractuelles minimales ;
- les fournisseurs PaaS et SaaS (plateformes et logiciels en ligne) doivent au minimum permettre l'export des données dans un format couramment utilisé et lisible par machine ;
- jusqu'au 12 janvier 2027, les fournisseurs peuvent encore facturer les coûts qu'ils supportent réellement pour le changement et la sortie des données. À partir de cette date, ces frais, y compris ceux de sortie des données, seront entièrement supprimés ;
- les données concernées sont les données d'entrée et de sortie, métadonnées comprises, générées par ton usage. Celles protégées par la propriété intellectuelle ou le secret d'affaires du fournisseur en sont exclues.

Trois réserves. Cette page précise qu'elle ne représente pas la position officielle de la Commission. Ensuite, selon une [analyse du cabinet Greenberg Traurig](https://www.gtlaw.com/en/insights/2026/7/eu-digital-omnibus-package-proposes-amendments-to-data-act) de juillet 2026, des modifications proposées dans le « Digital Omnibus », dont le texte n'était pas définitif, concernent notamment le changement de fournisseur cloud : vérifie leur statut avant de signer. Enfin, le texte ne garantit pas à lui seul une reprise sans friction : vérifie si ton service relève bien de ce régime, et distingue dans le contrat ce qui relève de tes données d'usage et ce que le fournisseur pourrait considérer comme son savoir-faire.

## Deux scénarios hypothétiques pour appliquer l'arbre

Ces exemples sont fictifs. Ils illustrent la méthode, pas un cas client.

### Un cabinet d'avocats et ses notes internes

- **Données utilisables :** une sélection de notes et modèles internes, décidée par l'associé responsable.
- **Travail préparé :** un projet de note de synthèse qui renvoie à chaque passage source.
- **Source à contrôler :** le document interne cité, ouvert et relu.
- **Validation :** l'avocat en charge du dossier, avant tout usage.

Dans l'arbre, le nœud données place le projet dans la zone sensible. Si le cabinet n'a pas d'équipe technique, le nœud exploitation oriente vers un prestataire mandaté, et le nœud dépendances devient central. Pour les enjeux du secteur, consulte notre page [droit](/secteurs/droit/).

### Un industriel et sa documentation qualité

- **Données utilisables :** procédures et fiches qualité, dont certaines peuvent mentionner des noms d'opérateurs.
- **Travail préparé :** retrouver la procédure applicable et en citer l'extrait.
- **Source à contrôler :** la version en vigueur de la procédure.
- **Validation :** le responsable qualité. Aucune décision de pilotage de machine n'est confiée à l'IA.

Ici, l'entreprise n'exerce pas une profession réglementée au sens strict. Mais une documentation stratégique et des noms de personnes suffisent à rendre le nœud données décisif. Voir aussi notre page [industrie](/secteurs/industrie/).

## Ce qu'apporte une approche sur mesure

Un comparatif générique « cloud ou on premise » ne connaît ni tes documents, ni tes contrats, ni ton équipe. Une approche sur mesure part de ta tâche réelle et remonte vers l'architecture : quelles données, quel trajet, quel modèle, quels tiers, quelle sortie.

Sur notre page [agents IA sur mesure](/services/agents-ia/), nous indiquons que les modèles, l'hébergement et les accès sont choisis avec le client selon la sensibilité des données, et que les flux et prestataires sont identifiés au cadrage. Nous ne promettons ni conformité automatique ni absence d'erreur : la décision reste la tienne, avec ta DSI, ton DPO et le responsable métier. Pour un état des lieux préalable, consulte la page [audit IA](/services/audit-ia/).

## Questions fréquentes

### Mon application tourne sur mes serveurs : mes données sortent-elles ?

C'est possible. Si le modèle est appelé par API chez un fournisseur, les questions et extraits envoyés quittent ton infrastructure. Demande le schéma du trajet de la donnée.

### Le sur site est-il obligatoire pour des données personnelles ?

Non. La [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) le présente comme généralement plus opportun lorsque des données personnelles ou une documentation sensible ou stratégique sont fournies au système, sans en faire une obligation. Les règles propres à ta profession sont à vérifier séparément.

### Une petite structure peut-elle utiliser un cloud mutualisé ?

Oui selon la [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative), pour les structures aux ressources limitées, à condition que les transferts de données soient encadrés, leur sécurité assurée et la sous-traitance contractualisée.

### Faut-il un hébergeur qualifié SecNumCloud ?

Cet article ne tranche pas ce point. La réponse dépend de tes obligations et de tes données. Vérifie directement auprès de l'ANSSI et de ton autorité compétente.

### Le Data Act garantit-il que je pourrai changer de prestataire ?

Il impose des exigences aux fournisseurs de services de traitement de données (cloud et edge), dont la suppression des frais de changement à partir du 12 janvier 2027, selon la [Commission](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained). Il ne remplace pas une lecture attentive de ton contrat.

### Qui valide les réponses de l'IA ?

Toujours une personne du métier, quel que soit le mode de déploiement. L'architecture détermine où circulent les données, pas la justesse d'une réponse.

## Passer de l'étiquette à la décision

Sur site, cloud hébergé ou API : aucune option n'est bonne par principe. La bonne est celle dont tu peux répondre, nœud par nœud, avec des contrats lisibles, une exploitation assurée et une porte de sortie prévue. Si tu veux parcourir cet arbre avec ton équipe, [nous contacter](/contact/).
