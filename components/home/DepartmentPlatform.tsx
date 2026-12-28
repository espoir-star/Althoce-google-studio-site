import type { CSSProperties } from 'react';
import { Calculator, Megaphone, MessageSquare, Package, Phone, Scale, ShieldCheck, ShoppingCart, Target, Users } from 'lucide-react';
import { Logo } from '@/components/ui/brand/Logo';
import { homeDepartments, homeDifference } from '@/lib/home-content';
import Reveal from './Reveal';
import s from './DepartmentPlatform.module.css';

/**
 * « Tous vos départements. Une seule plateforme. » : la fenêtre de La Centrale, avec une case par département. C’est
 * une illustration : les cases ne sont pas cliquables, les liens vers les pages des départements vivent sous la section.
 * À l’arrivée à l’écran, les cases dispersées se rangent une fois dans la fenêtre. Sans JavaScript ou avec « réduire
 * les animations », elles sont rangées d’emblée.
 */
const icons = { commercial: Target, marketing: Megaphone, finance: Calculator, juridique: Scale, rh: Users, 'service-client': MessageSquare, telephonique: Phone, operations: Package, achats: ShoppingCart };
// Position de départ de chaque case avant le rangement : x, y (px) et rotation (deg).
const scatter = [[-34, -21, -4], [13, -34, 3], [34, -13, 5], [-34, 8, 3], [-8, 13, -3], [34, 5, -4], [-21, 34, 4], [13, 21, -3], [34, 34, 4]];

export default function DepartmentPlatform() {
  return <Reveal className={s.platform} threshold={0.45}>
    <p className={s.bar}><span className={s.logo} aria-hidden="true"><Logo variant="white" size={18} /></span><strong>La Centrale</strong><span>by Althoce</span></p>
    <ul className={s.grid}>{homeDepartments.map((d, i) => {
      const Icon = icons[d.id as keyof typeof icons];
      const [x, y, r] = scatter[i];
      return <li key={d.id} style={{ '--i': i, '--x': `${x}px`, '--y': `${y}px`, '--r': `${r}deg` } as CSSProperties}>
        <span className={s.icon} aria-hidden="true"><Icon size={20} strokeWidth={1.75} /></span>
        <span className={s.live} aria-hidden="true" />
        <strong>{d.short}</strong>
        <span className={s.task}>{d.task}</span>
      </li>;
    })}</ul>
    <p className={s.foot}><ShieldCheck size={17} strokeWidth={2} aria-hidden="true" />{homeDifference.platformNote}</p>
  </Reveal>;
}
