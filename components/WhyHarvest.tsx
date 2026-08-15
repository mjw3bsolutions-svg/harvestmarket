import { whyHarvest } from "@/data/site-content";

export function WhyHarvest() {
  return (
    <section className="bg-green text-cream" aria-labelledby="why-heading">
      <div className="container-shell section-pad py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold-soft">Why Harvest</p>
          <h2
            id="why-heading"
            className="mt-3 font-display text-3xl font-semibold md:text-4xl"
          >
            Fresh food, personal service, and a market that feels like home.
          </h2>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {whyHarvest.map((item) => (
            <li
              key={item.title}
              className="rounded-3xl border border-white/10 bg-green-deep p-6"
            >
              <h3 className="font-display text-xl font-semibold text-gold-soft">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/85">
                {item.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
