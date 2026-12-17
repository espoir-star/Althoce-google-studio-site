import { verifyLeadHuman } from '@/lib/lead-bot-protection';
import { deliverLead } from '@/lib/lead-security';
import { notifyContactLead } from '@/lib/lead-notify';
export const runtime = 'nodejs';
// n8n (tableau des prospects) puis notification e-mail directe : la demande n'est pas perdue si l'un des deux répond.
export async function POST(req: Request) { return deliverLead(req, 'contact', verifyLeadHuman, notifyContactLead); }
