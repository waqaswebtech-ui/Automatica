import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ContactDetails, MapEmbed } from "@/components/sections/ContactSection";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { site, whatsappLink, WA_MESSAGES } from "@/lib/site";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Automatica | Call or WhatsApp 0305 4068007, Lahore",
  description:
    "Contact Automatica in Johar Town, Lahore for automatic doors, roller shutters, barriers and security shutters. Call or WhatsApp 0305 4068007 or send an inquiry.",
  alternates: { canonical: "/contact/" },
  openGraph: { url: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's Discuss Your Requirements"
        text="Call, WhatsApp or send the form below. Sharing your opening size, location and a few photos helps us suggest suitable options."
        crumbs={[{ label: "Contact Us", href: "/contact/" }]}
        image="/images/products-wide/automatic-sliding-doors.jpg"
        compact
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={whatsappLink(WA_MESSAGES.general)} variant="whatsapp" size="lg">
            <WhatsAppIcon className="size-5" /> WhatsApp us
          </ButtonLink>
          <ButtonLink href={site.phone.href} variant="ghost-light" size="lg">
            <Phone className="size-4" aria-hidden /> {site.phone.display}
          </ButtonLink>
        </div>
      </PageHero>

      <section className="section bg-mist">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <ContactDetails />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <h2 className="sr-only">Inquiry form</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="pb-20 md:pb-28 bg-mist">
        <div className="container-x">
          <h2 className="sr-only">Our location</h2>
          <MapEmbed className="h-[420px]" />
        </div>
      </section>
    </>
  );
}
