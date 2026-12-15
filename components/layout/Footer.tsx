import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { categories, categoryHref } from "@/data/categories";
import { productHref, productsByCategory } from "@/data/products";
import { mapsLink, site, whatsappLink, WA_MESSAGES } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "All Products", href: "/products/" },
  { label: "Gallery", href: "/projects/" },
  { label: "Contact Us", href: "/contact/" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="container-x relative">
        <div className="grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Automatica home" className="relative block h-10 w-[131px]">
              <Image src="/images/brand/automatica-logo-white.png" alt="Automatica" fill sizes="140px" unoptimized className="object-contain" />
            </Link>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed">
              Automatic doors, roller shutters, automatic barriers and security shutter doors for homes, businesses and
              industrial sites. Based in Johar Town, Lahore.
            </p>
            <div className="mt-7 flex gap-3">
              <SocialLink href={site.social.instagram.url} label="Automatica on Instagram">
                <InstagramIcon className="size-[18px]" />
              </SocialLink>
              <SocialLink href={site.social.facebook.url} label="Automatica on Facebook">
                <FacebookIcon className="size-[18px]" />
              </SocialLink>
              <SocialLink href={whatsappLink(WA_MESSAGES.general)} label="Chat with Automatica on WhatsApp">
                <WhatsAppIcon className="size-[18px]" />
              </SocialLink>
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterTitle>Quick Links</FooterTitle>
            <ul className="space-y-3 text-[0.9375rem]">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-3 lg:row-span-1">
            <FooterTitle>Products</FooterTitle>
            <ul className="space-y-4 text-[0.9375rem]">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={categoryHref(c.slug)} className="font-medium text-white/90 transition-colors hover:text-white">
                    {c.name}
                  </Link>
                  <p className="mt-1 text-[0.8125rem] leading-relaxed text-white/50">
                    {productsByCategory(c.slug)
                      .slice(0, 3)
                      .map((p, i, arr) => (
                        <span key={p.slug}>
                          <Link href={productHref(p)} className="hover:text-white">
                            {p.name}
                          </Link>
                          {i < arr.length - 1 ? " · " : ""}
                        </span>
                      ))}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <FooterTitle>Contact</FooterTitle>
            <ul className="space-y-4 text-[0.9375rem]">
              <li>
                <a href={site.phone.href} className="group flex items-start gap-3 hover:text-white">
                  <Phone className="mt-0.5 size-4 shrink-0 text-sky-300" aria-hidden />
                  <span>
                    <span className="block text-xs text-white/45">Phone</span>
                    {site.phone.display}
                  </span>
                </a>
              </li>
              <li>
                <a href={whatsappLink(WA_MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-white">
                  <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-sky-300" />
                  <span>
                    <span className="block text-xs text-white/45">WhatsApp</span>
                    {site.whatsapp.display}
                  </span>
                </a>
              </li>
              <li>
                <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-white">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-sky-300" aria-hidden />
                  <span>
                    <span className="block text-xs text-white/45">Location</span>
                    {site.address.full}
                    <ArrowUpRight className="ml-1 inline size-3.5" aria-hidden />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-[0.8125rem] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Automatica. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy/" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms/" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-5 font-display text-[0.9375rem] font-black tracking-normal text-white">{children}</h2>;
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white"
    >
      {children}
    </a>
  );
}
