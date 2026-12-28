import { formationDirigeant } from './coaching-dirigeant';
import { coachingSolo } from './coaching-solo';
import { avancee, fondamentaux, type FormationDetail, type PracticalItem, type RichLinkText } from './formations';

// Mise en scène des quatre formations (components/formation/TrainingPage.tsx). Les programmes et leurs textes restent dans
// lib/formations.ts, lib/coaching-solo.ts et lib/coaching-dirigeant.ts ; ici, l’ordre, les questions et les exemples.
// Règles : docs/plan-adn-pages-2026-12.md.

export type TrainingLink = { title: string; text: string; href: string };
/** Un module dans la journée. `pause` : hors du temps de formation. */
export type DayPart = { label: string; minutes: number; pause?: boolean };
export type TrainingSlug = 'ia-fondamentaux' | 'ia-avancee' | 'coaching-dirigeant' | 'coaching-independant';

export interface TrainingView {
  slug: TrainingSlug;
  crumb: string;
  /** Les lignes noires du titre, puis la ligne bleue. */
  h1: { lines: string[]; accent: string };
  lead: string;
  photo: { src: string; alt: string; message: [string, string] };
  facts: { label: string; value: string }[];
  prep?: { title: string; text: string; points: { title: string; text: string }[]; note?: RichLinkText };
  skills: { title: string; text: string; note?: string; items: string[] };
  demo: { title: string; note: string; moments: [string, string, string] };
  program: { title: string; text: string; minimum?: { title: string; text: string }; notes: { title?: string; text: string }[]; steps: { time: string; title: string; points: string[]; outcome?: { label: string; text: string } }[] };
  /** Journée de formation, à partir de 9 h. */
  day: DayPart[];
  outcome: { title: string; text: string; items: { title?: string; text: string }[]; followup?: { title: string; text: string } };
  compare: boolean;
  conditions: { title: string; text: string; items: PracticalItem[]; funding: boolean };
  next: { title: string; text?: string; links: TrainingLink[] };
  faq: { id: string; title: string; description: string; items: { q: string; a: string }[] };
  cta: { title: string; text: string };
}

const allTrainings: TrainingLink = { title: 'Tous les parcours de formation IA', text: 'En équipe ou en individuel : comparez les formats et choisissez votre point de départ.', href: '/services/formation-ia/' };
export const dirigeantLink: TrainingLink = { title: formationDirigeant.title, text: 'Pour 1 à 5 décideurs : pratiquer, encadrer les usages et préparer une feuille de route à 90 jours.', href: '/services/formation-ia/coaching-dirigeant/' };
export const soloLink: TrainingLink = { title: coachingSolo.title, text: 'Un accompagnement individuel, en visio, sur deux cas de votre métier.', href: '/services/formation-ia/coaching-independant/' };
export const integrationLink: TrainingLink = { title: 'Intégration IA', text: 'Déployer les outils dans votre organisation, avec vos réglages et vos règles d’usage.', href: '/services/integration-ia/' };
export { allTrainings };

const lunch: DayPart = { label: 'Déjeuner', minutes: 60, pause: true };
const exercisesNote = { text: 'Les exemples de formation sont des supports d’apprentissage. Un déploiement en entreprise se cadre ensuite selon vos outils et vos règles.' };
const demoNote = 'Un exercice de la journée, sur des données fictives ou autorisées. Ce que vous construisez reste pédagogique.';

/** Ce que les trois programmes de lib/formations.ts ont en commun. */
const fromDetail = (f: FormationDetail) => ({
  slug: f.slug as TrainingSlug,
  crumb: f.title,
  lead: f.chapo,
  facts: f.infos,
  steps: f.timeline.map(m => ({ time: m.horaire, title: m.titre, points: m.contenu, outcome: m.atelier && { label: m.atelier.label, text: m.atelier.description } })),
  cta: { title: f.ctaTitle, text: f.ctaBody },
  next: { title: f.next.title, text: f.next.text, href: f.next.href } as TrainingLink,
});
const metier = fromDetail(fondamentaux);
const perso = fromDetail(avancee);
const solo = fromDetail(coachingSolo);

export const trainingViews: Record<TrainingSlug, TrainingView> = {
  'ia-fondamentaux': {
    ...metier,
    h1: { lines: ['Formation IA métier.'], accent: 'Le programme de votre profession.' },
    photo: { src: '/images/sectors/finance-formation.webp', alt: 'Une formatrice accompagne une équipe autour d’une table, pendant un atelier en bureau.', message: ['Une journée pour comprendre,', 'essayer et vérifier.'] },
    skills: { title: 'Des compétences|pour votre quotidien.', text: 'Un programme commun à votre profession pour maîtriser les fondamentaux et expérimenter des outils réutilisables. Les exercices partent de situations types, avec des données fictives, anonymisées ou autorisées.', items: fondamentaux.objectifs },
    demo: { title: 'Un assistant de travail,|créé par vos équipes.', note: demoNote, moments: ['Vous partez d’une procédure de votre métier.', 'Vous en faites un assistant réutilisable.', 'Vous le testez et corrigez ses réponses.'] },
    program: { title: 'Une journée|pour passer à la pratique.', text: fondamentaux.programIntro!, minimum: fondamentaux.durationNote, notes: [exercisesNote], steps: metier.steps },
    day: [{ label: 'Choisir', minutes: 45 }, { label: 'Rédiger', minutes: 45 }, { label: 'Créer', minutes: 75 }, { label: 'Relier', minutes: 45 }, lunch, { label: 'Automatiser', minutes: 90 }, { label: 'Mesurer', minutes: 75 }, { label: 'Évaluer', minutes: 45 }],
    outcome: { title: 'La formation se termine.|Les usages commencent.', text: 'Vos équipes gardent leurs supports et ce qu’elles ont construit, pour continuer dès le lendemain.', items: fondamentaux.deliverables.map(text => ({ text })), followup: { title: 'Après la formation', text: fondamentaux.followup! } },
    compare: true,
    conditions: { title: 'Préparons une session|adaptée à votre activité.', text: 'Durée, attestation, accessibilité et financement : l’essentiel avant de réserver.', items: fondamentaux.practical, funding: true },
    next: { title: 'Continuer|à votre rythme.', links: [metier.next, dirigeantLink, integrationLink, allTrainings] },
    faq: { id: 'faq', title: 'Vos questions|sur la formation IA métier.', description: 'Niveau, ateliers et suivi : les réponses pour préparer votre formation.', items: fondamentaux.faq },
  },
  'ia-avancee': {
    ...perso,
    h1: { lines: ['Formation IA métier personnalisée.'], accent: 'Construite à partir de votre audit.' },
    photo: { src: '/images/home/atelier-equipes.webp', alt: 'Quatre collègues travaillent sur un cas de leur entreprise autour d’un ordinateur et d’un document.', message: ['D’abord vos usages.', 'Ensuite la formation.'] },
    prep: { title: avancee.prep!.title.join('|'), text: avancee.prep!.text, points: avancee.prep!.points, note: avancee.infoNote },
    skills: { title: 'Des compétences|pour votre quotidien.', text: 'Les objectifs de la formation découlent de l’audit. Les cas, les données autorisées et les accès sont définis avant de commencer.', items: avancee.objectifs },
    demo: { title: 'Vos cas,|travaillés avec vos équipes.', note: demoNote, moments: ['L’audit retient deux à trois cas de votre organisation.', 'Vous construisez l’assistant de votre cas principal.', 'Vous le testez, y compris sur une exception.'] },
    program: { title: 'Une journée|pour passer à la pratique.', text: avancee.programIntro!, minimum: avancee.durationNote, notes: [exercisesNote], steps: perso.steps },
    day: [{ label: 'Cibler', minutes: 45 }, { label: 'Régler', minutes: 45 }, { label: 'Construire', minutes: 75 }, { label: 'Relier', minutes: 45 }, lunch, { label: 'Prototyper', minutes: 90 }, { label: 'Visualiser', minutes: 75 }, { label: 'Partager', minutes: 45 }],
    outcome: { title: 'La formation se termine.|Les usages commencent.', text: 'Vos équipes repartent avec leurs propres cas, documentés, et les règles pour les réutiliser.', items: avancee.deliverables.map(text => ({ text })), followup: { title: 'Après la formation', text: avancee.followup! } },
    compare: true,
    conditions: { title: 'Préparons une session|adaptée à votre activité.', text: 'Durée, attestation, accessibilité et financement : l’essentiel avant de réserver.', items: avancee.practical, funding: true },
    next: { title: 'Continuer|à votre rythme.', links: [perso.next, dirigeantLink, soloLink, allTrainings] },
    faq: { id: 'faq', title: 'Vos questions|sur la formation personnalisée.', description: 'Niveau, ateliers et suivi : les réponses pour préparer votre formation.', items: avancee.faq },
  },
  'coaching-independant': {
    ...solo,
    h1: { lines: ['Coaching IA Solo.'], accent: 'Vos outils. Votre autonomie.' },
    photo: { src: '/images/services/case-juridique.webp', alt: 'Une indépendante travaille à son bureau, un dossier ouvert devant elle.', message: ['Deux cas de votre métier.', 'Une journée pour vous.'] },
    skills: { title: 'Des compétences|pour votre quotidien.', text: 'Deux cas sont sélectionnés avant la session. Vous pratiquez sur des données autorisées, testez les résultats et apprenez à faire évoluer vos outils.', items: coachingSolo.objectifs },
    demo: { title: 'Deux cas de votre métier.|Deux outils à la fin.', note: demoNote, moments: ['Avant la journée, vous choisissez deux cas.', 'Le matin, vous créez votre assistant.', 'L’après-midi, vous prototypez une automatisation.'] },
    program: { title: 'Une journée|pour passer à la pratique.', text: coachingSolo.programIntro!, notes: [exercisesNote], steps: solo.steps },
    day: [{ label: 'Comprendre', minutes: 90 }, { label: '', minutes: 15, pause: true }, { label: 'Créer', minutes: 90 }, lunch, { label: 'Prototyper', minutes: 90 }],
    outcome: { title: 'La journée se termine.|Les usages commencent.', text: 'Vous gardez vos outils, leurs instructions et une méthode pour les faire évoluer.', items: coachingSolo.deliverables.map(text => ({ text })), followup: { title: 'Après le coaching', text: coachingSolo.followup! } },
    compare: false,
    conditions: { title: 'Préparons une session|adaptée à votre activité.', text: 'Prérequis, données et périmètre : l’essentiel avant de réserver.', items: coachingSolo.practical, funding: false },
    next: { title: 'Continuer|à votre rythme.', links: [solo.next, dirigeantLink, { title: fondamentaux.title, text: 'Pour une équipe, jusqu’à 12 participants : le programme de votre profession.', href: '/services/formation-ia/ia-fondamentaux/' }, allTrainings] },
    faq: { id: 'faq', title: 'Vos questions|sur le Coaching IA Solo.', description: 'Niveau, ateliers et suivi : les réponses pour préparer votre formation.', items: coachingSolo.faq },
  },
  'coaching-dirigeant': {
    slug: 'coaching-dirigeant',
    crumb: 'Dirigeant & associés',
    h1: { lines: ['Formation IA', 'Dirigeant & Associés.'], accent: 'Vous donnez le cap.' },
    lead: 'Une journée pour utiliser l’IA dans vos décisions, encadrer les usages et choisir où agir. Seul ou avec vos associés, partez de vos enjeux et construisez une feuille de route à 90 jours, adaptée aux exigences de votre profession.',
    photo: { src: '/images/services/coaching-dirigeant.webp', alt: 'Une dirigeante et un formateur travaillent ensemble sur ses dossiers dans un bureau.', message: ['Essayer vous-même.', 'Puis décider.'] },
    facts: [
      { label: 'Durée', value: '7 heures · en présentiel ou en visio' },
      { label: 'Groupe', value: 'Vous seul, ou jusqu’à 5 décideurs' },
      { label: 'Préparation', value: '45 minutes d’entretien en amont' },
      { label: 'Suivi', value: 'Un point à J+30 sur vos premiers usages' },
    ],
    skills: { title: 'Pratiquer vous-même.|Décider avec méthode.', text: 'Dirigeants, associés et responsables de cabinet : les exercices relient votre quotidien aux choix à faire pour votre structure.', note: 'Le parcours est conçu pour vous seul. Vous pouvez inviter jusqu’à quatre associés ou décideurs pour partager ce travail.', items: formationDirigeant.objectifs },
    demo: { title: 'Trois opportunités.|Une première à lancer.', note: 'Un exemple de ce que vous construisez pendant la journée, à partir de vos priorités.', moments: ['Vous classez trois opportunités.', 'Vous fixez ce qui est autorisé, sensible ou interdit.', 'Vous repartez avec un plan à 90 jours.'] },
    program: {
      title: 'Une journée.|Des choix qui prennent forme.', text: 'Six modules pour pratiquer, poser vos règles d’usage et préparer vos prochaines actions.',
      notes: [
        { title: 'Avant la journée : 45 minutes ensemble.', text: 'Nous précisons vos priorités, vos outils et deux situations pratiques. Cet entretien en visio est inclus, en dehors des 7 heures pédagogiques.' },
        { text: 'De 9 h à 17 h, avec une pause déjeuner de 12 h 30 à 13 h 30, hors temps de formation.' },
      ],
      steps: formationDirigeant.sessions,
    },
    day: [{ label: 'Comprendre', minutes: 60 }, { label: 'Pratiquer', minutes: 75 }, { label: 'Encadrer', minutes: 75 }, lunch, { label: 'Prioriser', minutes: 75 }, { label: 'Construire', minutes: 75 }, { label: 'Planifier', minutes: 60 }],
    outcome: { title: 'Des outils pour agir.|Un cadre pour avancer.', text: 'Les ateliers utilisent des données fictives, anonymisées ou autorisées. Les réalisations sont pédagogiques ; une intégration en production fait l’objet d’une mission distincte.', items: formationDirigeant.livrables },
    compare: false,
    conditions: { title: 'Votre journée,|en pratique.', text: 'Participants, prérequis, attestation et financement : l’essentiel avant de réserver.', funding: true, items: [
      { icon: 'groupe', title: 'Participants', text: 'Vous seul, ou avec vos associés et décideurs. Cinq personnes au maximum.' },
      { icon: 'prerequis', title: 'Prérequis', text: 'Aucun prérequis technique. Un ordinateur, une connexion Internet et un outil IA autorisé.' },
      { icon: 'attestation', title: 'Évaluation et attestation', text: 'Bilan des acquis et attestation de réalisation, selon les modalités de l’organisme porteur.' },
      { icon: 'frais', title: 'Licences et déplacements', text: 'Abonnements, licences et déplacements éventuels sont précisés séparément au devis.' },
    ] },
    next: { title: 'Un premier pas.|Puis un point à J+30.', text: 'Vous repartez avec vos supports, votre bilan des acquis et une action à engager. Un mois après, nous faisons le point sur les usages essayés et les obstacles rencontrés. Les formations métier peuvent prolonger ce travail avec vos équipes.', links: [
      { title: fondamentaux.title, text: 'Le programme de votre profession, prêt à démarrer.', href: '/services/formation-ia/ia-fondamentaux/' },
      { title: avancee.title, text: 'Une formation construite après un audit de vos usages.', href: '/services/formation-ia/ia-avancee/' },
      integrationLink, allTrainings,
    ] },
    faq: { id: 'faq-coaching', title: 'Avant votre journée|de formation.', description: 'Participants, préparation et suivi : les repères utiles.', items: formationDirigeant.faq },
    cta: { title: 'Quelle priorité aimeriez-vous faire avancer ?', text: 'Prenons 30 minutes pour parler de vos usages, de vos responsabilités et du parcours adapté. Ce premier échange est offert.' },
  },
};
