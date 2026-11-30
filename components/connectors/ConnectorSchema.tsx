import { pennylane } from '@/lib/connectors-content';
import { hubFaq } from '@/lib/connectors-catalog';
import { softwareConnectors } from '@/lib/connectors-software';

const HUB_URL = 'https://althoce.com/connecteur-mcp/';
const org = { '@type': 'Organization', '@id': 'https://althoce.com/#organization', name: 'Althoce', url: 'https://althoce.com/' };
const faqPage = (items: { q: string; a: string }[]) => ({ '@type': 'FAQPage', mainEntity: items.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) });
const crumbs = (extra?: { name: string; item: string }) => ({ '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://althoce.com/' },
  { '@type': 'ListItem', position: 2, name: 'Connecteurs MCP', item: HUB_URL },
  ...(extra ? [{ '@type': 'ListItem', position: 3, ...extra }] : []),
] });

/** Données structurées : hub (CollectionPage) ou connecteur Pennylane (Service, offre sur rendez-vous sans prix affiché). */
export default function ConnectorSchema({ page }: { page: 'hub' | 'pennylane' }) {
  const graph = page === 'hub'
    ? [
        { '@type': 'CollectionPage', '@id': `${HUB_URL}#collection`, name: 'Connecteurs MCP Althoce', url: HUB_URL },
        { '@type': 'ItemList', name: 'Connecteurs Althoce', itemListElement: [
          { name: pennylane.name, url: pennylane.url },
          ...softwareConnectors.map(c => ({ name: `Connecteur MCP ${c.name}`, url: `${HUB_URL}${c.slug}/` })),
          { name: 'Démarches et portails officiels', url: `${HUB_URL}demarches-officielles/` },
        ].map((item, i) => ({ '@type': 'ListItem', position: i + 1, ...item })) },
        crumbs(),
        faqPage(hubFaq),
      ]
    : [
        {
          '@type': 'Service', '@id': `${pennylane.url}#service`, name: pennylane.name, serviceType: 'Connecteur MCP Pennylane',
          description: 'Connecteur Pennylane pour Claude, ChatGPT et les IA compatibles MCP, en lecture et en écriture. L’IA propose, le cabinet valide.',
          provider: org, areaServed: { '@type': 'Country', name: 'France' },
          offers: { '@type': 'Offer', url: pennylane.url, availability: 'https://schema.org/InStock', eligibleCustomerType: 'https://schema.org/Business' },
        },
        crumbs({ name: 'Pennylane', item: pennylane.url }),
        faqPage(pennylane.faq),
      ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />;
}

/** Données structurées d'une page connecteur (logiciel ou démarches officielles) : Service, FAQ, fil d'Ariane. */
export function ConnectorServiceSchema({ name, path, crumb, description, serviceType, faq }: { name: string; path: string; crumb: string; description: string; serviceType: string; faq: { q: string; a: string }[] }) {
  const url = `${HUB_URL}${path}/`;
  const graph = [
    {
      '@type': 'Service', '@id': `${url}#service`, name, serviceType, description,
      provider: org, areaServed: { '@type': 'Country', name: 'France' },
      offers: { '@type': 'Offer', url, eligibleCustomerType: 'https://schema.org/Business' },
    },
    crumbs({ name: crumb, item: url }),
    faqPage(faq),
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />;
}
