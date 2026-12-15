import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({ eyebrow, title, text, align = "left", tone = "dark", as: Tag = "h2", className, children }: Props) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center [&_.eyebrow]:justify-center",
        className,
      )}
    >
      {eyebrow && <p className={cn("eyebrow mb-4", tone === "light" && "eyebrow-light")}>{eyebrow}</p>}
      <Tag className={cn("h-section", tone === "light" && "text-white")}>{title}</Tag>
      {text && <p className={cn("lead mt-5", tone === "light" && "text-white/70")}>{text}</p>}
      {children}
    </Reveal>
  );
}
