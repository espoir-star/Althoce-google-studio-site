#!/usr/bin/env node
/**
 * Échelle d'espacement du site : suite de Fibonacci.
 *
 * Toute marge, tout remplissage et tout écart (margin, padding, gap) prend sa valeur dans
 * 0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 ou 233 px.
 *
 * Les écarts écrits dans une variable (--gap, --row-gap) sont contrôlés là où la variable est définie.
 * Les marges latérales des conteneurs suivent la même règle : dans width: calc(100% - 68px),
 * c'est la marge de chaque côté (34px) qui est contrôlée.
 *
 *   node scripts/spacing-scale.mjs            vérifie, et sort en erreur si une valeur est hors échelle
 *   node scripts/spacing-scale.mjs --write    ramène chaque valeur à la plus proche de l'échelle
 *
 * Ce qui n'est pas un espacement de rythme reste libre :
 * - les valeurs négatives, qui servent à superposer ou à centrer un élément (demi-largeur d'un nœud, etc.) ;
 * - les unités relatives (em, %, vw) ;
 * - ce qui est écrit dans une variable, par exemple calc(var(--nav-bottom) + 34px) : seul le 34px est contrôlé.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const postcss = require('postcss');
const valueParser = require('postcss-value-parser');

export const SCALE = [0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233];
/** À égale distance de deux valeurs : les petites montent (confort de lecture et de clic), les grandes descendent. */
const TIES = { 4: 5, 17: 21, 72: 55 };

export function nearest(px) {
  if (TIES[px] !== undefined) return TIES[px];
  let best = SCALE[0];
  for (const v of SCALE) if (Math.abs(v - px) < Math.abs(best - px)) best = v;
  return best;
}

const SPACING = /^(?:(?:margin|padding)(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?|gap|row-gap|column-gap|grid-gap|--[\w-]*gap)$/;
/** Largeurs qui fixent une marge latérale : calc(100% - Npx), soit N/2 de chaque côté. */
const GUTTER = /^(?:width|max-width|inline-size)$/;
const SKIP_DIRS = new Set(['node_modules', '.next', '.git', '.claude', 'graphify-out', 'public', 'docs']);

function cssFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) cssFiles(full, out);
    else if (entry.name.endsWith('.css')) out.push(full);
  }
  return out;
}

const write = process.argv.includes('--write');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let offScale = 0;
let changed = 0;
const report = [];

for (const file of cssFiles(root)) {
  const source = fs.readFileSync(file, 'utf8');
  const tree = postcss.parse(source, { from: file });
  let touched = false;
  tree.walkDecls(decl => {
    if (GUTTER.test(decl.prop)) {
      if (!decl.value.includes('100%')) return;
      const parsed = valueParser(decl.value);
      let declChanged = false;
      parsed.walk(node => {
        if (node.type !== 'function' || node.value !== 'calc') return undefined;
        const parts = node.nodes.filter(n => n.type !== 'space');
        if (parts.length !== 3 || parts[0].value !== '100%' || parts[1].value !== '-') return undefined;
        const dim = valueParser.unit(parts[2].value);
        if (!dim || dim.unit !== 'px') return undefined;
        const total = parseFloat(dim.number);
        const target = nearest(total / 2) * 2;
        if (target === total) return undefined;
        offScale++;
        if (write) { parts[2].value = `${target}px`; declChanged = true; }
        else report.push(`${path.relative(root, file)} : ${decl.parent.selector ?? ''} { ${decl.prop}: ${decl.value} }`);
        return undefined;
      });
      if (declChanged) { decl.value = parsed.toString(); touched = true; changed++; }
      return;
    }
    if (!SPACING.test(decl.prop)) return;
    const parsed = valueParser(decl.value);
    let declChanged = false;
    parsed.walk(node => {
      if (node.type === 'function' && node.value === 'var') return false;
      if (node.type !== 'word') return undefined;
      const dim = valueParser.unit(node.value);
      if (!dim || (dim.unit !== 'px' && dim.unit !== 'rem')) return undefined;
      const raw = parseFloat(dim.number);
      if (raw < 0) return undefined;
      const px = dim.unit === 'rem' ? raw * 16 : raw;
      const target = nearest(px);
      if (dim.unit === 'px' && target === px) return undefined;
      offScale++;
      if (write) { node.value = target === 0 ? '0' : `${target}px`; declChanged = true; }
      else report.push(`${path.relative(root, file)} : ${decl.parent.selector ?? ''} { ${decl.prop}: ${decl.value} }`);
      return undefined;
    });
    if (declChanged) { decl.value = parsed.toString(); touched = true; changed++; }
  });
  if (touched) fs.writeFileSync(file, tree.toString());
}

if (write) {
  console.log(`Échelle de Fibonacci appliquée : ${offScale} valeurs ramenées à l'échelle dans ${changed} déclarations.`);
} else if (offScale) {
  console.error(`${offScale} valeurs d'espacement hors de l'échelle de Fibonacci (${SCALE.join(', ')} px) :`);
  for (const line of report.slice(0, 80)) console.error('  ' + line);
  if (report.length > 80) console.error(`  … et ${report.length - 80} autres`);
  console.error('Corriger à la main ou lancer : node scripts/spacing-scale.mjs --write');
  process.exit(1);
} else {
  console.log(`Espacements : marges, remplissages, écarts et marges latérales des conteneurs suivent l'échelle de Fibonacci (${SCALE.join(', ')} px).`);
}
