import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { toolTrainings, toolTrainingUrl } from '@/lib/formations-outils';
import b from '../brand/Brand.module.css';
import s from './Services.module.css';

/**
 * Les quatre IA du marché déployées à l’étape « Équiper » (docs/positionnement-2026-12.md).
 * Une carte par outil, reliée à sa page de formation. Les textes viennent de lib/formations-outils.ts.
 */
export default function MarketTools() {
  return <section className={b.section} id="outils" aria-labelledby="outils-title"><div className={b.container}>
    <div className={s.sectionHeading}><h2 id="outils-title">Quatre IA du marché.<br /><span>Un seul cadre : le vôtre.</span></h2><p>Le choix part de vos tâches, de vos logiciels et de vos données. Plusieurs outils peuvent cohabiter dans la même organisation.</p></div>
    <div className={s.tools}>{toolTrainings.map(t => <a key={t.slug} className={s.tool} href={toolTrainingUrl(t.slug)}>
      <span className={s.toolLogo}><Image src={t.logo} alt="" width={28} height={28} /></span>
      <span className={s.toolPublisher}>{t.publisher}</span>
      <h3>{t.name}</h3>
      <p>{t.choose}</p>
      <span className={s.toolLink}>{t.title}<ArrowUpRight size={18} aria-hidden="true" /></span>
    </a>)}</div>
    <p className={s.toolsNote}>Claude est un produit d’Anthropic, ChatGPT d’OpenAI, Vibe de Mistral AI et Copilot de Microsoft. Althoce n’est affilié à aucune de ces sociétés.</p>
  </div></section>;
}
