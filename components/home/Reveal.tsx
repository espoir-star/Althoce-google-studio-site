'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Révèle son contenu quand il arrive à l’écran : pose data-reveal="pending" puis "shown" sur son conteneur, et le
 * CSS du contenu fait le reste. Sans JavaScript, avec « réduire les animations », ou si le bloc est déjà à
 * l’écran au chargement, il reste "static" : le contenu est visible d’emblée.
 */
export default function Reveal({ className, threshold = 0.2, children }: { className?: string; threshold?: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'static' | 'pending' | 'shown'>('static');
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top <= window.innerHeight) return;
    setState('pending');
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setState('shown'); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return <div ref={ref} className={className} data-reveal={state}>{children}</div>;
}
