"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";

interface ContactFormProps {
  inquiryTypes: string[];
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  inquiryType: string;
  message: string;
}

export function ContactForm({ inquiryTypes }: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    company: "",
    email: "",
    phone: "",
    inquiryType: inquiryTypes[0] ?? "General Inquiry",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ message: string; refId: string } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setSubmitting(true);
    setErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = (await res.json()) as {
        status?: string;
        message?: string;
        errors?: Record<string, string>;
        referenceId?: string;
      };

      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        setServerError(json.message ?? "Please review the form and try again.");
        return;
      }

      setSuccess({
        message:
          json.message ??
          "Thank you for reaching out. Our team will connect with you shortly.",
        refId: json.referenceId ?? "PRS-LOGGED",
      });
      setForm({
        name: "",
        company: "",
        email: "",
        phone: "",
        inquiryType: inquiryTypes[0] ?? "General Inquiry",
        message: "",
      });
    } catch {
      setServerError(
        "Unable to submit right now. Please write directly to connect@prosira.in."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="border border-amberx bg-white/80 p-8 backdrop-blur-sm sm:p-10">
        <div className="flex items-center gap-3 text-amberx-deep">
          <CheckCircle2 className="h-6 w-6" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
            Transmission Confirmed
          </span>
        </div>
        <h3 className="mt-4 font-display text-3xl font-semibold text-ink">
          Message Received.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {success.message}
        </p>
        <p className="mt-5 inline-block border border-ink/12 bg-canvas px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
          REF: {success.refId}
        </p>
        <div className="mt-7">
          <button
            type="button"
            onClick={() => setSuccess(null)}
            className="rounded-[2px] border border-ink bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:border-amberx hover:bg-amberx hover:text-ink"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    "w-full rounded-[2px] border border-ink/20 bg-white/75 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-amberx focus:bg-white focus:outline-none transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-ink/12 bg-white/65 p-5 backdrop-blur-sm sm:p-9"
      noValidate
    >
      <div className="mb-7 flex flex-wrap items-center justify-between gap-2 border-b border-ink/12 pb-4">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
          Inquiry Dispatch
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-amberx-deep">
          POST /api/contact
        </span>
      </div>

      {serverError && (
        <div className="mb-5 border border-red-500/30 bg-red-50 px-4 py-3 text-xs text-red-700">
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
          >
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputBase}
            required
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
          >
            Company / Organization
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={form.company}
            onChange={handleChange}
            placeholder="Your business name"
            className={inputBase}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
          >
            Business Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className={inputBase}
            required
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
          >
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 XXXXX XXXXX"
            className={inputBase}
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="inquiryType"
          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
        >
          Platform / Topic
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          value={form.inquiryType}
          onChange={handleChange}
          className={inputBase}
        >
          {inquiryTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
        >
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your trade goals, products, or collaboration requirements..."
          className={`${inputBase} resize-y`}
          required
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
      </div>

      <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/50">
          Response within 1–2 business days
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex w-full items-center justify-center gap-2.5 rounded-[2px] border border-ink bg-ink px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-amberx hover:bg-amberx hover:text-ink disabled:opacity-60 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Connect With Prosira</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
