"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, ChevronDown, Copy, Loader2, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { memberships } from "@/data/memberships";
import { enquiryTypes, site } from "@/data/site";
import { cn, telHref, whatsappHref } from "@/lib/utils";

type EnquiryType = (typeof enquiryTypes)[number];

type FormValues = {
  name: string;
  phone: string;
  email: string;
  enquiryType: EnquiryType;
  membership: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = "idle" | "preparing" | "ready";

const typeFromQuery = (type: string | null): EnquiryType => {
  switch (type) {
    case "membership":
      return "Membership enquiry";
    case "training":
      return "Program / training enquiry";
    case "trainer":
      return "Trainer enquiry";
    case "visit":
      return "Visit / directions";
    default:
      return "Membership enquiry";
  }
};

function normalisePhone(input: string) {
  const digits = input.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }
  const phone = normalisePhone(values.phone);
  if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address, or leave this blank.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Tell the team a little more — at least 10 characters.";
  }
  return errors;
}

const fieldClass = (invalid: boolean) =>
  cn(
    "w-full border bg-ink px-4 text-[14px] text-fg placeholder:text-fg-muted/70 transition-colors duration-200 focus:outline-none",
    invalid ? "border-accent" : "border-line focus:border-accent",
  );

function Label({
  htmlFor,
  children,
  optional,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-fg-2"
    >
      <span>
        {children}
        {!optional && <span className="ml-1 text-accent">*</span>}
      </span>
      {optional && <span className="text-fg-muted normal-case tracking-normal">Optional</span>}
    </label>
  );
}

export function ContactForm() {
  const params = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);

  const planParam = params.get("plan");
  const prefillPlan = memberships.find((m) => m.id === planParam);

  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    email: "",
    enquiryType: typeFromQuery(params.get("type")),
    membership: prefillPlan?.id ?? "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const [composed, setComposed] = useState("");

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(t);
  }, [copied]);

  const setField = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleBlur = (field: keyof FormValues) => {
    const result = validate(values);
    setErrors((prev) => ({ ...prev, [field]: result[field] }));
  };

  const composeMessage = (v: FormValues) => {
    const lines = [
      "Hello STARS GYM, I would like to enquire.",
      "",
      `Name: ${v.name.trim()}`,
      `Phone: +91 ${normalisePhone(v.phone)}`,
    ];
    if (v.email.trim()) lines.push(`Email: ${v.email.trim()}`);
    lines.push(`Enquiry: ${v.enquiryType}`);
    if (v.membership) {
      const plan = memberships.find((m) => m.id === v.membership);
      if (plan) lines.push(`Membership interest: ${plan.name}`);
    }
    lines.push("", v.message.trim());
    return lines.join("\n");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validate(values);
    setErrors(result);
    const firstError = Object.keys(result)[0] as keyof FormValues | undefined;
    if (firstError) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstError}"]`);
      el?.focus();
      return;
    }
    setStatus("preparing");
    const message = composeMessage(values);
    setComposed(message);
    window.setTimeout(() => {
      setStatus("ready");
      window.scrollTo({
        top: (formRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 140,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }, 900);
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composed);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (status === "ready") {
    return (
      <div className="border border-line bg-ink-card p-6 sm:p-9">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-ink">
          <Check className="h-5 w-5" strokeWidth={2} aria-hidden />
        </span>
        <h2 className="display mt-6 text-[clamp(1.7rem,2.6vw,2.2rem)] text-fg">
          Your enquiry is ready.
        </h2>
        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-fg-2">
          Nothing is sent automatically from this website. Your message has been prepared below —
          send it directly to the gym on WhatsApp, or call to speak to the team.
        </p>

        <div className="mt-7 border border-line bg-ink p-5">
          <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-fg-muted">
            Prepared message
          </p>
          <pre className="mt-3 whitespace-pre-wrap font-sans text-[13px] leading-relaxed text-fg-2">
            {composed}
          </pre>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref(composed)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 flex-1 items-center justify-center gap-2.5 bg-accent font-mono text-[10px] uppercase tracking-[0.22em] text-ink transition-colors hover:bg-accent-hover"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Send on WhatsApp
          </a>
          <a
            href={telHref}
            className="flex h-12 flex-1 items-center justify-center gap-2.5 border border-strong font-mono text-[10px] uppercase tracking-[0.22em] text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            Call the gym
          </a>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={copyMessage}
            className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-fg-muted transition-colors hover:text-fg"
          >
            <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
            {copied ? "Copied to clipboard" : "Copy message"}
          </button>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent hover:underline"
          >
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status === "preparing"}
      className="border border-line bg-ink-card p-6 sm:p-9"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="display text-[clamp(1.7rem,2.6vw,2.2rem)] text-fg">Send an enquiry</h2>
          <p className="mt-2 text-[13px] text-fg-2">
            Fields marked <span className="text-accent">*</span> are required.
          </p>
        </div>
        <span className="hidden font-mono text-[9px] uppercase tracking-[0.22em] text-fg-muted sm:block">
          Frontend only · nothing is auto-sent
        </span>
      </div>

      {prefillPlan && (
        <div className="mt-5 flex items-center justify-between gap-3 border border-accent/30 bg-accent/10 px-4 py-3">
          <p className="text-[12px] text-fg-2">
            Enquiring about <span className="text-accent">{prefillPlan.name}</span> — change anything below.
          </p>
        </div>
      )}

      <div className="mt-7 grid gap-5">
        <div>
          <Label htmlFor="name">Full name</Label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Your full name"
            className={cn(fieldClass(!!errors.name), "h-12")}
          />
          {errors.name && (
            <p id="name-error" className="mt-2 text-[11px] text-accent" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="phone">Phone number</Label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-[12px] text-fg-muted">
                +91
              </span>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                value={values.phone}
                onChange={(e) => setField("phone", e.target.value)}
                onBlur={() => handleBlur("phone")}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                placeholder="10-digit mobile number"
                className={cn(fieldClass(!!errors.phone), "h-12 pl-12")}
              />
            </div>
            {errors.phone && (
              <p id="phone-error" className="mt-2 text-[11px] text-accent" role="alert">
                {errors.phone}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="email" optional>
              Email
            </Label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => setField("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              placeholder="you@example.com"
              className={cn(fieldClass(!!errors.email), "h-12")}
            />
            {errors.email && (
              <p id="email-error" className="mt-2 text-[11px] text-accent" role="alert">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="enquiryType">Enquiry type</Label>
            <div className="relative">
              <select
                id="enquiryType"
                name="enquiryType"
                value={values.enquiryType}
                onChange={(e) => setField("enquiryType", e.target.value as EnquiryType)}
                className={cn(fieldClass(false), "h-12 appearance-none pr-10")}
              >
                {enquiryTypes.map((type) => (
                  <option key={type} value={type} className="bg-ink text-fg">
                    {type}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted"
                strokeWidth={1.5}
                aria-hidden
              />
            </div>
          </div>
          <div>
            <Label htmlFor="membership" optional>
              Membership interest
            </Label>
            <div className="relative">
              <select
                id="membership"
                name="membership"
                value={values.membership}
                onChange={(e) => setField("membership", e.target.value)}
                className={cn(fieldClass(false), "h-12 appearance-none pr-10")}
              >
                <option value="" className="bg-ink text-fg">
                  Not sure yet
                </option>
                {memberships.map((plan) => (
                  <option key={plan.id} value={plan.id} className="bg-ink text-fg">
                    {plan.name} · {plan.duration}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted"
                strokeWidth={1.5}
                aria-hidden
              />
            </div>
          </div>
        </div>

        <div>
          <Label htmlFor="message">Message</Label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(e) => setField("message", e.target.value)}
            onBlur={() => handleBlur("message")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            placeholder="Tell the team about your goals, the plan you are considering, or any questions…"
            className={cn(fieldClass(!!errors.message), "resize-none py-3")}
          />
          {errors.message && (
            <p id="message-error" className="mt-2 text-[11px] text-accent" role="alert">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          disabled={status === "preparing"}
          className="w-full sm:w-auto"
          arrow={status === "preparing" ? false : "right"}
        >
          {status === "preparing" ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} aria-hidden />
              Preparing…
            </span>
          ) : (
            "Prepare enquiry"
          )}
        </Button>
        <p className="max-w-[16rem] text-[10px] leading-relaxed text-fg-muted">
          This form prepares your message locally — it does not transmit data. You choose how to
          send it.
        </p>
      </div>

      <p className="mt-6 border-t border-line pt-4 text-[10px] leading-relaxed text-fg-muted">
        Prefer to talk? Call{" "}
        <a href={telHref} className="text-fg-2 underline-offset-2 hover:text-accent hover:underline">
          {site.phone.display}
        </a>{" "}
        or message on{" "}
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="text-fg-2 underline-offset-2 hover:text-accent hover:underline"
        >
          WhatsApp
        </a>
        .
      </p>
    </form>
  );
}
