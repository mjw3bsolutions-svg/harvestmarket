"use client";

import type { FormEvent } from "react";
import { useState } from "react";

const fieldClass =
  "mt-2 w-full rounded-xl border border-green/20 bg-surface px-4 py-3 text-ink outline-none transition placeholder:text-muted/60 focus:border-gold focus:ring-3 focus:ring-gold/20 disabled:opacity-60";

const labelClass = "block text-sm font-semibold text-green";

export function EmploymentApplicationForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    setStatus("sending");
    setError("");

    const data = new FormData(form);
    const payload = {
      firstName: String(data.get("firstName") ?? "").trim(),
      lastName: String(data.get("lastName") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      brief: String(data.get("brief") ?? "").trim(),
    };

    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        throw new Error(result?.error || "Unable to send application.");
      }

      form.reset();
      setStatus("sent");
    } catch (submitError) {
      setStatus("error");
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to send application.",
      );
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl bg-cream p-6 sm:p-8">
        <p className="font-display text-2xl font-semibold text-green">
          Application sent
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Thanks for applying. Harvest Market has received your information and
          will follow up if there’s a fit.
        </p>
        <button
          type="button"
          className="btn btn-outline mt-6"
          onClick={() => setStatus("idle")}
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          First name
          <input
            className={fieldClass}
            type="text"
            name="firstName"
            autoComplete="given-name"
            required
            disabled={status === "sending"}
          />
        </label>
        <label className={labelClass}>
          Last name
          <input
            className={fieldClass}
            type="text"
            name="lastName"
            autoComplete="family-name"
            required
            disabled={status === "sending"}
          />
        </label>
        <label className={labelClass}>
          Email
          <input
            className={fieldClass}
            type="email"
            name="email"
            autoComplete="email"
            required
            disabled={status === "sending"}
          />
        </label>
        <label className={labelClass}>
          Phone number
          <input
            className={fieldClass}
            type="tel"
            name="phone"
            autoComplete="tel"
            required
            disabled={status === "sending"}
          />
        </label>
      </div>

      <label className={labelClass}>
        Brief
        <textarea
          className={fieldClass}
          name="brief"
          rows={5}
          required
          disabled={status === "sending"}
          placeholder="A short note about yourself, availability, or the role you’re interested in"
        />
      </label>

      {status === "error" ? (
        <p className="rounded-xl border border-rust/20 bg-rust/5 px-4 py-3 text-sm text-rust">
          {error}
        </p>
      ) : null}

      <div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending…" : "Submit application"}
        </button>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Your application is emailed directly to Harvest Market. You do not
          need to open your email app.
        </p>
      </div>
    </form>
  );
}
