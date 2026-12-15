"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, ChevronDown, MapPin, Menu, Phone } from "lucide-react";
import { categories, categoryHref } from "@/data/categories";
import { productHref, productsByCategory } from "@/data/products";
import { navLinks } from "@/data/content";
import { cn } from "@/lib/cn";
import { mapsLink, site, whatsappLink, WA_MESSAGES } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { buttonClasses } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMega = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);
  const scheduleClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  }, []);

  const solid = scrolled || megaOpen;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ease-out-expo",
          solid ? "bg-white/95 shadow-header backdrop-blur-xl" : "bg-transparent",
        )}
        onMouseLeave={scheduleClose}
      >
        {/* Utility bar */}
        <div
          className={cn(
            "hidden overflow-hidden border-b transition-[max-height,opacity,border-color] duration-500 ease-out-expo lg:block",
            scrolled ? "max-h-0 border-transparent opacity-0" : "max-h-11 opacity-100",
            solid ? "border-line" : "border-white/10",
          )}
        >
          <div
            className={cn(
              "container-x flex h-10 items-center justify-between text-[0.8125rem] transition-colors",
              solid ? "text-slate" : "text-white/70",
            )}
          >
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-brand">
              <MapPin className="size-3.5" aria-hidden />
              {site.address.full}
            </a>
            <div className="flex items-center gap-6">
              <a href={site.phone.href} className="flex items-center gap-2 hover:text-brand">
                <Phone className="size-3.5" aria-hidden />
                {site.phone.international}
              </a>
              <span className={cn("h-4 w-px", solid ? "bg-line" : "bg-white/15")} aria-hidden />
              <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Automatica on Instagram" className="hover:text-brand">
                <InstagramIcon className="size-4" />
              </a>
              <a href={site.social.facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Automatica on Facebook" className="hover:text-brand">
                <FacebookIcon className="size-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div className="container-x relative flex h-[72px] items-center justify-between gap-6 lg:h-20">
          {/* Mobile / tablet: menu on the left, logo centred, small quote button on the right */}
          <a
            href={whatsappLink(WA_MESSAGES.quote)}
            target="_blank"
            rel="noopener noreferrer"
            className="order-last inline-flex h-8 items-center rounded-full bg-brand px-3 font-display text-[12px] leading-none font-bold whitespace-nowrap sm:h-9 sm:px-3.5 sm:text-[13px] text-white shadow-[0_6px_16px_-6px_rgba(22,135,217,0.7)] transition-colors hover:bg-navy lg:hidden"
          >
            Get a Quote
          </a>
          <Link
            href="/"
            aria-label="Automatica home"
            className="absolute top-1/2 left-1/2 block h-[26px] w-[84px] shrink-0 min-[360px]:h-8 min-[360px]:w-[104px] sm:h-9 sm:w-[118px] -translate-x-1/2 -translate-y-1/2 lg:static lg:h-11 lg:w-[144px] lg:translate-x-0 lg:translate-y-0"
          >
            <Image
              src="/images/brand/logo-white.png"
              alt="Automatica"
              fill
              sizes="150px"
              preload
              unoptimized
              className={cn("object-contain transition-opacity duration-300", solid ? "opacity-0" : "opacity-100")}
            />
            <Image
              src="/images/brand/logo-navy.png"
              alt=""
              fill
              sizes="150px"
              unoptimized
              className={cn("object-contain transition-opacity duration-300", solid ? "opacity-100" : "opacity-0")}
            />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) =>
                "hasMenu" in link ? (
                  <li key={link.href} className="relative" onMouseEnter={openMega}>
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        onFocus={openMega}
                        className={cn(navItemCls(solid, isActive(link.href)), "pr-1")}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Show product categories"
                        aria-expanded={megaOpen}
                        aria-controls="mega-menu"
                        onClick={() => setMegaOpen((v) => !v)}
                        className={cn(
                          "grid size-7 place-items-center rounded-full transition-colors",
                          solid ? "text-navy/70 hover:text-brand" : "text-white/80 hover:text-white",
                        )}
                      >
                        <ChevronDown className={cn("size-4 transition-transform duration-300", megaOpen && "rotate-180")} />
                      </button>
                    </div>
                  </li>
                ) : (
                  <li key={link.href} onMouseEnter={scheduleClose}>
                    <Link href={link.href} className={navItemCls(solid, isActive(link.href))} aria-current={isActive(link.href) ? "page" : undefined}>
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3 max-lg:order-first">
            <a
              href={site.phone.href}
              className={cn(
                "hidden items-center gap-2.5 font-display text-sm font-semibold transition-colors xl:flex",
                solid ? "text-navy hover:text-brand" : "text-white hover:text-sky-200",
              )}
            >
              <span className={cn("grid size-9 place-items-center rounded-full border", solid ? "border-line" : "border-white/25")}>
                <Phone className="size-4" aria-hidden />
              </span>
              {site.phone.display}
            </a>
            <a
              href={whatsappLink(WA_MESSAGES.quote)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("primary", "sm", "max-lg:hidden h-11 px-5")}
            >
              Get a Quote
              <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className={cn(
                "grid size-11 place-items-center rounded-full border transition-colors lg:hidden",
                solid ? "border-line text-navy" : "border-white/30 text-white",
              )}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {megaOpen && (
            <m.div
              id="mega-menu"
              key="mega"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.18 } }}
              transition={{ duration: 0.35 }}
              onMouseEnter={openMega}
              onMouseLeave={scheduleClose}
              className="absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-lift lg:block"
            >
              <div className="container-x grid grid-cols-4 gap-8 py-9">
                {categories.map((cat, i) => (
                  <m.div
                    key={cat.slug}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.4 }}
                  >
                    <Link href={categoryHref(cat.slug)} className="group block">
                      <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-mist">
                        <Image
                          src={cat.banner}
                          alt=""
                          fill
                          sizes="(min-width: 1280px) 300px, 25vw"
                          quality={90}
                          className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 font-display text-[0.6875rem] font-bold text-navy backdrop-blur">
                          {cat.number}
                        </span>
                      </div>
                      <p className="mt-4 flex items-center justify-between gap-2 font-display text-[0.9375rem] font-bold text-navy transition-colors group-hover:text-brand">
                        {cat.name}
                        <ArrowRight className="size-4 shrink-0 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                      </p>
                    </Link>
                    <ul className="mt-3 space-y-0.5 border-t border-line pt-3">
                      {productsByCategory(cat.slug).map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={productHref(p)}
                            className="block rounded-md py-1 text-[0.8125rem] text-slate transition-colors hover:text-brand"
                          >
                            {p.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </m.div>
                ))}
              </div>
              <div className="border-t border-line bg-mist">
                <div className="container-x flex items-center justify-between gap-6 py-4">
                  <p className="text-sm text-slate">
                    Not sure which product fits your opening? Send us a photo and the size on WhatsApp.
                  </p>
                  <div className="flex items-center gap-5">
                    <Link href="/products/" className="font-display text-sm font-semibold text-navy hover:text-brand">
                      View all products
                    </Link>
                    <a
                      href={whatsappLink(WA_MESSAGES.general)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-display text-sm font-semibold text-whatsapp hover:underline"
                    >
                      <WhatsAppIcon className="size-4" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function navItemCls(solid: boolean, active: boolean) {
  return cn(
    "relative inline-flex h-10 items-center rounded-full px-3.5 font-display text-[16px] leading-[22px] font-semibold transition-colors xl:px-4",
    "after:absolute after:inset-x-4 after:bottom-1 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100",
    active && "after:scale-x-100",
    solid ? "text-navy hover:text-brand" : "text-white hover:text-white",
  );
}
