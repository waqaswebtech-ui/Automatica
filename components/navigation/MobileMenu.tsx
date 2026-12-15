"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ChevronDown, MapPin, Phone, X } from "lucide-react";
import Image from "next/image";
import { categories, categoryHref } from "@/data/categories";
import { productHref, productsByCategory } from "@/data/products";
import { navLinks } from "@/data/content";
import { cn } from "@/lib/cn";
import { site, whatsappLink, WA_MESSAGES } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [productsOpen, setProductsOpen] = useState(false);
  const [openCat, setOpenCat] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button type="button" aria-label="Close menu" onClick={onClose} className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm" />
          <m.div
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
              <Link href="/" onClick={onClose} className="relative block h-8 w-[105px]" aria-label="Automatica home">
                <Image src="/images/brand/automatica-logo-navy.png" alt="Automatica" fill sizes="110px" unoptimized className="object-contain" />
              </Link>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="grid size-11 place-items-center rounded-full border border-line text-navy"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-line">
                {navLinks.map((link) =>
                  "hasMenu" in link ? (
                    <li key={link.href} className="py-1">
                      <button
                        type="button"
                        onClick={() => setProductsOpen((v) => !v)}
                        aria-expanded={productsOpen}
                        className="flex w-full items-center justify-between py-3.5 font-display text-[17px] leading-[22px] font-semibold text-navy"
                      >
                        {link.label}
                        <ChevronDown className={cn("size-5 transition-transform duration-300", productsOpen && "rotate-180")} />
                      </button>
                      <Accordion open={productsOpen}>
                        <div className="space-y-2 pb-4">
                          <Link href="/products/" onClick={onClose} className="block rounded-xl bg-ice px-4 py-3 font-display text-sm font-semibold text-brand">
                            View all products
                          </Link>
                          {categories.map((cat) => (
                            <div key={cat.slug} className="rounded-xl border border-line">
                              <button
                                type="button"
                                onClick={() => setOpenCat((c) => (c === cat.slug ? null : cat.slug))}
                                aria-expanded={openCat === cat.slug}
                                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-display text-[0.9375rem] font-semibold text-navy"
                              >
                                <span>
                                  <span className="mr-2 text-xs text-brand">{cat.number}</span>
                                  {cat.name}
                                </span>
                                <ChevronDown className={cn("size-4 shrink-0 transition-transform duration-300", openCat === cat.slug && "rotate-180")} />
                              </button>
                              <Accordion open={openCat === cat.slug}>
                                <ul className="space-y-0.5 px-4 pb-3">
                                  <li>
                                    <Link href={categoryHref(cat.slug)} onClick={onClose} className="block py-2 text-sm font-semibold text-brand">
                                      All {cat.name}
                                    </Link>
                                  </li>
                                  {productsByCategory(cat.slug).map((p) => (
                                    <li key={p.slug}>
                                      <Link href={productHref(p)} onClick={onClose} className="block py-2 text-sm text-slate">
                                        {p.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </Accordion>
                            </div>
                          ))}
                        </div>
                      </Accordion>
                    </li>
                  ) : (
                    <li key={link.href} className="py-1">
                      <Link href={link.href} onClick={onClose} className="block py-3.5 font-display text-[17px] leading-[22px] font-semibold text-navy">
                        {link.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>

              <div className="mt-6 space-y-3 rounded-2xl bg-mist p-5 text-sm text-slate">
                <a href={site.phone.href} className="flex items-center gap-3 font-semibold text-navy">
                  <Phone className="size-4 text-brand" /> {site.phone.international}
                </a>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" /> {site.address.full}
                </p>
                <div className="flex gap-3 pt-1">
                  <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full bg-white text-navy">
                    <InstagramIcon className="size-4" />
                  </a>
                  <a href={site.social.facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid size-10 place-items-center rounded-full bg-white text-navy">
                    <FacebookIcon className="size-4" />
                  </a>
                </div>
              </div>
            </nav>

            <div className="grid grid-cols-2 gap-3 border-t border-line p-5">
              <a href={site.phone.href} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line font-display font-semibold text-navy">
                <Phone className="size-4" /> Call
              </a>
              <a
                href={whatsappLink(WA_MESSAGES.quote)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand font-display font-semibold text-white"
              >
                <WhatsAppIcon className="size-4" /> Get a Quote
              </a>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

function Accordion({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <m.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          {children}
        </m.div>
      )}
    </AnimatePresence>
  );
}
