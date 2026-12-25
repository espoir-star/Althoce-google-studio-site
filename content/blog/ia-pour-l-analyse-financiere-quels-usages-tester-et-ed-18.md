---
title: "IA et analyse financière : usages à tester et méthode de contrôle"
description: "IA analyse financière : quels usages tester en direction financière, quelles limites poser et comment relier chaque commentaire à une cellule du tableau source."
slug: "ia-pour-l-analyse-financiere-quels-usages-tester-et-ed-18"
category: "Guide"
author: "Althoce"
publishedAt: "2026-12-25T07:04:58.580+01:00"
updatedAt: "2026-12-25T07:04:58.580+01:00"
readingTime: 5
keywords:
  - "ia analyse financière"
  - "ia contrôle de gestion"
  - "commenter écarts budget réel avec l'ia"
  - "vérifier résultats ia finance"
  - "ia pour daf"
image: "/blog/covers/ia-pour-l-analyse-financiere-quels-usages-tester-et-ed-18-cover.png"
imageAlt: "Illustration IA analyse financière : un fil relie une cellule surlignée d'un tableau à une note qu'un contrôleur de gestion vérifie à la loupe"
canonicalUrl: "https://althoce.com/blog/ia-pour-l-analyse-financiere-quels-usages-tester-et-ed-18/"
published: true
---

L'IA en analyse financière est utile pour rédiger, résumer et repérer des points à examiner, pas pour calculer ni décider à ta place. La règle simple : les chiffres restent dans ton tableur ou ton ERP, l'IA commente des écarts déjà calculés, et chaque phrase produite doit pouvoir être reliée à une cellule source. Ce guide te donne une matrice tâches/limites et un exercice fictif pour tester sans prendre de risque.

Il s'adresse aux DAF et aux responsables contrôle de gestion qui travaillent sur des analyses internes. Il ne traite ni de trading, ni de conseil en investissement, ni de notation de clients. Nous parlons ici de méthode, pas d'obligations réglementaires. Si ton sujet est la chaîne complète de reporting, nous l'avons traité à part dans [notre article sur le reporting financier relié à ses sources](/blog/automatiser-le-reporting-financier-relier-chaque-chiffre-a-sa-ed-06/).

## Pourquoi l'IA en analyse financière demande une vérification systématique

Imagine un stagiaire très rapide qui écrit avec aplomb. C'est une image utile, à condition de savoir ce que dit l'autorité de protection des données. Dans sa FAQ publiée le 18 juillet 2024, la CNIL rappelle que ces modèles [« ne sont pas des bases de connaissance »](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) et qu'ils ne sont pas toujours reliés à des bases de connaissances actualisées. Ils fonctionnent par probabilités et peuvent produire des résultats faux mais crédibles, appelés « hallucinations ». Leur faire trop confiance sans contrôle peut conduire à des décisions erronées.

Il s'agit de recommandations de la CNIL, pas d'obligations légales. La même FAQ recommande de vérifier que les réponses sont exactes, d'alerter les utilisateurs sur le « biais d'automatisation » (que la CNIL décrit comme le risque de perte de confiance ou de compétence lié à une utilisation excessive du système) et présente comme une bonne pratique le fait de ne jamais reproduire les réponses telles quelles. Elle rappelle aussi qu'en général, c'est l'organisation qui utilise l'outil qui est juridiquement responsable d'un mauvais usage par son personnel.

Même discours côté éditeur. Sur sa page consacrée à [Copilot dans Excel](https://support.microsoft.com/fr-fr/excel/copilot/data-insights-with-copilot-in-excel), Microsoft indique que l'outil peut résumer des données, faire ressortir des tendances et des valeurs aberrantes, proposer ou expliquer des formules, et demande d'examiner, modifier et vérifier tout ce qu'il produit. La page indique s'appliquer notamment à Excel pour Microsoft 365, Excel 2024 et Excel pour le web. L'accès réel selon ta licence ou ta langue n'est pas vérifié ici.

Pour situer l'enjeu, selon l'[Insee](https://www.insee.fr/fr/statistiques/9025878) (Insee Première n° 2120, juillet 2026), 18 % des entreprises de 10 salariés ou plus déclarent utiliser l'IA en 2025. Le champ couvre les secteurs principalement marchands, hors agriculture, finance et assurance. Les entreprises qui s'en servent pour la comptabilité, le contrôle de gestion ou la gestion financière emploient 30 % des salariés du champ, contre 14 % en 2024. Attention : cet indicateur est une part des effectifs, pas une part des entreprises, et l'usage ponctuel et individuel par des salariés n'est en principe pas compté.

## Le principe : séparer calcul, rédaction et décision

Nous proposons de découper chaque usage en trois couches. C'est la clé pour savoir quoi vérifier.

1. **Le calcul** se fait dans un outil déterministe : ton tableur ou ton ERP, avec des formules que n'importe qui peut relire. Déterministe veut dire que la même entrée donne toujours le même résultat, comme une calculatrice.
2. **La rédaction et le repérage** sont confiés à l'IA : commenter un écart, résumer une note, signaler une ligne inhabituelle, proposer une formulation.
3. **La décision** revient au DAF ou au contrôleur de gestion, qui valide, corrige ou rejette.

Pourquoi ne pas laisser le modèle calculer ? Parce que la CNIL rappelle que ces modèles fonctionnent par probabilités et peuvent produire des résultats inexacts mais plausibles. Nous te conseillons d'en faire une consigne de test : donne-lui un tableau dont tu connais les totaux et compare. Même si le test passe, garde le calcul dans le tableur : c'est la couche que tu peux faire relire formule par formule.

## La matrice tâches/limites de l'IA en contrôle de gestion

Voici la matrice que nous proposons pour choisir tes premiers tests. Elle se lit ligne par ligne : ce que l'IA peut préparer, le risque principal, le contrôle humain, et ce qui ne quitte jamais l'outil de calcul.

| Tâche | Ce que l'IA prépare | Risque principal | Contrôle humain | Reste dans l'outil de calcul |
|---|---|---|---|---|
| Commenter des écarts budget/réel | Un premier jet de commentaire, ligne par ligne | Cause inventée, chiffre mal recopié | Chaque phrase renvoie à une cellule, recalcul | Écarts en valeur et en pourcentage |
| Repérer des valeurs atypiques | Une liste de lignes à examiner | Faux signal ou oubli d'une anomalie | Revue des lignes signalées et d'un échantillon non signalé | Seuils d'alerte et filtres |
| Expliquer une formule héritée | Une explication en français courant | Explication fausse mais convaincante | Test de la formule sur un cas connu | La formule elle-même |
| Résumer une note interne ou un contrat fournisseur | Une synthèse des clauses à impact financier | Clause omise ou déformée | Relecture des passages cités dans le document source | Montants, échéances, indexations |
| Préparer des scénarios de prévision | Une liste d'hypothèses à discuter | Prévision présentée comme certaine | Hypothèses validées en réunion, chiffrage par formule | Le modèle de prévision |
| Rédiger une synthèse pour le comité de direction | Une trame et des formulations | Ton trop affirmatif, oubli des réserves | Relecture du DAF avant diffusion | Tous les chiffres cités |

La CNIL recommande de [partir de besoins concrets](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) et note qu'un outil d'aide à la rédaction pour les salariés présente moins de risques qu'un outil d'aide à la décision qui concerne des clients, des candidats ou des citoyens. Plusieurs tâches de la matrice relèvent de l'aide à la rédaction, l'exemple que la CNIL présente comme moins risqué. Celles qui préparent une décision (repérage d'anomalies, scénarios de prévision) appellent un contrôle renforcé.

## Exercice fictif : commenter les écarts budget/réel avec l'IA

L'exemple suivant est entièrement fictif. Nous te le proposons comme exercice à réaliser avec ton équipe, sur des données inventées.

### Le tableau source (fictif)

Colonnes : A poste, B budget, C réel, D écart = C moins B, E écart en % = D divisé par B. Tous les calculs sont faits par formule dans le tableur.

| Ligne | A : Poste | B : Budget (€) | C : Réel (€) | D : Écart (€) | E : Écart (%) |
|---|---|---|---|---|---|
| 2 | Chiffre d'affaires | 1 200 000 | 1 140 000 | -60 000 | -5,0 % |
| 3 | Achats consommés | 480 000 | 510 000 | +30 000 | +6,25 % |
| 4 | Frais de personnel | 360 000 | 352 000 | -8 000 | -2,2 % |
| 5 | Transport | 60 000 | 75 000 | +15 000 | +25,0 % |
| 6 | Loyers | 48 000 | 48 000 | 0 | 0,0 % |

Vérification des calculs : 1 140 000 moins 1 200 000 donne -60 000, soit -5,0 % de 1 200 000. 510 000 moins 480 000 donne 30 000, soit 6,25 % de 480 000. 352 000 moins 360 000 donne -8 000, soit environ -2,2 % de 360 000. 75 000 moins 60 000 donne 15 000, soit 25 % de 60 000. Les loyers ne varient pas : écart nul.

### Ce qu'on demande à l'IA

Un modèle de requête (la CNIL parle de [« prompts types »](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) pour des tâches identifiées) pourrait ressembler à ceci : « À partir du tableau fourni, rédige un commentaire des écarts. Ne calcule rien. Cite la cellule pour chaque chiffre. N'invente aucune cause : si la cause n'apparaît pas dans le tableau, écris "cause à confirmer". »

### Une réponse fictive à contrôler

Pour l'exercice, voici une réponse inventée par nos soins. Elle n'a pas été produite par un outil réel. Elle contient volontairement deux erreurs à repérer.

1. « Le chiffre d'affaires est inférieur au budget de 60 000 € (D2), soit -5,0 % (E2). Cause à confirmer. »
2. « Les achats consommés dépassent le budget de 35 000 € (D3), soit +6,25 % (E3). Cause à confirmer. »
3. « Les frais de personnel sont inférieurs au budget de 8 000 € (D4), soit -2,2 % (E4). Cause à confirmer. »
4. « Le transport dépasse le budget de 15 000 € (D5), soit +25,0 % (E5), en raison de la hausse du prix du carburant. »
5. « Les loyers sont conformes au budget (D6). »

### La procédure de contrôle : relier chaque commentaire à une cellule

Voici la méthode que nous te proposons, phrase par phrase :

1. **Une référence par chiffre.** Chaque montant ou pourcentage cité doit renvoyer à une cellule. Une phrase sans référence est supprimée ou renvoyée à l'auteur.
2. **Comparer la valeur citée à la cellule.** Ouvre la cellule indiquée et compare. Dans la phrase 2, le texte annonce 35 000 € alors que D3 contient 30 000 € : le chiffre est mal recopié, la phrase est corrigée.
3. **Isoler les causes.** Toute explication qui ne figure pas dans le tableau est marquée « à confirmer ». Dans la phrase 4, la hausse du prix du carburant n'apparaît nulle part dans le tableau : la cause est inventée et doit être retirée, puis demandée au responsable opérationnel concerné.
4. **Vérifier la cohérence d'ensemble.** Assure-toi qu'aucune ligne n'est oubliée et que les écarts les plus importants sont bien mis en avant : ici, le plus fort écart en valeur est celui du chiffre d'affaires (-60 000 €, D2) et le plus fort écart en pourcentage celui du transport (+25,0 %, E5).
5. **Valider et tracer.** Le DAF ou le contrôleur de gestion valide la version finale. Nous te conseillons de conserver la version du tableau utilisée, la date et le nom du valideur à côté du commentaire.

Si l'équipe repère les deux erreurs de cette réponse fictive, tu disposes d'une grille simple à réutiliser sur tes vrais tableaux. Si elle les laisse passer, c'est le signe que la vérification cellule par cellule doit devenir une étape obligatoire avant toute diffusion.

## En résumé

Garde le calcul dans ton tableur ou ton ERP, confie à l'IA un premier jet de rédaction ou de repérage, et réserve la décision à un humain qui vérifie chaque phrase contre une cellule source. Commence par une tâche de rédaction à faible risque de la matrice, teste-la sur des données fictives, puis élargis.
