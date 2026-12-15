import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, ClipboardList } from "lucide-react";
import { categories, categoryHref, getCategory } from "@/data/categories";
import { productsByCategory } from "@/data/products";
import { whatsappLink, WA_MESSAGES } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import { CategoryCard } from "@/components/products/CategoryCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[category]">): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  const url = categoryHref(cat.slug);
  return {
    title: cat.metaTitle,
    description: cat.metaDescription,
    alternates: { canonical: url },
    openGraph: { url, title: cat.metaTitle, description: cat.metaDescription, images: [{ url: cat.banner, width: 1600, height: 900, alt: cat.imageAlt }] },
    twitter: { title: cat.metaTitle, description: cat.metaDescription, images: [cat.banner] },
  };
}

export default async function CategoryPage({ params }: PageProps<"/products/[category]">) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();
  const items = productsByCategory(cat.slug);
  const others = categories.filter((c) => c.slug !== cat.slug);

  return (
    <>
      <PageHero
        eyebrow={`${cat.number} · ${cat.name}`}
        title={cat.h1}
        text={cat.intro[0]}
        crumbs={[
          { label: "Products", href: "/products/" },
          { label: cat.name, href: categoryHref(cat.slug) },
        ]}
        image={cat.banner}
        imageAlt={cat.imageAlt}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={whatsappLink(WA_MESSAGES.category(cat.name))} size="lg">
            <WhatsAppIcon className="size-5" />
            Get a Quote
          </ButtonLink>
          <ButtonLink href="#range" variant="ghost-light" size="lg" external={false}>
            View {items.length} products
          </ButtonLink>
        </div>
      </PageHero>

      {/* Introduction + banner */}
      <section className="section pb-0">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow mb-4">Overview</p>
              <h2 className="h-section">{cat.name} for homes, businesses and industry</h2>
            </Reveal>
            <Reveal delay={0.08} className="prose-body mt-6 text-[1.0625rem]">
              {cat.intro.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
          <ImageReveal className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-mist lg:col-span-7">
            <Image src={items[1]?.wideImage ?? cat.banner} alt={items[1]?.imageAlt ?? cat.imageAlt} fill sizes="(min-width: 1024px) 58vw, 100vw" quality={90} className="object-cover" />
          </ImageReveal>
        </div>
      </section>

      {/* Product grid */}
      <section id="range" className="section">
        <div className="container-x">
          <SectionHeading eyebrow="The range" title={`Our ${cat.name}`} text="Open a product to read more about where it is used, or request a quotation straight away on WhatsApp." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.06} className="h-full">
                <ProductCard product={p} showCategory={false} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Applications" title="Where they are used" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cat.applications.map((a, i) => (
              <Reveal as="li" key={a.title} delay={(i % 3) * 0.06} className="rounded-2xl border border-line bg-white p-6">
                <span className="font-display text-xs font-bold text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-black">{a.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate">{a.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Why choose + checklist */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Why choose this solution" title={`Why customers choose ${cat.name.toLowerCase()}`} />
            <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {cat.benefits.map((b, i) => (
                <Reveal as="li" key={b.title} delay={(i % 2) * 0.06} className="border-t border-line pt-6">
                  <span className="grid size-9 place-items-center rounded-full bg-ice text-brand">
                    <Check className="size-4" strokeWidth={2.5} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg font-black">{b.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate">{b.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-3xl bg-navy p-8 text-white md:p-10 lg:sticky lg:top-32">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-sky-300">
                <ClipboardList className="size-6" aria-hidden />
              </span>
              <h2 className="mt-6 text-2xl font-black text-white">Before you request a quote</h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/70">
                These details help us understand your site and suggest suitable options.
              </p>
              <ul className="mt-6 space-y-3">
                {cat.quoteChecklist.map((c) => (
                  <li key={c} className="flex gap-3 text-[0.9375rem] text-white/85">
                    <Check className="mt-1 size-4 shrink-0 text-sky-300" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
              <ButtonLink href={whatsappLink(WA_MESSAGES.category(cat.name))} variant="whatsapp" className="mt-8 w-full">
                <WhatsAppIcon className="size-5" />
                Share details on WhatsApp
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related categories */}
      <section className="section bg-mist">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading eyebrow="Related" title="Explore other categories" />
            <Link href="/products/" className="hidden items-center gap-1.5 font-display font-semibold text-brand sm:inline-flex">
              All products <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.06}>
                <CategoryCard category={c} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Need ${cat.name.toLowerCase()} for your property?`}
        text="Send us the opening size, location and a few photos on WhatsApp. Our team will help you choose suitable options and prepare a quotation."
        message={WA_MESSAGES.category(cat.name)}
      />
    </>
  );
}
