---
title: "Analyse de contrat par IA : une revue de clauses vérifiable"
description: "Analyse de contrat par IA : une méthode pour avocats qui sépare extraction, calcul et décision, avec un contrat fictif annoté et une validation bien tracée."
slug: "analyser-un-contrat-avec-l-ia-preparer-une-revue-ed-20"
category: "Guide"
author: "Althoce"
publishedAt: "2026-12-28T07:07:01.671+01:00"
updatedAt: "2026-12-28T07:07:01.671+01:00"
readingTime: 10
keywords:
  - "analyse contrat ia"
  - "revue de clauses ia"
  - "ia avocat contrat"
  - "analyse contractuelle intelligence artificielle"
  - "playbook revue contrat"
  - "ia secret professionnel avocat"
image: "/blog/covers/analyser-un-contrat-avec-l-ia-preparer-une-revue-ed-20-cover.png"
imageAlt: "Illustration d'une analyse de contrat par IA : des clauses surlignées reliées par des fils bleus à des fiches de validation, une loupe tenue par un professionnel."
canonicalUrl: "https://althoce.com/blog/analyser-un-contrat-avec-l-ia-preparer-une-revue-ed-20/"
published: true
---

Une analyse de contrat par IA utile pour un cabinet d'avocats ne produit pas un avis : elle prépare une revue de clauses que tu peux vérifier ligne par ligne. Le principe est simple. L'IA cite la clause exacte et formule une question, un outil classique recalcule les dates, et l'avocat décide, avec une trace de qui a validé quoi.

Cet article montre la méthode sur un seul document : un contrat fictif de prestation de services informatiques entre deux professionnels, annoté clause par clause. Il ne traite ni du choix d'un assistant (nous l'abordons dans [notre guide pour choisir un assistant juridique IA](/blog/assistant-juridique-ia-comment-choisir-une-solution-adaptee-a-ed-14/)), ni de la vérification des décisions de justice citées par une IA (voir [notre méthode contre la fausse jurisprudence](/blog/ia-et-fausse-jurisprudence-une-methode-de-verification-pour-ed-02/)).

## Ce qu'une analyse de contrat par IA peut préparer, et ce qu'elle ne décide pas

La CNIL range parmi les usages de l'IA générative « l'analyse de données (telle que le tri ou la synthèse de documents) » ([CNIL, questions-réponses sur l'IA générative](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). À notre sens, la revue d'un contrat relève de cette catégorie : c'est un document à trier, à découper et à résumer.

La même page pose la limite. Les modèles génératifs « ne sont pas des bases de connaissance ». Ils fonctionnent de façon probabiliste et peuvent produire des résultats inexacts mais plausibles, les « hallucinations ». Leur faire trop confiance sans vérification peut mener à des décisions erronées ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)).

Imagine un stagiaire très rapide, mais qui peut, de bonne foi, te citer une phrase qui ne figure pas dans le contrat (la CNIL parle de résultats inexacts mais plausibles). Tu ne lui demandes pas son avis sur la stratégie de négociation. Tu lui demandes de pointer les passages, et tu contrôles chaque renvoi.

Côté éditeurs, Docusign décrit l'analyse de contrats par IA comme l'extraction des données clés, la classification des clauses, la détection des écarts par rapport aux modèles de l'entreprise et la proposition de reformulations, la validation restant au juriste ([Docusign, page éditeur](https://www.docusign.com/fr-fr/blog/analyse-de-contrats-par-ia)). C'est une présentation commerciale, mais cet éditeur lui-même ne présente pas l'outil comme le décideur.

## Trois opérations à ne jamais mélanger

Chez Althoce, nous conseillons de ne pas tout demander au même outil, dans la même réponse. Il vaut mieux séparer trois opérations, parce qu'elles ne se contrôlent pas de la même façon.

| Opération | Exemple dans un contrat | Qui la fait | Comment on la contrôle |
|---|---|---|---|
| Extraction | Citer l'article sur la durée, mot pour mot | L'IA propose | Comparaison avec le document source, passage par passage |
| Calcul | Date limite pour dénoncer le renouvellement | Un tableur ou un calendrier, pas le modèle | Recalcul indépendant, puis validation de la règle de computation par l'avocat |
| Décision professionnelle | Accepter, négocier ou approfondir une clause | L'avocat ou le juriste, exclusivement | Signature et date dans la trace de revue |

L'extraction est vérifiable : la phrase est dans le contrat ou elle n'y est pas. Le calcul est déterministe : deux personnes qui appliquent la même règle trouvent la même date, donc il n'a rien à faire dans un outil probabiliste. La décision, elle, engage le professionnel et dépend du client, du contexte et du droit applicable.

## Avant d'ouvrir l'outil : données, déploiement et cadre déontologique

### Ce que dit la CNIL sur les données

Pour un service grand public, la CNIL recommande de ne jamais partager d'informations confidentielles, en particulier celles couvertes par un secret (comme le secret des affaires) ou par des obligations de déontologie ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Pour un avocat, un contrat client relève en principe de ce périmètre, puisque le CNB rappelle l'exigence de protection du secret professionnel ([CNB](https://cnb.avocat.fr/actualite/le-cnb-adopte-un-guide-sur-la-deontologie-et-l-intelligence-artificielle)).

Si des données personnelles ou des documents sensibles sont fournis à l'outil, la CNIL juge un déploiement sur site généralement plus sûr. Pour un hébergement dans le cloud, elle écrit qu'il « sera nécessaire » de passer un contrat de sous-traitance avec l'hébergeur et, le cas échéant, avec le fournisseur du système d'IA, et que l'entité utilisatrice « devra » encadrer les transferts de données personnelles hors de l'Union européenne. Avec une API (un accès technique direct au modèle d'un fournisseur, un peu comme brancher ton logiciel sur le sien), la maîtrise est « quasi exclusivement » entre les mains du fournisseur : il faut éviter autant que possible d'y saisir des données personnelles ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)).

Cette FAQ du 18 juillet 2024 mêle donc des recommandations (déploiement sur site, prudence avec les API) et des exigences présentées comme nécessaires (contrat de sous-traitance, encadrement des transferts hors UE). Elle annonçait d'autres recommandations à venir ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Sur les options d'hébergement, voir aussi notre article [IA sur tes serveurs ou chez un prestataire](/blog/ia-sur-tes-serveurs-ou-chez-un-prestataire-comment-ed-16/).

### Le guide du CNB

Le Conseil national des barreaux a adopté un guide sur la déontologie et l'intelligence artificielle, présenté le [17 mars 2026](https://cnb.avocat.fr/actualite/le-cnb-adopte-un-guide-sur-la-deontologie-et-l-intelligence-artificielle). Selon sa page de présentation, il rappelle le secret professionnel, le respect du RGPD, la compétence, la prudence, l'indépendance, l'information et la fixation équilibrée des honoraires, et présente les risques, des bonnes pratiques, des recommandations concrètes et des exemples jurisprudentiels récents. Nous n'avons pas lu le texte complet du guide : nous ne paraphrasons donc aucune de ses règles détaillées. Lis-le avant de fixer ta politique interne.

### L'AI Act et la formation

Le site officiel AI Act Service Desk de la Commission européenne présente l'article 4 du règlement comme modifié par le « Digital Omnibus on AI ». Dans cette version, fournisseurs et déployeurs doivent prendre des mesures pour soutenir la maîtrise de l'IA de leur personnel, sans obligation de garantir un niveau déterminé pour chaque personne ([AI Act Service Desk, article 4](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4)). Le site indique s'appuyer sur la version consolidée EUR-Lex au 27 juillet 2026. La date d'application exacte de la modification n'est pas vérifiée ici.

## Le contrat fictif annoté : une revue de clauses vérifiable

**Exemple pédagogique, pas un avis juridique.** Le contrat, les clauses, le playbook et les décisions ci-dessous sont inventés pour illustrer la méthode. Aucun effet juridique n'est déduit d'une clause. Aucun article de loi n'est cité dans la colonne « Référence » : un texte n'y entre qu'après lecture de sa version en vigueur à la source officielle.

Le document : contrat de prestation de services informatiques entre un prestataire et un client, deux sociétés. Le « playbook » est la grille interne du cabinet, c'est-à-dire la liste des positions acceptables pour ce client, écrite à l'avance.

| Clause exacte (citée) | Point à examiner (question) | Référence | Validation |
|---|---|---|---|
| Art. 4 : « Le contrat est conclu pour douze mois à compter du 1er mars 2027. Il se renouvelle tacitement par périodes de douze mois, sauf dénonciation par lettre recommandée avec accusé de réception au moins trois mois avant l'échéance. » | Le client a-t-il prévu de sortir à la première échéance ? Quelle date limite d'envoi retenir ? | Playbook, rubrique durée (fictive). Date recalculée hors du modèle | Avocat associé, date, décision : à approfondir |
| Art. 7 : « La responsabilité totale du Prestataire, toutes causes confondues, est limitée aux sommes versées par le Client au cours des six derniers mois. » | Ce plafond correspond-il à la position du client ? Les exclusions prévues par le playbook sont-elles reprises ? | Playbook, rubrique responsabilité (fictive) | Collaborateur prépare, associé décide : à négocier |
| Art. 9 : « Les obligations de confidentialité survivent deux ans après la fin du contrat. » | Cette durée est-elle cohérente avec la nature des informations échangées ? | Instructions écrites du client (fictives) | Associé, date, décision : accepté |
| Art. 11 : « Les livrables restent la propriété du Prestataire. Le Client bénéficie d'une licence non exclusive. » | Le client attendait-il une cession des droits sur les livrables ? | Compte rendu de réunion client (fictif) | Associé, date, décision : à négocier |
| Alerte IA : « clause de non-sollicitation du personnel » | Aucun passage du contrat ne correspond | Aucune | Alerte écartée, motif noté |

Deux remarques sur ce tableau. D'abord, la colonne « Point à examiner » ne contient que des questions. Dans cette méthode, la consigne cantonne l'IA à des questions, et on vérifie qu'elle ne conclut pas. Ensuite, la dernière ligne montre la règle de traçabilité : une alerte qui ne renvoie à aucun passage du contrat est écartée, et on garde la trace de ce rejet.

Pour l'article 4 de ce contrat fictif, la première période de douze mois court à compter du 1er mars 2027. L'année 2028 étant bissextile, elle se termine fin février 2028. La date limite de dénonciation, trois mois avant, se situe donc vers fin novembre 2027. La date exacte dépend de la règle de computation retenue (jour d'échéance inclus ou non, date d'envoi ou de réception) : c'est une question que l'avocat tranche, pas le modèle.

## La méthode pas à pas

Voici la séquence que nous proposons de tester sur un type de contrat récurrent du cabinet :

1. **Écrire le playbook avant l'outil.** Une rubrique par type de clause, avec la position acceptable et la position de repli. C'est notre conseil de méthode : sans playbook, la revue n'a pas de référence vérifiable.
2. **Choisir le mode de déploiement** en fonction des données du contrat, au regard des recommandations de la CNIL, puis vérifier dans le guide du CNB ce qu'il prévoit sur ce point.
3. **Utiliser un prompt type stable.** La CNIL suggère de fournir des « prompts types » pour des tâches bien identifiées et éprouvées ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Exemple de consigne : « Pour chaque rubrique du playbook, cite mot pour mot la clause correspondante avec son numéro d'article. Si aucune clause ne correspond, écris "absente". Formule le point à examiner sous forme de question. Ne donne aucune conclusion juridique. »
4. **Contrôler chaque citation contre le PDF signé ou la version reçue.** Recherche la phrase exacte dans le document. Pas de passage trouvé, pas d'alerte.
5. **Faire un test contrefactuel.** La CNIL cite les recherches contrefactuelles comme un moyen de vérifier l'exactitude des sorties, en particulier en l'absence de sources ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Nous en tirons un test, qui est notre propre adaptation et pas une consigne de la CNIL : retire une clause d'une copie du contrat et vérifie que l'outil la déclare bien « absente ».
6. **Recalculer les dates hors du modèle**, dans un tableur ou l'agenda du cabinet.
7. **Faire décider l'avocat**, clause par clause, sans reprendre les sorties telles quelles, ce que la CNIL présente comme une bonne pratique ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)).

## Ce que la trace de revue doit contenir

La CNIL cite comme bonne pratique les interfaces qui indiquent l'origine de la proposition ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Appliqué à un contrat, nous proposons une fiche de revue avec, pour chaque ligne :

- le numéro d'article et la citation exacte ;
- la question posée et son origine (IA ou relecteur humain) ;
- la référence utilisée : rubrique du playbook, instruction du client ou texte officiel lu à sa source ;
- le rôle de la personne qui a validé, la date et la décision (accepté, à négocier, à approfondir) ;
- les alertes écartées et leur motif.

Cette fiche sert à trois choses : relire vite le travail d'un collaborateur, reprendre un dossier six mois plus tard, et montrer comment l'outil a été encadré. La CNIL rappelle que, dans le cas général, c'est l'organisme utilisateur qui engage sa responsabilité si son personnel utilise mal l'IA ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)).

## Ce qu'apporte une approche sur mesure

Ton cabinet revoit ses contrats, pour ses clients, avec ses positions. Une approche sur mesure part de là, plutôt que d'une analyse générique. Elle peut viser à :

- faire de **ton playbook**, rédigé par tes associés, la grille de comparaison, rubrique par rubrique ;
- imposer **le format de sortie** : quatre colonnes, citation obligatoire, questions et non conclusions ;
- sortir **les calculs de dates** du modèle pour les confier à un outil déterministe ;
- intégrer **la trace de validation** au circuit du cabinet, plutôt que de la laisser dans une conversation ;
- faire porter **la formation** des collaborateurs sur les contrôles (citation, contrefactuel, rejet d'alerte), en cohérence avec l'article 4 de l'AI Act.

Pour les [cabinets d'avocats et les études notariales](/secteurs/droit/), Althoce conçoit des agents IA, par exemple pour comparer les versions d'un contrat, et propose des formations qui incluent des exercices de revue de contrats. Notre service d'[automatisation IA](/services/automatisation-ia/) privilégie un premier périmètre utile, puis des améliorations progressives.

## Questions fréquentes

### Puis-je soumettre le contrat d'un client à un assistant grand public ?

La CNIL recommande de ne jamais partager d'informations confidentielles avec un service grand public, notamment celles couvertes par un secret ou par la déontologie. Le CNB rappelle aussi le secret professionnel dans la présentation de son guide sur l'IA.

### Comment vérifier qu'une clause citée par l'IA existe vraiment ?

Recherche la phrase exacte dans le document source. Si elle n'y figure pas, l'alerte est écartée et le rejet est noté dans la fiche de revue.

### L'IA peut-elle calculer une date de préavis ?

Nous le déconseillons. Un calcul de date est déterministe : fais-le dans un tableur ou un agenda, puis fais valider la règle de computation par l'avocat.

### L'AI Act impose-t-il de former les collaborateurs ?

Selon le site de la Commission, l'article 4 modifié demande de prendre des mesures pour soutenir la maîtrise de l'IA du personnel, sans garantir un niveau déterminé pour chaque personne.

### Cet exemple de contrat annoté vaut-il avis juridique ?

Non. C'est un exemple pédagogique fictif. Aucun effet juridique n'est déduit des clauses présentées.

### Faut-il un playbook avant de commencer ?

Oui, c'est notre conseil de méthode. Sans grille écrite, la revue n'a pas de référence vérifiable.

## Conclusion

Une analyse de contrat par IA fiable repose sur une discipline simple : citer, recalculer, décider, et garder la trace. L'outil prépare des questions ancrées dans le texte ; l'avocat garde la main sur chaque réponse. Commence par un seul type de contrat, un playbook écrit et un test contrefactuel. Si tu veux cadrer ce premier pilote avec ton équipe, tu peux [nous contacter](/contact/).
