import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { toolTrainings, toolTrainingUrl, type ToolSlug } from '@/lib/formations-outils';
import st from './Story.module.css';
import s from './ToolCards.module.css';

/**
 * Claude, ChatGPT, Mistral et Copilot : une carte par outil, reliée à sa formation. `training` présente les formations
 * (page Formation IA) ; sinon les cartes disent quand choisir l’outil. `current` : l’outil de la page ouverte.
 */
export default function ToolCards({ training = false, current }: { training?: boolean; current?: ToolSlug }) {
  return <>
    <div className={s.tools}>{toolTrainings.map(t => {
      const here = t.slug === current;
      const content = <>
        <span className={s.toolHead}><Image src={t.logo} alt="" width={30} height={30} /><span className={s.toolPublisher}>{t.publisher}</span>{here && <span className={s.badge}>Cette page</span>}</span>
        <h3>{training ? t.title : t.name}</h3>
        <p>{training ? t.card : t.choose}</p>
        {!here && <span className={s.toolLink}>{training ? 'Découvrir les trois niveaux' : t.title}<span className={st.arrow}><ArrowUpRight size={17} aria-hidden="true" /></span></span>}
      </>;
      return here ? <div key={t.slug} className={`${s.tool} ${s.here}`}>{content}</div> : <a key={t.slug} className={s.tool} href={toolTrainingUrl(t.slug)}>{content}</a>;
    })}</div>
    <p className={s.toolsNote}>Claude est un produit d’Anthropic, ChatGPT et Codex sont des produits d’OpenAI, Vibe est un produit de Mistral AI, Copilot est un produit de Microsoft. Althoce n’est affilié à aucune de ces sociétés.</p>
  </>;
}
