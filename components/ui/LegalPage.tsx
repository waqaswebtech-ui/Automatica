import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

export function LegalPage({ title, href, intro, children }: { title: string; href: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} text={intro} crumbs={[{ label: title, href }]} compact />
      <section className="section">
        <div className="container-x">
          <article className="mx-auto max-w-3xl text-[1.0625rem] leading-[1.8] text-slate [&_a]:font-medium [&_a]:text-brand [&_a]:underline-offset-4 hover:[&_a]:underline [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_li]:mb-2 [&_p]:mb-5 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6">
            {children}
          </article>
        </div>
      </section>
    </>
  );
}
