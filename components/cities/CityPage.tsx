import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { FaqSection, PreAuditCTA } from '@/components/brand/Sections';
import TrustStrip from '@/components/brand/TrustStrip';
import CaseResults from '@/components/story/CaseResults';
import Demo from '@/components/story/Demo';
import Scene from '@/components/story/Scene';
import { InlineLinks, LinkRows, Question, Section, SectionHeading, StoryHero, TwoTone, keep, type StoryLink } from '@/components/story/Story';
import { cityFaq, cityLocation, cityStories, type CityStory } from '@/lib/cities-content';
import { cityPages, cityRegions } from '@/lib/city-pages';
import { homeJourney } from '@/lib/home-content';
import { metierStories } from '@/lib/metiers-content';
import { metierNavigation, sectorNavigation } from '@/lib/solutions-navigation';
import { dots } from '@/lib/typo';
import st from '../story/Story.module.css';
import s from './Cities.module.css';

// Pages « Agence IA » par ville et page « Althoce en France ». Ce qui est propre à chaque ville : lib/cities-content.ts
// (textes) et lib/city-pages.ts (situation de travail) ; règles : docs/plan-adn-pages-2026-12.md.

export function cityDescription(d?:CityStory){return `Conseil, formation et intégration IA ${d?cityLocation(d):'en France'} pour les professions réglementées et les entreprises à fortes exigences. Des solutions sur mesure.`}
export function cityMetadata(d:CityStory):Metadata {
  const title=`Agence IA ${cityLocation(d)} : conseil et intégration`;
  const description=cityDescription(d);
  const url=`https://althoce.com/agence-ia-${d.slug}/`;
  const images=[{url:`/images/cities/${d.slug}.webp`,alt:`${d.landmark}, ${d.name}`}];
  return {title,description,alternates:{canonical:url},keywords:[`agence IA ${d.name}`,`cabinet conseil IA ${d.name}`,`formation IA ${d.name}`,`automatisation IA ${d.name}`,'IA professions réglementées'],openGraph:{title,description,url,type:'website',locale:'fr_FR',images},twitter:{card:'summary_large_image',title,description,images}};
}
export function CitySchema({story:d}:{story?:CityStory}){const url=d?`https://althoce.com/agence-ia-${d.slug}/`:'https://althoce.com/agences/';return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'Service','@id':`${url}#service`,name:d?`Conseil, formation et agents IA ${cityLocation(d)}`:'Conseil et intégration IA en France',url,description:cityDescription(d),provider:{'@type':'Organization','@id':'https://althoce.com/#organization',name:'Althoce'},areaServed:d?{'@type':'City',name:d.name}:{'@type':'Country',name:'France'}},...(d?[{'@type':'FAQPage',mainEntity:cityFaq(d).map(x=>({'@type':'Question',name:x.q,acceptedAnswer:{'@type':'Answer',text:x.a}}))}]:[{'@type':'ItemList',itemListElement:cityStories.map((x,i)=>({'@type':'ListItem',position:i+1,name:x.name,url:`https://althoce.com/agence-ia-${x.slug}/`}))}]),{'@type':'BreadcrumbList',itemListElement:[{name:'Accueil',url:'https://althoce.com/'},{name:'Althoce en France',url:'https://althoce.com/agences/'},...(d?[{name:d.name,url}]:[])].map((x,i)=>({'@type':'ListItem',position:i+1,name:x.name,item:x.url}))}]})}}/>}

const find = (slug: string) => cityStories.find(item => item.slug === slug)!;

/** Des villes en lignes à filets : leur photo, leur nom, leur territoire. */
function CityRows({ slugs, name, className = '' }: { slugs: string[]; name: string; className?: string }) {
  return <nav aria-label={name}><ul className={`${s.cities} ${className}`}>{slugs.map(find).map(city => <li key={city.slug}><a href={`/agence-ia-${city.slug}/`}>
    <span className={s.thumb}><Image src={`/images/cities/${city.slug}.webp`} alt="" fill sizes="55px" /></span>
    <span className={s.place}><strong>{keep(city.name)}</strong> <small>{dots(city.region)}</small></span>
    <span className={st.arrow}><ArrowUpRight size={17} aria-hidden="true" /></span>
  </a></li>)}</ul></nav>;
}

/** Les quatre étapes du parcours, puis ce qui les accompagne : mêmes noms et mêmes adresses que sur l’accueil. */
const offers: StoryLink[] = [...homeJourney.steps, homeJourney.always.training, homeJourney.always.upkeep].map(({ title, text, href }) => ({ title, text, href }));

export default function CityPage({ story: d }: { story: CityStory }) {
  const page = cityPages[d.slug], place = cityLocation(d);
  const metier = metierStories.find(item => item.slug === d.metier)!;
  return <main className={st.story}>
    <StoryHero
      id="ville-title" crumbs={[{ label: 'Althoce en France', href: '/agences/' }, { label: d.name }]} audience={d.region}
      title={<>Agence IA {keep(place)}.<br /><span className={st.accent}>Votre contexte.<br />Votre solution.</span></>}
      lead={`Althoce, cabinet de conseil et d’intégration IA, accompagne les professions réglementées et les entreprises exigeantes ${place}. Vos outils, vos données et vos responsabilités guident la formation et les solutions sur mesure.`}
      photo={{ src: `/images/cities/${d.slug}.webp`, alt: `${d.landmark} à ${d.name}`, message: [d.landmark, `Nous accompagnons vos équipes ${place}.`] }}
      cta="Parlons de votre entreprise" secondary={<a className={st.secondary} href="#exemple">Voir un exemple<ArrowDown size={17} aria-hidden="true" /></a>}
    ><TrustStrip className={`${st.container} ${s.trust}`} inset /></StoryHero>

    <Section titleId="terrain-title" className={st.soft}>
      <SectionHeading id="terrain-title" question={`Par où commencer ${place} ?`} title="Partir de votre terrain.|Choisir où agir."><p>{d.intro}</p></SectionHeading>
      <ul className={st.columns}>{d.uses.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
      <a className={st.textLink} href={`/agent-ia/${d.metier}/`}>{`Explorer un métier plus en détail : ${metier.dossier.label.charAt(0).toLowerCase()}${metier.dossier.label.slice(1)}`}<ArrowUpRight size={18} aria-hidden="true" /></a>
    </Section>

    <Section id="exemple" titleId="exemple-title">
      <SectionHeading id="exemple-title" question="À quoi cela ressemble ?" title={page.demo.title}><p>{d.focus}</p></SectionHeading>
      <Demo moments={page.demo.moments}><Scene blocks={page.demo.blocks} /></Demo>
    </Section>

    <Section titleId="accompagnement-title" className={st.soft}>
      <SectionHeading id="accompagnement-title" question="Comment avançons-nous ensemble ?" title="Un accompagnement.|De l’idée à l’usage."><p>Les données autorisées, les accès et les validations donnent le cadre. Formation, diagnostic, intégration ou suivi : nous construisons la mission adaptée à votre métier, sans parcours imposé.</p></SectionHeading>
      <LinkRows items={offers} />
    </Section>

    <Section id="formations" titleId="formations-title">
      <div className={st.split}>
        <div className={s.team}><Image src="/images/services/formation.webp" alt="Des collaborateurs expérimentent l’IA ensemble pendant un atelier de formation" fill sizes="(max-width: 900px) calc(100vw - 42px), 44vw" /></div>
        <div>
          <Question>Et vos équipes ?</Question>
          <h2 id="formations-title"><TwoTone text={`Formations IA ${place}.|Faites grandir les compétences.`} /></h2>
          <p className={st.lead}>Un programme métier, une formation personnalisée ou un coaching individuel : vos équipes apprennent à utiliser l’IA, vérifier ses réponses et préserver la confidentialité sur des données autorisées. Découvrez les quatre parcours et leurs programmes.</p>
          <a className={st.textLink} href={`/formation-ia-${d.slug}/`}>Découvrir les formations IA {place}<ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </Section>

    <Section titleId="case-title" className={st.soft}>
      <SectionHeading id="case-title" question="Et chez un client ?" title="Un projet réel,|avant et après."><p>{page.local ?? 'Un projet accompagné par Althoce, sur des tâches proches des vôtres.'}</p></SectionHeading>
      <CaseResults metier={page.caseMetier} />
      <a className={st.textLink} href="/cas-clients/">Voir tous nos cas clients<ArrowUpRight size={18} aria-hidden="true" /></a>
    </Section>

    <Section titleId="presence-title">
      <SectionHeading id="presence-title" question="Et à distance ?" title="Proches du travail.|Où que vous soyez."><p>{`Nous accompagnons les entreprises ${place} et sur l’ensemble du territoire. Les échanges à distance et les ateliers sur site sont organisés selon le périmètre convenu.`}</p></SectionHeading>
      <ul className={st.columns}>
        <li><h3>Des échanges réguliers</h3><p>Des points de travail avec les personnes concernées pour avancer et valider les étapes.</p></li>
        <li><h3>Un cadre partagé</h3><p>Les accès, les données, les validations et les modalités de suivi sont définis avec votre équipe.</p></li>
        <li><h3>Un cabinet bordelais</h3><p>Conseil, conception et formation : une seule démarche, du premier échange au suivi.</p></li>
      </ul>
      <a className={st.textLink} href="/a-propos/">Découvrir le cabinet Althoce<ArrowUpRight size={18} aria-hidden="true" /></a>
    </Section>

    <FaqSection
      id="faq" className={st.soft} description="Les réponses pour préparer un premier échange." items={cityFaq(d)} showContactLink={false}
      heading={<><Question>Encore une question ?</Question><h2 id="faq-title"><TwoTone text={`Votre projet IA|${place}.`} /></h2></>}
    />

    <Section titleId="autour-title">
      <SectionHeading id="autour-title" question={`Et autour ${d.slug === 'le-havre' ? 'du Havre' : `de ${d.name}`} ?`} title="Nous accompagnons aussi|les entreprises de ces territoires."><a className={st.textLink} href="/agences/">Althoce, partout en France<ArrowUpRight size={18} aria-hidden="true" /></a></SectionHeading>
      <CityRows slugs={d.near} name="Accompagnement IA dans les villes voisines" className={s.near} />
    </Section>

    <PreAuditCTA />
  </main>;
}

export function NationalPage() {
  return <main className={st.story}>
    <StoryHero
      id="france-title" crumbs={[{ label: 'Althoce en France' }]}
      title={<>Une IA utile.<br />Des équipes autonomes.<br /><span className={st.accent}>Partout en France.</span></>}
      lead="Depuis Bordeaux, nous accompagnons les professions réglementées et les entreprises à fortes exigences partout en France. Conseil, formations et intégration IA : des usages compris, des données maîtrisées et des solutions sur mesure."
      photo={{ src: '/images/home/atelier-equipes.webp', alt: 'Une équipe travaille avec un consultant autour de ses usages et de ses outils', message: ['Un cabinet à Bordeaux.', 'Des équipes accompagnées partout en France.'] }}
      cta="Parlons de votre projet" secondary={<a className={st.secondary} href="#villes">Trouver ma ville<ArrowDown size={17} aria-hidden="true" /></a>}
    ><TrustStrip className={`${st.container} ${s.trust}`} inset /></StoryHero>

    <Section id="villes" titleId="villes-title" className={st.soft}>
      <SectionHeading id="villes-title" question="Où êtes-vous ?" title="Bordelais d’origine.|À vos côtés en France."><p>L’accompagnement se construit autour de votre organisation. Nous définissons les échanges à distance, les ateliers et le suivi selon les besoins de la mission.</p></SectionHeading>
      <div className={s.regions}>{cityRegions.map(region => <div key={region.label} className={s.region}><h3>{region.label}</h3><CityRows slugs={region.slugs} name={`Accompagnement IA, ${region.label}`} /></div>)}</div>
      <a className={st.textLink} href="/a-propos/">Rencontrer le cabinet<ArrowUpRight size={18} aria-hidden="true" /></a>
    </Section>

    <Section titleId="offres-title">
      <SectionHeading id="offres-title" question="Comment avançons-nous ensemble ?" title="La technologie avance.|Votre équipe aussi."><p>Nous ne cherchons pas à ajouter de l’IA partout. Nous choisissons avec vous les usages utiles, puis nous donnons aux équipes les moyens de les comprendre et de les faire vivre.</p></SectionHeading>
      <LinkRows items={offers} />
    </Section>

    <Section titleId="confiance-title" className={st.soft}>
      <div className={st.split}>
        <div className={s.team}><Image src="/images/services/construction.webp" alt="Deux collègues examinent ensemble une solution sur leur ordinateur" fill sizes="(max-width: 900px) calc(100vw - 42px), 44vw" /></div>
        <div>
          <Question>Et vos données ?</Question>
          <h2 id="confiance-title"><TwoTone text="La confiance|se construit dans le projet." /></h2>
          <p className={st.lead}>Un périmètre lisible, des sources identifiées, des droits d’accès et des validations humaines. Les choix de modèles et d’hébergement dépendent de vos exigences : ils se discutent avant la mise en œuvre.</p>
          <a className={st.textLink} href="/services/audit-ia/">Comprendre notre diagnostic IA<ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </Section>

    <Section titleId="case-title">
      <SectionHeading id="case-title" question="Et chez un client ?" title="Un projet réel,|avant et après."><a className={st.textLink} href="/cas-clients/">Voir tous nos cas clients<ArrowUpRight size={18} aria-hidden="true" /></a></SectionHeading>
      <CaseResults metier="commercial" />
      <InlineLinks name="Usages IA par secteur" label={<a href="/secteurs/">Par secteur</a>} items={sectorNavigation.map(item => ({ title: item.label, href: item.href }))} />
      <InlineLinks name="Usages IA par métier" label={<a href="/agent-ia/">Par métier</a>} items={metierNavigation.map(item => ({ title: item.label, href: item.href }))} />
    </Section>

    <PreAuditCTA />
  </main>;
}
