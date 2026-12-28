import type { Metadata } from 'next';
import TrainingPage from '@/components/formation/TrainingPage';
import Footer from '@/components/Footer';
import { trainingViews } from '@/lib/training-pages';
import { fondamentaux, buildFormationJsonLd } from '@/lib/formations';

export const metadata: Metadata = {
  title: fondamentaux.metaTitle,
  description: fondamentaux.metaDescription,
  keywords: ['formation IA fondamentaux', 'formation IA générative', 'formation prompting', 'formation IA débutant', 'RGPD IA Act formation'],
  openGraph: {
    title: `${fondamentaux.metaTitle} | Althoce`,
    description: fondamentaux.metaDescription,
    type: 'website',
    locale: 'fr_FR',
    url: 'https://althoce.com/services/formation-ia/ia-fondamentaux/',
    images: [{ url: fondamentaux.ogImage, width: 1200, height: 630, alt: 'Althoce, Formation IA métier' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${fondamentaux.metaTitle} | Althoce`,
    description: fondamentaux.metaDescription,
  },
  alternates: {
    canonical: 'https://althoce.com/services/formation-ia/ia-fondamentaux/',
  },
};

export default function IAFondamentauxPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFormationJsonLd(fondamentaux)) }}
      />
      <TrainingPage view={trainingViews['ia-fondamentaux']} />
      <Footer showCta={false} />
    </>
  );
}
