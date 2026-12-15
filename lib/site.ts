/**
 * Central business information. Everything here was supplied by Automatica.
 * Update this file if contact details change; every page reads from it.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export const site = {
  name: "Automatica",
  tagline: "Automatic Doors, Shutters & Barriers in Lahore",
  description:
    "Automatica offers automatic sliding and glass doors, roller shutters, automatic boom barriers and security shutter doors for homes, shops, offices, hospitals and factories in Lahore and across Pakistan.",
  address: {
    line: "Johar Town, Khokhar Chowk, G4 Block",
    street: "Khokhar Chowk, G4 Block, Johar Town",
    city: "Lahore",
    region: "Punjab",
    country: "Pakistan",
    countryCode: "PK",
    full: "Johar Town, Khokhar Chowk, G4 Block, Lahore, Pakistan.",
  },
  phone: {
    display: "0305 4068007",
    international: "+92 305 4068007",
    href: "tel:+923054068007",
  },
  whatsapp: {
    display: "0305 4068007",
    number: "923054068007",
  },
  social: {
    instagram: { handle: "@automatica_official", url: "https://www.instagram.com/automatica_official/" },
    facebook: { handle: "@automaticaofficial", url: "https://www.facebook.com/automaticaofficial/" },
  },
  maps: {
    query: "Khokhar Chowk, G4 Block, Johar Town, Lahore, Pakistan",
  },
} as const;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.maps.query)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.maps.query)}&z=15&output=embed`;

/** Build a wa.me link with an optional prefilled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const WA_MESSAGES = {
  general:
    "Assalam-o-Alaikum! I visited the Automatica website and would like to know more about your products and request a quotation.",
  quote: "Assalam-o-Alaikum, I would like to request a quotation for Automatica products.",
  product: (name: string) =>
    `Assalam-o-Alaikum, I am interested in ${name}. Please share details and quotation.`,
  category: (name: string) =>
    `Assalam-o-Alaikum, I am looking for ${name}. Please share the available options and a quotation.`,
} as const;

/** Exact link specified for the hero "Get a Quote" button. */
export const HERO_QUOTE_URL =
  "https://wa.me/923054068007?text=Assalam-o-Alaikum%2C%20I%20would%20like%20to%20request%20a%20quotation%20for%20Automatica%20products.";

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
