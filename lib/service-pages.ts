import type { LucideIcon } from 'lucide-react';
import { Activity, BarChart3, BookOpen, Bot, Cable, Cog, Handshake, Headphones, LayoutDashboard, LifeBuoy, ListChecks, Mail, MessagesSquare, Plug, Scale, SlidersHorizontal, TrendingUp, Users, Wrench } from 'lucide-react';
import type { JourneyStepId } from '@/components/story/JourneyStrip';
import type { StoryLink } from '@/components/story/Story';
import type { CaseCardId } from './case-cards';

/**
 * Mise en scène des pages de service : étape du parcours, photo, questions en tête de section et suite proposée. Les textes
 * de fond restent dans lib/services-content.ts. « Noir|bleu » sépare les deux tons d’un titre.
 */
export type ServicePageSetup = {
  /** Étape du parcours. Absente pour le pilotage, qui accompagne toutes les étapes. */
  step?: JourneyStepId;
  /** Ancre historique de la section d’exemple. */
  anchor: string;
  faqSubject: string;
  photo: { src: string; alt: string; message: [string, string]; position?: string };
  /** Ce dont nous partons : trois repères. */
  start: { question: string; title?: string; text?: string; rows: { title: string; text: string }[] };
  demoNote: string;
  uses: { question: string; title: string; icons: LucideIcon[] };
  deliveryLink: { label: string; href: string };
  caseId?: CaseCardId;
  metiers?: boolean;
  next: StoryLink;
};

const tailored = 'Un exemple pour vous projeter. Nous construisons votre solution sur mesure, à partir de votre contexte.';
const adapted = 'Un exemple de parcours, à adapter à votre organisation.';
const skills = { label: 'Faire grandir les compétences de l’équipe', href: '/services/formation-ia/' };
const lasting: StoryLink = { title: 'Faire durer vos solutions', text: 'Suivi, maintenance et évolutions, sur un périmètre défini.', href: '/services/pilotage-ia/' };

export const servicePages: Record<string, ServicePageSetup> = {
  'audit-ia': {
    step: 'comprendre', anchor: 'livrables', faqSubject: 'l’audit IA',
    photo: { src: '/images/services/diagnostic.webp', alt: 'Une consultante et un dirigeant examinent des documents autour d’une table de bureau.', message: ['Observer. Comprendre.', 'Choisir.'] },
    start: {
      question: 'Par où commencer ?', title: 'Partir du terrain|pour décider où agir.',
      text: 'Nous observons vos tâches, vos outils et les responsabilités de chacun. Selon votre besoin, l’étude porte sur les usages et leur gouvernance, ou sur la faisabilité technique d’un projet défini.',
      rows: [{ title: 'Écouter', text: 'Les personnes qui font le travail.' }, { title: 'Observer', text: 'Les tâches, les outils, les difficultés.' }, { title: 'Prioriser', text: 'L’impact, la faisabilité et les efforts.' }],
    },
    demoNote: 'Le diagnostic transforme vos observations en décisions.',
    uses: { question: 'Quel format choisir ?', title: 'Trois formats,|selon votre question.', icons: [ListChecks, Users, Cable] },
    deliveryLink: { label: 'Et après le diagnostic ?', href: '/services/agents-ia/' },
    next: { title: 'Équiper vos équipes', text: 'Claude, ChatGPT, Mistral ou Copilot, avec vos réglages et vos règles.', href: '/services/integration-ia/' },
  },
  'integration-ia': {
    step: 'equiper', anchor: 'securite', faqSubject: 'l’intégration IA',
    photo: { src: '/images/home/cas-client-bureau.webp', alt: 'Deux collègues relisent un document devant un ordinateur portable, dans leur bureau.', message: ['Vos équipes d’abord.', 'L’outil ensuite.'] },
    start: {
      question: 'Pourquoi un accompagnement ?',
      rows: [{ title: 'Les tâches', text: 'Ce que l’IA doit aider à faire.' }, { title: 'Les données', text: 'Ce qu’on peut lui confier, et ce qu’on garde.' }, { title: 'Les personnes', text: 'Qui accède à quoi, et qui décide.' }],
    },
    demoNote: adapted,
    uses: { question: 'Que faut-il régler ?', title: 'Trois points à régler|avant d’ouvrir les accès.', icons: [Scale, SlidersHorizontal, Plug] },
    deliveryLink: skills, metiers: true,
    next: { title: 'Automatiser vos tâches', text: 'Des agents IA sur mesure, dans vos logiciels.', href: '/services/automatisation-ia/' },
  },
  'automatisation-ia': {
    step: 'automatiser', anchor: 'cas-concrets', faqSubject: 'l’automatisation IA',
    photo: { src: '/images/services/metiers-operations.webp', alt: 'Trois collègues examinent des dossiers et des classeurs autour d’une table de bureau.', message: ['Moins de ressaisie.', 'Plus de temps pour vos dossiers.'] },
    start: {
      question: 'Pourquoi automatiser ?',
      rows: [{ title: 'Le déclencheur', text: 'Un mail, un document ou une date.' }, { title: 'Les règles', text: 'Ce qui se traite seul, ce qui se vérifie.' }, { title: 'Les exceptions', text: 'Les cas à confier à une personne.' }],
    },
    demoNote: tailored,
    uses: { question: 'Pour quoi faire ?', title: 'Les tâches qui reviennent,|en premier.', icons: [Mail, Handshake, BarChart3] },
    deliveryLink: skills, caseId: 'comptable', metiers: true, next: lasting,
  },
  'agents-ia': {
    step: 'automatiser', anchor: 'anatomie', faqSubject: 'les agents IA',
    photo: { src: '/images/home/collaboration-bureau.webp', alt: 'Deux collègues préparent un dossier ensemble devant un ordinateur portable.', message: ['L’agent prépare.', 'Vous décidez.'] },
    start: {
      question: 'Pourquoi sur mesure ?',
      rows: [{ title: 'Ses tâches', text: 'Ce que l’agent prépare, et ce qu’il ne fait pas.' }, { title: 'Ses connexions', text: 'Les logiciels et les données qu’il peut ouvrir.' }, { title: 'Vos validations', text: 'Les actions qui attendent votre accord.' }],
    },
    demoNote: tailored,
    uses: { question: 'Pour quoi faire ?', title: 'Un agent par mission,|relié à vos outils.', icons: [Handshake, Cog, Headphones] },
    deliveryLink: skills, caseId: 'juridique', metiers: true, next: lasting,
  },
  'developpement-ia': {
    step: 'automatiser', anchor: 'stack', faqSubject: 'le développement IA',
    photo: { src: '/images/services/construction.webp', alt: 'Deux développeurs confrontent leurs idées devant leurs écrans dans un bureau lumineux.', message: ['Conçu avec vous.', 'Testé par vos équipes.'] },
    start: {
      question: 'Quand faut-il développer ?',
      rows: [{ title: 'Le besoin', text: 'Ce que vos outils actuels ne couvrent pas.' }, { title: 'Les utilisateurs', text: 'Les personnes qui s’en serviront chaque jour.' }, { title: 'La durée', text: 'Qui l’entretient, et comment il évolue.' }],
    },
    demoNote: adapted,
    uses: { question: 'Que pouvons-nous construire ?', title: 'Une application, un agent,|ou le lien qui manque.', icons: [LayoutDashboard, Bot, Cable] },
    deliveryLink: skills, next: lasting,
  },
  'chatbot-ia': {
    step: 'automatiser', anchor: 'architecture', faqSubject: 'les chatbots IA',
    photo: { src: '/images/home/premier-echange-bureau.webp', alt: 'Deux personnes échangent face à face autour d’une table de bureau.', message: ['Une question posée.', 'Une réponse tirée de vos sources.'] },
    start: {
      question: 'Pourquoi un chatbot ?',
      rows: [{ title: 'Les questions', text: 'Celles que vos équipes entendent sans cesse.' }, { title: 'Les sources', text: 'Les documents à jour, et ceux à écarter.' }, { title: 'Les limites', text: 'Quand répondre, quand passer le relais.' }],
    },
    demoNote: adapted,
    uses: { question: 'Pour qui ?', title: 'Vos visiteurs, votre support,|vos équipes.', icons: [MessagesSquare, LifeBuoy, BookOpen] },
    deliveryLink: skills, caseId: 'support', next: lasting,
  },
  'employe-ia': {
    step: 'automatiser', anchor: 'anatomie', faqSubject: 'l’employé IA',
    photo: { src: '/images/services/support.webp', alt: 'Deux collègues du service client préparent ensemble le traitement d’une demande.', message: ['Les tâches répétitives en moins.', 'La relation en plus.'] },
    start: {
      question: 'De quoi s’agit-il ?',
      rows: [{ title: 'Son rôle', text: 'Les tâches liées qu’il prépare.' }, { title: 'Ses accès', text: 'Les outils et les dossiers qu’il peut ouvrir.' }, { title: 'Votre supervision', text: 'Les décisions qui restent à l’équipe.' }],
    },
    demoNote: adapted,
    uses: { question: 'Dans quel rôle ?', title: 'Un appui précis,|pour un service précis.', icons: [Handshake, LifeBuoy, Cog] },
    deliveryLink: skills, caseId: 'avocats', next: lasting,
  },
  'pilotage-ia': {
    anchor: 'suivi', faqSubject: 'le pilotage IA',
    photo: { src: '/images/services/pilotage.webp', alt: 'Trois collègues font le point sur un projet autour d’un ordinateur et de documents dans un bureau.', message: ['Faire le point,', 'avec ceux qui s’en servent.'] },
    start: {
      question: 'Pourquoi un suivi ?',
      rows: [{ title: 'Les usages', text: 'Ce qui aide vraiment vos équipes.' }, { title: 'La fiabilité', text: 'Les difficultés à traiter en priorité.' }, { title: 'La suite', text: 'Les évolutions à construire ensemble.' }],
    },
    demoNote: 'Un rythme de suivi adapté à votre organisation, défini au démarrage.',
    uses: { question: 'Que suivons-nous ?', title: 'Les usages, les solutions,|la prochaine étape.', icons: [Activity, Wrench, TrendingUp] },
    deliveryLink: skills,
    next: { title: 'Former vos équipes', text: 'Des sessions pratiques, sur vos situations métier.', href: '/services/formation-ia/' },
  },
};
