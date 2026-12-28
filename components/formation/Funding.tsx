import { ArrowUpRight, FileCheck2 } from 'lucide-react';
import { PreAuditLink } from '@/components/PreAuditLink';
import st from '../story/Story.module.css';
import s from './Training.module.css';

/** Bandeau financement (OPCO) des pages formation. Le texte ne promet rien : la prise en charge s'étudie au cas par cas. */
export default function Funding() {
  return <aside className={s.funding} aria-label="Financement de la formation">
    <span className={st.rowIcon}><FileCheck2 size={20} strokeWidth={1.75} aria-hidden="true" /></span>
    <div>
      <span className={st.kicker}>Financement</span>
      <h3>Et si votre OPCO participait au financement ?</h3>
      <p>Une prise en charge peut être étudiée via notre organisme partenaire, selon votre situation et les conditions de votre financeur. Elle n’est pas automatique.</p>
    </div>
    <PreAuditLink placement="financement" className={st.outline}>Étudier les possibilités<ArrowUpRight size={17} aria-hidden="true" /></PreAuditLink>
  </aside>;
}
