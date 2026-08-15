"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gallery, site } from "@/data/site-content";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const active = gallery[activeIndex];

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + gallery.length) % gallery.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % gallery.length);
  };

  return (
    <section
      id="gallery"
      className="bg-green-deep py-12 text-cream md:py-16"
      aria-labelledby="gallery-heading"
    >
      <div className="container-shell section-pad">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold-soft">Fresh from Harvest</p>
            <h2
              id="gallery-heading"
              className="mt-3 font-display text-3xl font-semibold md:text-4xl"
            >
              Take a look inside the market.
            </h2>
            <p className="mt-4 text-cream/75">
              Hand-cut steaks, house-made sausage, fresh produce, and pantry
              favorites—straight from the market floor.
            </p>
          </div>
          <a
            href={site.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost self-start"
          >
            See more on Facebook
          </a>
        </div>

        <div
          className="mt-10"
          role="region"
          aria-roledescription="carousel"
          aria-label="Harvest Market photo gallery"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") showPrevious();
            if (event.key === "ArrowRight") showNext();
          }}
          onTouchStart={(event) => {
            touchStart.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const distance =
              (event.changedTouches[0]?.clientX ?? touchStart.current) -
              touchStart.current;
            if (Math.abs(distance) > 45) {
              if (distance > 0) showPrevious();
              else showNext();
            }
            touchStart.current = null;
          }}
        >
          <figure className="relative h-[20rem] overflow-hidden rounded-3xl border border-white/10 bg-green shadow-2xl sm:h-[24rem] md:h-[26rem]">
            <Image
              key={`${active.src}-backdrop`}
              src={active.src}
              alt=""
              fill
              className="scale-110 object-cover opacity-35 blur-xl"
              sizes="100vw"
              aria-hidden="true"
            />
            <Image
              key={active.src}
              src={active.src}
              alt={active.alt}
              fill
              className="gallery-slide object-contain p-2 sm:p-4"
              sizes="(max-width: 768px) 100vw, 1100px"
            />

            <button
              type="button"
              onClick={showPrevious}
              className="absolute top-1/2 left-3 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-green-deep/80 text-2xl text-cream shadow-lg backdrop-blur transition hover:bg-green-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:left-5"
              aria-label="Show previous gallery photo"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              type="button"
              onClick={showNext}
              className="absolute top-1/2 right-3 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-green-deep/80 text-2xl text-cream shadow-lg backdrop-blur transition hover:bg-green-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-5"
              aria-label="Show next gallery photo"
            >
              <span aria-hidden="true">›</span>
            </button>

            <p
              className="absolute right-4 bottom-4 z-10 rounded-full bg-green-deep/85 px-3 py-1 text-xs font-semibold text-cream backdrop-blur"
              aria-live="polite"
            >
              {activeIndex + 1} / {gallery.length}
            </p>
          </figure>

          <div
            className="mt-4 flex gap-2 overflow-x-auto pb-2"
            aria-label="Choose a gallery photo"
          >
            {gallery.map((item, index) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-20 sm:w-20 ${
                  index === activeIndex
                    ? "border-gold"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
                aria-label={`Show photo ${index + 1}: ${item.label}`}
                aria-current={index === activeIndex ? "true" : undefined}
              >
                <Image
                  src={item.src}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
