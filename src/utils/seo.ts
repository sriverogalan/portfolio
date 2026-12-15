import { getSite } from "../data/site";
import { getSocialLinks } from "../data/links";
import { getExperience } from "../data/experience";

/** Build an absolute URL from a site-relative path. */
export function absoluteUrl(path: string, lang: string = "en"): string {
  const site = getSite(lang);
  return new URL(path, site.url).toString();
}

/**
 * JSON-LD graph: the WebSite (Google uses its name as the site name in results)
 * and the Person behind it.
 */
export function structuredData(lang: string = "en") {
  const site = getSite(lang);
  const home = absoluteUrl("/", lang);
  const person = `${home}#person`;
  const employer = getExperience(lang).find((job) => /Present/.test(job.period))?.company;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        url: home,
        name: site.shortName,
        alternateName: new URL(home).hostname,
        inLanguage: lang,
        publisher: { "@id": person },
      },
      {
        "@type": "Person",
        "@id": person,
        name: site.name,
        alternateName: site.shortName,
        jobTitle: site.role,
        description: site.description,
        url: home,
        image: absoluteUrl("/assets/sergi@2x.jpg", lang),
        email: `mailto:${site.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mallorca",
          addressCountry: "ES",
        },
        worksFor: employer && { "@type": "Organization", name: employer },
        knowsAbout: [
          "Java",
          "Spring Boot",
          "Domain-Driven Design",
          "Hexagonal architecture",
          "Oracle",
          "PL/SQL",
          "PostgreSQL",
          "Vue",
        ],
        sameAs: getSocialLinks(lang)
          .filter((link) => link.external)
          .map((link) => link.url),
      },
    ],
  };
}
