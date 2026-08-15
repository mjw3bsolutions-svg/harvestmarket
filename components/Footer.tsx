import Image from "next/image";
import Link from "next/link";
import { commitment, site } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="border-t border-green/10 bg-green-deep text-cream">
      <div className="container-shell section-pad grid gap-8 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="inline-flex rounded-2xl bg-cream px-5 py-4">
            <Image
              src="/images/logo.png"
              alt="Harvest Market — Meat, Produce, Deli — Titusville, Florida"
              width={2386}
              height={1594}
              className="h-16 w-auto object-contain"
            />
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/75">
            {commitment}
          </p>
        </div>

        <div>
          <p className="text-sm font-bold tracking-wide text-gold-soft uppercase">
            Visit
          </p>
          <p className="mt-3 text-sm text-cream/80">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.state} {site.address.zip}
          </p>
          <a
            href={`tel:${site.phoneTel}`}
            className="mt-3 inline-block text-sm font-semibold text-gold-soft hover:underline"
          >
            {site.phoneDisplay}
          </a>
        </div>

        <div>
          <p className="text-sm font-bold tracking-wide text-gold-soft uppercase">
            Connect
          </p>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-cream">
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cream"
              >
                Follow us on Facebook
              </a>
            </li>
            <li>
              <Link href="/#specialties" className="hover:text-cream">
                Specialties
              </Link>
            </li>
            <li>
              <Link href="/employee-application" className="hover:text-cream">
                Employee application
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-cream/55">
        Pitch demo concept for {site.name} · Not the live production site
      </div>
    </footer>
  );
}
