import type { Metadata } from "next";
import { gallery } from "@/data/gallery";
import { PageHero } from "@/components/ui/PageHero";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Gallery | Automatic Doors, Shutters & Barriers | Automatica",
  description:
    "Photo gallery of Automatica's automatic doors, roller shutters, parking barriers and security shutter doors. Browse by category and request a quotation.",
  alternates: { canonical: "/projects/" },
  openGraph: { url: "/projects/" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Products in Their Setting"
        text="Browse our automatic doors, roller shutters, barriers and security doors. Filter by category and open any image for a closer look."
        crumbs={[{ label: "Gallery", href: "/projects/" }]}
        image="/images/products-wide/polycarbonate-shutters.jpg"
        compact
      />
      <section className="section">
        <div className="container-x">
          <h2 className="sr-only">Product photographs</h2>
          <GalleryGrid items={gallery} filters />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
