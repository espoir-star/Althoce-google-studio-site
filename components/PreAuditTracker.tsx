'use client';

import { useEffect } from 'react';
import { trackPreAuditClick } from '@/lib/analytics';

/** Mesure les clics vers le calendrier pré-audit (liens PreAuditLink, attribut data-preaudit), sans donnée personnelle. */
export default function PreAuditTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a[data-preaudit]') : null;
      if (link) trackPreAuditClick(link.getAttribute('data-preaudit') || 'inconnu');
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
