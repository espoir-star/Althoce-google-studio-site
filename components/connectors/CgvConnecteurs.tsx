import type { ReactNode } from 'react';
import { CONNECTOR_BOOKING_URL } from '@/lib/connectors-content';
import { legal } from '@/lib/organization';
import b from '../brand/Brand.module.css';
import s from './Connectors.module.css';

/*
 * CGV de l'abonnement aux connecteurs Althoce (clients professionnels). Généralisées le 30/11/2026 (avant : connecteur Pennylane seul).
 * Faits de l'offre : lib/connectors-content.ts. Société : mentions légales du site.
 * Toute modification de l'offre (prix, essai, résiliation) doit être reportée ici.
 */
export const CGV_UPDATED = '30 novembre 2026';

const mail = <a href="mailto:espoir@contact.althoce.com">espoir@contact.althoce.com</a>;

const articles: { id: string; title: string; body: ReactNode }[] = [
  { id: 'objet', title: 'Objet et champ d’application', body: <>
    <p>Les présentes conditions générales de vente (les « CGV ») encadrent la vente de l’abonnement aux connecteurs Althoce (le « Service ») par ALTHOCE CONSEIL à ses clients professionnels (le « Client »).</p>
    <p>Le Service est réservé aux professionnels. Il est proposé sur rendez-vous avec un conseiller d’ALTHOCE CONSEIL. La souscription vaut acceptation des CGV en vigueur à cette date. Elles prévalent sur les conditions d’achat du Client.</p>
    <p>L’offre remise au Client à la suite du rendez-vous (nombre de comptes, logiciels, prix) forme les conditions particulières. Elle complète les CGV et prévaut sur elles en cas de différence.</p>
  </> },
  { id: 'vendeur', title: 'Vendeur', body: <>
    <p>{legal.name}, société par actions simplifiée (SAS), immatriculée au RCS de {legal.rcs} sous le numéro SIREN {legal.siren}, dont le siège est situé {legal.street}, {legal.postalCode} {legal.city}, France. Numéro de TVA intracommunautaire : {legal.vat}. Représentée par {legal.director}, président. Contact : {mail}.</p>
  </> },
  { id: 'service', title: 'Description du Service', body: <>
    <p>Le Service est un ou plusieurs connecteurs qui relient les logiciels du Client à l’intelligence artificielle de son choix : Claude, ChatGPT, Copilot, La Centrale ou une autre solution d’IA compatible.</p>
    <p>Les logiciels connectés, les fonctions de lecture et d’écriture ouvertes et la façon de brancher chaque logiciel sont précisés dans l’offre. Pour le connecteur Pennylane, le Service donne accès en lecture aux dossiers, transactions, factures, écritures et FEC, et permet en écriture de catégoriser une transaction, affecter un tiers, ventiler une facture fournisseur, lettrer, rapprocher et passer des écritures.</p>
    <p>Le Service n’agit que dans la limite des accès que le Client ouvre à ses logiciels (clé API, compte dédié, fichier exporté ou autre accès prévu dans l’offre). Le nombre de comptes est fixé dans l’offre, avec un lien de connexion par compte.</p>
    <p>Ne sont pas inclus : l’abonnement à l’IA choisie par le Client et les abonnements aux logiciels connectés. Le Client les souscrit et les règle directement auprès de ces éditeurs.</p>
  </> },
  { id: 'souscription', title: 'Souscription et mise en service', body: <>
    <p>Le Client prend rendez-vous avec un conseiller d’ALTHOCE CONSEIL. À la suite de ce rendez-vous, il souscrit selon les modalités de l’offre, notamment sur la page de paiement sécurisée de notre prestataire de paiement Stripe, où il enregistre sa carte bancaire.</p>
    <p>La mise en service se fait avec le conseiller, en visio : le Client ouvre les accès prévus à ses logiciels, puis ajoute le connecteur dans son IA ou dans La Centrale.</p>
  </> },
  { id: 'essai', title: 'Période d’essai', body: <>
    <p>Une période d’essai gratuite peut être proposée dans l’offre, qui en précise la durée. La carte bancaire est alors enregistrée à la souscription et aucun prélèvement n’a lieu pendant l’essai.</p>
    <p>Un rappel est envoyé par mail 2 jours avant la fin de l’essai. Sauf résiliation avant la fin de l’essai, le premier prélèvement a lieu à la fin de l’essai.</p>
  </> },
  { id: 'prix', title: 'Prix et paiement', body: <>
    <p>Le prix est celui de l’offre remise au Client avant la souscription, exprimé en euros hors taxes, par mois et par cabinet. La TVA applicable s’y ajoute. Il est payable chaque mois, d’avance, par prélèvement sur la carte enregistrée, sauf autre modalité prévue dans l’offre.</p>
    <p>Une facture est émise pour chaque paiement. Toute évolution du prix est annoncée par mail au moins 30 jours avant son application. Le Client peut résilier avant cette date.</p>
    <p>Tout retard ou échec de paiement entraîne la coupure immédiate du Service, sans préavis, jusqu’à régularisation. Les liens de connexion sont alors désactivés.</p>
    <p>En cas de retard de paiement, des pénalités sont également dues au taux d’intérêt appliqué par la Banque centrale européenne à son opération de refinancement la plus récente, majoré de 10 points, ainsi qu’une indemnité forfaitaire pour frais de recouvrement de 40 € (articles L441-10 et D441-5 du Code de commerce).</p>
  </> },
  { id: 'duree', title: 'Durée et résiliation', body: <>
    <p>L’abonnement est mensuel et sans engagement. Il se renouvelle chaque mois jusqu’à sa résiliation.</p>
    <p>Le Client résilie à tout moment, depuis son espace client ou par mail à {mail}. La résiliation prend effet en fin de période en cours. Le mois commencé reste dû et n’est pas remboursé. Si le Client résilie pendant l’essai, il n’est pas prélevé.</p>
    <p>À la fin de l’abonnement, les liens de connexion sont désactivés. En cas de manquement grave du Client aux CGV, ALTHOCE CONSEIL peut suspendre ou résilier l’abonnement après une mise en demeure restée sans effet pendant 15 jours.</p>
  </> },
  { id: 'client', title: 'Engagements du Client', body: <>
    <p>Le Client fournit des accès valides à ses logiciels et choisit les droits qu’ils ouvrent. Il garde ses liens de connexion confidentiels : chaque lien donne accès à ses données. Il prévient ALTHOCE CONSEIL sans délai en cas de perte ou d’usage non autorisé.</p>
    <p>Le Client règle les autorisations de son IA. Nous lui conseillons d’exiger une validation pour toutes les écritures (réglage « validation requise » dans Claude).</p>
    <p>Le Client utilise le Service dans le respect de la loi et de ses obligations professionnelles et déontologiques.</p>
  </> },
  { id: 'validation', title: 'Utilisation du Service et responsabilité', body: <>
    <p>Le Client est seul responsable de l’utilisation qu’il fait du Service et du connecteur MCP : choix de son IA, réglages des autorisations, demandes faites à l’IA, actions qu’il autorise ou valide, et leurs conséquences. ALTHOCE CONSEIL n’est pas responsable de cette utilisation.</p>
    <p>L’IA propose, le Client valide. Les propositions de l’IA peuvent contenir des erreurs. Le Client vérifie chaque action avant de la valider et reste seul responsable des actions passées dans ses logiciels, notamment des écritures, et de ses obligations comptables, fiscales et sociales.</p>
    <p>ALTHOCE CONSEIL n’est responsable ni des propositions de l’IA, ni des actions passées dans les logiciels du Client, ni des décisions prises par le Client. Pour le reste, elle est tenue d’une obligation de moyens. Sa responsabilité ne peut être engagée qu’en cas de faute prouvée de sa part et est limitée, tous préjudices confondus, aux sommes payées par le Client au titre du Service pendant les 12 mois précédant le fait générateur. Elle ne couvre pas les préjudices indirects, comme une perte de chiffre d’affaires, de clientèle ou de données.</p>
  </> },
  { id: 'disponibilite', title: 'Disponibilité du Service', body: <>
    <p>Le Service dépend des logiciels connectés et de l’IA choisie par le Client. Une évolution ou une interruption de ces services peut limiter le Service, sans engager la responsabilité d’ALTHOCE CONSEIL.</p>
    <p>Le Service peut être interrompu pour maintenance. ALTHOCE CONSEIL s’efforce de limiter ces interruptions.</p>
  </> },
  { id: 'donnees', title: 'Données personnelles et confidentialité', body: <>
    <p>Le Client est responsable du traitement des données contenues dans ses logiciels. Pour les traitements réalisés par le connecteur, ALTHOCE CONSEIL agit comme sous-traitant, au sens de l’article 28 du RGPD, sur les seules instructions du Client et pour fournir le Service.</p>
    <p>ALTHOCE CONSEIL fait appel à un prestataire technique, sous-traitant ultérieur, pour faire fonctionner le connecteur. Son identité est communiquée au Client sur simple demande. ALTHOCE CONSEIL garde confidentielles les données du Client et met en œuvre des mesures de sécurité adaptées.</p>
    <p>Les données transmises à l’IA relèvent du contrat entre le Client et l’éditeur de cette IA. Si les dossiers contiennent des données personnelles, nous conseillons une offre professionnelle, comme Claude Team, dont le contrat de traitement des données est inclus.</p>
    <p>À la fin de l’abonnement, ALTHOCE CONSEIL supprime ou restitue, au choix du Client, les données traitées pour son compte, sauf obligation légale de conservation. Les données de facturation du Client sont traitées selon notre <a href="/confidentialite/">politique de confidentialité</a>.</p>
  </> },
  { id: 'propriete', title: 'Propriété intellectuelle et marques', body: <>
    <p>Le Service et ses éléments restent la propriété d’ALTHOCE CONSEIL ou de ses prestataires. Le Client dispose d’un droit d’utilisation personnel et non exclusif, pour la durée de l’abonnement. Les données du Client restent sa propriété.</p>
    <p>Les noms des logiciels et des IA cités (notamment Pennylane, Claude, ChatGPT et Copilot) sont des marques de leurs éditeurs respectifs. ALTHOCE CONSEIL n’est affiliée à aucun de ces éditeurs.</p>
  </> },
  { id: 'modification', title: 'Modification des CGV', body: <>
    <p>ALTHOCE CONSEIL peut modifier les CGV. Le Client est informé par mail au moins 30 jours avant leur application et peut résilier avant cette date. La version applicable est celle publiée sur cette page.</p>
  </> },
  { id: 'droit', title: 'Droit applicable et litiges', body: <>
    <p>Les CGV sont soumises au droit français. En cas de différend, les parties cherchent d’abord une solution amiable. À défaut, le litige est porté devant le tribunal de commerce de Bordeaux.</p>
  </> },
];

export default function CgvConnecteurs() {
  return <main className={b.page}>
    <section className={s.cgv} aria-labelledby="cgv-title"><div className={s.cgvInner}>
      <nav className={b.breadcrumb} aria-label="Fil d’Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><a href="/connecteur-mcp/">Connecteurs MCP</a><span aria-hidden="true">/</span><span aria-current="page">CGV</span></nav>
      <h1 id="cgv-title">Conditions générales de vente<br /><span>des connecteurs Althoce.</span></h1>
      <p className={s.cgvDate}>Dernière mise à jour : {CGV_UPDATED}</p>
      <nav className={s.cgvToc} aria-label="Sommaire des CGV">{articles.map((a, i) => <a key={a.id} href={`#${a.id}`}>{i + 1}. {a.title}</a>)}</nav>
      {articles.map((a, i) => <section key={a.id} id={a.id} className={s.cgvArticle} aria-labelledby={`${a.id}-title`}>
        <h2 id={`${a.id}-title`}><span>{String(i + 1).padStart(2, '0')}</span>{a.title}</h2>
        {a.body}
      </section>)}
      <p className={s.cgvContact}>Une question sur ces conditions ? Écrivez-nous à {mail} ou <a href={CONNECTOR_BOOKING_URL} target="_blank" rel="noopener noreferrer">prenez rendez-vous</a>.</p>
    </div></section>
  </main>;
}
