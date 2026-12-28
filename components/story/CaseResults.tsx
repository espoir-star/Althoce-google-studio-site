import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { caseDetails, caseStories } from '@/lib/cases-content';
import { nb } from '@/lib/typo';
import s from './CaseResults.module.css';

/** Le bilan de ce dossier est trop long pour ce format. */
const shortTakeaway: Record<string, string> = {
  achats: 'Les offres sont structurées et leurs écarts mis en évidence. Les critères, la négociation et la décision restent aux acheteurs.',
};

/**
 * Un cas client en avant / après : les chiffres et le bilan viennent de sa fiche (lib/cases-content.ts), rien n’est ajouté.
 */
export default function CaseResults({ metier }: { metier: string }) {
  const story = caseStories.find(item => item.metier === metier)!;
  const detail = caseDetails[metier];
  return <article className={s.card}>
    <div className={s.results}>
      <p className={s.period}>{detail.period}</p>
      <table>
        <thead><tr><th scope="col">Ce qui change</th><th scope="col">Avant</th><th scope="col">Après</th></tr></thead>
        <tbody>{detail.results.map(row => <tr key={row.label}>
          <th scope="row">{row.label.replace(' — ', ', ')}</th>
          <td>{nb(row.before)}</td>
          <td><ArrowRight size={13} strokeWidth={2.5} aria-hidden="true" /><strong>{nb(row.after)}</strong></td>
        </tr>)}</tbody>
      </table>
    </div>
    <div className={s.story}>
      <p className={s.client}>{story.name}</p>
      <h3>{story.title}</h3>
      <p className={s.summary}>{nb(shortTakeaway[metier] ?? detail.takeaway)}</p>
      <p className={s.origin}>Résultats observés dans ce projet.</p>
      <a href={`/cas-clients/${story.slug}/`} className={s.link}>Découvrir leur projet<span><ArrowUpRight size={19} aria-hidden="true" /></span></a>
    </div>
  </article>;
}
