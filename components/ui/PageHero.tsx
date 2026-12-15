import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Reveal } from "./Reveal";

interface PageHeroProps {
  title: string;
  eyebrow?: string;
  text?: ReactNode;
  crumbs: Crumb[];
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
  compact?: boolean;
}

/** Dark banner used at the top of inner pages so the transparent header reads well. */
export function PageHero({ title, eyebrow, text, crumbs, image, imageAlt = "", children, compact }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      {image && (
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          fetchPriority="high"
          quality={90}
          sizes="100vw"
          className="-z-20 object-cover opacity-55"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(7_27_45/0.95)_0%,rgb(7_27_45/0.82)_45%,rgb(7_27_45/0.35)_100%)]" />
      <div className="grid-lines absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className={`container-x ${compact ? "pt-36 pb-16 md:pt-44 md:pb-20" : "pt-36 pb-20 md:pt-48 md:pb-28"}`}>
        <Reveal y={16}>
          <Breadcrumbs items={crumbs} />
        </Reveal>
        <Reveal delay={0.08} className="mt-8 max-w-3xl">
          {eyebrow && <p className="eyebrow eyebrow-light mb-4">{eyebrow}</p>}
          <h1 className="text-[2.25rem] leading-[1.15] font-black text-white sm:text-[2.75rem] sm:leading-[1.15] lg:text-[48px] lg:leading-[54px]">{title}</h1>
          {text && <div className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-white/75 md:text-lg">{text}</div>}
        </Reveal>
        {children && (
          <Reveal delay={0.16} className="mt-9">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
