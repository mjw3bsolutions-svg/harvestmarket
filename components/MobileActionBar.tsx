"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site-content";

export function MobileActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-green/15 bg-cream/95 px-3 py-2 shadow-[0_-8px_30px_rgba(44,36,27,0.12)] backdrop-blur md:hidden transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      role="navigation"
      aria-label="Quick actions"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${site.phoneTel}`}
          className="btn btn-primary rounded-2xl px-2 py-3 text-sm"
        >
          Call
        </a>
          <a
            href={site.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary rounded-2xl px-2 py-3 text-sm"
          >
            Directions
          </a>
        <a href="#hours" className="btn btn-outline rounded-2xl px-2 py-3 text-sm">
          Hours
        </a>
      </div>
    </div>
  );
}
