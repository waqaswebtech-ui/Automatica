import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ClipboardList, MapPin, Phone } from "lucide-react";
import { categoryHref, getCategory } from "@/data/categories";
import { getProduct, productHref, products, productsByCategory, relatedAcross } from "@/data/products";
import { absoluteUrl, site, whatsappLink, WA_MESSAGES } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ category: p.category, product: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[category]/[product]">): Promise<Metadata> {
  const { category, product } = await params;
  const p = getProduct(category, product);
  if (!p) return {};
  const url = productHref(p);
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: url },
    openGraph: { url, title: p.metaTitle, description: p.metaDescription, images: [{ url: p.wideImage, width: 1600, height: 900, alt: p.imageAlt }] },
    twitter: { title: p.metaTitle, description: p.metaDescription, images: [p.wideImage] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[category]/[product]">) {
  const { category, product } = await params;
  const p = getProduct(category, product);
  const cat = getCategory(category);
  if (!p || !cat) notFound();

  const siblings = productsByCategory(cat.slug).filter((x) => x.slug !== p.slug);
  const related = relatedAcross(p, 3);
  const quote = whatsappLink(WA_MESSAGES.product(p.name));

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.metaDescription,
    image: absoluteUrl(p.image),
    category: cat.name,
    url: absoluteUrl(productHref(p)),
    brand: { "@type": "Brand", name: site.name },
  };

  return (
    <>
      <JsonLd data={productSchema} />

      {/* Product hero */}
      <section className="relative overflow-hidden bg-navy-950 pt-32 pb-16 text-white md:pt-44 md:pb-24">
        <div className="grid-lines absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="container-x relative">
          <Reveal y={12}>
            <Breadcrumbs
              items={[
                { label: "Products", href: "/products/" },
                { label: cat.name, href: categoryHref(cat.slug) },
                { label: p.name, href: productHref(p) },
              ]}
            />
          </Reveal>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7 lg:pr-6">
              <Reveal delay={0.05}>
                <Link href={categoryHref(cat.slug)} className="eyebrow eyebrow-light mb-5 hover:text-white">
                  {cat.name}
                </Link>
                <h1 className="text-[2.25rem] leading-[1.15] font-black text-white sm:text-[2.75rem] sm:leading-[1.15] lg:text-[48px] lg:leading-[54px]">{p.name}</h1>
                <p className="mt-6 text-[1.0625rem] leading-relaxed text-white/75 md:text-lg">{p.short}</p>
              </Reveal>
              <Reveal delay={0.12} className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={quote} size="lg">
                  <WhatsAppIcon className="size-5" />
                  Request a Quote
                </ButtonLink>
                <ButtonLink href={site.phone.href} variant="ghost-light" size="lg">
                  <Phone className="size-4" aria-hidden />
                  {site.phone.display}
                </ButtonLink>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-8 flex items-center gap-2 text-sm text-white/55">
                  <MapPin className="size-4 text-sky-300" aria-hidden />
                  Automatica, Johar Town, Lahore
                </p>
              </Reveal>
            </div>
            <ImageReveal className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-navy lg:col-span-5 lg:max-w-none">
              <Image
                src={p.image}
                alt={p.imageAlt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 448px"
                quality={90}
                className="object-cover"
              />
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* Overview + highlights */}
      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow mb-4">Overview</p>
              <h2 className="h-section">About {p.name}</h2>
            </Reveal>
            <Reveal delay={0.06} className="prose-body mt-6 text-[1.0625rem]">
              {p.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="mt-12">
              <h3 className="text-xl font-black">What it offers</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 rounded-2xl border border-line bg-white p-4 text-[0.9375rem] leading-snug">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ice text-brand">
                      <Check className="size-3" strokeWidth={3} aria-hidden />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="mt-12">
              <h3 className="text-xl font-black">Applications</h3>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {p.applications.map((a) => (
                  <li key={a} className="rounded-full border border-line bg-mist px-4 py-2 text-sm font-medium text-navy">
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <aside className="lg:col-span-5">
            <Reveal delay={0.1} className="space-y-4 lg:sticky lg:top-32">
              <div className="rounded-3xl bg-navy p-8 text-white">
                <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-sky-300">
                  <ClipboardList className="size-6" aria-hidden />
                </span>
                <h2 className="mt-6 text-2xl font-black text-white">Get a quotation</h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/70">
                  Message us on WhatsApp with these details for {p.name.toLowerCase()}:
                </p>
                <ul className="mt-5 space-y-2.5">
                  {cat.quoteChecklist.map((c) => (
                    <li key={c} className="flex gap-3 text-[0.9375rem] text-white/85">
                      <Check className="mt-1 size-4 shrink-0 text-sky-300" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={quote} variant="whatsapp" className="mt-8 w-full">
                  <WhatsAppIcon className="size-5" />
                  WhatsApp inquiry
                </ButtonLink>
                <a href={site.phone.href} className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 font-display font-semibold text-white hover:bg-white hover:text-navy transition-colors">
                  <Phone className="size-4" aria-hidden /> Call {site.phone.display}
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Same category */}
      {siblings.length > 0 && (
        <section className="section bg-mist">
          <div className="container-x">
            <div className="flex items-end justify-between gap-6">
              <SectionHeading eyebrow={cat.name} title="More from this category" />
              <Link href={categoryHref(cat.slug)} className="hidden items-center gap-1.5 font-display font-semibold text-brand sm:inline-flex">
                View all <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {siblings.slice(0, 4).map((s, i) => (
                <Reveal key={s.slug} delay={i * 0.05} className="h-full">
                  <ProductCard product={s} showCategory={false} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related across categories */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Related products" title="Often considered together" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.05} className="h-full">
                <ProductCard product={r} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Interested in ${p.name}?`}
        text="Send us your requirement on WhatsApp. Our team will help you check whether it suits your opening and share a quotation."
        message={WA_MESSAGES.product(p.name)}
        buttonLabel="Request a Quote on WhatsApp"
      />
    </>
  );
}
