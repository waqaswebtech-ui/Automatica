import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { categories, categoryHref } from "@/data/categories";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-44 pb-28 text-white">
      <div className="grid-lines absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden />
      <div className="container-x relative text-center">
        <p className="font-display text-sm font-bold text-sky-300">404</p>
        <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl">This page could not be found</h1>
        <p className="mx-auto mt-5 max-w-lg text-lg text-white/70">
          The link may be outdated. Try one of our product categories or go back to the homepage.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <Link key={c.slug} href={categoryHref(c.slug)} className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold hover:bg-white hover:text-navy">
              {c.name}
            </Link>
          ))}
        </div>
        <ButtonLink href="/" className="mt-10">
          <ArrowLeft className="size-4" aria-hidden /> Back to homepage
        </ButtonLink>
      </div>
    </section>
  );
}
