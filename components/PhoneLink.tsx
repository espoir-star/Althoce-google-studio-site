'use client';

import type { CSSProperties, ReactNode } from 'react';
import { contact } from '@/lib/brand-content';
import { trackPhoneClick } from '@/lib/analytics';

/** Lien d'appel vers la ligne d'Althoce, mesuré dans les statistiques (`click_to_call`, sans donnée personnelle). */
export function PhoneLink({ placement, className, style, children }: { placement: string; className?: string; style?: CSSProperties; children?: ReactNode }) {
  return <a className={className} style={style} href={contact.phoneHref} onClick={() => trackPhoneClick(placement)}>{children ?? contact.phone}</a>;
}
