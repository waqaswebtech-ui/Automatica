import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/data/types";
import { categoryHref } from "@/data/categories";
import { productsByCategory } from "@/data/products";

export function CategoryCard({ category, sizes }: { category: Category; sizes?: string }) {
  const count = productsByCategory(category.slug).length;
  return (
    <Link
      href={categoryHref(category.slug)}
      className="group relative flex aspect-[4/3.7] flex-col justify-end overflow-hidden rounded-3xl bg-navy-950 text-white shadow-card transition-shadow duration-500 hover:shadow-lift sm:aspect-[4/5] lg:aspect-[3/4.4]"
    >
      <Image
        src={category.image}
        alt={category.imageAlt}
        fill
        sizes={sizes ?? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
        quality={90}
        className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/5 transition-opacity duration-500" />
      <div className="absolute inset-0 bg-brand/0 transition-colors duration-500 group-hover:bg-brand/10" />

      <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
        <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-display text-xs font-bold backdrop-blur-md">
          {category.number}
        </span>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/85 backdrop-blur-md">
          {count} products
        </span>
      </div>

      <div className="relative p-6 lg:p-7">
        <h3 className="text-[1.375rem] leading-tight font-black text-white">{category.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/70 lg:max-h-0 lg:overflow-hidden lg:opacity-0 lg:transition-all lg:duration-500 lg:ease-out-expo lg:group-hover:max-h-32 lg:group-hover:opacity-100 lg:group-focus-visible:max-h-32 lg:group-focus-visible:opacity-100">
          {category.summary}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold">
          Explore Products
          <span className="grid size-8 place-items-center rounded-full bg-white text-navy transition-all duration-500 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
            <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </span>
      </div>
    </Link>
  );
}
