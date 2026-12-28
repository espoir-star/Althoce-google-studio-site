import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { toolTrainings, toolTrainingUrl } from '@/lib/formations-outils';
import { SectionHeading } from '../story/Story';
import st from '../story/Story.module.css';
import s from './Services.module.css';

/**
 * Les quatre IA du marché déployées à l’étape « Équiper » (docs/positionnement-2026-12.md).
 * Une carte par outil, reliée à sa page de formation. Les textes viennent de lib/formations-outils.ts.
 */
export default function MarketTools({ className = '' }: { className?: string }) {
  return <section className={`${st.section} ${className}`} id="outils" aria-labelledby="outils-title"><div className={st.container}>
    <SectionHeading id="outils-title" question="Avec quels outils ?" title="Quatre IA du marché.|Un seul cadre : le vôtre."><p>Le choix part de vos tâches, de vos logiciels et de vos données. Plusieurs outils peuvent cohabiter dans la même organisation.</p></SectionHeading>
    <div className={s.tools}>{toolTrainings.map(t => <a key={t.slug} className={s.tool} href={toolTrainingUrl(t.slug)}>
      <span className={s.toolHead}><Image src={t.logo} alt="" width={30} height={30} /><span className={s.toolPublisher}>{t.publisher}</span></span>
      <h3>{t.name}</h3>
      <p>{t.choose}</p>
      <span className={s.toolLink}>{t.title}<span className={st.arrow}><ArrowUpRight size={17} aria-hidden="true" /></span></span>
    </a>)}</div>
    <p className={s.toolsNote}>Claude est un produit d’Anthropic, ChatGPT d’OpenAI, Vibe de Mistral AI et Copilot de Microsoft. Althoce n’est affilié à aucune de ces sociétés.</p>
  </div></section>;
}
