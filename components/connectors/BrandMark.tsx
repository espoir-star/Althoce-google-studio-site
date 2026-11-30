import s from './Connectors.module.css';

/** Logo d'éditeur en monochrome (même teinte pour tous), ou le nom quand il n'y a pas de logo exploitable. */
export function BrandMark({ name, logo }: { name: string; logo?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return logo ? <img className={s.brandLogo} src={logo} alt="" loading="eager" decoding="async" /> : <span className={s.wordmark}>{name}</span>;
}
