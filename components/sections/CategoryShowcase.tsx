import { categories } from "@/data/categories";
import { CategoryCard } from "@/components/products/CategoryCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export function CategoryShowcase() {
  return (
    <section id="products" className="section bg-mist" aria-labelledby="range-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Product range"
            title={<span id="range-title">Explore Our Product Range</span>}
            text="Four product families cover most entrances a building needs: automatic doors for people, roller shutters and security doors for openings, and barriers for vehicles."
          />
          <Reveal delay={0.1} className="shrink-0">
            <ButtonLink href="/products/" variant="outline">
              View all products
            </ButtonLink>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <CategoryCard category={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
