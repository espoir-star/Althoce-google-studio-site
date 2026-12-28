# Positionnement Althoce : décembre 2026

Référence éditoriale validée par Espoir les 18 et 19 décembre 2026. Elle complète
`docs/positionnement-2026-10.md`, qui reste la référence pour le catalogue des
formations, l’articulation des services et les règles sur les tarifs.

## Le fil rouge

Althoce accompagne les professions réglementées et les entreprises qui ont de
fortes exigences sur leurs données, de leurs premiers outils IA jusqu’à leur
propre plateforme. Trois étapes, que l’on peut commencer à n’importe quel niveau :

1. **Équiper.** Claude, ChatGPT, Mistral ou Copilot déployés dans l’organisation,
   réglés et encadrés (page `/services/integration-ia/`).
2. **Automatiser.** Des agents IA et des automatisations sur mesure dans chaque
   département, reliés aux logiciels (page `/services/automatisation-ia/`).
3. **Centraliser.** La Centrale réunit tous les agents sur une seule plateforme
   souveraine (page `/ia-souveraine/`). C’est la différence d’Althoce face aux
   agents livrés un par un, sans plateforme commune.

Le Diagnostic sert de point de départ conseillé. La Formation et le Pilotage
accompagnent tout le parcours. Une formation peut toujours démarrer sans diagnostic.

## Règles d’écriture ajoutées

- Le mot « souveraine » est réservé à La Centrale (modèles open source par défaut,
  hébergement en France ou sur les serveurs du client). Il ne qualifie jamais
  Claude, ChatGPT, Copilot ni les outils du marché.
- L’ordre de grandeur « des centaines d’agents » est une capacité de conception de
  La Centrale, annoncée par Espoir le 18 décembre 2026. Ce n’est pas un chiffre
  client. Ne pas écrire « des milliers » ni « des centaines de milliers » sans
  nouvelle validation.
- Sur l’accueil, les logiciels sont présentés par famille et par département
  (CRM, comptabilité, SIRH…), sans marque. Les noms de logiciels (ACD, Cegid,
  MyUnisoft, Sage, Tiime…) vivent sur les pages métier et le catalogue des
  connecteurs.
- « Notre façon de travailler » s’adresse à toute entreprise réglementée, pas
  seulement aux cabinets. Quatre principes : confidentialité, validation humaine,
  traçabilité, règles d’usage partagées avec formation.
- Pas de comparaison nommée avec d’autres prestataires. La différence se dit par
  le contraste « des outils dispersés » et « vos agents réunis dans La Centrale ».
- Les règles d’octobre restent valables : aucune garantie générale de conformité,
  aucun client ni chiffre inventé, pas de tarif publié.

## Les deux publics

Retour d’Espoir du 20 décembre : l’accueil était « trop resté profession
réglementée ». Les deux publics du fil rouge doivent se sentir sur toute la
page : les professions réglementées, et les entreprises exigeantes sur leurs
données. Le titre du haut de page les nomme tous les deux, la section « Et dans
votre métier ? » leur donne chacun une liste, et les titres des sections parlent d’« activité »,
d’« exigences », de « cabinet comme entreprise » plutôt que de « profession »
et d’« obligations ».

Les entreprises sont représentées par quatre secteurs qui ont déjà leur page :
finance, immobilier, industrie, secteur public. Leurs exemples reprennent la
description de chaque page.

L’accueil nomme les professions qui ont déjà leur page : experts-comptables
(`/secteurs/comptabilite/`), avocats et notaires (`/secteurs/droit/`), santé
(`/secteurs/medical/`), assurance, courtage et patrimoine
(`/secteurs/assurance-patrimoine/`). Les experts-comptables sont mis en avant
(« Au cœur de notre activité »). La liste reste à confirmer par Espoir.

## Étape 1 : la page d’accueil (19 décembre 2026)

Huit sections, qui se suivent comme une histoire. Depuis le 28 décembre, la page
suit les questions d’un visiteur, dans l’ordre où il se les pose. Chaque section
s’ouvre sur sa question, et son titre y répond (`homeStory`,
`lib/home-content.ts`) :

1. haut de page : la promesse, et les deux publics dans le titre ;
2. « Par où commencer ? » : le parcours IA ;
3. « Où mène ce parcours ? » : les départements réunis dans La Centrale ;
4. « Et vos données, dans tout cela ? » : notre façon de travailler ;
5. « Qu’est-ce que cela change ? » : les cas clients ;
6. « Et dans votre métier ? » : les deux publics ;
7. « Encore une question ? » : les questions fréquentes ;
8. l’appel à l’action.

Retour d’Espoir du 28 décembre, à l’origine de cet ordre : les métiers
arrivaient « trop tôt » (deuxième section), la page manquait d’« un fil
conducteur » et comptait « trop de carrés avec trop d’infos ». Les métiers
passent donc après les preuves, quand le visiteur sait ce que fait Althoce, et
leurs huit cartes deviennent deux listes.

Retours d’Espoir du 19 décembre, appliqués le jour même : moins de texte, plus
de visuel, puis un rendu plus sobre (« propre, épuré, pas une animation générée
par IA »). La référence visuelle est la page `/ia-souveraine/` : cartes blanches,
filets fins, tuiles bleu pâle, une seule animation discrète.

- **Haut de page** : trois lignes. Le titre nomme les deux publics (« L’IA des
  professions réglementées et des entreprises exigeantes sur leurs données. »),
  une ligne dit le parcours (« De vos premiers outils à votre plateforme
  souveraine. ») et une phrase présente Althoce et le bénéfice (gagner du temps
  en gardant la main sur ses données). Les professions ne sont pas listées
  ici. Sur la photo : « L’IA travaille pour vos équipes. Pas à leur place. »
  Les logos Claude, ChatGPT, Mistral et Copilot restent dans le bandeau.
- **Les deux publics** (sixième section) : « Votre activité a ses règles. Votre
  IA aussi. » Deux listes de même poids, côte à côte, séparées par des filets
  fins : « Professions réglementées » (experts-comptables en tête, avec
  l’étiquette « Au cœur de notre activité ») et « Entreprises exigeantes sur
  leurs données ». Une ligne par métier : son nom et trois exemples d’usages.
  Aucune carte.
- **Parcours IA** (`components/home/JourneyStairs.tsx`) : un escalier de quatre
  blocs. Chaque étape a son propre visuel, sans répétition : le diagnostic, les
  logos des assistants (une seule fois, à l’étape « Équiper »), les agents par
  département, puis La Centrale avec sa liste d’agents en service. Le texte est
  posé sous chaque bloc. La formation, qui accompagne toutes les étapes, a son
  propre bloc de la largeur de l’escalier, avec les quatre formats du
  catalogue ; le pilotage tient sur une ligne en dessous. Chaque bloc reste un
  lien vers la page du service. Aucune animation en boucle.
- **Départements** (`components/home/DepartmentHub.tsx`) : même dessin que le
  schéma « Vos logiciels / Vos équipes » de La Centrale. Les neuf départements
  de part et d’autre, avec leurs familles de logiciels, La Centrale au centre.
  Un interrupteur « Outils dispersés → Réunis dans La Centrale » montre la
  différence, et le schéma se réunit tout seul à l’arrivée à l’écran. C’est une
  illustration : les départements n’y sont pas cliquables. Leurs liens sont
  conservés dans une ligne discrète sous le schéma, car sept de ces pages ne
  sont liées depuis l’accueil que par là.

Sans JavaScript ou avec « réduire les animations », ces blocs s’affichent
complets et immobiles.

Ce qui ne change pas, pour le référencement :

- le titre Google, la description, l’adresse canonique et les données structurées
  (une question s’ajoute à la FAQ, en fin de liste) ;
- toutes les ancres de la page (`#services`, `#agents`, `#cases`, `#method`,
  `#faq`, `#pricing`, `#decouvrir-la-centrale`…) ;
- tous les liens internes déjà présents. Les deux cas sortis du carrousel
  (négoce de vins, éditeur SaaS) gardent un lien texte sous le carrousel ;
- les textes partagés avec d’autres pages : `brand` (`lib/brand-content.ts`),
  `homeOffers` et `homeMethod` (`lib/home-content.ts`). L’accueil utilise ses
  propres exports (`homeHero`, `homeProfessions`, `homeJourney`,
  `homeDepartments`, `homeDifference`, `homePrinciples`).

Ce qui s’ajoute : treize liens internes vers les pages secteurs, le catalogue des
connecteurs et la page Intégration IA ; le mot-clé « professions réglementées »
dans le titre principal de la page.

L’illustration du cas juridique (`public/images/cases/juridique-editorial.webp`)
a été dessinée pour l’occasion dans le style des trois autres. Elle peut être
remplacée par une illustration du studio.

## Étapes suivantes (non réalisées)

2. Pages Intégration IA (à réécrire autour des outils du marché, l’accueil y
   renvoie déjà), Diagnostic, Déploiement, Pilotage, Formation et La Centrale
   (section « 2, 3, 5 agents » à aligner sur le message des centaines d’agents).
3. Menu (groupe « Professions réglementées » en premier), texte de présentation
   commun (`brand`), pages métier et secteurs, pages départements, anciennes
   pages services.

## Points en attente de confirmation

- La liste des professions nommées sous le titre.
- L’ordre de grandeur du nombre d’agents (« des centaines » retenu par prudence).
- Le titre du haut de page : « L’IA des professions réglementées et des
  entreprises exigeantes sur leurs données. »
- Le titre Google de l’accueil ne nomme encore que les professions
  réglementées. Il est identique à la production et n’a pas été modifié.
