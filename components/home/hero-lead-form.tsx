"use client";

import { CheckCircle2, Loader2, MapPin } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { countries } from "@/content/countries";
import { sendLead } from "@/lib/send-lead";
import { CTA_LABEL, WhatsAppLink } from "@/components/ui/cta";

const serviceOptions = [
  "Digital Marketing",
  "Website Development",
  "Social Media Management",
  "Performance Marketing",
  "AI Video Creation",
  "SEO & Content",
  "App Development",
  "Marketing Automation & CRM"
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Errors = { name?: string; phone?: string; email?: string };

function validatePhone(digits: string, lengths: number[]): string | undefined {
  if (!digits) return "Phone number is required.";
  if (!/^\d+$/.test(digits)) return "Digits only — no spaces or symbols.";
  if (lengths.length > 0) {
    if (!lengths.includes(digits.length)) {
      return `Enter a valid ${lengths.join(" or ")}-digit number.`;
    }
  } else if (digits.length < 6 || digits.length > 14) {
    return "Enter a valid phone number.";
  }
  return undefined;
}

export function HeroLeadForm({ defaultService, branchName }: { defaultService?: string; branchName?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [countryCode, setCountryCode] = useState(countries[0].code);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const uid = useId();
  const fid = (field: string) => `${uid}-${field}`;

  const options = useMemo(
    () =>
      defaultService && !serviceOptions.includes(defaultService) ? [defaultService, ...serviceOptions] : serviceOptions,
    [defaultService]
  );

  const activeCountry = countries.find((c) => c.code === countryCode) ?? countries[0];

  const validate = (): Errors => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    const phoneErr = validatePhone(phone.replace(/\D/g, ""), activeCountry.lengths);
    if (phoneErr) next.phone = phoneErr;
    if (!EMAIL_RE.test(email.trim())) next.email = "Enter a valid email address.";
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (formData.get("company")) {
      setStatus("success");
      return;
    }

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstField = Object.keys(found)[0];
      document.getElementById(fid(firstField))?.focus();
      return;
    }

    const service = formData.get("service");
    const payload = {
      name: name.trim(),
      phone: `${countryCode} ${phone.replace(/\D/g, "")}`,
      email: email.trim(),
      goal: service,
      budget: "",
      message: branchName
        ? `Service requested: ${service} | Preferred branch: ${branchName}`
        : `Service requested: ${service}`
    };

    try {
      setStatus("loading");
      await sendLead(payload);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-surface px-6 py-12 text-center text-foreground" role="status">
        <CheckCircle2 size={56} className="mx-auto text-[#0f9d58]" />
        <h3 className="mt-4 font-display text-2xl font-bold">Got it. Thank you!</h3>
        <p className="mx-auto mt-3 max-w-xs text-muted">
          We will call you within one working day with a plan for your goal.
        </p>
        <WhatsAppLink className="mt-6 w-full">Chat now on WhatsApp</WhatsAppLink>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setName("");
            setPhone("");
            setEmail("");
            setErrors({});
          }}
          className="mt-2 min-h-[48px] w-full font-medium text-muted underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const label = "mb-1.5 block text-[15px] font-medium";
  const field = (error?: string) => `field ${error ? "field-error" : ""}`;
  const errorText = (key: keyof Errors) =>
    errors[key] ? (
      <p id={fid(`${key}-error`)} className="mt-1.5 text-sm font-medium text-accent-primary" role="alert">
        {errors[key]}
      </p>
    ) : null;

  return (
    <div className="rounded-2xl bg-surface p-5 text-foreground sm:p-7">
      <h3 className="pr-12 font-display text-xl font-bold leading-snug sm:text-2xl">Get your growth plan</h3>
      <p className="mt-1.5 pr-8 text-muted">Fill this in and we will call you within one working day.</p>
      {branchName && (
        <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-soft px-3 py-2 text-[15px]">
          <MapPin size={16} className="text-accent-primary" />
          {branchName} branch
        </p>
      )}

      <form className="mt-5 space-y-4" onSubmit={handleSubmit} noValidate>
        <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <div>
          <label htmlFor={fid("name")} className={label}>
            Your name
          </label>
          <input
            id={fid("name")}
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => name && setErrors((prev) => ({ ...prev, name: validate().name }))}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? fid("name-error") : undefined}
            className={field(errors.name)}
          />
          {errorText("name")}
        </div>

        <div>
          <label htmlFor={fid("phone")} className={label}>
            Phone number
          </label>
          <div className="flex gap-2">
            <select
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => {
                setCountryCode(e.target.value);
                setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              className={`${field(errors.phone)} !w-[116px] shrink-0 !pl-3 !pr-8`}
            >
              {countries.map((c) => (
                <option key={c.iso} value={c.code}>
                  {c.flag} {c.code}
                </option>
              ))}
            </select>
            <input
              id={fid("phone")}
              name="phone"
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ""))}
              onBlur={() => phone && setErrors((prev) => ({ ...prev, phone: validate().phone }))}
              autoComplete="tel-national"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? fid("phone-error") : undefined}
              className={`${field(errors.phone)} min-w-0 flex-1`}
            />
          </div>
          {errorText("phone")}
        </div>

        <div>
          <label htmlFor={fid("email")} className={label}>
            Email
          </label>
          <input
            id={fid("email")}
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => email && setErrors((prev) => ({ ...prev, email: validate().email }))}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? fid("email-error") : undefined}
            className={field(errors.email)}
          />
          {errorText("email")}
        </div>

        <div>
          <label htmlFor={fid("service")} className={label}>
            What do you need?
          </label>
          <select
            id={fid("service")}
            name="service"
            required
            defaultValue={defaultService ?? options[0]}
            key={defaultService}
            className="field"
          >
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={status === "loading"} className="btn btn-cta w-full">
          {status === "loading" ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Sending
            </>
          ) : (
            CTA_LABEL
          )}
        </button>
        {status === "error" && (
          <p className="text-[15px] font-medium text-accent-primary" role="alert">
            That did not go through. Please call +91 78922 18476 or email info@digitalhub360.in
          </p>
        )}
        <p className="text-center text-sm text-muted">No spam. We only contact you about your enquiry.</p>
      </form>
    </div>
  );
}
