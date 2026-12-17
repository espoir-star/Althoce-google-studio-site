/** Positionnement commun. Les pages conservent leurs sujets et leurs URL SEO. */
export const brand = {
  title: 'Cabinet de conseil & intégration IA',
  promise: 'L’IA au service de votre expertise.',
  audience: 'Le partenaire IA des professions réglementées et des entreprises à fortes exigences.',
  description: 'Althoce, cabinet de conseil et d’intégration IA, forme vos équipes, sécurise vos usages et automatise vos processus métier, avec des solutions adaptées aux exigences de votre profession.',
  shortDescription: 'Conseil, formation et intégration IA pour les professions réglementées et les entreprises à fortes exigences de confidentialité et de maîtrise des usages.',
  footer: 'Cabinet de conseil & intégration IA pour les professions réglementées et les entreprises à fortes exigences. Formation, usages encadrés et solutions sur mesure.',
};

/** Coordonnées publiées sur la page Contact. Une seule source pour les documents remis aux visiteurs. */
/** Calendrier de rendez-vous pré-audit (Google Agenda, visio Google Meet), fourni par Espoir le 17/12/2026. */
export const PREAUDIT_BOOKING_URL = 'https://calendar.app.google/chmjfEKzNPVkXPGW8';

/** « Comment nous avez-vous connus ? » : liste fermée, contrôlée aussi côté serveur (lib/lead-security.ts). */
export { CONTACT_CHANNELS as contactChannels } from './contact-channels';

export const contact = {
  email: 'espoir@contact.althoce.com',
  /** Ligne directe d'Espoir Mwami, fournie par lui le 09/12/2026. Format international pour les visiteurs hors de France. */
  phone: '+33 6 66 26 97 90',
  phoneHref: 'tel:+33666269790',
  site: 'althoce.com',
  company: 'ALTHOCE CONSEIL',
  street: '5 rue Fénelon',
  city: '33000 Bordeaux',
  hours: 'Du lundi au vendredi, de 9 h à 18 h',
};
