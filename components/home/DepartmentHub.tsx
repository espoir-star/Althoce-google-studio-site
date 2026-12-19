'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, Calculator, Check, Megaphone, MessageSquare, Package, Phone, Scale, ShoppingCart, Target, Users, X } from 'lucide-react';
import { Logo } from '@/components/ui/brand/Logo';
import type { homeDepartments, homeDifference } from '@/lib/home-content';
import s from './DepartmentHub.module.css';

/**
 * Schéma « Tous vos départements. Une seule plateforme. » : les départements de part et d’autre, La Centrale au
 * centre, dans le style du schéma « Vos logiciels / Vos équipes » de /ia-souveraine/ (FlowDiagram). C’est une
 * illustration : les départements ne sont pas cliquables, leurs liens vivent sous le schéma, dans la page.
 * L’interrupteur montre la différence : outils dispersés (lignes désalignées, rien n’est relié) ou réunis dans
 * La Centrale (tout s’aligne et se relie). À l’arrivée à l’écran, le schéma se réunit tout seul après un court
 * instant. Sans JavaScript ou avec « réduire les animations », il s’affiche réuni et immobile.
 * Les textes arrivent en propriétés depuis la page (composant serveur).
 */
type Props = { departments: typeof homeDepartments; difference: typeof homeDifference; centralePath: string };
const icons = { commercial: Target, marketing: Megaphone, finance: Calculator, juridique: Scale, rh: Users, 'service-client': MessageSquare, telephonique: Phone, operations: Package, achats: ShoppingCart };

// Géométrie partagée avec le CSS (--row-h, --row-gap, --flow-h) : cinq lignes à gauche, les autres à droite.
const ROW_H = 54, ROW_GAP = 10, LEFT = 5, FLOW_W = 320;
const span = (count: number) => count * ROW_H + (count - 1) * ROW_GAP;
// Décalage de chaque ligne dans l’état « dispersés » : x, y (px) et rotation (deg).
const scatter: [number, number, number][] = [[-18, 0, -0.6], [24, 0, 0.5], [-6, 0, -0.4], [30, 0, 0.6], [-22, 0, -0.5], [22, 0, 0.5], [-26, 0, -0.6], [16, 0, 0.4], [-12, 0, -0.5]];
const INTRO_MS = 1100;

export default function DepartmentHub({ departments, difference, centralePath }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const [united, setUnited] = useState(true);
  const intro = useRef(false);
  const introTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const el = stage.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Plus bas que l’écran au chargement : le schéma part dispersé et se réunit quand il apparaît.
    if (el.getBoundingClientRect().top <= window.innerHeight) return;
    intro.current = true;
    setUnited(false);
    const stopTimer = () => { window.clearTimeout(introTimer.current); introTimer.current = undefined; };
    const io = new IntersectionObserver(([entry]) => {
      if (!intro.current) return;
      // À moitié visible : on laisse voir l’état dispersé un instant, puis on réunit.
      if (entry.intersectionRatio < 0.5) stopTimer();
      else if (introTimer.current === undefined) introTimer.current = window.setTimeout(() => { intro.current = false; introTimer.current = undefined; setUnited(true); }, INTRO_MS);
    }, { threshold: [0, 0.25, 0.55] });
    io.observe(el);
    return () => { io.disconnect(); stopTimer(); };
  }, []);

  const choose = (value: boolean) => { intro.current = false; window.clearTimeout(introTimer.current); introTimer.current = undefined; setUnited(value); };

  const left = departments.slice(0, LEFT), right = departments.slice(LEFT);
  const flowH = Math.max(span(left.length), span(right.length));
  const rowY = (count: number, i: number) => (flowH - span(count)) / 2 + i * (ROW_H + ROW_GAP) + ROW_H / 2;
  const mid = flowH / 2;
  // Toutes les lignes sont tracées vers le centre : les impulsions vont des départements à La Centrale.
  const paths = [
    ...left.map((_, i) => `M0 ${rowY(left.length, i)} C ${FLOW_W * 0.26} ${rowY(left.length, i)}, ${FLOW_W * 0.2} ${mid}, ${FLOW_W / 2} ${mid}`),
    ...right.map((_, i) => `M${FLOW_W} ${rowY(right.length, i)} C ${FLOW_W * 0.74} ${rowY(right.length, i)}, ${FLOW_W * 0.8} ${mid}, ${FLOW_W / 2} ${mid}`),
  ];
  const vars = { '--row-h': `${ROW_H}px`, '--row-gap': `${ROW_GAP}px`, '--flow-h': `${flowH}px` } as CSSProperties;

  const row = (d: (typeof departments)[number], i: number) => {
    const Icon = icons[d.id as keyof typeof icons];
    const [dx, dy, r] = scatter[i % scatter.length];
    return <li key={d.id} className={s.row} style={{ '--i': i, '--dx': `${dx}px`, '--dy': `${dy}px`, '--r': `${r}deg` } as CSSProperties}>
      <span className={s.rowIcon} aria-hidden="true"><Icon size={16} strokeWidth={1.75} /></span>
      <span className={s.rowText}><strong>{d.short}</strong><small>{d.tools.charAt(0).toUpperCase() + d.tools.slice(1)}</small></span>
    </li>;
  };

  return <div id="decouvrir-la-centrale" className={s.hub} data-united={united} role="group" aria-labelledby="decouvrir-la-centrale-title">
    <div className={s.head}>
      <div className={s.headCopy}>
        <p className={s.kicker}>{difference.kicker}</p>
        <h3 id="decouvrir-la-centrale-title" className={s.title}>{difference.title}</h3>
        <p className={s.text}>{difference.text} {difference.scale}</p>
      </div>
      <div className={s.toggle} role="group" aria-label="Comparer avec et sans La Centrale">
        <button type="button" aria-pressed={!united} onClick={() => choose(false)}>{difference.scatteredLabel}</button>
        <span className={s.toggleArrow} aria-hidden="true"><ArrowRight size={16} /></span>
        <button type="button" aria-pressed={united} onClick={() => choose(true)}>{difference.unitedLabel}</button>
      </div>
    </div>

    <div ref={stage} className={s.stage} style={vars}>
      <ul className={`${s.col} ${s.colIn}`}>{left.map((d, i) => row(d, i))}</ul>
      <div className={s.core}>
        <svg className={s.lines} viewBox={`0 0 ${FLOW_W} ${flowH}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
          {paths.map(d => <path key={d} className={s.track} d={d} />)}
          {paths.map((d, i) => <path key={d} className={s.pulse} d={d} style={{ animationDelay: `${-i * 0.37}s` }} />)}
        </svg>
        <span className={s.connector} aria-hidden="true" />
        <div className={s.center} aria-hidden={!united}>
          <span className={s.node} aria-hidden="true"><Logo variant="white" size={30} /></span>
          <span className={s.nodeLabel}>La Centrale</span>
        </div>
        {/* État dispersé : l’emplacement de La Centrale, vide, et le bouton qui réunit. */}
        <div className={s.ghost} aria-hidden={united}>
          <span className={s.ghostNode} aria-hidden="true"><Logo variant="dark" size={28} /></span>
          <button type="button" className={s.unite} tabIndex={united ? -1 : 0} onClick={() => choose(true)}>{difference.uniteAction}<ArrowRight size={16} aria-hidden="true" /></button>
          <p className={s.alone}><X size={14} strokeWidth={2.5} aria-hidden="true" />{difference.scatteredNote}</p>
        </div>
      </div>
      <ul className={`${s.col} ${s.colOut}`}>{right.map((d, i) => row(d, LEFT + i))}</ul>
    </div>

    <div className={s.foot}>
      <ul className={s.proofs}>{difference.proofs.map(proof => <li key={proof.id}><Check size={15} strokeWidth={2.25} aria-hidden="true" />{proof.label}</li>)}</ul>
      <a className={s.cta} href={centralePath}>Découvrir La Centrale<ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
  </div>;
}
