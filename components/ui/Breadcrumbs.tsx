import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { absoluteUrl } from "@/lib/site";
import { JsonLd } from "./JsonLd";

export interface Crumb {
  label: string;
  href: string;
}

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href),
    })),
  };
  const muted = tone === "light" ? "text-white/60 hover:text-white" : "text-slate hover:text-brand";
  const current = tone === "light" ? "text-white" : "text-navy";
  return (
    <nav aria-label="Breadcrumb">
      <JsonLd data={schema} />
      <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] font-medium">
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <li key={c.href} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={current}>
                  {c.label}
                </span>
              ) : (
                <>
                  <Link href={c.href} className={`transition-colors ${muted}`}>
                    {c.label}
                  </Link>
                  <ChevronRight className={tone === "light" ? "size-3.5 text-white/40" : "size-3.5 text-slate/50"} aria-hidden />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
