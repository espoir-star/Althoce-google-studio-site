import type { Metadata } from 'next';
import TrainingPage from '@/components/formation/TrainingPage';
import Footer from '@/components/Footer';
import { formationDirigeant as f } from '@/lib/coaching-dirigeant';
import { trainingViews } from '@/lib/training-pages';

const socialImage = { url: '/images/services/coaching-dirigeant.webp', alt: 'Une dirigeante travaille avec un formateur dans un bureau' };
export const metadata: Metadata = {
  title: f.metaTitle,
  description: f.description,
  alternates: { canonical: f.url },
  openGraph: { title: f.title + ' | Althoce', description: f.description, url: f.url, type: 'website', locale: 'fr_FR', images: [socialImage] },
  twitter: { card: 'summary_large_image', title: f.title + ' | Althoce', description: f.description, images: [socialImage.url] },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Course', name: f.title, description: f.description, url: f.url,
      provider: { '@type': 'Organization', name: 'Althoce', '@id': 'https://althoce.com/#organization' },
      inLanguage: 'fr-FR', teaches: f.objectifs,
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: ['Onsite', 'Online'], courseWorkload: 'PT7H' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { name: 'Accueil', item: 'https://althoce.com/' },
        { name: 'Formation IA', item: 'https://althoce.com/services/formation-ia/' },
        { name: f.title, item: f.url },
      ].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })),
    },
    { '@type': 'FAQPage', mainEntity: f.faq.map(x => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) },
  ],
};

export default function FormationDirigeantPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <TrainingPage view={trainingViews['coaching-dirigeant']} />
    <Footer showCta={false} />
  </>;
}
