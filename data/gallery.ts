import { categoryMap } from "./categories";
import { productHref, products } from "./products";

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  category: string;
  href: string;
  /** Visual rhythm for the masonry layout. */
  shape: "wide" | "tall" | "square";
}

const shapes: GalleryItem["shape"][] = ["tall", "wide", "square", "wide", "tall", "square", "wide"];

/**
 * Gallery items are built from the supplied product photographs.
 * Captions name the product type only. No project, client or location claims are made.
 */
export const gallery: GalleryItem[] = products.map((p, i) => ({
  src: p.image,
  alt: p.imageAlt,
  caption: p.name,
  category: categoryMap[p.category].name,
  href: productHref(p),
  shape: shapes[i % shapes.length],
}));

export const homeGallery = [
  "automatic-glass-doors",
  "grill-shutters",
  "car-parking-barriers",
  "industrial-shutter-doors",
  "sensor-doors",
  "polycarbonate-shutters",
  "remote-control-barriers",
  "commercial-shutter-doors",
].map((slug) => gallery.find((g) => g.src.endsWith(`/${slug}.jpg`))!);
