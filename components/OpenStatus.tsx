"use client";

import { useEffect, useState } from "react";
import { getOpenStatus } from "@/lib/hours";

export function OpenStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState(() => getOpenStatus());

  useEffect(() => {
    const tick = () => setStatus(getOpenStatus());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${className}`}
      aria-live="polite"
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${status.isOpen ? "bg-emerald-400" : "bg-amber-300"}`}
        aria-hidden="true"
      />
      <span>{status.label}</span>
      <span className="font-medium opacity-80">· {status.detail}</span>
    </div>
  );
}
