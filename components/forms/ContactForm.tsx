"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { categories } from "@/data/categories";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/cn";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

interface Values {
  name: string;
  phone: string;
  email: string;
  category: string;
  message: string;
}

type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", phone: "", email: "", category: "", message: "" };

/** Accepts Pakistani mobile/landline formats and international numbers. */
const PHONE_RE = /^(\+?\d[\d\s-]{8,15}\d)$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** When true, the form posts to /api/contact (which forwards to CONTACT_WEBHOOK_URL). */
const SERVER_ENABLED = process.env.NEXT_PUBLIC_CONTACT_FORM_ENABLED === "true";

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!PHONE_RE.test(v.phone.trim())) e.phone = "Please enter a valid phone number, e.g. 0300 1234567.";
  if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address or leave it empty.";
  if (!v.category) e.category = "Please choose a product category.";
  if (v.message.trim().length < 10) e.message = "Please tell us a little about your requirement (at least 10 characters).";
  return e;
}

function composeMessage(v: Values) {
  return [
    "Assalam-o-Alaikum! I am sending an inquiry from the Automatica website.",
    "",
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    v.email.trim() ? `Email: ${v.email.trim()}` : null,
    `Product category: ${v.category}`,
    "",
    `Requirement: ${v.message.trim()}`,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

export function ContactForm({ defaultCategory = "" }: { defaultCategory?: string }) {
  const [values, setValues] = useState<Values>({ ...empty, category: defaultCategory });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "whatsapp" | "error">("idle");

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }

    // Honeypot: bots fill hidden fields, people do not.
    const hp = (e.currentTarget.elements.namedItem("company") as HTMLInputElement | null)?.value;
    if (hp) return;

    if (!SERVER_ENABLED) {
      // WhatsApp fallback: opens a chat with every detail pre-filled.
      window.open(whatsappLink(composeMessage(values)), "_blank", "noopener,noreferrer");
      setStatus("whatsapp");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setValues({ ...empty });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent" || status === "whatsapp") {
    return (
      <div className="flex flex-col items-start rounded-3xl border border-line bg-white p-8 shadow-card md:p-10" role="status">
        <span className="grid size-14 place-items-center rounded-2xl bg-ice text-brand">
          <CheckCircle2 className="size-7" aria-hidden />
        </span>
        <h3 className="mt-6 text-2xl font-black">
          {status === "sent" ? "Thank you, your inquiry has been sent." : "Your WhatsApp message is ready."}
        </h3>
        <p className="mt-3 leading-relaxed text-slate">
          {status === "sent"
            ? "Our team will contact you on the phone number you shared."
            : "We opened WhatsApp with your details filled in. Press send in WhatsApp to deliver your inquiry. If it did not open, use the button below."}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {status === "whatsapp" && (
            <a
              href={whatsappLink(composeMessage(values))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-whatsapp px-6 font-display font-semibold text-white"
            >
              <WhatsAppIcon className="size-5" /> Open WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setValues({ ...empty });
            }}
            className="inline-flex h-12 items-center rounded-full border border-line px-6 font-display font-semibold text-navy hover:border-brand hover:text-brand"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8 md:p-10" aria-describedby="cf-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full Name" error={errors.name} required>
          <input id="cf-name" name="name" autoComplete="name" value={values.name} onChange={set("name")} className={inputCls(errors.name)} placeholder="Your full name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} />
        </Field>
        <Field id="phone" label="Phone Number" error={errors.phone} required>
          <input id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} className={inputCls(errors.phone)} placeholder="03XX XXXXXXX" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "cf-phone-err" : undefined} />
        </Field>
        <Field id="email" label="Email Address" hint="Optional" error={errors.email}>
          <input id="cf-email" name="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} className={inputCls(errors.email)} placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "cf-email-err" : undefined} />
        </Field>
        <Field id="category" label="Product Category" error={errors.category} required>
          <select id="cf-category" name="category" value={values.category} onChange={set("category")} className={cn(inputCls(errors.category), "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23647789%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-11", !values.category && "text-slate/70")} aria-invalid={!!errors.category} aria-describedby={errors.category ? "cf-category-err" : undefined}>
            <option value="" disabled>
              Choose a category
            </option>
            {categories.map((c) => (
              <option key={c.slug} value={c.name}>
                {c.name}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </Field>
        <Field id="message" label="Message" error={errors.message} required className="sm:col-span-2">
          <textarea id="cf-message" name="message" rows={5} value={values.message} onChange={set("message")} className={cn(inputCls(errors.message), "h-auto resize-y py-3.5")} placeholder="Tell us about the opening, location, approximate size and anything else that would help." aria-invalid={!!errors.message} aria-describedby={errors.message ? "cf-message-err" : undefined} />
        </Field>
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      </div>

      {status === "error" && (
        <p className="mt-5 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" role="alert">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>
            We could not send your inquiry right now.{" "}
            <a className="font-semibold underline" href={whatsappLink(composeMessage(values))} target="_blank" rel="noopener noreferrer">
              Send it on WhatsApp instead
            </a>
            .
          </span>
        </p>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="cf-note" className="text-[0.8125rem] leading-relaxed text-slate sm:max-w-xs">
          {SERVER_ENABLED
            ? "Your details are only used to respond to your inquiry."
            : "Submitting opens WhatsApp with your details filled in, ready to send to our team."}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-brand px-7 font-display font-semibold text-white shadow-[0_10px_24px_-12px_rgb(22_135_217/0.8)] transition-colors hover:bg-brand-600 disabled:opacity-70"
        >
          {status === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : SERVER_ENABLED ? <Send className="size-4" aria-hidden /> : <WhatsAppIcon className="size-4" />}
          {status === "sending" ? "Sending…" : "Send Inquiry"}
        </button>
      </div>
    </form>
  );
}

function inputCls(error?: string) {
  return cn(
    "h-13 w-full rounded-xl border bg-mist px-4 text-[0.9375rem] text-ink transition-colors placeholder:text-slate/60",
    "focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10 focus:outline-none",
    error ? "border-red-400 bg-red-50/40" : "border-line",
  );
}

function Field({
  id,
  label,
  hint,
  error,
  required,
  className,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={`cf-${id}`} className="mb-2 flex items-center justify-between font-display text-sm font-semibold text-navy">
        <span>
          {label}
          {required && <span className="ml-0.5 text-brand" aria-hidden>*</span>}
        </span>
        {hint && <span className="text-xs font-medium text-slate">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`cf-${id}-err`} className="mt-1.5 text-[0.8125rem] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
