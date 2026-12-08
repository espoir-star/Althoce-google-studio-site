---
title: "Claude Skills : transformer la méthode de ton équipe en réflexe"
description: "Claude Skills : comprends ce qu'est un Skill, crée ton SKILL.md avec un exemple commenté et partage-le à ton équipe sans exposer de données confidentielles."
slug: "les-skills-de-claude-transformer-une-methode-d-equipe-ed-29"
category: "Guide"
author: "Althoce"
publishedAt: "2026-12-08T14:54:08.567+01:00"
updatedAt: "2026-12-08T14:54:08.567+01:00"
readingTime: 12
keywords:
  - "claude skills"
  - "skill claude"
  - "créer un skill claude"
  - "fichier SKILL.md"
  - "partager un skill claude équipe"
  - "claude skills confidentialité"
image: "/blog/covers/les-skills-de-claude-transformer-une-methode-d-equipe-ed-29-cover.png"
imageAlt: "Illustration des Claude Skills : une main sort d'une étagère le classeur de procédure utile, partagé ensuite avec une équipe, tandis que les clés restent à l'écart."
canonicalUrl: "https://althoce.com/blog/les-skills-de-claude-transformer-une-methode-d-equipe-ed-29/"
published: true
---

Un Skill de Claude est un dossier qui contient un fichier SKILL.md : des instructions écrites une fois, que Claude charge quand ta demande correspond à leur description. Les Claude Skills servent donc à faire appliquer la méthode de ton équipe (une relecture, un format de rapport, une procédure en plusieurs étapes) sans recopier les consignes à chaque conversation. Ce guide t'explique comment en créer un, comment le partager et ce qu'il ne faut jamais y mettre.

*Informations vérifiées le 8 décembre 2026 sur les pages officielles d'Anthropic. Les offres, les menus et les réglages évoluent : relis les pages citées avant d'appliquer.*

## Ce qu'est un Skill, selon Anthropic

D'après la [documentation de Claude sur les Skills personnalisés](https://claude.com/docs/skills/how-to), un Skill est un dossier qui contient un fichier SKILL.md d'instructions. Il peut aussi contenir des scripts et des fichiers de référence. Claude le charge quand une tâche correspond à la description du Skill.

Pense à une étagère de classeurs de procédures. Sur la tranche de chaque classeur, une étiquette : le nom et une phrase qui dit à quoi il sert. Claude lit toutes les étiquettes, n'ouvre que le classeur utile, et ne feuillette les annexes que si la tâche l'exige.

C'est le chargement en trois niveaux décrit dans la [présentation technique des Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) :

1. **L'étiquette** : le nom et la description sont toujours chargés, pour environ 100 tokens par Skill (un token est un petit morceau de texte, l'unité avec laquelle le modèle lit).
2. **Le classeur** : le corps de SKILL.md est chargé quand le Skill se déclenche. La page l'évalue, à titre d'ordre de grandeur, à moins de 5 000 tokens.
3. **Les annexes** : les fichiers complémentaires ne sont lus qu'en cas de besoin. Pour un script, seule sa sortie entre dans la conversation.

Conséquence directe : la description est la seule partie que Claude lit avant de décider d'ouvrir le Skill ([source](https://claude.com/docs/skills/how-to)). Si Claude n'utilise pas ton Skill comme prévu, c'est donc la description qu'il faut revoir en premier, puis retester.

Anthropic fournit aussi des Skills prêts à l'emploi pour PowerPoint, Excel, Word et PDF. Selon la [même page technique](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview), ils ne sont pas disponibles dans Claude Code.

## Skill, instructions de projet ou connecteur : lequel choisir ?

La [documentation d'Anthropic](https://claude.com/docs/skills/how-to) précise ce qu'un Skill fait bien et ce qu'il ne fait pas.

| Ton besoin | Le bon outil | Exemple dans un cabinet |
|---|---|---|
| Une tâche répétée, toujours faite de la même façon | Un Skill | La relecture d'un courrier avant envoi |
| Des consignes valables dans toutes les conversations | Les préférences ou les instructions de projet | Le ton de l'équipe, le vouvoiement des clients |
| Des données en direct venant d'un autre logiciel | Un connecteur MCP | Lire une fiche dans un outil métier |
| Une demande ponctuelle | Une simple question dans le chat | Reformuler une phrase une fois |

Retiens l'image : le Skill est une **méthode**, le connecteur est un **accès**, les instructions de projet sont un **cadre général**.

## Créer un Claude Skill : règles de format et exemple commenté

### Les règles à respecter

SKILL.md commence obligatoirement par un en-tête, un petit bloc encadré par deux lignes de trois traits d'union, avec deux champs : `name` et `description` ([source](https://claude.com/docs/skills/how-to)).

- **name** : lettres minuscules, chiffres et traits d'union uniquement, 64 caractères au maximum, identique au nom du dossier ([source](https://claude.com/docs/skills/how-to)). Il ne contient ni balise XML ni les mots réservés « anthropic » et « claude » ([source](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)).
- **description** : non vide, 1 024 caractères au maximum, sans balise XML ([source](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)). Elle dit ce que fait le Skill et quand l'utiliser.
- **Longueur** : Anthropic recommande de garder SKILL.md sous 500 lignes et de placer les documents détaillés dans des dossiers séparés comme references/, assets/ ou scripts/ ([source](https://claude.com/docs/skills/how-to)).
- **Montants** : dans Claude Code et dans Claude Desktop sur plateforme tierce, un montant écrit avec le symbole dollar peut être lu comme un paramètre. Anthropic conseille de l'échapper avec une barre oblique inverse ou d'écrire « USD ». La barre oblique inverse ne doit pas être utilisée dans le champ description ([source](https://claude.com/docs/skills/how-to)).

Les bonnes pratiques d'Anthropic tiennent en cinq points : un Skill par méthode de travail, une description qui reprend les mots qu'emploierait une demande pour cette tâche, des instructions d'abord (les scripts seulement si une étape l'exige), des exemples d'entrée et de sortie, et un test sur une vraie demande après chaque modification importante ([source](https://claude.com/docs/skills/how-to)).

Pas besoin de savoir coder : un Skill sans script n'est qu'un texte bien structuré.

### Exemple hypothétique : la relecture d'un courrier avant envoi

Voici une proposition à adapter, pour un cabinet qui veut que chaque courrier sortant soit contrôlé selon la même grille. Ce n'est pas un cas client. Structure du dossier :

```
relecture-courrier-sortant/
  SKILL.md
  assets/
    mentions-cabinet.md   (modèle à compléter par le cabinet, sans donnée client)
```

Contenu de SKILL.md :

    ---
    name: relecture-courrier-sortant
    description: Relit un courrier ou un e-mail rédigé par l'équipe avant son envoi et liste les points à corriger (destinataire, références, pièces jointes annoncées, ton, mentions propres au cabinet). À utiliser quand on demande de relire, contrôler ou vérifier un courrier avant envoi. Ne pas utiliser pour rédiger un courrier de zéro ni pour donner un avis juridique ou comptable sur le fond.
    ---
    
    # Relecture d'un courrier sortant
    
    ## Ton rôle
    Tu prépares une relecture. Tu ne réécris pas le courrier et tu ne l'envoies jamais.
    
    ## Étapes de contrôle
    1. Destinataire : nom, fonction et adresse cohérents dans tout le courrier.
    2. Références : numéro de dossier et dates identiques partout.
    3. Pièces jointes : chaque pièce annoncée dans le texte figure dans la liste fournie.
    4. Ton : conforme aux usages du cabinet, sans familiarité.
    5. Mentions : compare avec assets/mentions-cabinet.md et signale celles qui manquent.
    
    ## Format de la réponse
    Un tableau à trois colonnes : point contrôlé, constat, proposition de correction.
    Si un point ne peut pas être vérifié avec les éléments fournis, écris « à vérifier par l'auteur ».
    
    ## Exemple
    Entrée : un courrier qui annonce « ci-joint l'attestation » sans pièce listée.
    Sortie : ligne « Pièces jointes | attestation annoncée, absente de la liste | ajouter la pièce ou retirer la mention ».
    
    ## Validation
    Termine toujours par : « Relecture préparatoire. L'auteur du courrier valide et signe avant envoi. »

### Ce que cet exemple illustre

1. **Le nom** respecte les règles : minuscules, traits d'union, pas de mot réservé, identique au dossier.
2. **La description** dit quand utiliser le Skill et aussi quand ne pas l'utiliser. Vérifie ensuite sur tes demandes de test qu'il ne se déclenche pas à tort, par exemple sur une demande de rédaction.
3. **Le périmètre est étroit** : le Skill prépare, l'humain décide. Aucune appréciation sur le fond du dossier ne lui est confiée.
4. **Le doute a une consigne** : « à vérifier par l'auteur ». Teste-la avec un courrier incomplet et contrôle que la réponse signale bien le manque.
5. **Les mentions du cabinet** vivent dans un fichier à part, lu seulement quand c'est utile, et facile à mettre à jour.
6. **Aucune donnée client** n'y figure. Le courrier à relire est fourni au moment de la demande, pas stocké dans le Skill.

## Importer, activer et tester ton Skill

Sur claude.ai, un Skill s'importe sous forme de fichier ZIP. Le dossier doit se trouver au premier niveau de l'archive (relecture-courrier-sortant/SKILL.md). Un SKILL.md posé directement à la racine du ZIP n'est pas reconnu ([source](https://claude.com/docs/skills/how-to)).

Avant l'import, l'outil `skills-ref validate` vérifie l'en-tête. Le Skill « skill-creator » d'Anthropic aide à rédiger un Skill et à mesurer s'il améliore les réponses. Il va plus loin dans Cowork et Claude Code, avec une comparaison avec et sans le Skill, que dans le chat ([source](https://claude.com/docs/skills/how-to)).

Pour l'activer : sur claude.ai, rubrique « your skills » ; dans l'application de bureau, Customize puis Skills (ou Plugins) ([source](https://claude.com/docs/skills/how-to)).

Deux points à vérifier avant de te lancer, d'après la [page technique d'Anthropic](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) :

- **L'offre** : l'import de Skills personnalisés sur claude.ai y est indiqué pour les offres Pro, Max, Ultra, Team et Enterprise, avec l'exécution de code activée. La page lue ne mentionne pas l'offre Free : vérifie sur ton compte.
- **L'environnement** : les Skills ne se synchronisent pas entre claude.ai, l'API et Claude Code. Il faut les importer dans chacun. Dans Claude Code, ils se rangent dans un dossier personnel ou dans le dossier du projet.

Notre conseil de méthode : prépare cinq ou six demandes réelles, anonymisées, et vérifie que le Skill se déclenche sur celles qui le concernent, et seulement sur celles-là.

## Partager un Skill avec ton équipe : droits d'accès

Sur les offres Team et Enterprise, tu ouvres le Skill depuis « your skills » et tu utilises les commandes **Share** et **Publish to org**, si ton organisation les autorise ([source](https://claude.com/docs/skills/how-to)). Elles fonctionnent comme pour un plugin, selon la [page d'Anthropic sur le partage](https://claude.com/docs/plugins/share) :

- **Share** : seuls les membres de l'organisation peuvent recevoir le Skill. Ils l'utilisent sans pouvoir le modifier. S'ils l'ont activé, ils reçoivent automatiquement ta nouvelle version, qui peut parfois le désactiver jusqu'à ce qu'ils le réactivent. Les connexions aux connecteurs ne sont pas partagées : chacun se connecte avec son propre compte. Pour retirer un accès, tu enlèves la personne de la liste.
- **Publish to org** : tout dépend du réglage « Publishing » choisi par un Owner (le propriétaire de l'organisation). En mode Requires review, un Owner approuve ou refuse, et l'auteur ne peut pas valider sa propre demande. Exception : si tu as toi-même le droit d'approuver les publications, ton Skill peut être publié sans validation. En mode Open, la publication se fait sans validation (si l'organisation analyse les publications, la mise en ligne attend la fin de l'analyse de sécurité). En mode Off, elle est impossible. Sur Team, le réglage par défaut est Open.

Sur Team, un Skill partagé arrive désactivé jusqu'à ce que la personne l'active. Sur Enterprise, un Skill partagé seul peut arriver activé si l'analyse de sécurité est en place et passe sans alerte. Les Owners peuvent aussi couper le partage entre membres, ou désactiver complètement plugins et Skills ([source](https://claude.com/docs/plugins/share)).

Point d'attention : la mise à jour automatique est une force (les destinataires qui ont activé le Skill suivent ta dernière version) et une responsabilité (une erreur se propage aussi vite). Pour un Skill publié dans l'organisation, la mise à jour ne suit que lorsque tu publies à nouveau ([source](https://claude.com/docs/plugins/share)). Désigne une personne responsable de chaque Skill.

## Confidentialité : ce qui n'entre jamais dans un Skill

### Les informations à ne pas saisir

Anthropic est explicite : ni clé d'API, ni mot de passe, ni identifiant dans un Skill, car toute personne qui le reçoit reçoit aussi ses fichiers. Pour accéder à un service externe, on passe par un connecteur ([source](https://claude.com/docs/skills/how-to)).

Ajoute à cette liste, par prudence : noms de clients, extraits de dossiers réels, coordonnées, et tout élément couvert par un secret professionnel. Un Skill décrit une méthode, pas un dossier.

Anthropic recommande aussi de n'utiliser que des Skills de confiance (les tiens ou ceux d'Anthropic) et d'en relire tous les fichiers. Selon les accès dont dispose Claude, un Skill malveillant peut provoquer une fuite de données : traite son installation comme celle d'un logiciel ([source](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)). Les organisations Enterprise peuvent activer une analyse du contenu des Skills importés dans claude.ai et Cowork, qui ne couvre ni l'API ni la Console (même source).

### Offres et réglages de données

- **Conservation** : les Agent Skills ne sont pas éligibles au ZDR (zéro conservation des données). Les définitions de Skills et les données d'exécution sont conservées selon la politique standard d'Anthropic ([source](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)). La durée exacte n'a pas été vérifiée ici.
- **Offres professionnelles** (Team, Enterprise, API) : par défaut, Anthropic n'utilise pas les échanges pour entraîner ses modèles, sauf retours envoyés volontairement (pouce haut ou bas), conservés jusqu'à 5 ans, ou accord explicite. Un Owner peut désactiver ces retours dans Organization settings, Data and Privacy, « Rate chats » ([source](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training)).
- **Offres grand public** (Free, Pro, Max) : l'utilisateur choisit si ses données servent à l'entraînement, avec une conservation de 5 ans si oui, 30 jours sinon, selon une [annonce d'Anthropic d'août 2025](https://www.anthropic.com/news/updates-to-our-consumer-terms). Cette page est ancienne : revérifie tes Privacy Settings. Aucune source lue ne précise si le texte d'un Skill lui-même entre dans ce choix.

### Le cas des professions réglementées

Pour un service grand public, la CNIL recommande de ne jamais partager d'informations confidentielles, en particulier celles couvertes par un secret ou une déontologie. Elle recommande aussi une charte interne et la formation des utilisateurs. Elle évoque la possibilité de prévoir des « prompts types » pour des tâches identifiées, et présente comme une bonne pratique le fait de ne pas reprendre telles quelles les sorties de l'IA ([FAQ CNIL de juillet 2024](https://cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)). Ce sont des recommandations, pas des obligations, et elles ont pu être complétées depuis.

Un Skill bien conçu ressemble à ces prompts types : il prépare un travail documentaire, la décision reste au professionnel. Pour les règles propres à ton métier (avocat, notaire, expert-comptable), interroge l'instance de ta profession : nous ne transposons pas les obligations d'une profession à une autre. Tu peux aussi consulter notre page [cabinets d'avocats et études notariales](/secteurs/droit/) et notre article sur la [charte IA en entreprise](/blog/charte-ia-en-entreprise-definir-les-usages-les-donnees-ed-15/).

## Liste de contrôle avant de partager un Skill

1. Aucun mot de passe, clé ni identifiant dans les fichiers.
2. Aucune donnée personnelle, aucun extrait de dossier client, rien de couvert par un secret.
3. Le `name` respecte les règles et correspond au nom du dossier.
4. La description dit quoi, quand, et quand ne pas l'utiliser.
5. Le SKILL.md reste court, les détails sont dans des fichiers annexes.
6. L'archive ZIP place le dossier au premier niveau, et l'en-tête passe la validation.
7. Le déclenchement est testé sur des demandes réelles anonymisées, y compris celles qui ne doivent pas le déclencher.
8. L'apport du Skill est mesuré, par exemple avec skill-creator.
9. L'offre permet le partage (Team ou Enterprise).
10. Le réglage « Publishing » et le réglage « Rate chats » ont été contrôlés par un Owner.
11. Sur une offre grand public, le réglage d'entraînement a été vérifié.
12. Le Skill est lisible par ceux qui le reçoivent, et un responsable de mise à jour est nommé.

## Ce qu'apporte une approche sur mesure

Un Skill générique trouvé ailleurs ne connaît ni tes procédures, ni ton vocabulaire, ni tes contraintes de métier. Notre conseil de méthode : avant d'écrire, pose-toi quatre questions.

1. **Quelles tâches** sont vraiment répétées à l'identique, et lesquelles relèvent plutôt d'un connecteur ou d'instructions de projet ?
2. **Quels mots** tes collègues emploient-ils pour demander cette tâche ? Ce sont eux qui doivent figurer dans la description.
3. **Qui** rédige, qui valide en mode Requires review, qui met à jour ?
4. **Quelles limites** fixe ta charte interne, et quelles règles propres à ton métier s'appliquent ?

Notre conseil : réponds à ces questions à partir de tes procédures réelles plutôt que d'un modèle standard. Pour aller plus loin, tu peux [découvrir notre formation sur Claude](/services/formation-ia/claude/) ou l'ensemble de nos [formations IA](/services/formation-ia/).

## Questions fréquentes

### Faut-il savoir coder pour créer un Skill ?
Non. Un Skill peut ne contenir que des instructions en texte. Anthropic conseille d'ajouter des scripts seulement si une étape en a besoin.

### Pourquoi mon Skill ne se déclenche-t-il pas ?
La description est la seule partie lue avant le déclenchement. Reformule-la avec les mots qu'emploierait une demande pour cette tâche, précise quand l'utiliser, puis reteste.

### Qui peut modifier un Skill partagé ?
Avec Share, les destinataires l'utilisent sans le modifier. S'ils l'ont activé, ils reçoivent automatiquement ta nouvelle version.

### Mon Skill créé sur claude.ai marche-t-il dans Claude Code ?
Pas automatiquement. Les Skills ne se synchronisent pas entre claude.ai, l'API et Claude Code : importe-le dans chaque environnement.

### Un Skill trouvé sur Internet est-il sûr ?
Anthropic recommande de n'utiliser que des Skills de confiance et d'en relire tous les fichiers, comme avant d'installer un logiciel.

## En résumé

Un Skill transforme une méthode d'équipe en réflexe : un nom clair, une description précise, des étapes courtes, une validation humaine. Il se partage avec des droits maîtrisés et ne contient jamais de secrets ni de données clients. Pour en parler, tu peux [nous contacter](/contact/).
