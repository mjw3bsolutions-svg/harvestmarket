import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EmploymentApplicationForm } from "@/components/EmploymentApplicationForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Employee Application",
  description:
    "Apply to join the Harvest Market team in Titusville, Florida. Share your name, contact info, and a brief note.",
  alternates: {
    canonical: "/employee-application",
  },
};

export default function EmployeeApplicationPage() {
  return (
    <>
      <Header />
      <main id="main" className="min-w-0 flex-1">
        <section className="bg-green-deep text-cream">
          <div className="container-shell section-pad grid gap-10 py-14 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-20">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold-soft">Join the Harvest team</p>
              <h1 className="mt-4 font-display text-4xl leading-tight font-semibold sm:text-5xl">
                Employee application
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-cream/80">
                Interested in joining the team? Share your name, contact info,
                and a brief note—we’ll be in touch.
              </p>
              <Link
                href="/"
                className="mt-7 inline-flex text-sm font-semibold text-gold-soft underline decoration-gold-soft/40 underline-offset-4 hover:text-cream"
              >
                ← Back to Harvest Market
              </Link>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/15 shadow-2xl sm:aspect-[3/4] sm:max-h-[28rem]">
              <Image
                src="/images/gallery-owners.png"
                alt="Harvest Market owners standing together at the butcher counter"
                fill
                priority
                className="object-cover object-[center_20%]"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
          </div>
        </section>

        <section className="bg-cream py-14 md:py-20">
          <div className="container-shell section-pad grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <aside className="space-y-6 lg:sticky lg:top-28">
              <div>
                <p className="eyebrow text-green">Before you apply</p>
                <h2 className="mt-3 font-display text-3xl font-semibold text-green">
                  A few helpful details
                </h2>
              </div>

              <div className="rounded-3xl bg-green p-6 text-cream">
                <ol className="space-y-5">
                  <li className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold font-bold text-green-deep">
                      1
                    </span>
                    <p className="pt-1 text-sm leading-relaxed text-cream/85">
                      Fill in your name, email, phone, and a short brief.
                    </p>
                  </li>
                  <li className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold font-bold text-green-deep">
                      2
                    </span>
                    <p className="pt-1 text-sm leading-relaxed text-cream/85">
                      Hit submit and your application is emailed straight to
                      Harvest Market.
                    </p>
                  </li>
                  <li className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold font-bold text-green-deep">
                      3
                    </span>
                    <p className="pt-1 text-sm leading-relaxed text-cream/85">
                      Or stop by the market during retail hours if you prefer
                      to apply in person.
                    </p>
                  </li>
                </ol>
              </div>

              <div className="rounded-3xl border border-green/10 bg-surface p-6">
                <p className="font-display text-xl font-semibold text-green">
                  Prefer to follow up in person?
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Visit {site.address.street} during retail hours or call{" "}
                  <a
                    href={`tel:${site.phoneTel}`}
                    className="font-semibold text-rust hover:underline"
                  >
                    {site.phoneDisplay}
                  </a>
                  .
                </p>
                <p className="mt-3 text-sm text-muted">
                  Tuesday–Saturday: 10am–7pm
                  <br />
                  Sunday: 10am–3pm
                  <br />
                  Monday: Closed
                </p>
              </div>
            </aside>

            <div className="rounded-3xl border border-green/10 bg-surface p-6 shadow-sm sm:p-8 md:p-10">
              <EmploymentApplicationForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
