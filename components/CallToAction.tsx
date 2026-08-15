import { site } from "@/data/site-content";

export function CallToAction() {
  return (
    <section className="bg-green py-16 text-cream md:py-20" aria-labelledby="cta-heading">
      <div className="container-shell section-pad text-center">
        <h2 id="cta-heading" className="font-display text-3xl font-semibold md:text-4xl">
          Ready when you are.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-cream/80">
          Call for a custom cut, swing by for produce and deli, or grab a smoothie
          on the way out. We would love the opportunity to serve you.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={`tel:${site.phoneTel}`} className="btn btn-secondary">
            Call {site.phoneDisplay}
          </a>
          <a
            href={site.mapsDirectionsUrl}
            className="btn btn-ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
