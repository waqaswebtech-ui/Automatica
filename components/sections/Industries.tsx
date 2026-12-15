"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/data/content";
import { categoryHref, categoryMap } from "@/data/categories";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function Industries() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <section className="section" aria-labelledby="industries-title">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <SectionHeading
            eyebrow="Applications"
            title={<span id="industries-title">Solutions for Different Industries</span>}
          />
          <Reveal delay={0.1}>
            <p className="lead lg:max-w-md lg:justify-self-end">
              Each type of building uses its entrances differently. Here is where our products are commonly used.
            </p>
          </Reveal>
        </div>

        {/* Desktop: interactive list + image */}
        <div className="mt-14 hidden gap-10 lg:grid lg:grid-cols-12">
          <ul className="lg:col-span-5" role="list">
            {industries.map((ind, i) => (
              <li key={ind.title} className="border-b border-line first:border-t">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className="group flex w-full items-center gap-5 py-5 text-left"
                >
                  <span className={cn("font-display text-xs font-bold transition-colors", i === active ? "text-brand" : "text-slate/60")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "flex-1 font-display text-xl font-bold tracking-[-0.02em] transition-all duration-500 ease-out-expo",
                      i === active ? "translate-x-1 text-navy" : "text-slate/70 group-hover:text-navy",
                    )}
                  >
                    {ind.title}
                  </span>
                  <span
                    className={cn(
                      "h-px bg-brand transition-all duration-500 ease-out-expo",
                      i === active ? "w-10" : "w-0",
                    )}
                    aria-hidden
                  />
                </button>
              </li>
            ))}
          </ul>
          <div className="relative lg:col-span-7">
            <div className="sticky top-32 overflow-hidden rounded-3xl bg-navy-950">
              <div className="relative aspect-[4/3.3]">
                <AnimatePresence mode="sync" initial={false}>
                  <m.div
                    key={current.image + active}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                  >
                    <Image src={current.image} alt={current.alt} fill sizes="(min-width:1024px) 55vw, 100vw" quality={90} className="object-cover" />
                  </m.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                  <AnimatePresence mode="wait" initial={false}>
                    <m.div
                      key={active}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4 }}
                    >
                      <h3 className="text-2xl font-black text-white">{current.title}</h3>
                      <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-white/75">{current.text}</p>
                      <Link
                        href={categoryHref(current.category)}
                        className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold text-sky-300 hover:text-white"
                      >
                        See {categoryMap[current.category].name}
                        <ArrowUpRight className="size-4" aria-hidden />
                      </Link>
                    </m.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/tablet: swipeable cards */}
        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:hidden">
          {industries.map((ind) => (
            <Link
              key={ind.title}
              href={categoryHref(ind.category)}
              className="relative w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl bg-navy-950 text-white sm:w-[46%]"
            >
              <div className="relative aspect-[4/5]">
                <Image src={ind.portrait} alt={ind.alt} fill sizes="(min-width:640px) 46vw, 78vw" quality={90} className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-xl font-black text-white">{ind.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{ind.text}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
