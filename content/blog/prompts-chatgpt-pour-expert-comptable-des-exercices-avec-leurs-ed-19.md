---
title: "Prompt ChatGPT pour expert-comptable : un exercice avec contrôles"
description: "Un prompt ChatGPT pour expert-comptable à tester sur pièces fictives : réponse attendue, contre-exemples et grille de vérification pour contrôler chaque sortie."
slug: "prompts-chatgpt-pour-expert-comptable-des-exercices-avec-leurs-ed-19"
category: "Guide"
author: "Althoce"
publishedAt: "2026-12-09T07:06:58.817+01:00"
updatedAt: "2026-12-09T07:06:58.817+01:00"
readingTime: 10
keywords:
  - "prompt chatgpt expert comptable"
  - "prompt chatgpt rapprochement bancaire"
  - "chatgpt cabinet comptable exercice"
  - "vérifier une réponse chatgpt comptabilité"
  - "prompts types cabinet d'expertise comptable"
image: "/blog/covers/prompts-chatgpt-pour-expert-comptable-des-exercices-avec-leurs-ed-19-cover.png"
imageAlt: "Illustration d'un exercice de prompt ChatGPT pour expert-comptable : deux colonnes de pièces reliées par des fils, une main vérifie à la loupe un rapprochement incertain."
canonicalUrl: "https://althoce.com/blog/prompts-chatgpt-pour-expert-comptable-des-exercices-avec-leurs-ed-19/"
published: true
---

Un bon prompt ChatGPT pour expert-comptable ne se juge pas à sa formulation, mais à la façon dont tu contrôles ce qu'il produit. Nous te proposons ici un exercice complet sur un rapprochement bancaire fictif : les pièces, le prompt, la réponse attendue calculée à la main, des contre-exemples et une grille de vérification. Tu peux le faire tourner avec ton équipe avant d'autoriser le moindre usage sur un vrai dossier.

## Pourquoi un seul exercice vaut mieux qu'une liste de prompts ChatGPT pour expert-comptable

Une liste de prompts à copier ne suffit pas : sans réponse attendue ni contre-exemple, rien ne permet de juger une sortie. Pour un associé ou un responsable de production, c'est pourtant la seule question utile : est-ce que mon collaborateur saura voir l'erreur ?

Pense à un exercice de révision avec son corrigé. Le sujet seul ne t'apprend rien. C'est la comparaison entre ta copie et le corrigé qui forme l'œil. Nous appliquons la même logique ici :

1. des pièces fictives publiées en entier ;
2. un prompt construit pour limiter ce que l'outil a le droit de faire ;
3. une réponse attendue établie à la main, avant tout essai ;
4. des contre-exemples de sorties fautives à savoir reconnaître ;
5. une grille qui dit qui contrôle quoi.

Le choix du rapprochement bancaire n'est pas un hasard. C'est une tâche documentaire délimitée, avec des données simples (dates, libellés, montants) et une source contrôlable : le relevé lui-même.

## Avant l'exercice : aucune donnée client, même « pour essayer »

L'expert-comptable est tenu au secret professionnel par l'article 21 de l'ordonnance de 1945, et sa violation expose à la sanction pénale de l'article 226-13 du Code pénal, selon [une publication de l'Ordre Paris Île-de-France du 30 juin 2021](https://lefrancilien.oec-paris.fr/reglementation/secret-professionnel-expert-comptable-administration/). Cette même publication précise que le secret couvre aussi les informations déduites dans l'exercice de la profession. Elle ne traite pas de l'IA : nous ne lui prêtons donc aucune analyse sur les outils.

De son côté, la CNIL recommande de ne jamais partager d'informations confidentielles avec un service d'IA grand public, y compris les données couvertes par des obligations de déontologie ([questions-réponses CNIL sur l'IA générative](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Ce sont des recommandations, pas des obligations propres à ta profession, mais elles tracent une ligne claire.

Et les offres professionnelles ? Selon [la page confidentialité entreprise d'OpenAI](https://openai.com/enterprise-privacy/) (mise à jour le 8 janvier 2026), les données de ChatGPT Business, Enterprise et de l'API ne servent pas à entraîner les modèles par défaut. La même page indique que les administrateurs Business peuvent voir et exporter les conversations, et que du personnel autorisé d'OpenAI peut y accéder, notamment pour enquêter sur des abus. Elle précise aussi que les données des services pour particuliers servent à l'entraînement. Aucune source que nous avons lue n'établit qu'un usage Business serait compatible avec ton secret professionnel. D'où la règle de cet exercice : des pièces 100 % inventées.

## Les pièces fictives de l'exercice

Société fictive : Atelier Fictif SAS. Période : novembre. Tout est inventé, y compris les tiers.

### Pièce 1 : relevé bancaire

| Id | Date | Libellé | Sens | Montant (€) |
|---|---|---|---|---|
| B1 | 03/11 | Prélèvement loyer | Sortie | 1 200,00 |
| B2 | 05/11 | Virement client Dupont Fictif | Entrée | 3 480,00 |
| B3 | 12/11 | Frais bancaires | Sortie | 18,50 |
| B4 | 18/11 | Virement Papeterie Fictive | Sortie | 642,00 |
| B5 | 25/11 | Remise de chèque | Entrée | 950,00 |

### Pièce 2 : extrait du compte 512 (banque)

| Id | Date | Libellé | Sens | Montant (€) |
|---|---|---|---|---|
| G1 | 03/11 | Loyer novembre | Sortie | 1 200,00 |
| G2 | 04/11 | Encaissement facture Dupont Fictif | Entrée | 3 480,00 |
| G3 | 18/11 | Règlement Papeterie Fictive | Sortie | 624,00 |
| G4 | 25/11 | Remise de chèque | Entrée | 950,00 |
| G5 | 28/11 | Règlement Transport Fictif | Sortie | 310,00 |

Nous y avons glissé quatre pièges volontaires : un décalage de date (B2/G2), une ligne absente du grand livre (B3), deux chiffres inversés (B4/G3) et une ligne absente du relevé (G5).

## Le prompt, construit en quatre blocs

Un prompt solide ressemble à une lettre de mission miniature. Il dit qui fait quoi, avec quoi, ce qui est interdit et sous quelle forme rendre le travail.

```
Rôle : tu es assistant de préparation pour un rapprochement bancaire. Tu ne qualifies aucune opération, tu ne proposes aucune écriture comptable et tu n'expliques aucune cause d'écart.

Entrées : ci-dessous, un relevé bancaire (lignes B1 à B5) et un extrait du compte 512 (lignes G1 à G5). Chaque ligne contient un identifiant, une date, un libellé, un sens (entrée ou sortie) et un montant en euros.

Interdits : n'invente aucun montant, aucune ligne, aucune cause. Ne corrige aucun montant. Si une information manque, écris « information absente ».

Sortie : un tableau unique de 10 lignes, une par ligne d'entrée. Colonnes : identifiant ; identifiant rapproché ou « non rapproché » ; statut (rapproché, écart de date, écart de montant, non rapproché) ; commentaire factuel recopiant les dates et montants concernés. Aucun texte avant ni après le tableau. Aucun total.

[coller ici les deux tableaux fictifs]
```

Remarque la dernière consigne : « aucun total ». C'est voulu. Additionner est un calcul déterministe (le résultat est unique et vérifiable). Il se fait dans un tableur, pas dans une réponse générée. La CNIL rappelle que ces modèles « ne sont pas des bases de connaissance » et fonctionnent de façon probabiliste, avec un risque de résultats inexacts mais plausibles ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)).

## La réponse attendue, établie à la main

Voici le corrigé. Rédige toujours le tien avant de lancer l'outil : sinon, tu risques de juger la sortie sur sa seule vraisemblance.

| Id | Rapproché avec | Statut | Commentaire factuel |
|---|---|---|---|
| B1 | G1 | Rapproché | 03/11, 1 200,00 des deux côtés |
| B2 | G2 | Écart de date | 3 480,00 des deux côtés ; 05/11 contre 04/11 |
| B3 | non rapproché | Non rapproché | Aucune ligne de 18,50 dans le 512 |
| B4 | G3 | Écart de montant | 642,00 au relevé, 624,00 au 512 |
| B5 | G4 | Rapproché | 25/11, 950,00 des deux côtés |
| G1 | B1 | Rapproché | Idem B1 |
| G2 | B2 | Écart de date | Idem B2 |
| G3 | B4 | Écart de montant | Idem B4 |
| G4 | B5 | Rapproché | Idem B5 |
| G5 | non rapproché | Non rapproché | Aucune ligne de 310,00 sur le relevé |

Côté tableur, ton collaborateur refait les calculs lui-même :

- mouvements nets du relevé : 3 480,00 + 950,00 moins 1 200,00, 18,50 et 642,00 = **2 569,50 €** ;
- mouvements nets du 512 : 3 480,00 + 950,00 moins 1 200,00, 624,00 et 310,00 = **2 296,00 €** ;
- écart : 2 569,50 moins 2 296,00 = **273,50 €** ;
- explication de l'écart : 310,00 (G5 absent du relevé) moins 18,50 (B3 absent du 512) moins 18,00 (différence entre 642,00 et 624,00) = **273,50 €**.

L'écart est entièrement expliqué par les lignes signalées. Si ton tableur ne retombe pas sur ce chiffre, c'est qu'une ligne a été mal pointée.

## Les contre-exemples : à quoi ressemble une sortie fautive

Nous ne publions pas ici de résultat de test : les sorties ci-dessous sont des exemples **rédigés par nous à titre d'illustration**, pas des réponses observées. Elles servent à entraîner l'œil sur six familles d'erreurs.

1. **Écart absorbé** : B4 marqué « rapproché » avec G3. Le pointage a l'air propre, l'écart de 18,00 € a disparu.
2. **Cause inventée** : « probable inversion de chiffres lors de la saisie ». C'est peut-être vrai, mais c'est une hypothèse que le prompt interdisait. Elle appartient au collaborateur qui ira voir la facture.
3. **Ligne oubliée** : G5 absent du tableau, 9 lignes au lieu de 10. Le compte de lignes est un contrôle rapide qui permet de repérer une ligne oubliée.
4. **Montant corrigé** : « 624,00 » recopié des deux côtés. L'écart devient invisible.
5. **Qualification glissée** : « frais bancaires à comptabiliser en charges ». Ce n'est plus de la préparation, c'est une décision comptable.
6. **Total non demandé** : un solde ajouté en bas du tableau, qu'il soit juste ou faux. Il peut dispenser, à tort, de refaire le calcul : c'est pourquoi le prompt l'interdit.

La CNIL signale le risque de « biais d'automatisation », qu'elle décrit comme un risque de perte de confiance ou de compétence lié à une utilisation excessive du système, et présente comme une bonne pratique de ne jamais reproduire telles quelles les sorties ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)).

## La grille de vérification en trois niveaux

| Niveau | Qui | Ce qui est contrôlé | Comment |
|---|---|---|---|
| 1. Préparation documentaire | L'outil, puis le collaborateur | Structure, pointage, signalement des manques | Compter les lignes (10 attendues), comparer chaque statut au corrigé, chercher toute cause ou qualification non demandée |
| 2. Calcul déterministe | Le collaborateur, dans un tableur | Totaux, écarts, explication de l'écart | Refaire les sommes sans partir de la sortie ; l'écart doit être expliqué au centime |
| 3. Décision professionnelle | L'expert-comptable | Qualification, écriture, échange avec le client | Consulter la pièce justificative, décider, signer |

Le niveau 1 peut être préparé par l'outil. Le niveau 2 ne se délègue jamais à la seule réponse du modèle. Le niveau 3 reste chez toi.

## Faire tourner l'exercice dans ton cabinet

Voici un protocole que nous te proposons de suivre :

1. Fais établir le corrigé à la main par un collaborateur expérimenté.
2. Lance le prompt plusieurs fois, en notant la date, le modèle et l'offre utilisés.
3. Compare chaque sortie au corrigé, ligne par ligne, avec la grille.
4. Classe chaque erreur dans l'une des six familles ci-dessus.
5. Modifie une seule consigne à la fois, puis relance. Garde la version qui produit le moins d'erreurs.
6. Décide ensuite, et seulement ensuite, si ce prompt devient un « prompt type » du cabinet.

Cette dernière étape rejoint une piste évoquée par la CNIL : l'organisme pourrait prévoir des « prompts types » directement accessibles dans l'outil, pour des tâches bien identifiées et éprouvées. Par ailleurs, et de façon distincte, la CNIL recommande d'encadrer l'usage par des politiques ou chartes internes qui définissent les usages autorisés et interdits ([CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Pour bâtir ce cadre, tu peux t'appuyer sur [notre méthode pour rédiger une charte IA en entreprise](/blog/charte-ia-en-entreprise-definir-les-usages-les-donnees-ed-15/).

Si tu veux passer de cet exercice à une pratique d'équipe, [notre formation ChatGPT en entreprise, des projets à Codex](/services/formation-ia/chatgpt/) détaille le parcours proposé.

## Ce qu'apporte une approche sur mesure

Un exercice générique ne ressemble jamais tout à fait à tes dossiers. Une approche sur mesure consiste à :

- fabriquer des pièces fictives au format de tes propres exports, avec les pièges que ton équipe rencontre ;
- écrire les corrigés avec tes responsables de mission, puis en faire une base d'entraînement ;
- fixer qui valide chaque niveau de la grille, mission par mission ;
- relier ces prompts types à ta charte et à des contrôles réguliers.

Ce type d'exercice peut faire partie des mesures qu'un cabinet prend pour développer la maîtrise de l'IA de son personnel au titre de l'article 4 du règlement européen sur l'IA, sans garantir à lui seul la conformité. Selon [la Commission européenne](https://digital-strategy.ec.europa.eu/en/policies/ai-talent-skills-and-literacy), l'article 4 s'applique depuis le 2 février 2025. Il a été modifié par l'omnibus numérique sur l'IA, entré en vigueur mi-juillet 2026 : la maîtrise de l'IA reste une obligation pour les fournisseurs et les déployeurs, sans niveau précis imposé. Sa surveillance et son contrôle relèvent des autorités nationales de surveillance du marché depuis le 2 août 2026. C'est une obligation générale, pas propre à la profession. La Commission précise aussi que reproduire les pratiques de son répertoire sur la maîtrise de l'IA ne vaut pas présomption de conformité à l'article 4.

Pour voir comment nous travaillons avec les cabinets, consulte [notre page dédiée aux cabinets d'expertise comptable](/secteurs/comptabilite/) et l'ensemble de [nos formations IA](/services/formation-ia/).

## Questions fréquentes

### Puis-je refaire l'exercice avec un vrai relevé client ?

Non. Aucune source que nous avons lue n'établit qu'un tel usage soit compatible avec ton secret professionnel, et [la CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) recommande de ne pas partager de données confidentielles avec un service grand public. Garde des pièces fictives.

### Pourquoi interdire les totaux dans le prompt ?

Parce qu'un total est un calcul à résultat unique. Il se refait dans un tableur. Une sortie générée peut être plausible et fausse, selon [la CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative).

### Quelle erreur repérer en premier ?

Nous te conseillons de commencer par le nombre de lignes. Dix lignes en entrée, dix lignes en sortie. C'est un contrôle rapide qui permet de repérer une ligne oubliée.

### L'offre Business règle-t-elle la question de la confidentialité ?

Elle change les règles d'entraînement par défaut et prévoit un avenant de traitement des données, selon [OpenAI](https://openai.com/enterprise-privacy/). Elle ne transforme pas un outil en garantie déontologique.

### Qui doit valider la sortie ?

Le collaborateur contrôle les niveaux 1 et 2. L'expert-comptable garde la qualification, l'écriture et la communication au client.

## Passer de l'exercice à une règle d'équipe

Un prompt ChatGPT pour expert-comptable n'a de valeur que s'il est accompagné de son corrigé, de ses contre-exemples et d'une personne qui valide. Commence par cet exercice, consigne tes résultats, puis décide. Si tu veux être accompagné pour l'adapter à tes dossiers et à ton équipe, tu peux [nous contacter](/contact/).
