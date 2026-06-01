import { site } from "@/lib/site";

/**
 * Structured data (schema.org JSON-LD).
 *
 * Tells Google/Bing explicitly that this site represents a real person
 * (you), ties your social profiles together via `sameAs`, and describes
 * the site itself. This is the single highest-value SEO add for a
 * personal portfolio — it powers knowledge-panel signals and helps search
 * engines attribute your work and writing to you.
 *
 * Reads everything from lib/site.ts, so it stays correct automatically.
 * Render it once, inside <head> in app/layout.tsx (see notes below).
 */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        alternateName: site.shortName,
        url: site.url,
        jobTitle: site.role,
        description: site.description,
        email: `mailto:${site.email}`,
        // Filters out any social link you've left blank in site.ts.
        sameAs: Object.values(site.socials).filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en-CA",
        publisher: { "@id": `${site.url}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
