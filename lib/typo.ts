/** Espaces insécables du français : ni ponctuation seule en début de ligne, ni nombre séparé de son unité. */
export const nb = (text: string) => text
  .replace(/ ([?!:;»])/g, '\u00a0$1')
  .replace(/« /g, '«\u00a0')
  .replace(/(\d) (?=(?:heures?|minutes?|min|h|jours|mois|participants?|personnes|décideurs)\b)/g, '$1\u00a0');

/** Le texte courant : en plus, « rendez-vous » ou « décrivez-nous » ne se coupent pas au trait d’union. */
export const prose = (text: string) => nb(text).replace(/(?<=ez)-(?=[nv]ous\b)/g, '-\u2060');

/** Une liste « a · b · c » : le point médian reste en fin de ligne et un mot composé ne se coupe pas au trait d’union. */
export const dots = (text: string) => nb(text).replace(/ ·/g, '\u00a0·').replace(/(?<=\S)-(?=\S)/g, '-\u2060');
