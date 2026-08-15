"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { navLinks, site } from "@/data/site-content";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-green/10 bg-cream/90 backdrop-blur">
      <div className="container-shell section-pad flex h-20 items-center justify-between gap-4 md:h-24">
        <Link href="/" className="flex items-center" aria-label="Harvest Market home">
          <Image
            src="/images/logo.png"
            alt="Harvest Market — Meat, Produce, Deli — Titusville, Florida"
            width={2386}
            height={1594}
            className="h-12 w-auto object-contain sm:h-14 md:h-16"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-6" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-ink/80 transition hover:text-green"
            >
              {link.label}
            </Link>
          ))}
          <a href={`tel:${site.phoneTel}`} className="btn btn-primary py-2.5 text-sm">
            Call {site.phoneDisplay}
          </a>
        </nav>

        <button
          type="button"
          className="btn btn-outline px-3 py-2 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-green/10 bg-cream px-5 py-4 lg:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2 text-base font-semibold text-ink hover:bg-cream-dark"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${site.phoneTel}`}
              className="btn btn-primary mt-2"
              onClick={() => setOpen(false)}
            >
              Call {site.phoneDisplay}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
