import { SectionHeading } from '../story/Story';
import ToolCards from '../story/ToolCards';
import st from '../story/Story.module.css';

/**
 * Les quatre IA du marché déployées à l’étape « Équiper » (docs/positionnement-2026-12.md).
 * Une carte par outil, reliée à sa page de formation. Les textes viennent de lib/formations-outils.ts.
 */
export default function MarketTools({ className = '' }: { className?: string }) {
  return <section className={`${st.section} ${className}`} id="outils" aria-labelledby="outils-title"><div className={st.container}>
    <SectionHeading id="outils-title" question="Avec quels outils ?" title="Quatre IA du marché.|Un seul cadre : le vôtre."><p>Le choix part de vos tâches, de vos logiciels et de vos données. Plusieurs outils peuvent cohabiter dans la même organisation.</p></SectionHeading>
    <ToolCards />
  </div></section>;
}
