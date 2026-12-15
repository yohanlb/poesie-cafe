import type { Metadata } from "next";

export const SITE_URL = "https://poesiecoffee.com";
export const SITE_TITLE = "Poésie Coffee";
export const SOCIAL_IMAGE = `${SITE_URL}/og-image.jpg`;

const pages = {
  "/": {
    title: "Café et ateliers créatifs à Paris 11e",
    description:
      "Retrouvez Poésie Coffee au 10 passage Thiéré à Paris 11e pour un café, une exposition ou un atelier créatif autour de l’upcycling.",
  },
  "/agenda": {
    title: "Agenda des ateliers créatifs à Paris 11e",
    description:
      "Découvrez les prochains ateliers de Poésie Coffee à Paris 11e. Consultez les dates, les horaires et les tarifs pour réserver votre place.",
  },
  "/faq": {
    title: "Animer un atelier chez Poésie – FAQ",
    description:
      "Vous souhaitez animer un atelier chez Poésie Coffee ? Retrouvez les créneaux disponibles, les conditions d’accueil et les modalités de réservation.",
  },
  "/about": {
    title: "Adresse et contact",
    description:
      "Retrouvez Poésie Coffee au 10 passage Thiéré, 75011 Paris. Découvrez comment nous suivre, proposer un atelier et contacter le café.",
  },
  "/newsletter": {
    title: "Newsletter",
    description:
      "Inscrivez-vous à la newsletter de Poésie Coffee pour recevoir les actualités du café et découvrir les prochains ateliers et expositions.",
  },
};

export const pageUrls = Object.keys(pages).map((path) => SITE_URL + path);

export function pageMetadata(path: keyof typeof pages): Metadata {
  const { title, description } = pages[path];
  const url = SITE_URL + path;
  const fullTitle = `${title} | ${SITE_TITLE}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      type: "website",
      locale: "fr_FR",
      siteName: SITE_TITLE,
      images: [{ url: SOCIAL_IMAGE, width: 1200, height: 630, alt: SITE_TITLE }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}
