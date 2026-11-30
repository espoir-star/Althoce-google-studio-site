import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import ConnectorsHub from '@/components/connectors/ConnectorsHub';
import ConnectorSchema from '@/components/connectors/ConnectorSchema';

const title = 'Connecteur MCP sur mesure : vos logiciels branchés sur l’IA';
const description = 'Althoce crée le connecteur MCP qui branche votre logiciel sur l’IA, avec ou sans API : comptabilité, paie, CRM, ERP, logiciel métier. Pour Claude, ChatGPT, Copilot ou La Centrale.';
const url = 'https://althoce.com/connecteur-mcp/';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title: `${title} | Althoce`, description, type: 'website', locale: 'fr_FR', url, images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'Althoce, cabinet de conseil et intégration IA' }] },
  twitter: { card: 'summary_large_image', title: `${title} | Althoce`, description, images: ['/og-default.png'] },
};

export default function Page() {
  return <><ConnectorSchema page="hub" /><ConnectorsHub /><Footer showCta={false} /></>;
}
