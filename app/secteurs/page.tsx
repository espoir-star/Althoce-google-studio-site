import type { Metadata } from "next";
import Footer from "@/components/Footer";
import SectorsHub from "@/components/sectors/SectorsHub";
import { sectorDirectory } from "@/lib/sectors-content";
const title = "IA par secteur : finance, santé, hôtellerie et entreprises";
const description =
  "Finance, droit, santé, hôtellerie, retail et luxe : découvrez les formations et agents IA sur mesure d’Althoce, adaptés aux enjeux de chaque secteur.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://althoce.com/secteurs/" },
  openGraph: {
    title,
    description,
    url: "https://althoce.com/secteurs/",
    images: [{ url: "/images/sectors/finance-formation.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/sectors/finance-formation.webp"],
  },
};
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: title,
            itemListElement: sectorDirectory.map((d, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: d.name,
              url: `https://althoce.com/secteurs/${d.slug}/`,
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <SectorsHub />
      <Footer showCta={false} />
    </>
  );
}
