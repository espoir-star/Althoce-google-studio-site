import { withBotId } from 'botid/next/config';
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // ───────────────────────────────────────────────────────────────
  // Trailing slash : true
  // Tous les canoniques déclarés dans les `metadata.alternates.canonical`
  // portent un / final (ex. /services/chatbot-ia/). Sans ce flag, Next.js
  // sert /services/chatbot-ia (sans /) et redirige /services/chatbot-ia/
  // → /services/chatbot-ia avec un 308. Conséquence : l'URL canonique
  // elle-même redirige, ce que Google interprète comme une erreur de
  // redirection et bloque l'indexation (erreur "Erreur liée à des
  // redirections" dans Search Console, +52 pages bloquées en
  // "Détectée, non indexée"). Avec trailingSlash: true, la version avec /
  // est servie en 200, la version sans / est 308 redirigée vers la version
  // avec /. Alignement parfait avec les canoniques.
  // ───────────────────────────────────────────────────────────────
  trailingSlash: true,
  poweredByHeader: false,
  // Le sitemap rescannant les routes lors de sa revalidation, conserver ces
  // fichiers dans la fonction Vercel plutôt que dépendre du dossier de build.
  outputFileTracingIncludes: {
    // Les articles (content/blog) aussi : sans eux, chaque revalidation horaire du sitemap
    // échouait (ENOENT), le cache restait périmé et les robots recevaient parfois une 500
    // (Google le 23/11/2026, Bing le 30/11/2026).
    "/sitemap.xml": ["./app/**/page.tsx", "./content/blog/**/*.md"],
    // Polices du PDF du test de maturité IA, lues sur disque au moment du rendu.
    "/api/maturite-lead": ["./lib/maturite/fonts/*.ttf"],
    "/api/maturite-pdf-apercu": ["./lib/maturite/fonts/*.ttf"],
  },
  // Rendu PDF côté serveur : chargé tel quel par Node plutôt que regroupé par le bundler.
  serverExternalPackages: ["@react-pdf/renderer"],
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'Content-Security-Policy', value: "object-src 'none'; base-uri 'self'; frame-ancestors 'none'" },
      { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
    ] }];
  },

  async redirects() {
    return [
      // ─────────────────────────────────────────────────────────────
      // Canonical host : www.althoce.com → althoce.com (308 permanent)
      // Aligne le host avec le canonical déclaré dans metadataBase et
      // résout l'erreur Search Console "Autre page avec balise
      // canonique correcte" qui marque les URLs www comme non
      // indexées. Le canonical du site est non-www, partout.
      // ─────────────────────────────────────────────────────────────
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.althoce.com',
          },
        ],
        destination: 'https://althoce.com/:path*',
        permanent: true,
      },
      // ─────────────────────────────────────────────────────────────
      // Renommages de routes internes
      // ─────────────────────────────────────────────────────────────
      // Connecteurs : la racine /connecteurs/ devient /connecteur-mcp/ (30/11/2026), pour porter « MCP » dans l'adresse.
      { source: '/connecteurs', destination: '/connecteur-mcp/', permanent: true },
      { source: '/connecteurs/:path+', destination: '/connecteur-mcp/:path+/', permanent: true },
      {
        source: '/agent-ia/ops',
        destination: '/agent-ia/operations',
        permanent: true,
      },
      {
        source: '/agent-ia/ops/:path*',
        destination: '/agent-ia/operations/:path*',
        permanent: true,
      },
      {
        source: '/agent-ia/secteurs',
        destination: '/agent-ia/achats',
        permanent: true,
      },
      {
        source: '/agent-ia/secteurs/:path*',
        destination: '/agent-ia/achats/:path*',
        permanent: true,
      },

      // ─────────────────────────────────────────────────────────────
      // Redirections 404 → cibles canoniques (audit Ahrefs juin 2026)
      // ─────────────────────────────────────────────────────────────

      { source: '/conseil', destination: '/services/audit-ia/', permanent: true },
      { source: '/conseil/:path*', destination: '/services/audit-ia/', permanent: true },

      { source: '/automatisation', destination: '/services/automatisation-ia/', permanent: true },
      { source: '/automatisation/:path*', destination: '/services/automatisation-ia/', permanent: true },

      { source: '/agent-ia/comptabilite', destination: '/agent-ia/finance/', permanent: true },
      { source: '/agent-ia/comptabilite/:path*', destination: '/agent-ia/finance/', permanent: true },

      { source: '/agence-ia-brest', destination: '/agences/', permanent: true },

      { source: '/solutions/pme', destination: '/', permanent: true },
      { source: '/solutions/eti', destination: '/', permanent: true },
      { source: '/solutions/:path*', destination: '/', permanent: true },

      { source: '/cas-clients/negoce-vins-bordelais', destination: '/cas-clients/negoce-vins-bordelais-agent-ia-sdr/', permanent: true },
    ];
  },
}

export default withBotId(nextConfig)
