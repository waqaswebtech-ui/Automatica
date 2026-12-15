"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { cn } from "@/lib/cn";
import { site, whatsappLink, WA_MESSAGES } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function FloatingContact() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={cn(
        "fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 transition-all duration-700 ease-out-expo sm:right-6 sm:bottom-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <a
        href={site.phone.href}
        aria-label={`Call Automatica on ${site.phone.display}`}
        className="grid size-12 place-items-center rounded-full bg-navy text-white shadow-lift transition-transform duration-300 hover:-translate-y-0.5 md:hidden"
      >
        <Phone className="size-5" />
      </a>
      <a
        href={whatsappLink(WA_MESSAGES.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Automatica on WhatsApp"
        className="group flex h-14 items-center gap-0 rounded-full bg-whatsapp pr-[18px] pl-[17px] text-white shadow-[0_16px_36px_-14px_rgb(31_168_85/0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#178f47]"
      >
        <span className="relative grid place-items-center">
          <span className="absolute size-9 animate-ping rounded-full bg-white/25 motion-reduce:hidden [animation-duration:2.4s]" aria-hidden />
          <WhatsAppIcon className="relative size-[22px]" />
        </span>
        <span className="max-w-0 overflow-hidden font-display text-sm font-semibold whitespace-nowrap transition-[max-width,margin] duration-500 ease-out-expo group-hover:ml-2.5 group-hover:max-w-40 md:group-focus-visible:ml-2.5 md:group-focus-visible:max-w-40">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
