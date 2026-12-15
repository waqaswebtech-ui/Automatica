"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { categories, categoryHref } from "@/data/categories";
import { HERO_QUOTE_URL } from "@/lib/site";
import { cn } from "@/lib/cn";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { buttonClasses } from "@/components/ui/Button";

const clips = [
  { id: "glass-doors", label: "Automatic glass doors" },
  { id: "roller-shutter", label: "Roller shutters" },
  { id: "lobby", label: "Sensor entrances" },
] as const;

const CLIP_SECONDS = 8;
const MOBILE_QUERY = "(max-width: 767px)";

function subscribeViewport(cb: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getEnvSnapshot() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return (window.matchMedia(MOBILE_QUERY).matches ? "m" : "d") + (conn?.saveData ? "s" : "");
}
const ease = [0.16, 1, 0.3, 1] as const;

export function HeroVideo() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState<boolean[]>(() => clips.map(() => false));
  const [paused, setPaused] = useState(false);
  const videos = useRef<Array<HTMLVideoElement | null>>([]);

  // Read viewport and data-saver preferences on the client only.
  const env = useSyncExternalStore(subscribeViewport, getEnvSnapshot, () => "ssr");
  const mounted = env !== "ssr";
  const mobile = env.startsWith("m");
  const saveData = env.endsWith("s");

  const playVideo = !reduceMotion && !saveData && mounted;

  // Play the active clip, pause the others.
  useEffect(() => {
    if (!playVideo) return;
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && !paused) {
        v.currentTime = 0;
        v.play().catch(() => {
          /* Autoplay can be blocked (e.g. low-power mode); the poster stays visible. */
        });
      } else if (i !== active) {
        v.pause();
      }
    });
  }, [active, playVideo, paused]);

  useEffect(() => {
    const v = videos.current[active];
    if (!v) return;
    if (paused) v.pause();
    else v.play().catch(() => {});
  }, [paused, active]);

  const next = () => setActive((i) => (i + 1) % clips.length);
  const src = (id: string) => `/videos/hero-${id}${mobile ? "-mobile" : ""}.mp4`;

  const words = ["Automatic", "Doors", "&", "Shutters", "Pakistan"];

  return (
    <section aria-label="Introduction" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-950 text-white">
      {/* Poster: always rendered first, doubles as the reduced-motion / save-data fallback */}
      <Image
        src="/videos/hero-glass-doors-poster.jpg"
        alt=""
        fill
        preload
        fetchPriority="high"
        quality={70}
        sizes="100vw"
        className="-z-30 object-cover"
      />

      {playVideo &&
        clips.map((clip, i) => {
          // Load the active clip and the next one; others wait until needed.
          const shouldLoad = i === active || i === (active + 1) % clips.length || ready[i];
          return (
            <video
              key={clip.id + (mobile ? "-m" : "")}
              ref={(el) => {
                videos.current[i] = el;
              }}
              className={cn(
                "absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-[1400ms] ease-out",
                i === active && ready[i] ? "opacity-100" : "opacity-0",
              )}
              src={shouldLoad ? src(clip.id) : undefined}
              poster={`/videos/hero-${clip.id}-poster.jpg`}
              muted
              playsInline
              autoPlay={i === 0}
              preload={i === active ? "auto" : "metadata"}
              loop={false}
              aria-hidden="true"
              tabIndex={-1}
              onCanPlay={() => setReady((r) => (r[i] ? r : r.map((x, j) => (j === i ? true : x))))}
              onEnded={() => i === active && next()}
            />
          );
        })}

      {/* Readability overlays */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(95deg,rgb(7_27_45/0.92)_0%,rgb(7_27_45/0.72)_38%,rgb(7_27_45/0.25)_75%,rgb(7_27_45/0.15)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-navy-950/90 to-transparent" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-navy-950/60 to-transparent" />

      <div className="container-x flex flex-1 flex-col justify-center pt-32 pb-12 lg:pt-40">
        <div className="max-w-3xl">
          <m.p
            className="eyebrow eyebrow-light mb-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
          >
            Johar Town, Lahore
          </m.p>

          <h1 className="text-[2.75rem] leading-[1.02] font-extrabold tracking-[-0.035em] text-white sm:text-6xl lg:text-[5.25rem]">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <m.span
                  className={cn("inline-block", w === "Pakistan" && "text-sky-300")}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.25 + i * 0.08, ease }}
                >
                  {w}
                </m.span>
                {i < words.length - 1 && " "}
                {i === 1 && <br className="hidden sm:block" />}
              </span>
            ))}
          </h1>

          <m.p
            className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-white/80 md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
          >
            Automatic sliding and glass doors, roller shutters, parking barriers and security shutter doors for shops,
            offices, hospitals, factories and homes. Tell us about your entrance and we will help you choose the right
            solution.
          </m.p>

          <m.div
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease }}
          >
            <a href={HERO_QUOTE_URL} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "lg")}>
              <WhatsAppIcon className="size-5" />
              Get a Quote
            </a>
            <Link href="/products/" className={buttonClasses("ghost-light", "lg")}>
              View Products
              <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden />
            </Link>
          </m.div>
        </div>
      </div>

      {/* Bottom rail: clip indicators + category shortcuts */}
      <m.div
        className="relative border-t border-white/12 bg-navy-950/35 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
      >
        <div className="container-x">
          {playVideo && (
            <div className="flex items-center gap-4 border-b border-white/10 py-3.5">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play background video" : "Pause background video"}
                className="grid size-8 shrink-0 place-items-center rounded-full border border-white/25 text-white/80 transition-colors hover:bg-white hover:text-navy"
              >
                {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
              </button>
              <div className="flex flex-1 gap-3">
                {clips.map((clip, i) => (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show video: ${clip.label}`}
                    aria-pressed={i === active}
                    className="group flex-1 text-left"
                  >
                    <span className="block h-[2px] overflow-hidden rounded-full bg-white/20">
                      <span
                        key={`${active}-${i}-${paused}`}
                        className={cn(
                          "block h-full origin-left rounded-full bg-white",
                          i < active && "scale-x-100",
                          i > active && "scale-x-0",
                          i === active && (paused ? "scale-x-50 opacity-60" : "animate-hero-progress"),
                        )}
                        style={i === active && !paused ? { animationDuration: `${CLIP_SECONDS}s` } : undefined}
                      />
                    </span>
                    <span
                      className={cn(
                        "mt-2 hidden text-xs font-medium transition-colors sm:block",
                        i === active ? "text-white" : "text-white/45 group-hover:text-white/75",
                      )}
                    >
                      {clip.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <nav aria-label="Product categories" className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <ul className="grid min-w-[640px] grid-cols-4 divide-x divide-white/10">
              {categories.map((c) => (
                <li key={c.slug} className="[&:first-child>a]:pl-0">
                  <Link
                    href={categoryHref(c.slug)}
                    className="group flex items-center justify-between gap-3 px-4 py-5 transition-colors hover:bg-white/5 lg:py-6"
                  >
                    <span>
                      <span className="block font-display text-[0.6875rem] font-bold text-sky-300">{c.number}</span>
                      <span className="mt-1 block font-display text-sm font-semibold text-white lg:text-[0.9375rem]">{c.name}</span>
                    </span>
                    <ArrowRight
                      className="size-4 shrink-0 text-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </m.div>
    </section>
  );
}
