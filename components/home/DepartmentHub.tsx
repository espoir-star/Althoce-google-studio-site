'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, Calculator, Fingerprint, History, Megaphone, MessageSquare, Package, Pause, Phone, Play, Scale, Server, ShoppingCart, Target, Users, X } from 'lucide-react';
import { Logo } from '@/components/ui/brand/Logo';
import type { homeDepartments, homeDifference } from '@/lib/home-content';
import s from './DepartmentHub.module.css';

/**
 * Schéma « Tous vos départements. Une seule plateforme. » : La Centrale au centre, les départements en orbite.
 * Un seul département est détaillé à la fois (survol, focus, ou défilement automatique que l’on peut mettre en
 * pause). L’interrupteur montre la différence : outils dispersés, ou agents réunis dans La Centrale. Une flèche
 * relie les deux états et, dans l’état dispersé, un bouton central invite à réunir. À l’arrivée à l’écran, le
 * schéma se réunit tout seul après un court instant, pour que la suite se voie sans cliquer.
 * Sans JavaScript ou avec « réduire les animations », le schéma s’affiche réuni, immobile, sur Finance.
 * Sous 960 px, l’orbite devient une grille de neuf tuiles sous La Centrale.
 * Les textes arrivent en propriétés depuis la page (composant serveur) : seuls le schéma et ses icônes sont
 * envoyés au navigateur, pas les fichiers de contenu.
 */
type Props = { departments: typeof homeDepartments; difference: typeof homeDifference; scatteredItems: string[]; centralePath: string };
const icons = { commercial: Target, marketing: Megaphone, finance: Calculator, juridique: Scale, rh: Users, 'service-client': MessageSquare, telephonique: Phone, operations: Package, achats: ShoppingCart };
const proofIcons = { acces: Users, accord: Fingerprint, trace: History, hebergement: Server };

// Repère du schéma : 1000 × 440, centre en (500, 212). Positions sur une ellipse, écrites en dur pour que le
// rendu serveur et le rendu navigateur donnent exactement les mêmes valeurs.
const W = 1000, H = 440, CX = 500, CY = 212;
const orbit: [number, number][] = [[500, 44], [751, 84], [884, 184], [838, 300], [633, 376], [367, 376], [162, 300], [116, 184], [249, 84]];
// Décalage de chaque nœud dans l’état « dispersés » : x, y (px) et rotation (deg).
const scatter: [number, number, number][] = [[-34, 16, -4], [42, -12, 3], [26, 6, -2.5], [-20, -22, 4], [28, 12, -3], [-30, 18, 2.5], [-10, 22, -4], [-18, -34, 3], [36, 28, -2]];
const paths = orbit.map(([x, y]) => {
  const mx = (x + CX) / 2, my = (y + CY) / 2;
  return `M${x} ${y} Q${Math.round(mx - (CY - y) * 0.16)} ${Math.round(my + (CX - x) * 0.16)} ${CX} ${CY}`;
});
const START_ID = 'finance';
const STEP_MS = 2800;
const INTRO_MS = 1100;

export default function DepartmentHub({ departments, difference, scatteredItems, centralePath }: Props) {
  const items = departments.slice(0, orbit.length); // une place sur l’orbite par département
  const stage = useRef<HTMLDivElement>(null);
  const [united, setUnited] = useState(true);
  const [active, setActive] = useState(() => Math.max(0, items.findIndex(d => d.id === START_ID)));
  const [motion, setMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const [hold, setHold] = useState(false);
  const [paused, setPaused] = useState(false);
  const intro = useRef(false);
  const introTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const el = stage.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setMotion(true);
    // Plus bas que l’écran au chargement : le schéma part dispersé et se réunit quand il apparaît.
    if (el.getBoundingClientRect().top > window.innerHeight) { intro.current = true; setUnited(false); }
    const stopTimer = () => { window.clearTimeout(introTimer.current); introTimer.current = undefined; };
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting && entry.intersectionRatio >= 0.2);
      if (!intro.current) return;
      // Le schéma est à moitié visible : on laisse voir l’état dispersé un instant, puis on réunit.
      if (entry.intersectionRatio < 0.5) stopTimer();
      else if (introTimer.current === undefined) introTimer.current = window.setTimeout(() => { intro.current = false; introTimer.current = undefined; setUnited(true); }, INTRO_MS);
    }, { threshold: [0, 0.25, 0.55] });
    io.observe(el);
    return () => { io.disconnect(); stopTimer(); };
  }, []);

  const running = motion && inView && united && !hold && !paused;
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setActive(i => (i + 1) % items.length), STEP_MS);
    return () => window.clearInterval(timer);
  }, [running, items.length]);

  const choose = (value: boolean) => { intro.current = false; window.clearTimeout(introTimer.current); introTimer.current = undefined; setUnited(value); };
  const focusOn = (index: number) => { setActive(index); setHold(true); };

  return <div id="decouvrir-la-centrale" className={s.hub} data-united={united} role="group" aria-labelledby="decouvrir-la-centrale-title">
    <div className={s.head}>
      <div className={s.headCopy}>
        <p className={s.kicker}>{difference.kicker}</p>
        <h3 id="decouvrir-la-centrale-title" className={s.title}>{difference.title}</h3>
        <p className={s.text}>{difference.text} <strong>{difference.scale}</strong></p>
      </div>
      <div className={s.toggle} role="group" aria-label="Comparer avec et sans La Centrale">
        <button type="button" aria-pressed={!united} onClick={() => choose(false)}>{difference.scatteredLabel}</button>
        <span className={s.toggleArrow} aria-hidden="true"><ArrowRight size={17} /></span>
        <button type="button" aria-pressed={united} onClick={() => choose(true)}>{difference.unitedLabel}</button>
      </div>
    </div>

    <div ref={stage} className={s.stage} onMouseLeave={() => setHold(false)}>
      <svg className={s.lines} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <ellipse className={s.ring} cx={CX} cy={CY} rx="396" ry="172" />
        <ellipse className={s.ring} cx={CX} cy={CY} rx="236" ry="104" />
        {paths.map((d, i) => <g key={d} className={united && i === active ? s.lineActive : undefined}>
          <path className={s.track} d={d} />
          <path className={s.pulse} d={d} style={{ animationDelay: `${-i * 0.41}s` }} />
        </g>)}
      </svg>
      <div className={s.core}>
        <div className={s.center} aria-hidden="true">
          <span className={s.centerNode}><Logo variant="white" size={38} /></span>
          <span className={s.centerLabel}>La Centrale <small>by Althoce</small></span>
        </div>
        {/* État dispersé : l’emplacement de La Centrale, vide, et le bouton qui réunit. */}
        <div className={s.ghost}>
          <span className={s.ghostNode} aria-hidden="true"><Logo variant="white" size={34} /></span>
          <button type="button" className={s.unite} tabIndex={united ? -1 : 0} aria-hidden={united} onClick={() => choose(true)}>{difference.uniteAction}<ArrowRight size={17} aria-hidden="true" /></button>
        </div>
      </div>
      <span className={s.connector} aria-hidden="true" />
      <nav className={s.nav} aria-label="Agents IA par département">
        <ul className={s.nodes}>{items.map((d, i) => {
          const Icon = icons[d.id as keyof typeof icons];
          const [x, y] = orbit[i];
          const [sx, sy, sr] = scatter[i];
          const vars = { '--x': `${x / 10}%`, '--y': `${(y / H * 100).toFixed(2)}%`, '--i': i, '--sx': `${sx}px`, '--sy': `${sy}px`, '--sr': `${sr}deg` } as CSSProperties;
          return <li key={d.id} style={vars}>
            <a className={`${s.node} ${united && i === active ? s.nodeActive : ''}`} href={d.href} onMouseEnter={() => focusOn(i)} onFocus={() => focusOn(i)} onBlur={() => setHold(false)}>
              <span className={s.nodeIcon}><Icon size={17} aria-hidden="true" /></span>
              <span>{d.short}<span className={s.srOnly}>{d.title.slice(d.short.length)} : {d.tools}</span></span>
            </a>
          </li>;
        })}</ul>
      </nav>
    </div>

    {/* Toutes les légendes occupent la même case : la hauteur ne change pas quand le département change. */}
    <div className={s.caption}>
      <div className={s.captionStack}>
        {items.map((d, i) => {
          const Icon = icons[d.id as keyof typeof icons];
          return <div key={d.id} className={`${s.captionBody} ${united && i === active ? s.captionOn : ''}`} aria-hidden="true">
            <span className={s.captionIcon}><Icon size={18} /></span>
            <strong>{d.title}</strong>
            <span className={s.captionLabel}>{difference.toolsLabel}</span>
            <span className={s.chips}>{d.tools.split(', ').map(tool => <span key={tool}>{tool.charAt(0).toUpperCase() + tool.slice(1)}</span>)}</span>
          </div>;
        })}
        <div className={`${s.captionBody} ${s.captionScattered} ${united ? '' : s.captionOn}`} aria-hidden={united}>
          <span className={s.captionIcon}><X size={18} aria-hidden="true" /></span>
          <strong>{difference.scatteredNote}</strong>
          <span className={s.captionNote}>{scatteredItems.map(item => `${item}.`).join(' ')}</span>
        </div>
      </div>
      {motion && <button type="button" className={s.pause} disabled={!united} aria-pressed={paused} aria-label={paused ? 'Relancer le défilement des départements' : 'Mettre en pause le défilement des départements'} onClick={() => setPaused(value => !value)}>{paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}</button>}
    </div>

    <div className={s.foot}>
      <ul className={s.proofs}>{difference.proofs.map(proof => { const Icon = proofIcons[proof.id as keyof typeof proofIcons]; return <li key={proof.id}><Icon size={16} aria-hidden="true" />{proof.label}</li>; })}</ul>
      <a className={s.cta} href={centralePath}>Découvrir La Centrale<ArrowUpRight size={17} aria-hidden="true" /></a>
    </div>
  </div>;
}
