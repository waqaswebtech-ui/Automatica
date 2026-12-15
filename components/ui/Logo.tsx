import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

interface LogoProps {
  /** "light" = white logo for dark backgrounds, "dark" = navy logo for light backgrounds */
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
}

/**
 * The supplied Automatica logo, isolated from its original blue background.
 * The mark and wordmark are untouched; only a single-colour version is used per background.
 */
export function Logo({ tone = "dark", className, priority }: LogoProps) {
  return (
    <Link href="/" aria-label="Automatica home" className={cn("relative inline-flex shrink-0", className)}>
      <Image
        src={tone === "light" ? "/images/brand/automatica-logo-white.png" : "/images/brand/automatica-logo-navy.png"}
        alt="Automatica"
        width={1029}
        height={314}
        preload={priority}
        className="h-full w-auto"
        sizes="200px"
        unoptimized
      />
    </Link>
  );
}
