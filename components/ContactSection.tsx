import { site } from "@/data/site-content";

export function ContactSection() {
  return (
    <section
      id="visit"
      className="bg-cream py-16 md:py-20"
      aria-labelledby="visit-heading"
    >
      <div className="container-shell section-pad">
        <div className="grid min-w-0 overflow-hidden rounded-[2rem] border border-green/10 bg-surface shadow-sm lg:grid-cols-2">
          <div className="min-w-0 p-8 md:p-10" id="hours">
            <p className="eyebrow text-green">Find us</p>
            <h2
              id="visit-heading"
              className="mt-3 font-display text-3xl font-semibold text-green"
            >
              Come see why Titusville keeps coming back.
            </h2>
            <p className="mt-4 text-muted">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.state} {site.address.zip}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${site.phoneTel}`} className="btn btn-primary">
                Call {site.phoneDisplay}
              </a>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Open in Maps
              </a>
              <a href={`mailto:${site.email}`} className="btn btn-outline">
                Email us
              </a>
            </div>

            <h3 className="mt-10 font-display text-xl font-semibold text-green">
              Retail hours
            </h3>
            <ul className="mt-4 divide-y divide-green/10">
              <li className="flex items-center justify-between gap-4 py-3 text-sm">
                <span className="font-semibold text-ink">Monday</span>
                <span className="shrink-0 text-muted">Closed</span>
              </li>
              <li className="flex items-center justify-between gap-4 py-3 text-sm">
                <span className="font-semibold text-ink">Tuesday – Saturday</span>
                <span className="shrink-0 text-muted">10am – 7pm</span>
              </li>
              <li className="flex items-center justify-between gap-4 py-3 text-sm">
                <span className="font-semibold text-ink">Sunday</span>
                <span className="shrink-0 text-muted">10am – 3pm</span>
              </li>
            </ul>

            <p className="mt-6 text-sm text-muted">
              Custom cuts & special orders: call ahead and we’ll help you plan it.
            </p>
          </div>

          <div className="min-h-80 min-w-0 overflow-hidden bg-cream-dark">
            <iframe
              title="Map showing Harvest Market at 1306 South Street, Titusville"
              src={site.mapsEmbed}
              className="h-full min-h-80 w-full max-w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
