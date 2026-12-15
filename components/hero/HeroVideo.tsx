"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import * as m from "motion/react-m";
import { ArrowRight, Pause, Play } from "lucide-react";
import { HERO_QUOTE_URL } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Full-screen video hero.
 * Landscape screens (desktop, laptop, landscape tablets) get the 16:9 video;
 * portrait screens (phones, portrait tablets) get the 9:16 video, so the video
 * always fills the hero with minimal cropping. The matching first frame sits
 * behind the video only while it starts.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  // Re-pick the right <source> when the device is rotated.
  useEffect(() => {
    const mq = window.matchMedia("(orientation: portrait)");
    const onChange = () => {
      const v = videoRef.current;
      if (!v) return;
      v.load();
      if (!paused) v.play().catch(() => {});
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [paused]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-navy-950 bg-cover bg-center text-white [background-image:url(/videos/hero-landscape-poster.jpg)] portrait:[background-image:url(/videos/hero-portrait-poster.jpg)]"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/videos/hero-landscape.mp4" type="video/mp4" media="(orientation: landscape)" />
        <source src="/videos/hero-portrait.mp4" type="video/mp4" media="(orientation: portrait)" />
        <source src="/videos/hero-landscape.mp4" type="video/mp4" />
      </video>

      {/* Readability overlays */}
      <div className="absolute inset-0 -z-10 bg-navy-950/45" />
      <div className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-navy-950/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-navy-950/60 to-transparent" />

      <div className="container-x flex flex-col items-center pt-20 text-center">
        <h1 className="text-display text-[20px] whitespace-nowrap max-[359px]:whitespace-normal text-white sm:text-[4.4vw] md:text-[4.1vw] lg:text-[40px] xl:text-[48px] 2xl:text-[54px]">
          <m.span
            className="inline-block"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
          >
            Automatic Access &amp; <span className="text-sky-300">Security Solutions</span>
          </m.span>
        </h1>

        <m.p
          className="mt-3 max-w-[34rem] text-[0.9375rem] leading-relaxed text-white/85 sm:mt-4 sm:text-base md:max-w-[40rem] md:text-lg"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
        >
          Modern automatic doors, roller shutters, and parking barrier systems for commercial, industrial, and residential spaces.
        </m.p>

        <m.div
          className="mt-6 flex w-full max-w-sm flex-col gap-3 sm:mt-8 sm:w-auto sm:max-w-none sm:flex-row sm:gap-4"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease }}
        >
          <a
            href={HERO_QUOTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn relative inline-flex h-14 items-center justify-center gap-2.5 overflow-hidden rounded-full border border-brand bg-brand px-8 font-display text-base font-bold text-white shadow-[0_14px_30px_-14px_rgb(22_135_217/0.9)] transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-14px_rgb(22_135_217/1)] active:translate-y-0"
          >
            <span className="absolute inset-0 -translate-x-full bg-white/15 transition-transform duration-700 ease-out-expo group-hover/btn:translate-x-0" aria-hidden />
            <WhatsAppIcon className="relative size-5" />
            <span className="relative">Get a Quote</span>
          </a>
          <Link
            href="/products/"
            className="group/btn relative inline-flex h-14 items-center justify-center gap-2.5 overflow-hidden rounded-full border border-white/60 px-8 font-display text-base font-bold text-white backdrop-blur-sm transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-white hover:text-navy active:translate-y-0"
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-500 ease-out-expo group-hover/btn:scale-y-100" aria-hidden />
            <span className="relative">View Products</span>
            <ArrowRight className="relative size-4 transition-transform duration-500 group-hover/btn:translate-x-1" aria-hidden />
          </Link>
        </m.div>
      </div>

      <button
        type="button"
        onClick={togglePlay}
        aria-label={paused ? "Play background video" : "Pause background video"}
        className="absolute bottom-6 left-5 grid size-10 place-items-center rounded-full border border-white/30 text-white/80 backdrop-blur-sm transition-colors hover:bg-white hover:text-navy sm:left-8 lg:left-10"
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </section>
  );
}
