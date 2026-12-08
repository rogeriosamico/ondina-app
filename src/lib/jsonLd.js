// Dados estruturados (schema.org) de cada página. Usado pelo app (useDocumentMeta) e pelo
// pré-render do build, para os dois saírem iguais.
// Sem imports com "@/": o script do build roda no Node puro.
// A página da praia não leva BreadcrumbList porque ela não mostra breadcrumb.
import { BEACHES_META } from "./constants.js";
import { beachAbout } from "./beachAbout.js";
import { ABOUT_URL, ABOUT_TITLE, CANONICAL_SENTENCE } from "./about.js";
import { hubHeading, hubDescription, hubCanonical } from "./hubs.js";
import { SITE_URL, HOME_DESCRIPTION, beachTitle, beachDescription, beachCanonical } from "./seo.js";

const HOME_URL = `${SITE_URL}/`;
const SITE_ID = `${HOME_URL}#website`;
const ORG_ID = `${HOME_URL}#organization`;
const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes.filter(Boolean) });

export function homeJsonLd() {
  return graph(
    { "@type": "WebSite", "@id": SITE_ID, name: "Ondina", url: HOME_URL, inLanguage: "pt-BR", publisher: { "@id": ORG_ID } },
    { "@type": "Organization", "@id": ORG_ID, name: "Ondina", url: HOME_URL, logo: `${SITE_URL}/icons/icon-512.png` },
    {
      "@type": "WebApplication", name: "Ondina", url: HOME_URL, description: HOME_DESCRIPTION,
      applicationCategory: "WeatherApplication", operatingSystem: "Web, Android, iOS", inLanguage: "pt-BR",
      offers: { "@type": "Offer", price: 0, priceCurrency: "BRL" },
    },
  );
}

export function aboutJsonLd() {
  return graph({
    "@type": "AboutPage", "@id": ABOUT_URL, url: ABOUT_URL, name: ABOUT_TITLE, description: CANONICAL_SENTENCE,
    inLanguage: "pt-BR", isPartOf: { "@id": SITE_ID }, about: { "@id": ORG_ID },
  });
}

// `modified` (data do build) só vai no HTML estático; `todayCond` é o veredito de hoje.
export function beachJsonLd(name, { todayCond, modified } = {}) {
  const meta = BEACHES_META[name];
  const url = beachCanonical(name);
  const faq = beachAbout(name, todayCond)?.faq;
  return graph(
    {
      "@type": "WebPage", "@id": url, url, name: beachTitle(name), description: beachDescription(name),
      inLanguage: "pt-BR", isPartOf: { "@id": SITE_ID }, about: { "@id": `${url}#beach` },
      ...(modified && { dateModified: modified }),
    },
    {
      "@type": "Beach", "@id": `${url}#beach`, name,
      geo: { "@type": "GeoCoordinates", latitude: meta.lat, longitude: meta.lng },
      address: {
        "@type": "PostalAddress", addressLocality: meta.city,
        addressRegion: meta.state, addressCountry: meta.country === "Brasil" ? "BR" : meta.country,
      },
    },
    faq && {
      "@type": "FAQPage",
      mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  );
}

export function hubJsonLd(hub) {
  const url = hubCanonical(hub);
  // Mesma trilha que a HubPage mostra.
  const trail = [
    { name: "Brasil", item: HOME_URL },
    ...(hub.parent ? [{ name: hub.parent.name, item: hubCanonical(hub.parent) }] : []),
    { name: hub.name, item: url },
  ];
  return graph(
    {
      "@type": "CollectionPage", "@id": url, url, name: hubHeading(hub), description: hubDescription(hub),
      inLanguage: "pt-BR", isPartOf: { "@id": SITE_ID },
      mainEntity: {
        "@type": "ItemList", numberOfItems: hub.beaches.length,
        itemListElement: hub.beaches.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b, url: beachCanonical(b) })),
      },
    },
    { "@type": "BreadcrumbList", itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, ...t })) },
  );
}

// Texto do <script type="application/ld+json">; o escape impede fechar a tag por dentro.
export const serializeJsonLd = (data) => JSON.stringify(data).replace(/</g, "\\u003c");
