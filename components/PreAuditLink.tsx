import type { AnchorHTMLAttributes } from 'react';
import { PREAUDIT_BOOKING_URL } from '@/lib/brand-content';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> & { placement: string };

/**
 * Lien vers le calendrier pré-audit (Google Agenda, nouvel onglet). Utilisable dans les composants serveur comme client :
 * le clic est mesuré par PreAuditTracker grâce à l'attribut data-preaudit (placement en minuscules et soulignés).
 */
export function PreAuditLink({ placement, ...props }: Props) {
  return <a {...props} href={PREAUDIT_BOOKING_URL} target="_blank" rel="noopener noreferrer" data-preaudit={placement} />;
}
