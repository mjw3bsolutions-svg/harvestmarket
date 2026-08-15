import Image from "next/image";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { owners, proofPoints, site } from "@/data/site-content";

export function ProofStrip() {
  return (
    <section
      className="border-y border-green/10 bg-surface"
      aria-label="Why locals choose Harvest"
    >
      <div className="container-shell section-pad grid gap-8 py-10 md:py-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <figure className="relative overflow-hidden rounded-3xl border border-green/10 shadow-md">
          <Image
            src={owners.image}
            alt={owners.imageAlt}
            width={1024}
            height={768}
            className="h-full w-full object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority
          />
          <span className="absolute top-4 left-4 rounded-full bg-cream/95 px-3 py-1 text-xs font-bold tracking-wide text-green uppercase">
            {owners.badge}
          </span>
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-green-deep/95 to-transparent p-5 pt-12 text-cream">
            <p className="font-display text-lg font-semibold">
              {owners.captionTitle}
            </p>
            <p className="mt-1 text-sm text-cream/85">{owners.caption}</p>
            <p className="mt-2 text-xs font-semibold text-gold-soft">
              {owners.names}
            </p>
          </figcaption>
        </figure>

        <div>
          <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
            <p className="font-display text-4xl font-semibold text-green">
              <AnimatedNumber value={site.rating.value} decimals={1} />
              <span className="ml-1 text-2xl text-gold">★</span>
            </p>
            <p className="text-sm font-semibold text-ink">
              {site.rating.countLabel} public reviews
            </p>
          </div>
          <p className="mt-1 text-xs text-muted">{site.rating.note}</p>

          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {proofPoints.map((point) => (
              <li key={point.title} className="rounded-2xl bg-cream px-4 py-4">
                <h3 className="font-display text-lg font-semibold text-green">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {point.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
