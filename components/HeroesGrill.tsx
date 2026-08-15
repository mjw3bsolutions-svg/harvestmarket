import Image from "next/image";
import { heroesGrill } from "@/data/site-content";

export function HeroesGrill() {
  return (
    <section className="bg-surface py-16 md:py-20" aria-labelledby="heroes-heading">
      <div className="container-shell section-pad">
        <div className="overflow-hidden rounded-[2rem] border border-green/10 bg-green text-cream shadow-lg">
          <div className="grid min-w-0 md:grid-cols-[1.2fr_0.8fr]">
            <div className="min-w-0 p-8 md:p-10 lg:p-12">
              <p className="eyebrow text-gold-soft">While you’re here</p>
              <h2
                id="heroes-heading"
                className="mt-3 font-display text-3xl font-semibold md:text-4xl"
              >
                Shop Harvest. Eat next door at {heroesGrill.name}.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream/85">
                {heroesGrill.detail}
              </p>
              <p className="mt-6 text-sm font-semibold text-gold-soft">
                {heroesGrill.address}
              </p>
            </div>

            <div className="relative min-h-72 min-w-0 md:min-h-full">
              <Image
                src={heroesGrill.image}
                alt={heroesGrill.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
