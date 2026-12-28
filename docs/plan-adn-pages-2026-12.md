# Plan : l’ADN de l’accueil sur tout le site

Demande d’Espoir du 28 décembre 2026, après la mise en production du nouvel
accueil : appliquer la même identité aux pages principales, « page par page »,
dans cet ordre : services, formations, métiers, secteurs. Le même jour, en
validant les formations, il a ajouté les pages villes « conseil IA ». Chaque
étape a sa branche et sa PR, une prévisualisation, puis son accord avant la
production.

Références : `docs/positionnement-2026-12.md` (textes et fil rouge) et
`CLAUDE.md` (espacements).

## Ce qu’est l’ADN de l’accueil

1. **Une histoire.** Chaque section répond à une question du visiteur, écrite
   au-dessus du titre. L’ordre des sections suit l’ordre de ses questions.
2. **Montrer avant d’expliquer.** Une illustration concrète du travail (une
   demande, ce que l’IA prépare, la validation) à la place d’un bandeau de
   numéros ou d’une photo de plus. Aucun chiffre, aucun client inventé.
3. **Peu de cartes.** Des listes à filets fins plutôt que des grilles de cartes
   de texte. Une carte sert à montrer un objet, pas à ranger un paragraphe.
4. **Un parcours visible.** Comprendre, Équiper, Automatiser, Centraliser : le
   visiteur sait toujours à quelle étape correspond la page ouverte. Formation
   et pilotage accompagnent chaque étape.
5. **Une animation utile, jouée une fois**, à l’arrivée à l’écran. Rien ne bouge
   avec « réduire les animations » ; tout est lisible sans JavaScript.
6. **La même forme** : titres de section 42 px en deux tons, titres de bloc
   19 px, textes 14 à 17 px, boutons 14 px, rayons 8 / 13 / 21 px avec un coin
   arrondi à 42 px sur les grands blocs, espacements de Fibonacci.
7. **Les deux publics partout** : professions réglementées et entreprises
   exigeantes sur leurs données.

## Ce qui ne bouge jamais

Titre Google, description, adresse, adresse canonique, H1, ancres et liens
internes déjà présents. Les questions fréquentes ne changent que pour devenir
plus utiles. Les données structurées restent fidèles
à ce que la page affiche. Chaque page est comparée avant et après.

## Constat, par famille

| Famille | Pages | Gabarit | Ce qui manque |
|---|---|---|---|
| Services | 9 | `ServicePage`, `ServicesHubPageClient` | Trois photos pour huit pages, la même photo d’atelier sur sept, un bandeau « 01 02 03 » abstrait, trois lignes identiques sur six pages. L’intégration IA est absente des offres de la page Services. Le parcours affiché n’est pas celui de l’accueil. |
| Formations | 9 + 19 villes | `FormationDetailClient`, `ToolTrainingPage`, `FormationCityPage` | Refaites le 26 décembre, solides. Il manque la question en tête de section, une illustration de ce que l’on produit pendant la journée, et moins de grilles. |
| Métiers | 10 | `MetierPage`, `AgentIAHubPageClient` | Trois cartes de texte, une photo d’atelier commune à neuf pages. Aucune démonstration de l’agent au travail. |
| Secteurs | 14 | `SectorPage` | Page longue en cartes, exemples en texte seul, pas de lien vers le parcours. « Expert-comptable » mérite la page la plus soignée. |

## Les cinq étapes

### Étape 1 : services (9 pages)

Services, Audit, Intégration, Automatisation (déploiement), Agents, Chatbot,
Développement, Employé IA, Pilotage. C’est l’étape qui fixe le vocabulaire
commun (`components/story/`), réutilisé ensuite partout.

- Haut de page court, une photo différente par page, une phrase sur la photo.
- Le parcours juste en dessous, avec l’étape de la page ouverte.
- « À quoi cela ressemble ? » : une démonstration en trois temps propre à chaque
  page, à la place du bandeau 01 02 03.
- « Pour quoi faire ? » : les usages en liste.
- « Que recevez-vous ? », La Centrale, un cas client quand il illustre vraiment
  le service, la suite, les questions fréquentes.
- Page Services : les quatre étapes du parcours déroulées en grand, avec leurs
  illustrations, puis formation et pilotage.

### Étape 2 : formations (9 pages, puis 19 villes)

- Hub, formation métier, formation personnalisée, Dirigeant & Associés, Solo.
- Claude, ChatGPT, Mistral, Copilot.
- Villes : un seul gabarit, avec ce qui est propre à chaque ville mis en avant.
- Garder ce qui a été validé le 26 décembre (« programme commun ou sur mesure »,
  « 7 heures, c’est le minimum », programme de la journée).

### Étape 3 : métiers (10 pages)

- Hub, puis Commercial, Marketing, Finance, Opérations, Juridique, RH, Service
  client, Achats, Accueil téléphonique.
- Une démonstration de l’agent au travail par métier, à partir des exemples déjà
  écrits (`lib/metier-dossiers.ts`), et le cas client correspondant.
- Les trois tâches de chaque métier en deux colonnes : ce que l’agent prépare,
  ce que l’équipe valide.
- Pas de cas client sur la page RH : le dossier recrutement attend une revue
  juridique, et la page promet qu’aucun agent ne classe les personnes.
- Mise en scène dans `lib/metier-pages.ts`, démonstrations rendues par
  `components/story/Scene.tsx`.

### Étape 4 : secteurs (14 pages)

- Hub, puis les treize secteurs, en commençant par les professions
  réglementées : expert-comptable, droit, santé, assurance et patrimoine.
- Les logiciels du secteur reliés par les connecteurs quand ils existent au
  catalogue, le cadre des données propre au secteur, les exemples d’agents
  montrés plutôt que listés.
- Mise en scène dans `lib/sector-pages.ts`, textes dans `lib/sectors-content.ts`.
- La Centrale est mise en scène sur les pages droit, finance, expert-comptable,
  assurance et patrimoine, industrie. Pas sur la page santé : l’hébergement des
  données de santé se cadre avant toute promesse.
- Annuaire commun aux pages d’ensemble métiers et secteurs :
  `components/story/Directory.tsx`.

### Étape 5 : villes « conseil IA » (20 pages)

- `/agences/` et les 19 pages « Agence IA » par ville : un seul gabarit, avec ce
  qui est propre à chaque ville mis en avant, sur le modèle des villes de
  formation.

### Reprise du contenu (étapes 3, 4 et 5)

Retour d’Espoir du 28 décembre 2026 : la forme était bonne, pas le contenu. Des
cas d’usage datés, un récit de ville sans logique (« Partir de votre terrain »),
des exemples posés au hasard. La page experts-comptables sert de modèle.

- **Le même récit partout** : ce qui change dans l’activité, une situation du
  quotidien, le travail étape par étape, l’installation, la preuve, la suite.
- **« Pourquoi maintenant ? »** (`components/story/WhyNow.tsx`) : trois faits
  datés par page, chacun avec sa source. Registre et dates de relecture :
  `docs/sources-pages-2026-12.md`.
- **Le travail dans l’ordre** (`components/story/WorkCycle.tsx`) : les exemples
  suivent les étapes du métier, avec ce que l’agent prépare et ce que l’équipe
  décide. Un secteur qui réunit plusieurs activités (avocats et notaires,
  transaction, gestion et syndic) les présente l’une après l’autre.
- **Villes** : le récit de l’accueil, avec son parcours en quatre étapes. Les
  exemples des étapes 1 et 3 et les quatre activités sont propres à la ville.
- **Experts-comptables** : textes inchangés, seulement rangés par étape. La
  section « Pourquoi maintenant ? » est venue à l’étape 6.

### Étape 6 : cas clients (10 pages), À propos, menu

Accord d’Espoir du 28 décembre 2026, avec l’ajout de la facture électronique sur
la page experts-comptables.

- **Un cas se lit comme une histoire** : le point de départ et son chiffre, ce
  qui a été mis en place (démonstration de principe), le déroulé, l’avant et
  l’après, puis la suite pour le lecteur et trois projets proches. Mise en scène
  dans `lib/case-pages.ts`, faits et chiffres dans `lib/cases-content.ts`.
- **L’avant et l’après en barres** (`components/cases/BeforeAfter.tsx`) : chaque
  ligne a sa propre échelle, la valeur reste écrite. Une fourchette se voit, un
  minimum (« 50 et plus ») s’estompe. « 3 jours » est compté en journées de
  8 heures. Les chiffres sont ceux confirmés le 13 septembre 2026.
- **Le récit est à la voix directe** : « Le dossier décrit… » a disparu, sans
  fait ajouté. La réserve juridique du cas recrutement reste écrite.
- **La page Cas clients** réunit d’abord les cabinets, puis les entreprises.
- **À propos** : le fondateur arrive en deuxième, puis ce qui anime le cabinet,
  ses quatre exigences, sa façon de travailler et son territoire. Les partenaires
  restent, sans les logos des IA.
- **Menu et pied de page** : Intégration IA rejoint les services.

### Étape 7 : descriptions des cas clients, La Centrale, connecteurs

Accord d’Espoir du 28 décembre 2026 : des ajustements, pas une refonte.

- **Une description Google par cas client** (`lib/case-metadata.ts`) : 144 à
  155 caractères, tirées des faits de `lib/cases-content.ts`. Titres inchangés.
- **La Centrale** : même ordre et mêmes titres. S’ajoutent la question en tête
  de section, la place dans le parcours (étape 4) et les liens vers les pages
  secteurs. Les deux illustrations de la partie « données » n’en font plus qu’une.
- **Connecteurs : une seule trame** (`components/connectors/ConnectorSections.tsx`)
  pour les pages logiciels, Pennylane et les démarches. Chaque page logiciel
  montre une demande traitée (`demo`), tirée de ses `uses` : aucune fonction ajoutée.
- **Le hub** montre d’abord un exemple, puis où l’utiliser, avec quels logiciels,
  la sécurité, et la mise en place en trois temps.
- **Le vert** signale partout ce qui reste à l’équipe, comme sur les pages métiers.
- **Animations réduites** : le mur de logos ne fait plus déborder la page.

### Ensuite, à décider avec Espoir

Texte commun `brand`, composants qui ne servent plus.

## Contrôles à chaque étape

Typage, build, suites de tests, `npm run test:spacing` ; mesure des
débordements de 340 à 1440 px ; clavier, animations réduites, page sans
JavaScript ; comparaison du référencement page par page ; revue visuelle sur
ordinateur, tablette et téléphone.

## Avancement

- [x] Étape 1 : services (en production le 28 décembre 2026, PR 65)
- [x] Étape 2 : formations (en production le 28 décembre 2026, PR 66)
- [x] Étape 3 : métiers (28 décembre 2026)
- [x] Étape 4 : secteurs (28 décembre 2026)
- [x] Étape 5 : villes « conseil IA » (28 décembre 2026)
- [x] Reprise du contenu des étapes 3, 4 et 5 (étapes 3, 4 et 5 en production le 28 décembre 2026, PR 69)
- [x] Étape 6 : cas clients, À propos, menu (en production le 28 décembre 2026, PR 71)
- [x] Étape 7 : descriptions des cas, La Centrale, connecteurs (28 décembre 2026, branche `feat/descriptions-centrale-connecteurs`, à valider avant la mise en production)
