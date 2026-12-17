/** GA4: audience and successful lead submissions only; never form values. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? 'G-W5TVSFJ2YX';
export const ANALYTICS_CONSENT_KEY = 'althoce-marketing-consent';
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; [key: `ga-disable-${string}`]: boolean };
let initialized = false;
let lastPage = '';

function allowed() {
  if (typeof window === 'undefined' || !/^G-[A-Z0-9]+$/.test(GA_ID)) return false;
  try { return localStorage.getItem(ANALYTICS_CONSENT_KEY) === 'yes'; } catch { return false; }
}
function cleanUrl(value: string) {
  try { const url = new URL(value); return url.origin + url.pathname; } catch { return ''; }
}
export function initializeAnalytics() {
  if (!allowed()) return false;
  if (initialized) return true;
  const w = window as unknown as AnalyticsWindow;
  w[`ga-disable-${GA_ID}`] = false;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer!.push(arguments); };
  w.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  w.gtag('js', new Date());
  w.gtag('config', GA_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: cleanUrl(location.href),
    page_referrer: cleanUrl(document.referrer),
  });
  const script = document.createElement('script');
  script.id = 'althoce-ga4';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
  initialized = true;
  return true;
}
export function trackPageView(pathname: string) {
  if (!initializeAnalytics() || pathname === lastPage) return;
  const previous = lastPage ? location.origin + lastPage : cleanUrl(document.referrer);
  lastPage = pathname;
  (window as unknown as AnalyticsWindow).gtag?.('set', { page_location: location.origin + pathname, page_referrer: previous, page_title: document.title });
  (window as unknown as AnalyticsWindow).gtag?.('event', 'page_view', {
    send_to: GA_ID, page_location: location.origin + pathname,
    page_referrer: previous, page_title: document.title,
  });
}
/** Clic sur un bouton d'offre connecteur (essai Stripe ou rendez-vous). Aucune donnée personnelle. */
/** `connector` : identifiant de page en minuscules et soulignés (pennylane, hub, cegid_loop, demarches_officielles…). */
export function trackConnectorClick(connector: string, path: 'essai' | 'rendez_vous', placement: string) {
  if (!initializeAnalytics() || !/^[a-z_]+$/.test(placement) || !/^[a-z_]+$/.test(connector)) return;
  (window as unknown as AnalyticsWindow).gtag?.('event', 'connector_cta_click', {
    send_to: GA_ID, connector, cta_path: path, placement,
    page_location: cleanUrl(location.href),
  });
}
/** Clic vers le calendrier pré-audit. `placement` : emplacement du lien, en minuscules et soulignés. */
export function trackPreAuditClick(placement: string) {
  if (!initializeAnalytics() || !/^[a-z_]+$/.test(placement)) return;
  (window as unknown as AnalyticsWindow).gtag?.('event', 'preaudit_booking_click', {
    send_to: GA_ID, placement, page_location: cleanUrl(location.href),
  });
}
/** Clic sur un lien d'appel (tel:). `placement` : emplacement du lien, en minuscules et soulignés. */
export function trackPhoneClick(placement: string) {
  if (!initializeAnalytics() || !/^[a-z_]+$/.test(placement)) return;
  (window as unknown as AnalyticsWindow).gtag?.('event', 'click_to_call', {
    send_to: GA_ID, placement, page_location: cleanUrl(location.href),
  });
}
export function trackLead(leadType: 'contact' | 'roi' | 'guide' | 'maturite' | 'maturite_plan', resourceSlug?: string) {
  if (!initializeAnalytics()) return;
  (window as unknown as AnalyticsWindow).gtag?.('event', 'generate_lead', {
    send_to: GA_ID, lead_type: leadType,
    ...(leadType === 'guide' && resourceSlug && /^[a-z0-9-]+$/.test(resourceSlug) ? { resource_slug: resourceSlug } : {}),
    page_location: cleanUrl(location.href),
  });
}
/** Test de maturité IA terminé : stade obtenu (1 à 4, 0 si non établi). Aucune réponse ni coordonnée. */
export function trackMaturiteResult(stage: number) {
  if (!initializeAnalytics() || !Number.isInteger(stage) || stage < 0 || stage > 4) return;
  (window as unknown as AnalyticsWindow).gtag?.('event', 'maturite_resultat', { send_to: GA_ID, stade: stage, page_location: cleanUrl(location.href) });
}
export function revokeAnalytics() {
  if (typeof window === 'undefined') return;
  const w = window as unknown as AnalyticsWindow;
  w[`ga-disable-${GA_ID}`] = true;
  w.gtag?.('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  for (const name of document.cookie.split(';').map(cookie => cookie.trim().split('=')[0]).filter(name => /^_ga(?:_|$)/.test(name))) {
    const parts = location.hostname.split('.');
    const domains = ['', ...parts.map((_, i) => '.' + parts.slice(i).join('.'))];
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/;${domain ? ` domain=${domain};` : ''} SameSite=Lax`;
  }
  initialized = false;
  lastPage = '';
}
