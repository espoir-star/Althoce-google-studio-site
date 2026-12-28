import type { Metadata } from 'next';

/**
 * Titre et description Google de chaque cas client. Une description par page : elle dit qui est le client, ce que l’IA y
 * fait et ce qui a changé, avec les chiffres du bilan (lib/cases-content.ts) et rien d’autre. Viser 140 à 155 signes.
 */
const cases = {
  'cabinet-comptable-lyon': {
    title: 'Cabinet comptable Lyon : agent IA finance',
    description: 'Un cabinet de 12 collaborateurs à Lyon traite deux fois plus de documents avec deux agents IA : factures fournisseurs et rapprochements bancaires.',
  },
  'negoce-vins-bordelais-agent-ia-sdr': {
    title: 'Négoce de vins bordelais : agent IA SDR',
    description: 'Un négoce de vins bordelais passe de 12 à 36 rendez-vous qualifiés par mois avec un agent IA qui prépare la prospection export en plusieurs langues.',
  },
  'saas-b2b-agent-ia-service-client': {
    title: 'SaaS B2B : agent IA service client',
    description: 'Première réponse en 4 minutes au lieu de 18 heures : chez cet éditeur SaaS, un agent IA règle les questions courantes, les conseillers gardent le reste.',
  },
  'cabinet-avocats-agent-ia-telephonique': {
    title: "Cabinet d'avocats : agent IA téléphonique",
    description: 'Un cabinet d’avocats d’affaires à Lyon ne perd plus d’appels : un agent IA accueille, prépare les rendez-vous et transfère. 12 heures libérées par semaine.',
  },
  'cabinet-recrutement-paris-agent-ia-tri-cv': {
    title: 'Cabinet recrutement : tri CV par IA',
    description: 'À Paris, un cabinet de recrutement examine 700 CV par semaine, contre 200 avant. L’agent IA organise les dossiers, les consultants gardent chaque décision.',
  },
  'saas-b2b-agent-ia-marketing': {
    title: 'SaaS B2B : agent IA marketing',
    description: 'Trois personnes au marketing, quatre articles par mois au lieu d’un : l’agent IA part de leurs contenus, l’équipe relit et valide avant de publier.',
  },
  'distributeur-b2b-agent-ia-ops': {
    title: 'Distributeur B2B : agent IA opérations',
    description: 'Un distributeur industriel de 45 collaborateurs traite trois fois plus de commandes par jour. L’IA prépare mails, commandes et pièces, l’équipe valide.',
  },
  'eti-agroalimentaire-agent-ia-juridique': {
    title: 'ETI agroalimentaire : agent IA juridique',
    description: 'Dans cette ETI agroalimentaire, la revue d’un contrat passe de 3 heures à 30 minutes. L’agent IA prépare la lecture, le juriste décide et signe.',
  },
  'eti-industrielle-agent-ia-achats': {
    title: 'ETI industrielle : agent IA achats',
    description: 'Sourcing en 4 heures au lieu de 3 jours, tous les devis analysés, 1,2 M€ d’économies par an : les acheteurs d’une ETI industrielle et leur agent IA.',
  },
} as const;

export function caseMetadata(slug: keyof typeof cases): Metadata {
  const { title, description } = cases[slug];
  const url = `https://althoce.com/cas-clients/${slug}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, type: 'article', url, images: ['/og-default.png'] },
    twitter: { card: 'summary_large_image', title, description },
  };
}
