import Image from "next/image";
import { OpenStatus } from "@/components/OpenStatus";
import { site } from "@/data/site-content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-green-deep text-cream"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0" data-parallax>
        <Image
          src="/images/hero.jpg"
          alt="Fresh market display at Harvest Market"
          fill
          priority
          className="object-cover opacity-45"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-deep via-green-deep/88 to-green/55" />
      </div>

      <div className="container-shell section-pad relative grid gap-10 py-16 md:grid-cols-[1.15fr_0.85fr] md:items-center md:py-24 lg:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold-soft">
            <span aria-hidden="true">✦</span> Harvest Market · South Street
          </p>
          <h1
            id="hero-heading"
            className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Fresh Meat, Produce &amp; Deli in Titusville
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/85">
            Custom cuts, meat packages, house-made sausage, grab-and-go deli,
            produce, and a smoothie bar—your neighborhood market with friendly
            butcher advice and dinner ready when you are.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${site.phoneTel}`} className="btn btn-secondary">
              Call {site.phoneDisplay}
            </a>
            <a
              href={site.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Get directions
            </a>
            <a href="#hours" className="btn btn-ghost">
              View hours
            </a>
          </div>

          <div className="mt-8">
            <OpenStatus className="bg-white/10 text-cream backdrop-blur" />
          </div>
        </div>

        <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
          <Image
            src="/images/hero-produce.png"
            alt="Fresh fruit displayed in wooden bins inside Harvest Market"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
      </div>
    </section>
  );
}
