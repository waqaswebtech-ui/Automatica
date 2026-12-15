"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { categories } from "@/data/categories";
import { featuredProducts, products } from "@/data/products";
import type { CategorySlug } from "@/data/types";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

type Filter = "all" | CategorySlug;

export function FeaturedProducts() {
  const [filter, setFilter] = useState<Filter>("all");
  const list =
    filter === "all" ? featuredProducts : products.filter((p) => p.category === filter).slice(0, 8);

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: "Featured" },
    ...categories.map((c) => ({ id: c.slug as Filter, label: c.name })),
  ];

  return (
    <section className="section" aria-labelledby="featured-title">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Featured products"
          title={<span id="featured-title">Solutions Designed for Every Space</span>}
          text="A selection from across our range. Open any product for more detail, or send us a quick message on WhatsApp for a quotation."
        />

        <div className="mt-10 -mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter products by category">
          <div className="mx-auto flex w-max gap-2 rounded-full border border-line bg-mist p-1.5">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={filter === t.id}
                onClick={() => setFilter(t.id)}
                className={cn(
                  "relative h-10 rounded-full px-4 font-display text-sm font-semibold whitespace-nowrap transition-colors sm:px-5",
                  filter === t.id ? "text-white" : "text-slate hover:text-navy",
                )}
              >
                {filter === t.id && (
                  <m.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <m.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.5 } }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
              >
                <ProductCard product={p} />
              </m.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
