import { Building2, Layers, MessageSquareText, Ruler, ScanLine, ShieldCheck } from "lucide-react";
import { whyChoose } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";

const icons = {
  layers: Layers,
  scan: ScanLine,
  building: Building2,
  shield: ShieldCheck,
  message: MessageSquareText,
  ruler: Ruler,
} as const;

export function WhyChoose() {
  return (
    <section className="section relative overflow-hidden bg-navy-950 text-white" aria-labelledby="why-title">
      <Image
        src="/images/products-wide/high-security-shutters.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={90}
        className="object-cover opacity-[0.12]"
      />
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                tone="light"
                eyebrow="Why Automatica"
                title={<span id="why-title">Built Around Security and Convenience</span>}
                text="We focus on products that solve everyday problems at an entrance: getting people in easily, keeping vehicles in order and closing the building securely at night."
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {whyChoose.map((item, i) => {
                const Icon = icons[item.icon];
                return (
                  <Reveal as="li" key={item.title} delay={(i % 2) * 0.08} className="group bg-navy-950/90 p-7 transition-colors duration-500 hover:bg-navy-900 md:p-9">
                    <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-sky-300 transition-all duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      <Icon className="size-[22px]" strokeWidth={1.6} aria-hidden />
                    </span>
                    <h3 className="mt-6 text-lg font-black text-white">{item.title}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/60">{item.text}</p>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
