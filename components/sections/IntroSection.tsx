import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";

const points = [
  "Automatic doors for hands-free, everyday access",
  "Roller shutters for shopfronts, garages and warehouses",
  "Barriers that keep vehicle entry and exit under control",
  "Security and industrial shutter doors for larger openings",
];

export function IntroSection() {
  return (
    <section className="section overflow-hidden" aria-labelledby="intro-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-6">
          <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-mist sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/products/automatic-sliding-doors.jpg"
              alt="Automatic sliding doors at a modern office entrance"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              quality={90}
              className="object-cover"
            />
          </ImageReveal>
          <Reveal
            delay={0.25}
            className="absolute -bottom-8 -right-2 w-[46%] overflow-hidden rounded-2xl border-[6px] border-white shadow-lift sm:right-6 lg:-right-10"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/products-wide/automatic-roller-shutters.jpg"
                alt="Automatic roller shutter rolled up above an opening"
                fill
                sizes="(min-width: 1024px) 22vw, 46vw"
                quality={90}
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <Reveal>
            <p className="eyebrow mb-4">About Automatica</p>
            <h2 id="intro-title" className="h-section">
              Smart Access. <span className="text-brand">Stronger Security.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="prose-body mt-6 text-[1.0625rem]">
            <p>
              Automatica is a Lahore-based business offering automatic doors, roller shutters, automatic barriers and
              security shutter doors. Our products help homes, shops, offices, hospitals, factories and parking areas
              manage who comes in, how easily they move through, and how well the property is protected once it closes.
            </p>
            <p>
              Whether you are fitting out a new building or upgrading an old entrance, we help you look at the opening,
              the way it is used and your budget, and then suggest options that make practical sense.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex gap-3 rounded-2xl border border-line bg-white p-4 text-[0.9375rem] leading-snug text-ink">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ice text-brand">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.24} className="mt-9">
            <ButtonLink href="/about/" variant="secondary">
              Learn More
              <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden />
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
