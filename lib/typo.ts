/** Espaces insécables du français : ni ponctuation seule en début de ligne, ni nombre séparé de son unité. */
export const nb = (text: string) => text
  .replace(/ ([?!:;»])/g, '\u00a0$1')
  .replace(/« /g, '«\u00a0')
  .replace(/(\d) (?=(?:heures?|minutes?|min|h|jours|mois|participants?|personnes|décideurs)\b)/g, '$1\u00a0');
