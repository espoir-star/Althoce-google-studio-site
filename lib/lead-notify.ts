/**
 * Notification e-mail d'une demande de contact, envoyée directement par l'API transactionnelle Brevo, sans passer par n8n :
 * si n8n est en panne, la demande arrive quand même dans la boîte d'Espoir, avec une alerte.
 * Inactive tant que la variable BREVO_API_KEY n'est pas définie (Vercel, Production). Aucune donnée personnelle dans les journaux.
 * Pas d'import : ce module est aussi chargé seul par scripts/test-security.mjs.
 */
const NOTIFY_EMAIL = 'espoir@contact.althoce.com';
const SITE = 'https://althoce.com';

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

export async function notifyContactLead(payload: Record<string, unknown>, info: { upstreamOk: boolean }, env: Record<string, string | undefined> = process.env): Promise<boolean> {
  const key = env.BREVO_API_KEY;
  if (!key) return false;
  const field = (name: string) => (typeof payload[name] === 'string' ? (payload[name] as string) : '');
  const prenom = oneLine(field('prenom')), nom = oneLine(field('nom')), entreprise = oneLine(field('entreprise'));
  const email = field('email'), telephone = field('telephone'), page = field('page'), canal = field('canal');
  const date = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Europe/Paris' }).format(new Date());
  const tel = telephone.replace(/[^\d+]/g, '');
  const pageUrl = page ? `${SITE}${page}` : '';

  const rows: [string, string][] = [
    ['Prénom', escapeHtml(prenom)],
    ['Nom', escapeHtml(nom)],
    ['Entreprise', escapeHtml(entreprise)],
    ['E-mail', `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`],
    ['Téléphone', `<a href="tel:${escapeHtml(tel)}">${escapeHtml(telephone)}</a>`],
    ['Connu par', escapeHtml(canal)],
    ['Page d’origine', pageUrl ? `<a href="${escapeHtml(pageUrl)}">${escapeHtml(page)}</a>` : 'Non précisée'],
    ['Reçue le', escapeHtml(date)],
  ];
  const alert = info.upstreamOk ? '' :
    '<p style="margin:0 0 20px;padding:14px 16px;border-radius:10px;background:#fdecea;color:#8c1d18;font-weight:600">Attention : n8n n’a pas reçu cette demande, elle n’est donc pas dans le tableau des prospects. Elle n’existe que dans cet e-mail.</p>';
  const htmlContent = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#f4f6fa;font-family:Arial,Helvetica,sans-serif;color:#101318">
<div style="max-width:620px;margin:0 auto;background:#fff;border:1px solid #e1e6ef;border-radius:14px;padding:28px">
<p style="margin:0 0 6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#2459bd;font-weight:700">Nouvelle demande de contact</p>
<h1 style="margin:0 0 20px;font-size:22px">${escapeHtml(prenom)} ${escapeHtml(nom)} · ${escapeHtml(entreprise)}</h1>
${alert}
<table role="presentation" style="width:100%;border-collapse:collapse;font-size:15px">${rows.map(([label, value]) => `<tr><td style="padding:9px 12px 9px 0;color:#5b6678;white-space:nowrap;vertical-align:top;border-top:1px solid #eef1f6">${label}</td><td style="padding:9px 0;border-top:1px solid #eef1f6">${value}</td></tr>`).join('')}</table>
<p style="margin:22px 0 8px;font-size:13px;color:#5b6678;font-weight:700">Son projet</p>
<p style="margin:0;padding:14px 16px;border-radius:10px;background:#f6f8fc;white-space:pre-wrap;line-height:1.6">${escapeHtml(field('description'))}</p>
<p style="margin:22px 0 0;font-size:13px;color:#5b6678">Répondez directement à cet e-mail pour écrire à ${escapeHtml(prenom)}.</p>
</div></body></html>`;
  const textContent = [
    info.upstreamOk ? '' : 'ATTENTION : n8n n’a pas reçu cette demande, elle n’est pas dans le tableau des prospects.\n',
    `Nouvelle demande de contact : ${prenom} ${nom} (${entreprise})`,
    `E-mail : ${email}`, `Téléphone : ${telephone}`, `Connu par : ${canal}`, `Page d’origine : ${pageUrl || 'non précisée'}`, `Reçue le : ${date}`,
    '', 'Son projet :', field('description'),
  ].join('\n');

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: { name: 'Espoir Mwami', email: NOTIFY_EMAIL },
        to: [{ email: NOTIFY_EMAIL, name: 'Espoir Mwami' }],
        replyTo: { email, name: `${prenom} ${nom}`.trim() || email },
        subject: `${info.upstreamOk ? '' : '[À reprendre] '}Nouvelle demande : ${prenom} ${nom} (${entreprise})`.slice(0, 200),
        htmlContent,
        textContent,
        tags: ['site-contact'],
      }),
      signal: AbortSignal.timeout(8000),
    });
    await response.body?.cancel();
    return response.ok;
  } catch {
    return false;
  }
}
