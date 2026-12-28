import Image from 'next/image';
import { heroLogos } from '@/lib/data';
import s from './TrustStrip.module.css';

/**
 * `toolsLabel` : libellé du bandeau d’outils IA. L’accueil annonce leur déploiement ; les autres pages gardent le libellé d’origine.
 * `tools={false}` : les partenaires seuls, quand la page ne parle pas des outils.
 */
export default function TrustStrip({ className = '', inset = false, tools = true, toolsLabel = 'Les IA avec lesquelles nous travaillons' }: { className?: string; inset?: boolean; tools?: boolean; toolsLabel?: string }) {
  return <div className={`${s.strip} ${inset ? s.inset : ''} ${className}`}>
    <p>Nos partenaires</p>
    <div className={s.logos} aria-label="Nos partenaires">
      {heroLogos.map(({ src, name }) => <Image key={src} src={src} alt={name} width={110} height={34} sizes="110px" loading="lazy" />)}
    </div>
    {tools && <div className={s.tools}>
      <p>{toolsLabel}</p>
      <ul aria-label="Outils IA utilisés dans nos missions">
        {[
          { name: 'Claude', src: '/logos/claude.svg' },
          { name: 'ChatGPT', src: '/logos/chatgpt.svg' },
          { name: 'Mistral', src: '/logos/mistral.svg' },
          { name: 'Copilot', src: '/logos/copilot.svg' },
        ].map(({ name, src }) => <li key={name}><Image src={src} alt="" width={26} height={26} loading="lazy" /><span>{name}</span></li>)}
      </ul>
    </div>}
  </div>;
}
