import { ArrowRight } from "lucide-react";
import { homeGallery } from "@/data/gallery";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "./GalleryGrid";

export function GallerySection() {
  return (
    <section className="section bg-mist" aria-labelledby="gallery-title">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Gallery"
            title={<span id="gallery-title">Products in Their Setting</span>}
            text="A visual look at our automatic doors, shutters and barriers in typical commercial and residential settings. Tap any image to view it larger."
          />
          <Reveal delay={0.1} className="shrink-0">
            <ButtonLink href="/projects/" variant="outline">
              Open full gallery
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </Reveal>
        </div>
        <GalleryGrid items={homeGallery} />
      </div>
    </section>
  );
}
