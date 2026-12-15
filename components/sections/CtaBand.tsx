import Image from "next/image";
import { Phone } from "lucide-react";
import { site, whatsappLink, WA_MESSAGES } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

interface CtaBandProps {
  title?: string;
  text?: string;
  message?: string;
  buttonLabel?: string;
}

export function CtaBand({
  title = "Looking for the Right Solution?",
  text = "Tell us about your requirements. Our team will help you explore suitable automatic door, shutter, barrier, and security solutions.",
  message = WA_MESSAGES.general,
  buttonLabel = "Request a Free Quote",
}: CtaBandProps) {
  return (
    <section className="py-16 md:py-24" aria-label="Request a quotation">
      <div className="container-x">
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-brand px-6 py-14 text-white sm:px-12 md:py-20 lg:px-20">
          <Image
            src="/images/products-wide/automatic-glass-doors.jpg"
            alt=""
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            quality={90}
            className="-z-20 object-cover opacity-25 mix-blend-luminosity"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,#1687d9_0%,rgb(22_135_217/0.92)_45%,rgb(18_59_93/0.85)_100%)]" />
          <div className="grid-lines absolute inset-0 -z-10 opacity-70" aria-hidden />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-[2rem] leading-[1.15] font-black text-white sm:text-[2.5rem] lg:text-[48px] lg:leading-[54px]">{title}</h2>
              <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-white/85">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
              <ButtonLink href={whatsappLink(message)} variant="white" size="lg" className="w-full sm:w-auto lg:min-w-64">
                <WhatsAppIcon className="size-5 text-whatsapp" />
                {buttonLabel}
              </ButtonLink>
              <ButtonLink href={site.phone.href} variant="ghost-light" size="lg" className="w-full sm:w-auto lg:min-w-64">
                <Phone className="size-4" aria-hidden />
                Call {site.phone.display}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
