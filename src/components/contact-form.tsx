"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

type Field = {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
};

const GENERAL_FIELDS: Field[] = [
  { name: "name", label: "Name", required: true },
  { name: "company", label: "Company" },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "load", label: "Boiler size / load (if known)" },
];

const INVESTOR_FIELDS: Field[] = [
  { name: "name", label: "Name", required: true },
  { name: "company", label: "Firm", required: true },
  { name: "email", label: "Email", type: "email", required: true },
];

export function ContactForm({
  kind = "general",
  messageLabel = "Project details",
  submitLabel = "Send →",
  successTitle = "Got it — thanks.",
  successBody = "Your message is on its way to engineering. We respond within two business days.",
}: {
  kind?: "general" | "investor";
  messageLabel?: string;
  submitLabel?: string;
  successTitle?: string;
  successBody?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fields = kind === "investor" ? INVESTOR_FIELDS : GENERAL_FIELDS;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg(null);

    const fd = new FormData(e.currentTarget);
    const payload = { kind, ...Object.fromEntries(fd.entries()) };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Submission failed");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Submission failed");
    }
  }

  if (status === "success") {
    return (
      <div className="mt-12 rounded-2xl border border-line bg-paper-soft p-8">
        <h2 className="font-display text-2xl text-ink">{successTitle}</h2>
        <p className="mt-3 text-ink/70">{successBody}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-brand hover:underline"
        >
          Send another →
        </button>
      </div>
    );
  }

  return (
    <form className="mt-12 space-y-6" onSubmit={onSubmit} noValidate>
      {fields.map((f) => (
        <FieldInput key={f.name} {...f} />
      ))}
      <div>
        <label htmlFor="message" className="block font-display text-sm text-ink">
          {messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="mt-2 w-full rounded-2xl border border-line bg-paper px-4 py-3 text-ink outline-none transition-colors focus:border-brand"
        />
      </div>
      <input
        type="text"
        name="hp"
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      {status === "error" && errorMsg && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center rounded-full bg-brand px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}

function FieldInput({ label, name, type = "text", required }: Field) {
  return (
    <div>
      <label htmlFor={name} className="block font-display text-sm text-ink">
        {label} {required && <span className="text-brand">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-2xl border border-line bg-paper px-4 py-3 text-ink outline-none transition-colors focus:border-brand"
      />
    </div>
  );
}
