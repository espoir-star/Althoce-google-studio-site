'use client';
import { useEffect, useId, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, CalendarDays, Check } from 'lucide-react';
import { trackLead } from '@/lib/analytics';
import { trackFb } from '@/lib/fbpixel';
import { contact, contactChannels } from '@/lib/brand-content';
import { PreAuditLink } from './PreAuditLink';
import s from './CabinetPages.module.css';

type Variant = 'page' | 'band';
const EMPTY = { prenom: '', nom: '', entreprise: '', email: '', telephone: '', canal: '', canalAutre: '', description: '' };
const DEFAULT_ERROR = 'L’envoi n’a pas abouti. Réessayez ou contactez-nous par e-mail.';

/**
 * Formulaire de contact, refait le 17/12/2026 : uniquement les questions utiles (plus de taille d'équipe ni de budget).
 * `variant` : « page » sur /contact/, « band » dans le bandeau de bas de page. Identifiants uniques (useId) :
 * deux formulaires peuvent coexister sur une page. La page d'origine est envoyée avec la demande.
 */
export default function ContactForm({ variant = 'page', placement = 'contact_page' }: { variant?: Variant; placement?: string }) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const Title = variant === 'band' ? 'h3' : 'h2';
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState(DEFAULT_ERROR);
  const [form, setForm] = useState(EMPTY);
  useEffect(() => { if (variant === 'page') trackFb('Contact'); }, [variant]);

  function change(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) { setForm(prev => ({ ...prev, [e.target.name]: e.target.value })); }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === 'loading') return;
    setState('loading');
    try {
      const res = await fetch('/api/contact/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, canalAutre: form.canal === 'Autre' ? form.canalAutre : '', page: location.pathname }) });
      if (!res.ok) {
        const result = await res.json().catch(() => null);
        setErrorMessage(typeof result?.error === 'string' ? result.error : DEFAULT_ERROR);
        setState('error');
        return;
      }
      setState('success');
      trackLead('contact');
      trackFb('Lead', { content_name: 'Formulaire de contact', content_category: variant === 'band' ? 'Bas de page' : 'Page contact' });
    } catch { setErrorMessage(DEFAULT_ERROR); setState('error'); }
  }

  if (state === 'success') return <div className={`${s.success} ${variant === 'band' ? s.successBand : ''}`} role="status">
    <span className={s.successIcon}><Check size={22} aria-hidden="true" /></span>
    <Title>Votre demande est bien reçue.</Title>
    <p>Nous vous répondons sous 24 heures ouvrées.</p>
    <p className={s.successMore}>Vous préférez fixer un créneau tout de suite ?</p>
    <PreAuditLink placement={`${placement}_succes`} className={s.successLink}><CalendarDays size={18} aria-hidden="true" />Réserver mon pré-audit offert<ArrowUpRight size={17} aria-hidden="true" /></PreAuditLink>
  </div>;

  return <form className={`${s.form} ${variant === 'band' ? s.formBand : ''}`} onSubmit={submit} aria-label="Demande de pré-audit" aria-busy={state === 'loading'}>
    <Title className={s.formTitle}>{variant === 'band' ? 'Parlez-nous de votre projet.' : 'Faisons connaissance.'}</Title>
    <p className={s.formIntro}>Quelques lignes suffisent. Les champs marqués * sont obligatoires.</p>
    <div className={s.row}>
      <div className={s.field}><label htmlFor={id('prenom')}>Prénom *</label><input id={id('prenom')} name="prenom" autoComplete="given-name" required maxLength={120} value={form.prenom} onChange={change} /></div>
      <div className={s.field}><label htmlFor={id('nom')}>Nom *</label><input id={id('nom')} name="nom" autoComplete="family-name" required maxLength={120} value={form.nom} onChange={change} /></div>
    </div>
    <div className={s.row}>
      <div className={s.field}><label htmlFor={id('entreprise')}>Entreprise *</label><input id={id('entreprise')} name="entreprise" autoComplete="organization" required maxLength={200} value={form.entreprise} onChange={change} /></div>
      <div className={s.field}><label htmlFor={id('email')}>E-mail professionnel *</label><input id={id('email')} name="email" type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={change} /></div>
    </div>
    <div className={s.row}>
      <div className={s.field}><label htmlFor={id('telephone')}>Téléphone *</label><input id={id('telephone')} name="telephone" type="tel" inputMode="tel" autoComplete="tel" required pattern="\+?[0-9 \(\).\-]{8,25}" title="Un numéro de téléphone, par exemple 06 12 34 56 78 ou +33 6 12 34 56 78." placeholder="06 12 34 56 78" value={form.telephone} onChange={change} /></div>
      <div className={s.field}><label htmlFor={id('canal')}>Comment nous avez-vous connus&nbsp;?&nbsp;*</label><select id={id('canal')} name="canal" required value={form.canal} onChange={change}><option value="" disabled>Choisir…</option>{contactChannels.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
    </div>
    {form.canal === 'Autre' && <div className={`${s.field} ${s.fieldReveal}`}><label htmlFor={id('canalAutre')}>Précisez comment vous nous avez connus *</label><input id={id('canalAutre')} name="canalAutre" required maxLength={120} autoComplete="off" value={form.canalAutre} onChange={change} placeholder="Un article, un podcast, un collègue…" /></div>}
    <div className={s.field}><label htmlFor={id('description')}>Votre projet *</label><textarea id={id('description')} name="description" required rows={variant === 'band' ? 4 : 5} maxLength={5000} value={form.description} onChange={change} placeholder="Former votre équipe à l’IA, gagner du temps, explorer une idée… Qu’aimeriez-vous faire évoluer ?" /></div>
    <button className={s.submit} type="submit" disabled={state === 'loading'}>{state === 'loading' ? 'Envoi en cours…' : <>Envoyer ma demande<ArrowRight size={18} aria-hidden="true" /></>}</button>
    {state === 'error' && <p className={s.error} role="alert">{errorMessage} Vos informations sont conservées dans ce formulaire. Vous pouvez aussi écrire à <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>}
    <p className={s.privacy}>Vos informations servent uniquement à répondre à votre demande. Consultez notre <a href="/confidentialite/">politique de confidentialité</a>.</p>
  </form>;
}
