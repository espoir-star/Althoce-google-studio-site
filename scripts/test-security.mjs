import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const compile = file => ts.transpileModule(readFileSync(new URL(`../lib/${file}`, import.meta.url), 'utf8'), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const asModule = code => 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
// lead-security importe la liste des canaux : on remplace l'import relatif par le module compilé.
const source = compile('lead-security.ts').replace("from './contact-channels'", `from '${asModule(compile('contact-channels.ts'))}'`);
const { deliverLead, LeadError } = await import(asModule(source));
const { notifyContactLead } = await import(asModule(compile('lead-notify.ts')));
const contact = { prenom: 'Test', nom: 'Exemple', entreprise: 'Exemple', email: 'test@example.com', telephone: '06 00 00 00 00', description: 'Demande de test', canal: 'Google', page: '/ia-souveraine/' };
const roi = { ...contact, prenom:'Test', telephone:'0600000000', consentement_rgpd:true, effectifs_par_pole:{commercial:2}, effectif:2, salaire_moyen:40000, roi_annuel:12000, gain_mensuel:1000, heures_rendues_sem:5, equivalent_etp:0.1, nb_agents_inclus:1, nb_agents_marques:0 };
let sequence = 0, calls = 0, sent;
process.env.N8N_LEAD_WEBHOOK_URL = 'https://example.com/contact';
process.env.ROI_LEAD_WEBHOOK_URL = 'https://example.com/roi';
const originalFetch = globalThis.fetch;
globalThis.fetch = async (_, init) => { calls++; sent = JSON.parse(init.body); return Response.json({ok:true, internal:'must not be returned'}); };
function request(body, headers = {}, raw = false) { return new Request('https://althoce.com/api/contact/', { method:'POST', headers:{'content-type':'application/json','origin':'https://althoce.com','x-forwarded-for':String(++sequence),...headers}, body: raw ? body : JSON.stringify(body) }); }
try {
  for (const [body, status] of [[null,400],[[],400],[{},400],[{...contact,nom:{}},400],[{...contact,email:'invalid'},400],[{...contact,description:'x'.repeat(5001)},400],[{...contact,telephone:''},400],[{...contact,telephone:'   '},400],[{...contact,telephone:'abc'},400],[{...contact,telephone:'123'},400],[{...contact,telephone:'0'.repeat(16)},400],[{...contact,prenom:''},400],[{...contact,canal:''},400],[{...contact,canal:'Facebook'},400],[{...contact,page:'https://evil.example/'},400],[{...contact,page:'/a?b=1'},400],[{...contact,page:'/'+'a'.repeat(200)},400],[{...contact,entreprise:''},400]]) assert.equal((await deliverLead(request(body),'contact')).status,status);
  assert.equal((await deliverLead(request('{',{},true),'contact')).status,400);
  assert.equal((await deliverLead(request(contact,{'origin':'https://evil.example'}),'contact')).status,403);
  assert.equal((await deliverLead(request(contact,{'content-type':'text/plain'}),'contact')).status,415);
  assert.equal((await deliverLead(request('x'.repeat(32769),{},true),'contact')).status,413);
  assert.equal(calls,0,'Rejected requests must never reach a webhook');
  for (const kind of ['contact','roi']) {
    const before = calls;
    for (const status of [403,503]) {
      const blocked = await deliverLead(request(kind === 'contact' ? contact : roi),kind,async()=>{throw new LeadError(status,'Verification rejected');});
      assert.equal(blocked.status,status);
      assert.equal(calls,before,'Bot or unavailable verification must never reach the webhook');
    }
    let verified = false;
    assert.equal((await deliverLead(request(kind === 'contact' ? contact : roi),kind,async()=>{verified=true;})).status,200);
    assert.ok(verified,'Human verification must run before delivery');
  }
  assert.equal((await deliverLead(request({...contact,injected:'discard'}),'contact')).status,200);
  // « Autre » : précision obligatoire, fusionnée dans canal ; ignorée pour les autres canaux.
  assert.equal((await deliverLead(request({...contact,canal:'Autre'}),'contact')).status,400);
  assert.equal((await deliverLead(request({...contact,canal:'Autre',canalAutre:'   '}),'contact')).status,400);
  assert.equal((await deliverLead(request({...contact,canal:'Autre',canalAutre:'x'.repeat(121)}),'contact')).status,400);
  assert.equal((await deliverLead(request({...contact,canal:'Autre',canalAutre:'  Un  podcast '}),'contact')).status,200);
  assert.equal(sent.canal,'Autre : Un podcast'); assert.equal(sent.canalAutre,undefined);
  assert.equal((await deliverLead(request({...contact,canalAutre:'ignoré'}),'contact')).status,200);
  assert.equal(sent.canal,'Google'); assert.equal(sent.canalAutre,undefined);
  assert.equal(sent.injected,undefined);
  assert.equal((await deliverLead(request({...roi,consentement_rgpd:false}),'roi')).status,400);
  assert.equal((await deliverLead(request({...roi,effectif:-1}),'roi')).status,400);
  let response = await deliverLead(request(roi),'roi');
  assert.deepEqual(await response.json(),{ok:true});
  globalThis.fetch = async () => new Response('upstream secret', {status:500});
  response = await deliverLead(request(contact),'contact'); assert.equal(response.status,502); assert.ok(!(await response.text()).includes('secret'));
  globalThis.fetch = async () => new Response('not JSON');
  assert.equal((await deliverLead(request(roi),'roi')).status,502);
  globalThis.fetch = async () => { throw new Error('credential must stay private'); };
  response = await deliverLead(request(contact),'contact'); assert.equal(response.status,502); assert.ok(!(await response.text()).includes('credential'));
  // Notification e-mail directe (Brevo), indépendante de n8n : simulée, aucun appel réseau réel.
  const withKey = (payload, info) => notifyContactLead(payload, info, { BREVO_API_KEY: 'test-key' });
  const withoutKey = (payload, info) => notifyContactLead(payload, info, {});
  let brevo = null, n8nCalls = 0;
  const mock = ({ n8nOk, brevoOk }) => async (url, init) => {
    if (String(url).startsWith('https://api.brevo.com/')) { brevo = { headers: init.headers, body: JSON.parse(init.body) }; return brevoOk ? Response.json({ messageId: 'x' }, { status: 201 }) : new Response('brevo secret', { status: 401 }); }
    n8nCalls++; return n8nOk ? Response.json({ ok: true }) : new Response('upstream secret', { status: 500 });
  };
  globalThis.fetch = mock({ n8nOk: false, brevoOk: true });
  response = await deliverLead(request(contact), 'contact', undefined, withKey);
  assert.equal(response.status, 200, 'n8n en panne mais e-mail envoyé : la demande n\'est pas perdue');
  assert.equal(brevo.headers['api-key'], 'test-key');
  assert.equal(brevo.body.to[0].email, 'espoir@contact.althoce.com');
  assert.equal(brevo.body.replyTo.email, contact.email);
  assert.ok(brevo.body.subject.startsWith('[À reprendre] Nouvelle demande : Test Exemple (Exemple)'));
  assert.ok(brevo.body.htmlContent.includes('n8n n’a pas reçu cette demande'));
  assert.ok(brevo.body.htmlContent.includes('href="tel:0600000000"'));
  assert.ok(brevo.body.htmlContent.includes('https://althoce.com/ia-souveraine/'));
  brevo = null; globalThis.fetch = mock({ n8nOk: true, brevoOk: true });
  assert.equal((await deliverLead(request(contact), 'contact', undefined, withKey)).status, 200);
  assert.ok(brevo.body.subject.startsWith('Nouvelle demande :'), 'pas d\'alerte quand n8n a bien reçu la demande');
  assert.ok(!brevo.body.htmlContent.includes('n8n n’a pas reçu'));
  brevo = null; globalThis.fetch = mock({ n8nOk: true, brevoOk: false });
  assert.equal((await deliverLead(request(contact), 'contact', undefined, withKey)).status, 200, 'e-mail en échec mais n8n a reçu : succès');
  globalThis.fetch = mock({ n8nOk: false, brevoOk: false });
  response = await deliverLead(request(contact), 'contact', undefined, withKey);
  assert.equal(response.status, 502, 'les deux en échec : erreur'); assert.ok(!(await response.text()).includes('secret'));
  brevo = null; globalThis.fetch = mock({ n8nOk: false, brevoOk: true });
  assert.equal((await deliverLead(request(contact), 'contact', undefined, withoutKey)).status, 502, 'sans clé Brevo : comportement d\'avant');
  assert.equal(brevo, null, 'sans clé Brevo : aucun appel à Brevo');
  const injected = { ...contact, prenom: '<script>x</script>', description: '<img src=x onerror=alert(1)>' };
  globalThis.fetch = mock({ n8nOk: true, brevoOk: true });
  assert.equal((await deliverLead(request(injected), 'contact', undefined, withKey)).status, 200);
  assert.ok(!brevo.body.htmlContent.includes('<script>') && !brevo.body.htmlContent.includes('<img src=x'), 'contenu échappé dans l\'e-mail');
  delete process.env.N8N_LEAD_WEBHOOK_URL;
  assert.equal((await deliverLead(request(contact),'contact')).status,503);
  for (let i=0;i<10;i++) await deliverLead(request({}, {'x-forwarded-for':'rate-test'}),'contact');
  response = await deliverLead(request({}, {'x-forwarded-for':'rate-test'}),'contact'); assert.equal(response.status,429); assert.equal(response.headers.get('retry-after'),'60');
  console.log('Security checks passed: validation, origin, body limits, throttling, consent, whitelist, webhook failures, e-mail notification fallback and response privacy. No external calls.');
} finally { globalThis.fetch = originalFetch; }
