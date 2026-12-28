import CasePage, { CaseSchema } from '@/components/cases/CasePage';
import Footer from '@/components/Footer';
import { caseMetadata } from '@/lib/case-metadata';
import { caseStories } from '@/lib/cases-content';

const slug = 'eti-agroalimentaire-agent-ia-juridique';
const story = caseStories.find(x => x.slug === slug)!;

export const metadata = caseMetadata(slug);

export default function Page() {
  return <><CaseSchema story={story} /><CasePage story={story} /><Footer showCta={false} /></>;
}
