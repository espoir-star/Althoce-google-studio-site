import { ArrowUpRight } from 'lucide-react';
import { guides, guideUrl } from '@/lib/resources';
import { nb } from '@/lib/typo';
import { keep, SectionHeading } from '../story/Story';
import { GuideCover } from './ResourceSection';
import st from '../story/Story.module.css';
import s from './GuideShelf.module.css';

/** Les guides gratuits d’un métier ou d’un secteur, dans les pages au style de l’accueil. */
export default function GuideShelf({ id, slugs, title, text, className = '' }: { id: string; slugs: string[]; title: string; text: string; className?: string }) {
  const items = slugs.map(slug => guides.find(guide => guide.slug === slug)!);
  return <section className={`${st.section} ${className}`} aria-labelledby={`${id}-title`}><div className={st.container}>
    <SectionHeading id={`${id}-title`} question="Envie d’essayer par vous-même ?" title={title}><p>{text}</p></SectionHeading>
    <ul className={s.shelf} data-count={items.length}>{items.map(guide => <li key={guide.slug}>
      <a href={guideUrl(guide.slug)} target="_blank" rel="noopener noreferrer">
        <GuideCover guide={guide} />
        <div>
          <p className={s.audience}>{guide.audience}</p>
          <h3>{keep(guide.title)}</h3>
          <p>{nb(guide.description)}</p>
          <span className={s.action}>Recevoir le guide gratuit<ArrowUpRight size={18} aria-hidden="true" /><span className={st.srOnly}> (nouvel onglet)</span></span>
        </div>
      </a>
    </li>)}</ul>
  </div></section>;
}
