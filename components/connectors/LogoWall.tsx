'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { catalogFamilies, type LogoItem } from '@/lib/connectors-catalog';
import { BrandMark } from './BrandMark';
import { BookingLink } from './BookingLink';
import { PreAuditLink } from '@/components/PreAuditLink';
import s from './Connectors.module.css';

/** Mélange les familles tour à tour, pour que le mur ne range pas les logos par catégorie. */
function interleave(lists: LogoItem[][]): LogoItem[] {
  const out: LogoItem[] = [];
  const longest = Math.max(...lists.map(l => l.length));
  for (let i = 0; i < longest; i += 1) for (const list of lists) if (list[i]) out.push(list[i]);
  return out;
}

/** Vue « Tous » : un même logo (ACD, Cegid) n'apparaît qu'une fois, sans légende de variante. */
function uniqueLogos(items: LogoItem[]): LogoItem[] {
  const count = new Map<string, number>();
  for (const item of items) if (item.logo) count.set(item.logo, (count.get(item.logo) ?? 0) + 1);
  const seen = new Set<string>();
  return items.flatMap(item => {
    if (!item.logo || (count.get(item.logo) ?? 0) < 2) return [item];
    if (seen.has(item.logo)) return [];
    seen.add(item.logo);
    return [{ ...item, name: item.name.split(' ')[0], caption: undefined }];
  });
}

function WallItem({ item, hidden }: { item: LogoItem; hidden?: boolean }) {
  const inner = <><BrandMark name={item.name} logo={item.logo} />{item.caption && <span className={s.wallCaption}>{item.caption}</span>}</>;
  return <li>{item.href
    ? <a className={s.wallItem} href={item.href} aria-label={hidden ? undefined : `${item.name} : voir la page`} tabIndex={hidden ? -1 : undefined}>{inner}</a>
    : <span className={s.wallItem}>{item.logo && <span className={s.srOnly}>{item.name}</span>}{inner}</span>}</li>;
}

function WallRow({ items, reverse, duration }: { items: LogoItem[]; reverse?: boolean; duration: number }) {
  return <div className={`${s.marquee} ${s.wallRow} ${reverse ? s.wallReverse : ''}`} style={{ ['--marquee-duration' as string]: `${duration}s` }}>
    <ul className={s.marqueeTrack}>{items.map(item => <WallItem key={item.name} item={item} />)}</ul>
    <ul className={s.marqueeTrack} aria-hidden="true">{items.map(item => <WallItem key={item.name} item={item} hidden />)}</ul>
  </div>;
}

/**
 * Mur de logos de la page /connecteur-mcp/ : logos sans cases, deux rangées qui défilent en sens inverse,
 * familles en filtres. Pause au survol ; immobile et replié si le visiteur réduit les animations.
 */
/** `bookPreAudit` : le lien « Parlons-en » ouvre le calendrier pré-audit au lieu du calendrier des connecteurs (La Centrale). */
export default function LogoWall({ bookPreAudit = false }: { bookPreAudit?: boolean } = {}) {
  const [filter, setFilter] = useState<string>('tous');
  const family = catalogFamilies.find(f => f.id === filter);
  const items = useMemo(() => family ? family.items : uniqueLogos(interleave(catalogFamilies.map(f => f.items))), [family]);
  const twoRows = items.length > 8;
  const first = twoRows ? items.filter((_, i) => i % 2 === 0) : items;
  const second = twoRows ? items.filter((_, i) => i % 2 === 1) : [];
  const pages = family ? family.pages : catalogFamilies.flatMap(f => f.pages ?? []);

  return <div className={s.wall}>
    <div className={s.wallFilters} role="group" aria-label="Filtrer les logiciels par famille">
      <button type="button" className={filter === 'tous' ? s.filterOn : undefined} aria-pressed={filter === 'tous'} onClick={() => setFilter('tous')}>Tous</button>
      {catalogFamilies.map(f => <button key={f.id} type="button" className={filter === f.id ? s.filterOn : undefined} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.short}</button>)}
    </div>
    <div className={s.wallRows} key={filter} role="region" aria-label={family ? `Logiciels : ${family.title}` : 'Logiciels déjà branchés'}>
      <WallRow items={first} duration={Math.max(24, first.length * 3.4)} />
      {second.length > 0 && <WallRow items={second} reverse duration={Math.max(24, second.length * 3.9)} />}
    </div>
    <div className={s.wallFoot}>
      {family && <p className={s.wallText}>{family.text}</p>}
      {pages && pages.length > 0
        ? <ul className={s.familyPages} aria-label="Pages connecteurs">{pages.map(p => <li key={p.href}><a href={p.href}>{p.label}<ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul>
        : family?.more && <p className={s.familyMore}>{family.more} {bookPreAudit ? <PreAuditLink placement="logos" className={s.familyMoreLink}>Parlons-en</PreAuditLink> : <BookingLink connector="hub" placement={`famille_${family.id.replace(/-/g, '_')}`} className={s.familyMoreLink}>Parlons-en</BookingLink>}</p>}
    </div>
  </div>;
}
