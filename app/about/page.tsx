import type { Metadata } from "next";
import Image from "next/image";
import { MessageSquareText, Ruler, FileText, MapPin } from "lucide-react";
import { categories } from "@/data/categories";
import { PageHero } from "@/components/ui/PageHero";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryCard } from "@/components/products/CategoryCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { MapEmbed } from "@/components/sections/ContactSection";
import { ButtonLink } from "@/components/ui/Button";
import { mapsLink, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Automatica | Automatic Doors & Shutters, Johar Town Lahore",
  description:
    "Automatica is a Lahore-based business in Johar Town offering automatic doors, roller shutters, automatic barriers and security shutter doors for customers across Pakistan.",
  alternates: { canonical: "/about/" },
  openGraph: { url: "/about/" },
};

const steps = [
  {
    icon: MessageSquareText,
    title: "Share your requirement",
    text: "Call or WhatsApp us with the type of building, the opening you are working on and what you want the door, shutter or barrier to do.",
  },
  {
    icon: Ruler,
    title: "Send sizes and photos",
    text: "The opening size, a few photos and the site location help us understand what will fit and what will work in daily use.",
  },
  {
    icon: FileText,
    title: "Review your options",
    text: "We suggest suitable products from our range and share a quotation, so you can compare and decide with clear information.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Entrances that work better, every day"
        text="Automatica offers automatic doors, roller shutters, automatic barriers and security shutter doors from Johar Town, Lahore."
        crumbs={[{ label: "About Us", href: "/about/" }]}
        image="/images/products-wide/sensor-doors.jpg"
      />

      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow mb-4">Who we are</p>
              <h2 className="h-section">Access and security products for Lahore and Pakistan</h2>
            </Reveal>
            <Reveal delay={0.08} className="prose-body mt-6 text-[1.0625rem]">
              <p>
                Automatica works with property owners, businesses, builders and designers who need entrances that are
                easier to use and safer to close. Our range covers four areas: automatic doors, roller shutters,
                automatic barriers and parking systems, and security and industrial shutter doors.
              </p>
              <p>
                An entrance is rarely just a door. A shopping mall needs smooth foot traffic during the day and a secure
                store front at night. A hospital needs touch-free entry and an organised car park. A factory needs wide
                openings that close securely. We look at how a space is actually used and help you choose products that
                fit.
              </p>
              <p>
                We are based at {site.address.full.replace(/\.$/, "")}. You can reach us on phone or WhatsApp at{" "}
                {site.phone.display}.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <ImageReveal className="relative row-span-2 aspect-[3/4.2] overflow-hidden rounded-3xl bg-mist">
              <Image src="/images/products/automatic-glass-doors.jpg" alt="Automatic glass doors at a commercial entrance" fill sizes="(min-width:1024px) 25vw, 50vw" quality={90} className="object-cover" />
            </ImageReveal>
            <ImageReveal delay={0.1} className="relative aspect-square overflow-hidden rounded-3xl bg-mist">
              <Image src="/images/products/remote-control-barriers.png" alt="Remote control barrier at a gate" fill sizes="(min-width:1024px) 25vw, 50vw" quality={90} className="object-cover" />
            </ImageReveal>
            <ImageReveal delay={0.2} className="relative aspect-square overflow-hidden rounded-3xl bg-mist">
              <Image src="/images/products/polycarbonate-shutters.jpg" alt="Polycarbonate shutter on a store front" fill sizes="(min-width:1024px) 25vw, 50vw" quality={90} className="object-cover" />
            </ImageReveal>
          </div>
        </div>
      </section>

      <section className="section bg-navy-950 text-white relative overflow-hidden">
        <div className="grid-lines absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden />
        <div className="container-x relative">
          <SectionHeading tone="light" align="center" eyebrow="How we work" title="From first message to quotation" text="A simple process that starts with a conversation about your site." />
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                <span className="absolute top-8 right-8 font-display text-5xl font-extrabold text-white/[0.06]">{String(i + 1).padStart(2, "0")}</span>
                <span className="grid size-12 place-items-center rounded-2xl bg-brand text-white">
                  <s.icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-6 text-xl font-black text-white">{s.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/65">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="What we offer" title="Four product families" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.06}>
                <CategoryCard category={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist pt-0 md:pt-0">
        <div className="container-x grid gap-8 pt-20 md:pt-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-4">Visit us</p>
            <h2 className="h-section">Find us in Johar Town</h2>
            <p className="lead mt-5 flex items-start gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
              {site.address.full}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={mapsLink} variant="secondary">Get directions</ButtonLink>
              <ButtonLink href="/contact/" variant="outline">Contact us</ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <MapEmbed className="h-[380px]" />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
