export type CategorySlug =
  | "automatic-doors"
  | "roller-shutters"
  | "automatic-barriers-parking-systems"
  | "security-industrial-doors";

export interface InfoItem {
  title: string;
  text: string;
}

export interface Category {
  slug: CategorySlug;
  /** Name exactly as written in the supplied product PDF. */
  name: string;
  number: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** One or two lines for cards and menus. */
  summary: string;
  intro: string[];
  /** Portrait product photo (used in cards). */
  image: string;
  /** Landscape photo for wide banners and backgrounds. */
  banner: string;
  imageAlt: string;
  applications: InfoItem[];
  benefits: InfoItem[];
  /** Details customers can share to get an accurate quotation. */
  quoteChecklist: string[];
}

export interface Product {
  slug: string;
  /** Name exactly as written in the supplied product PDF. */
  name: string;
  category: CategorySlug;
  /** Portrait, full-resolution product photo. */
  image: string;
  /** Landscape photo of the same product for wide layouts and social previews. */
  wideImage: string;
  imageAlt: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  overview: string[];
  /** General characteristics of this product type. No invented specifications. */
  highlights: string[];
  applications: string[];
  featured?: boolean;
}
