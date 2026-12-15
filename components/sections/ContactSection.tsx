import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { mapsEmbed, mapsLink, site, whatsappLink, WA_MESSAGES } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactDetails() {
  const rows = [
    { icon: Phone, label: "Phone", value: site.phone.display, href: site.phone.href, external: false },
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.whatsapp.display, href: whatsappLink(WA_MESSAGES.general), external: true },
    { icon: InstagramIcon, label: "Instagram", value: site.social.instagram.handle, href: site.social.instagram.url, external: true },
    { icon: FacebookIcon, label: "Facebook", value: site.social.facebook.handle, href: site.social.facebook.url, external: true },
  ];
  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-navy p-7 text-white md:p-8">
        <p className="font-display text-xl font-bold text-white">Automatica</p>
        <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="group mt-4 flex items-start gap-3 text-white/75 hover:text-white">
          <MapPin className="mt-0.5 size-5 shrink-0 text-sky-300" aria-hidden />
          <span>
            {site.address.full}
            <span className="mt-2 flex items-center gap-1 font-display text-sm font-semibold text-sky-300 group-hover:text-white">
              Get directions <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </span>
        </a>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {rows.map(({ icon: Icon, label, value, href, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-all duration-300 hover:border-brand/40 hover:shadow-card"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ice text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-slate">{label}</span>
                <span className="block truncate font-display text-[0.9375rem] font-semibold text-navy">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-3xl border border-line bg-mist ${className}`}>
      <iframe
        title="Automatica location on Google Maps: Khokhar Chowk, G4 Block, Johar Town, Lahore"
        src={mapsEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full min-h-[320px] w-full grayscale-[0.2]"
        allowFullScreen
      />
    </div>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="section bg-mist" aria-labelledby="contact-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title={<span id="contact-title">Let&apos;s Discuss Your Requirements</span>}
          text="Call us, send a WhatsApp message or fill in the form. Sharing the opening size and a few photos helps us suggest the right options."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-5">
            <ContactDetails />
            <MapEmbed className="h-[300px]" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
