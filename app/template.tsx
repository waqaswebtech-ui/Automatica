"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

/** Gentle fade between pages. Disabled automatically for reduced-motion users via MotionConfig. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45, ease: "easeOut" }}>
      {children}
    </m.div>
  );
}
