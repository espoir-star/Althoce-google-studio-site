---
title: "Mistral 5 et IA souveraine : ce qui change pour ton entreprise"
description: "Mistral 5 Nano et Flash sont sortis en aperçu. Mistral et IA souveraine : ce que disent la licence et la CNIL, et 6 questions pour choisir ton déploiement."
slug: "mistral-5-et-ia-souveraine-ce-que-les-nouveaux-ed-34"
category: "Guide"
author: "Althoce"
publishedAt: "2026-12-22T07:06:08.312+01:00"
updatedAt: "2026-12-22T07:06:08.312+01:00"
readingTime: 11
keywords:
  - "mistral ia souveraine"
  - "mistral 5 nano flash"
  - "licence mistral poids ouverts"
  - "héberger un modèle mistral"
  - "mistral souveraineté données"
image: "/blog/covers/mistral-5-et-ia-souveraine-ce-que-les-nouveaux-ed-34-cover.png"
imageAlt: "Illustration Mistral et IA souveraine : une dirigeante choisit entre trois chemins pour faire tourner un même modèle, chez l'éditeur, dans un cloud ou dans une salle interne."
canonicalUrl: "https://althoce.com/blog/mistral-5-et-ia-souveraine-ce-que-les-nouveaux-ed-34/"
published: true
---

Le 17 décembre 2026, Mistral a publié en aperçu deux modèles, Mistral 5 Nano et Mistral 5 Flash, avec des poids téléchargeables ([annonce Mistral](https://mistral.ai/news/mistral-5/)). C'est une piste pour qui cherche une alternative européenne, mais le lien entre Mistral et IA souveraine n'est pas automatique : ce qui rend un usage souverain, c'est l'endroit où tourne le modèle, la licence, le sort de tes données et ta capacité à changer de solution. Voici ce qui est réellement sorti, et une grille pour décider si cela te concerne.

*Informations relevées le 22 décembre 2026 sur les pages officielles de Mistral AI et de la CNIL citées ci-dessous. Le texte intégral de la licence, la carte Hugging Face de Flash et la page « Regional inference » de la documentation Mistral n'ont pas été lus.*

## Ce que Mistral a annoncé le 17 décembre 2026

Dans son [annonce du 17 décembre 2026](https://mistral.ai/news/mistral-5/), Mistral présente la préversion de la famille Mistral 5, qu'elle surnomme « NemoChonks ». Deux modèles la composent : **Mistral 5 Nano** et **Mistral 5 Flash**. Ils ont été développés avec NVIDIA dans le cadre de la « Nemotron Coalition » : préentraînement mené avec les équipes Nemotron, post-entraînement réalisé par Mistral.

Point essentiel pour un dirigeant : ce sont des **préversions**. L'annonce le dit en toutes lettres et prévient que d'autres améliorations arrivent. Les [notes de version](https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview) parlent de « Public Preview » sur l'API Mistral, avec publication en poids ouverts. Aucune date de version finale n'est indiquée.

Selon l'annonce, on peut y accéder de trois façons : télécharger les poids sur Hugging Face, passer par OpenRouter ou par la plateforme Mistral, ou les utiliser dans Mistral Vibe pour les abonnés payants.

L'annonce contient aussi des comparaisons de performance avec d'autres modèles. Ce sont des affirmations de Mistral, sur des tests choisis par Mistral. Nous ne les reprenons pas : seul un test sur tes propres cas te dira si le modèle te convient.

### Ce que disent les fiches, et où elles divergent

Quelques mots de vocabulaire d'abord. Les **paramètres** sont les réglages internes appris par le modèle : plus il y en a, plus le modèle est gros. Les **paramètres actifs** sont ceux réellement mobilisés pour produire chaque mot, un peu comme un grand cabinet où seuls quelques associés travaillent sur un dossier donné. Un **token** est un morceau de mot. La **fenêtre de contexte** est la quantité de texte que le modèle peut lire d'un coup.

| Élément | Annonce | Notes de version et fiches |
|---|---|---|
| Nano, paramètres | 95B dont 7B actifs | 95B dont 6,7B actifs dans les notes de version et le texte de la [fiche Nano](https://docs.mistral.ai/models/mistral-5-nano), 95,2B dans le tableau de cette fiche |
| Flash, paramètres | 422B dont 24B actifs | 422B dont 24,1B actifs dans les notes de version ; la [fiche Flash](https://docs.mistral.ai/models/mistral-5-flash) dit 422B dont 24B actifs dans son texte et 422,1B dont 24,1B dans son tableau |
| Contexte | non détaillé | 1M de tokens en entrée, jusqu'à 256K en sortie ([notes de version](https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview)) |
| Entrées | multimodal, sans détail | texte et image |
| Fonctions | non détaillé | appel de fonctions, sorties structurées, traitement par lots, connecteurs |
| Mémoire GPU nécessaire | « un seul GPU Hopper » pour Nano | « N/A » dans les deux fiches |

Les écarts sont faibles, mais ils existent, y compris à l'intérieur d'une même fiche : cite toujours la page que tu as lue. La [carte Hugging Face officielle de Nano](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview) indique comme matériel « 1x H100 or 1x H200 (FP8) ». Cette même carte mentionne une précision MXFP4 (une façon de compresser les poids), alors que la ligne matériel parle de FP8 : un point à clarifier avec l'éditeur ou ton intégrateur. Pour Flash, nous n'avons pas lu d'indication de matériel : ce point reste inconnu ici.

## Poids ouverts, pas « open source » : ce que dit la licence

Les **poids**, c'est le fichier qui contient ce que le modèle a appris. Les télécharger revient à récupérer le moteur pour le faire tourner chez toi ou chez un hébergeur de ton choix. « Poids ouverts » ne veut pas dire « open source » au sens strict : tout dépend des conditions de la licence.

Le nom de la licence varie selon les pages : « Mistral Ecosystem Open-Weight 5 license » dans l'annonce, « Mistral Ecosystem Open-Weight » et « Mistral Ecosystem Open Weight License » sur les fiches, « Mistral 5 Ecosystem Open-Weight License » sur la carte Hugging Face. L'annonce et la carte Hugging Face de Nano la décrivent comme une licence MIT modifiée.

Ce que nous avons lu de plus précis figure sur la [carte Hugging Face de Nano](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview) :

- usage commercial et non commercial autorisé ;
- accord séparé avec Mistral exigé pour exploiter une activité de « Model-as-a-Service » (revendre l'accès au modèle comme un service) ;
- accord séparé exigé aussi pour les organisations dont le chiffre d'affaires annuel dépasse 1 milliard de dollars, ou l'équivalent ;
- l'usage ne doit pas porter atteinte aux droits de tiers.

Ce qui n'est pas vérifié : nous n'avons lu ni la carte de Flash ni le texte intégral de la licence. Nous ne pouvons donc pas confirmer que les mêmes conditions s'appliquent à Flash, ni la portée exacte du seuil pour un usage purement interne. Avant tout projet, fais lire le texte complet par ton juriste.

## Mistral et IA souveraine : pourquoi le modèle ne suffit pas

Un modèle conçu en France est un bon point de départ. Mais imagine un coffre-fort fabriqué en France, installé dans un local que tu ne contrôles pas : la nationalité du coffre ne dit rien de qui détient les clés.

Chez Althoce, nous proposons d'analyser la souveraineté d'un usage à partir de quatre éléments :

1. **Où tourne le modèle** : sur les serveurs de l'éditeur, chez un hébergeur, ou chez toi.
2. **La licence** : ce qu'elle t'autorise et à quelles conditions.
3. **Le sort des données** : qui peut y accéder, où elles transitent, combien de temps elles sont gardées.
4. **La réversibilité** : ta capacité à changer de modèle ou de prestataire sans tout reconstruire.

Pour l'API de Mistral, nous n'avons pas lu de page officielle précisant le lieu d'exécution ou la durée de conservation des données. La documentation Mistral comporte une rubrique « Regional inference » (visible dans le menu des fiches), que nous n'avons pas lue. Ne suppose rien : consulte-la, pose la question et vérifie la réponse dans le contrat.

## Trois façons d'utiliser un modèle Mistral

Mistral propose à la fois une API hébergée et des poids téléchargeables ([notes de version](https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview)). Cela ouvre trois modes, que la [FAQ de la CNIL sur l'IA générative](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) distingue aussi : API, cloud hébergé, sur site.

| Mode | Où tourne le modèle | Qui maîtrise le système | Contrat à prévoir | Données à éviter ou à encadrer |
|---|---|---|---|---|
| API de Mistral | sur l'infrastructure de Mistral (lieu non vérifié ici) | selon la CNIL, « quasi exclusivement » le fournisseur | clauses sur les transferts hors UE à vérifier | éviter autant que possible les données personnelles |
| Cloud en France | chez un hébergeur que tu choisis, avec les poids téléchargés | toi et l'hébergeur | contrat de sous-traitance précisant responsabilités et accès | à arbitrer avec ton DPO selon le contrat et la sécurité |
| Serveurs de l'entreprise | dans tes locaux ou ton centre de données | toi, y compris la maintenance | contrats de matériel et de support | mode jugé généralement plus sûr par la CNIL pour les données sensibles |

Pour l'auto-hébergement de Nano, la [carte Hugging Face](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview) indique un logiciel de service dérivé de vLLM et maintenu par Mistral. Il expose une interface compatible avec celle d'OpenAI et, par défaut, il écoute sur localhost (la machine elle-même). Pour un responsable, retiens ceci : il faut quelqu'un capable d'installer, sécuriser et mettre à jour ce logiciel. Notre article sur [le choix entre tes serveurs et un prestataire](/blog/ia-sur-tes-serveurs-ou-chez-un-prestataire-comment-ed-16/) détaille cet arbitrage.

## Ce que recommande la CNIL

La [FAQ de la CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) date du 18 juillet 2024, avant Mistral 5. Elle reste utile, car elle raisonne en modes de déploiement, pas en marques.

Pour des données personnelles ou des documents sensibles ou stratégiques, la CNIL écrit qu'il « semble généralement plus opportun et plus sécurisé » de privilégier le déploiement sur site. C'est une **recommandation**, pas une obligation. Elle reconnaît le coût de ce choix et admet le cloud, à condition d'un contrat de sous-traitance avec l'hébergeur (et, le cas échéant, avec le fournisseur d'IA) qui précise responsabilités et accès. Si les données personnelles peuvent sortir de l'UE, le traitement doit être encadré.

La CNIL recommande aussi une charte interne des usages autorisés et interdits, la vérification de la licence, la vérification de la robustesse du système pour les tâches visées (en privilégiant des systèmes déjà éprouvés, voire avec une évaluation sur mesure), l'association du DPO et, si besoin, une analyse d'impact. Elle précise que l'affiner (fine-tuning, c'est-à-dire le réentraîner avec tes données) te rend responsable de cet affinage, et que le relier à ta propre base documentaire (RAG, comme lui donner accès à tes archives) te rend responsable de ce traitement lorsque cette base contient des données personnelles. Pour poser ce cadre, voir notre article sur [la charte IA en entreprise](/blog/charte-ia-en-entreprise-definir-les-usages-les-donnees-ed-15/).

## Confidentialité : réglages, accès et données à ne pas saisir

**Offres et réglages.** Quel que soit le mode, lis les conditions de l'offre que tu utilises : conservation des requêtes, usage éventuel pour l'entraînement, lieu de traitement. Nous ne les avons pas vérifiées pour l'API Mistral : c'est à faire avant tout essai réel.

**Droits d'accès.** Décide qui peut interroger le modèle, sur quels dossiers, et qui peut lire les journaux de requêtes. Notre conseil : limite les droits d'accès, même sur un modèle installé chez toi.

**Données à ne pas saisir tant que le cadre n'est pas validé :** données personnelles de clients, pièces couvertes par le secret professionnel, données de santé, éléments stratégiques non publics. Pour tester, utilise des documents fictifs ou anonymisés.

**Angle des professions réglementées.** Mistral écrit lui-même, sur la [carte Hugging Face de Nano](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview), que Nano Preview n'est pas conçu pour le conseil juridique, le diagnostic médical ou d'autres décisions à fort enjeu sans revue humaine, et qu'il peut produire des informations inexactes ou inventées. Pour un cabinet d'avocats, une étude notariale ou un cabinet d'expertise comptable, l'IA prépare un document, le professionnel le valide. Les règles de secret propres à chaque profession sont à vérifier dans ses textes : ne transpose pas celles d'un métier à un autre. Nos pages consacrées au [secteur du droit](/secteurs/droit/) et à l'[expertise comptable](/secteurs/comptabilite/) présentent ces contextes.

## Grille en 6 questions avant de choisir un modèle souverain

1. **Quelles données ?** Personnelles, secret professionnel, stratégiques, ou seulement publiques ? La réponse oriente vers l'API, le cloud ou le sur site.
2. **Où tourne le modèle, et sous quel contrat ?** Lieu d'exécution écrit noir sur blanc, contrat de sous-traitance, clauses de transfert hors UE.
3. **Quelle licence s'applique à ta structure ?** Activité de Model-as-a-Service, seuil de chiffre d'affaires, texte intégral lu par un juriste, carte de Flash à consulter si tu la vises.
4. **Quel matériel et quelles compétences ?** Pour Nano, la carte Hugging Face indique une carte H100 ou H200. Il faut aussi des personnes pour l'installer et la sécuriser.
5. **Qui maintient et met à jour ?** Ce sont des préversions : prévois qui suit les nouvelles versions, les teste et décide de les déployer.
6. **Quels tests sur tes propres cas, et quelle sortie possible ?** Définis la tâche, les documents de test, la personne qui valide, et la façon de changer de modèle si le résultat ne convient pas.

**Exemple hypothétique.** Un cabinet d'avocats veut savoir si Nano peut préparer une chronologie à partir de pièces d'un dossier. Données utilisées : un dossier clos et anonymisé. Travail préparé : une chronologie datée avec, pour chaque ligne, la pièce d'origine. Source à contrôler : les pièces elles-mêmes. Validation : l'avocat responsable, ligne par ligne. Si les erreurs sont trop fréquentes, le test s'arrête là.

## Ce qu'apporte une approche sur mesure

Un modèle seul ne fait rien de ta journée. Ce qui compte, c'est la tâche précise, les documents autorisés, les contrôles et la personne qui valide. Une approche sur mesure part de ton cas : on choisit avec toi les modèles, l'hébergement et les accès selon la sensibilité de tes données, et on fait des essais sur tes cas.

Chez Althoce, nous créons des [agents IA sur mesure](/services/agents-ia/) pour les professions réglementées et les entreprises à fortes exigences. Si tu veux passer à la pratique avec une [plateforme d'agents IA installée dans un cloud en France ou sur tes propres serveurs](/ia-souveraine/), la page La Centrale présente notre approche. Aucun outil ne garantit à lui seul la souveraineté ou le respect du secret professionnel : c'est l'ensemble du dispositif qui compte.

## Questions fréquentes

### Mistral 5 est-il prêt pour la production ?
Mistral présente Nano et Flash comme des préversions, en « Public Preview ». Aucune date de version finale n'est publiée. Teste avant d'engager un usage critique.

### Utiliser Mistral rend-il mon IA souveraine ?
Non, pas à lui seul. Tout dépend d'où tourne le modèle, de la licence, du sort des données et de la réversibilité.

### Puis-je utiliser Mistral 5 gratuitement dans mon entreprise ?
La [carte de Nano](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview) autorise l'usage commercial, mais exige un accord séparé pour le Model-as-a-Service et au-delà d'1 milliard de dollars de chiffre d'affaires annuel. Fais lire le texte intégral, non vérifié ici.

### La CNIL impose-t-elle le déploiement sur site ?
Non. Elle le juge généralement plus opportun et plus sécurisé pour les données sensibles, et admet le cloud avec un contrat adapté.

### Quel matériel faut-il pour Nano ?
La carte Hugging Face indique une carte H100 ou H200. Les fiches de la documentation n'affichent pas de besoin mémoire chiffré.

### Puis-je y mettre des dossiers couverts par le secret professionnel ?
Pas avant d'avoir validé le mode de déploiement, les contrats, les accès et les règles de ta profession. Commence par des documents fictifs ou anonymisés.

## En résumé

Mistral 5 Nano et Flash élargissent le choix de modèles à poids ouverts, sous une licence à conditions. La souveraineté, elle, se construit : lieu d'exécution, contrat, accès, tests et validation humaine. Si tu veux en parler à partir de ton propre cas, tu peux [nous contacter](/contact/).
