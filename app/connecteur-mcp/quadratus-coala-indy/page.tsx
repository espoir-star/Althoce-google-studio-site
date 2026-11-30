import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import SoftwareConnectorPage from '@/components/connectors/SoftwareConnectorPage';
import { ConnectorServiceSchema } from '@/components/connectors/ConnectorSchema';
import { commonConnectorFaq, softwareBySlug } from '@/lib/connectors-software';

const connector = softwareBySlug('quadratus-coala-indy');
const url = 'https://althoce.com/connecteurs/quadratus-coala-indy/';

export const metadata: Metadata = {
  title: connector.metaTitle,
  description: connector.metaDescription,
  keywords: connector.keywords,
  alternates: { canonical: url },
  openGraph: { title: `${connector.metaTitle} | Althoce`, description: connector.metaDescription, type: 'website', locale: 'fr_FR', url, images: [{ url: '/og-default.png', width: 1200, height: 630, alt: `Connecteur ${connector.name} pour votre IA, par Althoce` }] },
  twitter: { card: 'summary_large_image', title: `${connector.metaTitle} | Althoce`, description: connector.metaDescription, images: ['/og-default.png'] },
};

export default function Page() {
  return <>
    <ConnectorServiceSchema name={`Connecteur ${connector.name} pour votre IA`} path="quadratus-coala-indy" crumb={connector.name} description={connector.metaDescription} serviceType={`Connecteur IA ${connector.name}`} faq={[...connector.faq, ...commonConnectorFaq(connector.short)]} />
    <SoftwareConnectorPage connector={connector} />
    <Footer showCta={false} />
  </>;
}
