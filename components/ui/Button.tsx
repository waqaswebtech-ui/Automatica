import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost-light" | "outline" | "whatsapp" | "white";
type Size = "md" | "lg" | "sm";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-display font-semibold tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.98] whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-[0_10px_24px_-12px_rgb(22_135_217/0.8)] hover:bg-brand-600 hover:shadow-[0_14px_28px_-12px_rgb(22_135_217/0.9)]",
  secondary: "bg-navy text-white hover:bg-navy-900",
  "ghost-light": "border border-white/35 text-white backdrop-blur-sm hover:bg-white hover:text-navy hover:border-white",
  outline: "border border-line bg-white text-navy hover:border-brand hover:text-brand",
  whatsapp: "bg-whatsapp text-white hover:bg-[#178f47] shadow-[0_10px_24px_-14px_rgb(31_168_85/0.9)]",
  white: "bg-white text-navy hover:bg-ice",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

export function ButtonLink({ href, children, variant = "primary", size = "md", className, external, ariaLabel }: ButtonLinkProps) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

export const buttonClasses = (variant: Variant = "primary", size: Size = "md", className?: string) =>
  cn(base, variants[variant], sizes[size], className);
