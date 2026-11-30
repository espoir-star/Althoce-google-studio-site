import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import OfficialPortalsPage from '@/components/connectors/OfficialPortalsPage';
import { ConnectorServiceSchema } from '@/components/connectors/ConnectorSchema';
import { portalsFaq } from '@/lib/connectors-catalog';

const title = 'Démarches officielles et IA : impots.gouv, Urssaf, DSN, INPI';
const description = 'Votre IA consulte chaque jour impots.gouv, l’Urssaf, net-entreprises et l’INPI, prépare vos démarches et cite ses sources. Elle ne paie, ne déclare et ne signe jamais sans vous.';
const url = 'https://althoce.com/connecteur-mcp/demarches-officielles/';

export const metadata: Metadata = {
  title,
  description,
  keywords: ['impots.gouv IA', 'Urssaf IA', 'DSN IA', 'net-entreprises IA', 'facturation électronique IA', 'démarches administratives IA', 'cabinet comptable portails officiels'],
  alternates: { canonical: url },
  openGraph: { title: `${title} | Althoce`, description, type: 'website', locale: 'fr_FR', url, images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'Démarches officielles préparées par votre IA, par Althoce' }] },
  twitter: { card: 'summary_large_image', title: `${title} | Althoce`, description, images: ['/og-default.png'] },
};

export default function Page() {
  return <>
    <ConnectorServiceSchema name="Démarches et portails officiels pour votre IA" path="demarches-officielles" crumb="Démarches officielles" description={description} serviceType="Connecteurs IA aux portails officiels" faq={portalsFaq} />
    <OfficialPortalsPage />
    <Footer showCta={false} />
  </>;
}
