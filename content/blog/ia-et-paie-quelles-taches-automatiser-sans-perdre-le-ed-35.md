---
title: "IA et paie : quelles tâches automatiser sans perdre le contrôle"
description: "IA paie : ce que l'IA peut préparer (variables, écarts, contrôles avant DSN), ce qui reste au logiciel et au gestionnaire, et comment protéger les données salariés."
slug: "ia-et-paie-quelles-taches-automatiser-sans-perdre-le-ed-35"
category: "Guide"
author: "Althoce"
publishedAt: "2026-12-23T07:06:58.352+01:00"
updatedAt: "2026-12-23T07:06:58.352+01:00"
readingTime: 10
keywords:
  - "ia paie"
  - "intelligence artificielle paie"
  - "contrôles avant DSN"
  - "montant net social 2027"
  - "IA gestion de la paie données salariés"
  - "IA paie cabinet expertise comptable"
image: "/blog/covers/ia-et-paie-quelles-taches-automatiser-sans-perdre-le-ed-35-cover.png"
imageAlt: "Illustration IA paie : un bureau en trois zones où une loupe repère des écarts, un bloc de calcul reçoit les éléments triés et un gestionnaire valide le bulletin avec un tampon."
canonicalUrl: "https://althoce.com/blog/ia-et-paie-quelles-taches-automatiser-sans-perdre-le-ed-35/"
published: true
---

L'IA paie sert à préparer, rapprocher et signaler, pas à calculer ni à déposer. Dans l'organisation que nous recommandons, le calcul reste au logiciel de paie selon son paramétrage, la validation des bulletins reste au gestionnaire, et l'IA ne dépose rien. C'est un choix de méthode, pas une limite technique, et les changements du 1er janvier 2027 (montant net social, code APE) en font une question de contrôle.

*Sources consultées : pages officielles de Service-public, net-entreprises et de la CNIL. Les réglages de données des assistants comme Claude, ChatGPT ou Copilot ne sont pas traités ici : lis les pages officielles de leurs éditeurs avant tout usage sur des données de paie.*

## Ce que change la paie de janvier 2027, et pourquoi les contrôles comptent

Deux changements s'appliquent dès le 1er janvier 2027. Les nouvelles règles du MNS visent les rémunérations versées à partir de cette date. Le nouveau code APE doit figurer sur les bulletins dès cette date ([Service-public](https://entreprendre.service-public.gouv.fr/actualites/A19192)). Ils montrent bien la frontière entre ce qu'une IA peut vérifier et ce que le logiciel doit calculer.

**Le montant net social (MNS).** Il doit figurer sur le bulletin et être déclaré en DSN. Il sert de revenu de référence pour certaines prestations, dont le RSA et la prime d'activité ([Service-public](https://entreprendre.service-public.gouv.fr/actualites/A19192)). Pour les rémunérations versées à partir du 1er janvier 2027, son calcul doit inclure les contributions patronales qui financent la protection sociale complémentaire : complémentaire santé collective obligatoire (options individuelles comprises), versement santé, prévoyance et retraite supplémentaire collectives. Elles y entrent même lorsqu'elles sont exonérées de cotisations au titre du régime social de faveur. Les cotisations salariales finançant ces garanties restent déductibles ([Service-public](https://entreprendre.service-public.gouv.fr/actualites/A19192)).

Autre point : selon la même page, le BOSS a changé sa doctrine. Quand le CSE prend en charge une partie de la cotisation salariale obligatoire de complémentaire santé, cette participation entre désormais dans le MNS ([Service-public](https://entreprendre.service-public.gouv.fr/actualites/A19192)).

Service-public demande aux employeurs de « veiller à modifier le paramétrage de leurs logiciels de paie » ([source](https://entreprendre.service-public.gouv.fr/actualites/A19192)). Le calcul vit donc dans le logiciel. L'IA, elle, peut t'aider à vérifier que le résultat bouge comme prévu.

**Le code APE.** Au 1er janvier 2027, la nomenclature NAF 2025 remplace la NAF rév. 2. L'Insee attribue automatiquement un nouveau code APE à chaque entreprise et à chaque établissement, même sans changement d'activité. Dès cette date, le bulletin doit porter le nouveau code APE de l'établissement où travaille le salarié ([Service-public](https://entreprendre.service-public.gouv.fr/actualites/A19192)). Selon cette page, publiée le 18 décembre 2026, les entreprises peuvent demander la modification de leur code actuel sur sirene.gouv.fr jusqu'au 31 décembre 2026 ([Service-public](https://entreprendre.service-public.gouv.fr/actualites/A19192)).

Nous n'avons pas lu les décrets cités par Service-public (n° 2026-1129 et n° 2025-736) ni la doctrine du BOSS : seule leur présentation par Service-public est reprise ici.

## IA paie : trois couches à ne pas mélanger

Pense à une cuisine de restaurant. Le commis prépare et pèse les ingrédients. Le four cuit selon le réglage. Le chef goûte avant que l'assiette parte. Personne ne demande au commis de cuire.

1. **L'IA prépare et contrôle.** Elle rassemble les éléments variables, compare deux mois, repère ce qui ne colle pas, rédige une note d'écarts.
2. **Le logiciel de paie calcule.** Il applique les règles selon son paramétrage. Côté dépôt, l'API DSN permet au logiciel de paie du déclarant, ou à un concentrateur, de s'authentifier directement sur le point de dépôt ([net-entreprises](https://www.net-entreprises.fr/tableau-de-bord-dsn/)).
3. **Le gestionnaire valide.** Il juge si un écart est normal, corrige le paramétrage si besoin et valide les bulletins avant l'envoi.

Pourquoi cette séparation ? La CNIL rappelle que les modèles génératifs ne sont pas des bases de connaissance : ils fonctionnent de façon probabiliste et peuvent produire des résultats faux mais plausibles ([CNIL, FAQ du 18 juillet 2024](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Un taux de cotisation « plausible » n'est pas un taux juste. La CNIL présente aussi comme une bonne pratique le fait de ne jamais reproduire telles quelles les sorties d'IA. Elle alerte sur le « biais d'automatisation », qu'elle décrit comme le risque de perte de confiance ou de compétence associé à une utilisation excessive du système ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)).

## Le tableau : ce que l'IA prépare, ce que le gestionnaire valide

Voici notre grille de répartition. Adapte-la à ton logiciel et à ton organisation.

| Tâche de paie | Ce que l'IA prépare | Ce que le gestionnaire valide |
|---|---|---|
| Éléments variables (absences, heures, primes) | Collecte depuis les sources autorisées, rapprochement avec les justificatifs, liste des éléments manquants ou incohérents | La saisie finale dans le logiciel et le traitement de chaque élément douteux |
| Écarts entre deux mois | Comparaison salarié par salarié (brut, net, cotisations, MNS), liste des écarts au-delà d'un seuil que tu fixes | Le caractère normal ou anormal de chaque écart |
| Montant net social | Repérage des salariés dont le MNS évolue en janvier 2027, en lien avec leurs garanties de protection sociale complémentaire | Le paramétrage du logiciel et le montant affiché |
| Code APE | Vérification que chaque bulletin porte le code de l'établissement concerné | La mise à jour dans le logiciel |
| Pré-contrôle DSN | Liste de points à vérifier avant le passage dans les outils officiels | Le résultat de DSN-Val et la décision d'envoyer |
| Comptes rendus métier (CRM) | Lecture, classement et proposition de piste pour chaque anomalie signalée | La correction et la régularisation |
| Questions des salariés | Brouillon de réponse à partir de documents validés | L'envoi de la réponse |

Exemple hypothétique : en comparant décembre 2026 et janvier 2027, l'IA signale un salarié dont le net social augmente alors que son salaire de base ne bouge pas. Cet écart peut être attendu, puisque les contributions patronales de complémentaire santé entrent désormais dans le MNS. Il peut aussi venir d'une erreur de paramétrage. Seul le gestionnaire, contrats de complémentaire santé et de prévoyance et bulletin en main, peut trancher.

## Une liste de contrôles avant DSN, à adapter

La DSN repose sur une transmission mensuelle et dématérialisée des données de paie, complétée par des signalements d'événements ([net-entreprises](https://www.net-entreprises.fr/tableau-de-bord-dsn/)). Avant l'envoi, net-entreprises propose des outils d'autocontrôle (DSN-Val et une brique de contrôle). Après le dépôt, un compte rendu métier signale une erreur ou une suspicion d'erreur, et la page insiste sur la nécessité de traiter ces retours ([net-entreprises](https://www.net-entreprises.fr/tableau-de-bord-dsn/)).

Cette liste ne remplace pas ces outils. Elle les précède et les suit.

1. **Variables rapprochées** : chaque absence, heure supplémentaire ou prime a un justificatif identifié.
2. **Comparaison M / M-1** : les écarts au-delà de ton seuil ont une explication écrite.
3. **MNS** : le paramétrage intègre les contributions patronales de protection sociale complémentaire et, le cas échéant, la participation du CSE.
4. **Code APE** : le nouveau code figure sur chaque bulletin, établissement par établissement.
5. **Événements du mois** : les événements qui doivent faire l'objet d'un signalement en DSN, selon la documentation officielle en vigueur, ont bien été signalés. Nous n'avons pas vérifié la liste précise de ces signalements : reporte-toi à la documentation DSN.
6. **Autocontrôle officiel** : le fichier est passé dans DSN-Val ou la brique de contrôle, et chaque alerte est traitée.
7. **Validation nominative** : une personne identifiée valide les bulletins et la DSN, avec une trace.
8. **Après dépôt** : les CRM sont lus, classés et traités.

L'IA peut préparer les points 1 à 5 et le tri du point 8. Les points 6 et 7 restent dans tes mains.

## Données des salariés : ce que dit la CNIL et ce que nous recommandons

La paie, c'est un concentré de données personnelles : salaire, absences, arrêts, situation familiale. La CNIL rappelle que les employeurs utilisent ces données pour la gestion du personnel et que les salariés ont des droits sur leurs données ([CNIL, thématique Travail](https://www.cnil.fr/fr/thematiques-communes/travail)).

### Ce qu'il ne faut pas saisir

Avec un service d'IA grand public, la CNIL recommande de ne jamais partager de données personnelles ni d'informations confidentielles, d'utiliser des adresses professionnelles dédiées et de désactiver la réutilisation des données quand c'est possible ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Concrètement : pas de bulletin, d'arrêt de travail ni d'export de paie dans un service d'IA grand public, qu'il soit gratuit ou payant.

### Offres, hébergement et contrat

Pour des données de collaborateurs, la CNIL juge généralement plus sûr un déploiement sur site. En cloud, il faut un contrat de sous-traitance qui précise responsabilités et accès autorisés, et les transferts hors UE doivent être encadrés ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Si tu relies l'IA à ta propre base documentaire contenant des données personnelles, tu es responsable de ce traitement.

Dans sa FAQ du 18 juillet 2024, la CNIL recommande une charte interne (usages autorisés et interdits), la formation des utilisateurs et des contrôles réguliers. En attendant ses recommandations ultérieures, elle conseille d'associer le DPO et, le cas échéant, de réaliser une analyse d'impact (AIPD) ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Ce sont des recommandations de l'autorité, pas des obligations détaillées par cette page. Pour poser ta charte, notre guide sur [la charte IA en entreprise](/blog/charte-ia-en-entreprise-definir-les-usages-les-donnees-ed-15/) détaille la démarche.

### Accès : notre recommandation

Chez Althoce, nous conseillons de démarrer en **lecture seule** dans le logiciel de paie : l'IA consulte, elle n'écrit pas. C'est un choix de prudence de notre part, pas une exigence formulée par la CNIL. Ajoute un accès par personne et une trace de chaque consultation.

## Répondre aux questions des salariés sans créer de risque

« Pourquoi mon net social a changé ? » : il est possible que des salariés posent ce type de question en janvier. Un assistant peut préparer une réponse, à une condition : s'appuyer uniquement sur des documents validés (note interne sur le MNS, accord de prévoyance, FAQ RH relue).

La CNIL estime qu'un outil d'aide à la rédaction présente moins de risques qu'un système d'aide à la décision visant des personnes ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Garde donc l'assistant du côté rédaction : il propose, un humain relit et envoie. Aucune réponse sur un cas individuel sans validation.

## Cabinets d'expertise comptable : la paie pour compte de clients

Quand ton cabinet gère la paie de plusieurs clients, chaque dossier est un périmètre séparé. Une IA qui compare deux mois pour le client A ne doit jamais voir les données du client B.

La répartition des rôles au sens du RGPD (responsable de traitement, sous-traitant) entre le cabinet, ses clients et un fournisseur d'IA n'est pas traitée dans les sources lues pour cet article : vérifie-la avec ton DPO. Pour l'IA dans la production comptable des cabinets, voir notre page [IA pour les cabinets d'expertise comptable](/secteurs/comptabilite/).

## Ce qu'apporte une approche sur mesure

Avant de confier un contrôle à un assistant généraliste, teste ce qu'il sait réellement de ton logiciel, de tes seuils et de tes établissements. Une intégration sur mesure part au contraire de ta paie réelle :

- **les bonnes sources** : seulement les logiciels et les données que tu autorises, avec un accès par personne ;
- **les bons droits** : notre [connecteur MCP sur mesure](/connecteur-mcp/) permet de régler chaque type d'action sur « autorisé », « soumis à votre accord » ou « bloqué », avec chaque action tracée. Il s'installe en local, sur tes serveurs ou sur un serveur hébergé en France. La page mentionne notamment Silae côté paie et précise qu'Althoce n'est affilié à aucun des éditeurs de logiciels qu'elle cite. Elle indique aussi que les démarches DSN peuvent être préparées par l'IA, avec des dépôts soumis à accord. Pour la paie, nous recommandons d'aller plus loin et de bloquer tout dépôt côté IA : la DSN part du logiciel de paie, après ta validation ;
- **tes contrôles** : la liste ci-dessus, avec tes propres seuils, sert de base pour définir ce que l'IA prépare et ce que tu valides.

Voir aussi notre page [automatisation IA](/services/automatisation-ia/). Et pour que ton équipe sache relire une sortie d'IA avec un œil critique, tu peux [découvrir nos formations IA](/services/formation-ia/).

## Questions fréquentes

### L'IA peut-elle calculer les bulletins de paie ?

Nous recommandons de ne pas lui confier ce calcul. Pour le MNS 2027, Service-public demande aux employeurs de modifier le paramétrage de leurs logiciels de paie ; il ne se prononce pas sur l'IA. L'IA peut vérifier que les résultats évoluent comme attendu.

### L'IA peut-elle déposer la DSN ?

Nous recommandons de ne pas la laisser déposer. L'API DSN permet au logiciel de paie ou à un concentrateur de s'authentifier sur le point de dépôt. Côté IA, nous conseillons de bloquer toute action de dépôt.

### Que vérifier en priorité sur la paie de janvier 2027 ?

Le MNS (contributions patronales de protection sociale complémentaire, participation éventuelle du CSE) et le nouveau code APE de chaque établissement sur les bulletins.

### Puis-je coller un bulletin dans un assistant IA grand public ?

Non, selon la recommandation de la CNIL pour les services grand public. Pour des données de collaborateurs, elle juge généralement plus sûr un déploiement sur site ; en cloud, il faut un contrat de sous-traitance et des transferts hors UE encadrés. Un contrat ne suffit pas à lui seul : vois avec ton DPO, AIPD le cas échéant.

### L'usage de l'IA en paie est-il classé « à haut risque » ?

Nous n'avons lu aucune source officielle qui l'affirme. Ne présume ni dans un sens ni dans l'autre : fais vérifier ton usage précis.

### Les contrôles IA remplacent-ils DSN-Val ?

Non. Ils se placent avant et après les outils officiels d'autocontrôle et les comptes rendus métier, jamais à leur place.

## Passer à la pratique

L'IA peut alléger la préparation de la paie si chacun reste à sa place : l'IA prépare, le logiciel calcule, le gestionnaire valide. Commence par un usage simple, comme la comparaison M / M-1 en lecture seule, avec des données encadrées et une validation nominative. Pour cadrer ce premier usage avec ton équipe, tu peux [nous contacter](/contact/).
