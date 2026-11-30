import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import CgvConnecteurs from '@/components/connectors/CgvConnecteurs';

export const metadata: Metadata = {
  title: 'CGV des connecteurs Althoce',
  description: 'Conditions générales de vente de l’abonnement aux connecteurs d’Althoce Conseil : service sur rendez-vous, prix, résiliation, données.',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://althoce.com/connecteur-mcp/cgv/' },
};

export default function Page() {
  return <><CgvConnecteurs /><Footer showCta={false} /></>;
}
