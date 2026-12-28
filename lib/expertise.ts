export type WorkflowExample = {
  /** Le moment du travail où se place l’exemple (« Rapprocher ») : components/story/WorkCycle.tsx range les exemples par moment. */
  stage?: string;
  /** L’activité concernée, quand un secteur en réunit plusieurs (`paths` de SectorStory). */
  path?: string;
  title: string;
  output: string;
  review: string;
};
export type ExpertiseLink = { label: string; href: string; text: string };
export type ExpertiseFaq = { q: string; a: string };
export type SectorStory = {
  slug: string;
  name: string;
  group: "professions" | "organisations";
  category?: "metier";
  audience: string;
  title: string;
  heading: string;
  promise: string;
  intro: string;
  description: string;
  image: string;
  imageAlt: string;
  trainingImage: string;
  trainingImageAlt?: string;
  /** « Noir|bleu » dans le titre, comme dans `usesTitle`. */
  approach: { title: string; text: string; deliverables: string[] };
  boundaries: string;
  training: string;
  trainingPractice: string[];
  scenarios: WorkflowExample[];
  usesTitle: string;
  usesText: string;
  cta: { title: string; description: string };
  guides: string[];
  related: string[];
  caseSlug?: string;
  caseLabel?: string;
  faq: ExpertiseFaq[];
  /** Les activités d’un même secteur : avocats et notaires, transaction et syndic. */
  paths?: { id: string; label: string; title: string; text: string }[];
};
