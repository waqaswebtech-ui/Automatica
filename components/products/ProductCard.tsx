import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/types";
import { categoryMap } from "@/data/categories";
import { productHref } from "@/data/products";
import { whatsappLink, WA_MESSAGES } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";

export function ProductCard({ product, showCategory = true, className }: { product: Product; showCategory?: boolean; className?: string }) {
  const href = productHref(product);
  return (
    <article
      className={cn(
        "group @container flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-transparent hover:shadow-lift",
        className,
      )}
    >
      <Link href={href} className="relative block aspect-[4/5] overflow-hidden bg-mist" tabIndex={-1} aria-hidden>
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          quality={90}
          className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.05]"
        />
        {showCategory && (
          <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[0.6875rem] font-semibold text-navy backdrop-blur-md">
            {categoryMap[product.category].name}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg leading-snug font-black">
          <Link href={href} className="transition-colors hover:text-brand">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 text-[0.9375rem] leading-relaxed text-slate">{product.short}</p>
        <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5 @[23rem]:flex-row @[23rem]:items-center">
          <Link
            href={href}
            className="inline-flex h-11 w-full items-center @[23rem]:flex-1 whitespace-nowrap px-4 justify-center gap-1.5 rounded-full border border-line font-display text-sm font-semibold text-navy transition-colors hover:border-brand hover:text-brand"
            aria-label={`View details: ${product.name}`}
          >
            View Details
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
          <a
            href={whatsappLink(WA_MESSAGES.product(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-full items-center @[23rem]:flex-1 whitespace-nowrap px-4 justify-center gap-1.5 rounded-full bg-ice font-display text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
            aria-label={`Request a quote for ${product.name} on WhatsApp`}
          >
            <WhatsAppIcon className="size-3.5" />
            Request a Quote
          </a>
        </div>
      </div>
    </article>
  );
}
