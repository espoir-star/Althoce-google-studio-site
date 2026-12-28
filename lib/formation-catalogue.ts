import { formationDirigeant } from './coaching-dirigeant';

/** Résumés communs aux pages formations et aux pages locales. `people` : taille du groupe, dessinée dans le comparatif. */
export const formationCards = [
  { slug: 'ia-fondamentaux', title: 'Formation IA métier', note: 'Le programme de votre profession, prêt à démarrer', duration: 'À partir de 1 journée (7 h) · Sur site ou en visio', people: { min: 1, max: 12 }, text: 'Vos équipes pratiquent sur les situations types de leur métier : prompts, assistants, connexions et prototypes, avec vérification des réponses.' },
  { slug: 'ia-avancee', title: 'Formation IA métier personnalisée', note: 'Construite après un audit de vos usages', duration: 'À partir de 1 journée (7 h) · Audit des usages inclus', people: { min: 1, max: 12 }, text: 'Nous regardons d’abord vos outils, vos procédures et vos règles. La formation se construit ensuite autour de deux à trois cas de votre organisation.' },
  { slug: formationDirigeant.slug, title: formationDirigeant.title, ...formationDirigeant.card, people: { min: 1, max: 5 } },
  { slug: 'coaching-independant', title: 'Coaching IA Solo', note: 'Pour indépendants et dirigeants de TPE', duration: '1 journée · 4 h 30 · Individuel en visio', people: { min: 1, max: 1 }, text: 'Créer un assistant métier et prototyper une automatisation simple sur deux cas préparés en amont. Suivi à J+15.' },
];

/**
 * Ce qui distingue les deux formations d’équipe (retour du 25 décembre 2026 : elles se
 * ressemblaient trop). La première suit le programme de la profession, sans audit. La seconde
 * commence par un audit des usages : l’entretien préparatoire de 1 à 2 heures du programme.
 * Chaque ligne reprend un point des programmes (lib/formations.ts), rien n’est ajouté.
 */
export const formationCompare = {
  intro: 'Les deux formations d’équipe durent une journée au minimum et se suivent en petits groupes, pour accompagner chacun. Ce qui change, c’est le point de départ.',
  options: [
    { slug: 'ia-fondamentaux', kicker: 'Programme commun', title: 'Formation IA métier', tagline: 'Le programme de votre profession, prêt à démarrer.' },
    { slug: 'ia-avancee', kicker: 'Sur mesure', title: 'Formation IA métier personnalisée', tagline: 'Une formation construite après un audit de vos usages.' },
  ],
  rows: [
    { label: 'Point de départ', values: ['Un programme commun à votre profession.', 'Un audit de vos usages, mené avec votre référent.'] },
    { label: 'Préparation', values: ['Un point sur les attentes et le niveau du groupe.', 'Un entretien de 1 à 2 heures, inclus, avant la formation.'] },
    { label: 'Exercices', values: ['Des situations types de votre métier.', 'Deux à trois cas de votre organisation.'] },
    { label: 'Outils', values: ['Les principaux assistants, comparés selon les tâches.', 'Votre environnement IA autorisé, configuré pour vos cas.'] },
    { label: 'Vous repartez avec', values: ['Une bibliothèque de prompts métier et un assistant d’exercice.', 'Un Skill ou assistant personnalisé et un plan d’adoption.'] },
    { label: 'Pour qui', values: ['Une équipe qui veut des bases communes.', 'Une organisation qui a des cas précis à traiter.'] },
  ],
} as const;
