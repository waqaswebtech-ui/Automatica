import type { Metadata } from "next";
import { HeroVideo } from "@/components/hero/HeroVideo";
import { IntroSection } from "@/components/sections/IntroSection";
import { CategoryShowcase } from "@/components/sections/CategoryShowcase";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Industries } from "@/components/sections/Industries";
import { GallerySection } from "@/components/sections/GallerySection";
import { CtaBand } from "@/components/sections/CtaBand";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Automatic Doors & Shutters in Lahore, Pakistan | Automatica",
  description:
    "Automatica offers automatic sliding and glass doors, roller shutters, automatic boom barriers and security shutter doors in Lahore and across Pakistan. Request a quotation on WhatsApp.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroVideo />
      <IntroSection />
      <CategoryShowcase />
      <FeaturedProducts />
      <WhyChoose />
      <Industries />
      <GallerySection />
      <CtaBand />
      <ContactSection />
    </>
  );
}
