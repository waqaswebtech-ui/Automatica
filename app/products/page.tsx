import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { categories, categoryHref } from "@/data/categories";
import { productHref, productsByCategory } from "@/data/products";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Products | Automatic Doors, Shutters & Barriers | Automatica",
  description:
    "Browse Automatica's full range: automatic doors, roller shutters, automatic barriers and parking systems, and security and industrial shutter doors for Lahore and Pakistan.",
  alternates: { canonical: "/products/" },
  openGraph: { url: "/products/" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our products"
        title="Automatic Doors, Shutters & Barriers"
        text="Four product families, 25 products. Choose a category to see the options, or message us on WhatsApp if you are not sure where to start."
        crumbs={[{ label: "Products", href: "/products/" }]}
        image="/images/products-wide/automatic-glass-doors.jpg"
      />

      <section className="section">
        <div className="container-x space-y-24 md:space-y-32">
          {categories.map((cat, idx) => {
            const items = productsByCategory(cat.slug);
            const flip = idx % 2 === 1;
            return (
              <article key={cat.slug} className="grid gap-10 lg:grid-cols-12 lg:gap-14" aria-labelledby={`cat-${cat.slug}`}>
                <Reveal className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
                  <Link href={categoryHref(cat.slug)} className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-mist">
                    <Image
                      src={cat.banner}
                      alt={cat.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      quality={90}
                      className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
                    />
                    <span className="absolute top-5 left-5 rounded-full bg-white px-3.5 py-1.5 font-display text-xs font-bold text-navy">
                      {cat.number}
                    </span>
                  </Link>
                </Reveal>
                <Reveal delay={0.1} className={`flex flex-col justify-center lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
                  <p className="eyebrow mb-4">{items.length} products</p>
                  <h2 id={`cat-${cat.slug}`} className="h-section">
                    {cat.name}
                  </h2>
                  <p className="lead mt-5">{cat.summary}</p>
                  <ul className="mt-8 grid gap-x-6 sm:grid-cols-2">
                    {items.map((p) => (
                      <li key={p.slug} className="border-b border-line">
                        <Link href={productHref(p)} className="group flex items-center justify-between gap-3 py-3.5 text-[0.9375rem] font-medium text-ink hover:text-brand">
                          {p.name}
                          <ArrowUpRight className="size-4 shrink-0 text-slate/50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={categoryHref(cat.slug)} className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-brand hover:gap-3 transition-all">
                    Explore {cat.name}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
