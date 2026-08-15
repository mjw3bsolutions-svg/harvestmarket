"use client";

import { useEffect } from "react";

export function MotionObserver() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main > section:not(#top), #specialties article, #reviews blockquote, #gallery figure",
      ),
    );

    targets.forEach((target, index) => {
      target.classList.add("reveal-target");
      target.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
    });

    document.documentElement.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -48px" },
    );

    targets.forEach((target) => observer.observe(target));

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        document.documentElement.style.setProperty("--scroll-y", String(y));
        document.documentElement.classList.toggle("is-scrolled", y > 24);
      });
    };

    if (!reduceMotion) {
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove("motion-ready", "is-scrolled");
      document.documentElement.style.removeProperty("--scroll-y");
      targets.forEach((target) => {
        target.classList.remove("reveal-target", "reveal-visible");
        target.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return null;
}
