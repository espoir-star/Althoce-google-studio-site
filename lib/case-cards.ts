import type { StaticImageData } from 'next/image';
import accountingArt from '@/public/images/cases/comptabilite-editorial.webp';
import contractArt from '@/public/images/cases/juridique-editorial.webp';
import phoneArt from '@/public/images/cases/accueil-telephonique-editorial.webp';
import supportArt from '@/public/images/cases/service-client-editorial.webp';

// Résumés courts des cas clients, pour les cartes de l’accueil et des autres pages. Les étapes et les résultats résument
// chaque fiche (lib/cases-content.ts) : rien n’est ajouté.
export type CaseCard = { slug: string; label: string; image: StaticImageData; alt: string; title?: string; summary: string; steps: string[]; result: string };
export type CaseCardId = 'comptable' | 'avocats' | 'juridique' | 'support';
export const caseCards: Record<CaseCardId, CaseCard> = {
  comptable: { slug: 'cabinet-comptable-lyon', label: 'Cabinet comptable', image: accountingArt, alt: 'Des factures reliées aux lignes d’un registre comptable, illustrées en bleu.', title: 'Plus de dossiers. La même attention aux clients.', summary: 'La préparation des factures et des rapprochements laisse davantage de place à la vérification et au conseil.', steps: ['Cartographie des traitements', 'Tests sur les pièces', 'Formation des collaborateurs'], result: 'de capacité, à effectif constant sur quatre mois' },
  avocats: { slug: 'cabinet-avocats-agent-ia-telephonique', label: 'Cabinet d’avocats', image: phoneArt, alt: 'Un téléphone, un agenda et un dossier illustrent l’accueil d’un cabinet.', summary: 'Les appels sont accueillis, les besoins recueillis et les rendez-vous préparés, même lorsque l’équipe est déjà occupée.', steps: ['Cadrage des motifs d’appel', 'Tests des scénarios', 'Ajustements avec l’équipe'], result: 'libérées par semaine pour l’équipe' },
  juridique: { slug: 'eti-agroalimentaire-agent-ia-juridique', label: 'Service juridique', image: contractArt, alt: 'Deux contrats dont les clauses repérées sont reliées à une grille de lecture, illustrés en bleu.', summary: 'La pré-analyse des contrats prépare la revue : synthèse, repérage des clauses et comparaison avec les références. Le juriste décide et signe.', steps: ['Grille de lecture', 'Tests des synthèses', 'Revue juridique organisée'], result: 'libérés par mois pour la stratégie' },
  support: { slug: 'saas-b2b-agent-ia-service-client', label: 'Service client', image: supportArt, alt: 'Un casque de conseiller et des messages triés dans deux bacs, illustrés en bleu.', summary: 'L’agent prépare ou traite les demandes du périmètre prévu, à partir de la base documentaire. Les autres arrivent aux conseillers avec leur contexte.', steps: ['Choix des sources fiables', 'Tests des réponses', 'Suivi de la qualité'], result: 'des demandes de niveau 1 prises en charge' },
};
