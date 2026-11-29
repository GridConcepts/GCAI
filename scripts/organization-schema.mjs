// Schema.org markup describing the business itself. Injected into the
// homepage <head> by scripts/prerender.mjs. Every fact here must match what
// the site shows visitors (contact section, footer, llms.txt) - update all of
// them together if the address, phone or services change.
const SITE = "https://gridconcepts.com.au";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#organization`,
      name: "Grid Concepts",
      url: `${SITE}/`,
      logo: { "@type": "ImageObject", url: `${SITE}/logo.png`, width: 600, height: 600 },
      image: `${SITE}/logo.png`,
      description:
        "Grid Concepts is a Melbourne-based data, systems and AI consultancy for Australian small and medium businesses. The team fixes data foundations, systems integration and marketing measurement first, then helps businesses adopt AI, performance marketing and AI-search visibility.",
      foundingDate: "2010",
      numberOfEmployees: { "@type": "QuantitativeValue", value: 8 },
      telephone: "1300 976 425",
      email: "hello@gridconcepts.com.au",
      sameAs: ["https://www.linkedin.com/company/grid-concepts"],
      hasMap: "https://maps.google.com/maps?cid=18385296537791835311",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Level 2, 1341 Dandenong Rd",
        addressLocality: "Chadstone",
        addressRegion: "VIC",
        postalCode: "3148",
        addressCountry: "AU",
      },
      areaServed: [
        { "@type": "City", name: "Melbourne" },
        { "@type": "State", name: "Victoria" },
        { "@type": "Country", name: "Australia" },
      ],
      knowsAbout: [
        "AI readiness",
        "Data quality audits",
        "CRM cleanup",
        "Systems integration",
        "Data governance",
        "Reporting and dashboards",
        "SEO and content strategy",
        "Performance marketing",
        "AI search visibility",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Grid Concepts services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Data & Technology",
              description:
                "AI-readiness data audits, CRM cleanup, systems integration, data governance frameworks, reporting and dashboard infrastructure.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Digital Strategy & Growth",
              description:
                "SEO and content strategy, performance marketing, AI-era search optimisation and lead generation systems.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI Visibility",
              description:
                "AI citation tracking across ChatGPT, Perplexity and Google AI Overviews, structured data and schema markup, and authority building.",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "Grid Concepts",
      inLanguage: "en-AU",
      publisher: { "@id": `${SITE}/#organization` },
    },
  ],
};
