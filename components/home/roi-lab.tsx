"use client";

import { Loader2 } from "lucide-react";
import { useId, useState } from "react";
import { industries, industryGroups, platforms, type Industry, type Platform, type Words } from "@/content/ad-costs";
import { aboutPerMonth, aboutRupees, estimateAds, rupees } from "@/lib/ad-estimate";
import { sendLead } from "@/lib/send-lead";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const defaultWords: Words = { enquiries: "People who contact you", customers: "New customers", customer: "customer" };

export function RoiLab() {
  const [platform, setPlatform] = useState<Platform>("google");
  const [industry, setIndustry] = useState<Industry>("education");
  const [budget, setBudget] = useState(30000);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "invalid">("idle");
  const uid = useId();

  const business = industries[industry];
  const words = { ...defaultWords, ...business.words };
  const estimate = estimateAds(budget, business[platform].enquiryCost, business[platform].buyers);
  const results = [
    { label: words.enquiries, value: aboutPerMonth(estimate.enquiries) },
    { label: words.customers, value: aboutPerMonth(estimate.customers) },
    { label: `Cost of one ${words.customer}`, value: aboutRupees(estimate.costPerCustomer) }
  ];

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Keep a reference: React clears event.currentTarget once this function awaits.
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();

    if (name.length < 2 || !EMAIL_RE.test(email)) {
      setStatus("invalid");
      return;
    }

    try {
      setStatus("loading");
      await sendLead({
        name,
        email,
        goal: "ROI Lab Forecast",
        budget: rupees(budget),
        message: [
          `Ads on: ${platforms[platform].label}`,
          `Business: ${business.label}`,
          ...results.map(({ label, value }) => `${label}: ${value}`)
        ].join("\n")
      });
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="roi" className="px-5 pb-12 pt-6 sm:px-6 sm:pb-20 sm:pt-10">
      <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
          <fieldset>
            <legend className="mb-1.5 font-medium">Where will you run ads?</legend>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(platforms) as Platform[]).map((key) => (
                <label
                  key={key}
                  className="flex min-h-[52px] cursor-pointer items-center justify-center rounded-xl border-[1.5px] border-[var(--field-border)] px-3 py-2 text-center font-medium leading-tight has-[:checked]:border-[var(--text)] has-[:checked]:bg-soft has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2"
                >
                  <input
                    type="radio"
                    name={`${uid}-platform`}
                    value={key}
                    checked={platform === key}
                    onChange={() => setPlatform(key)}
                    className="sr-only"
                  />
                  {platforms[key].label}
                </label>
              ))}
            </div>
          </fieldset>

          <label htmlFor={`${uid}-industry`} className="mb-1.5 mt-5 block font-medium">
            Your business
          </label>
          <select
            id={`${uid}-industry`}
            className="field"
            value={industry}
            onChange={(event) => setIndustry(event.target.value as Industry)}
          >
            {industryGroups.map(({ group, keys }) => (
              <optgroup key={group} label={group}>
                {keys.map((key) => (
                  <option key={key} value={key}>
                    {industries[key].label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>

          <label htmlFor={`${uid}-budget`} className="mt-5 block font-medium">
            Your monthly ad budget
          </label>
          <p className="mt-1 text-3xl font-bold tabular-nums">{rupees(budget)}</p>
          <input
            id={`${uid}-budget`}
            type="range"
            min={10000}
            max={300000}
            step={5000}
            value={budget}
            aria-valuetext={rupees(budget)}
            onChange={(event) => setBudget(Number(event.target.value))}
            className="mt-3 h-8 w-full accent-accent-tertiary"
          />
        </div>

        <div className="panel-blue rounded-2xl p-5 sm:p-7">
          <h2 className="font-display text-xl font-bold">Approximate result</h2>
          <dl aria-live="polite" className="mt-2 divide-y divide-border">
            {results.map(({ label, value }) => (
              <div key={label} className="py-4">
                <dt>{label}</dt>
                <dd className="mt-0.5 text-2xl font-bold tabular-nums sm:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-border pt-4 text-[15px] text-muted">
            Note: these numbers are approximate. Your results may vary with your area, offer and competition. 18% GST and our
            fee are extra.
          </p>
        </div>

        <form
          className="rounded-2xl bg-soft p-5 sm:p-7 lg:col-span-2"
          onSubmit={handleSubmit}
          noValidate
          onChange={() => status !== "loading" && setStatus("idle")}
        >
          <h2 className="font-display text-xl font-bold">Check these numbers with us</h2>
          <p className="mt-1.5 text-muted">We will look at them for your business and your area, and get back to you.</p>
          <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <div>
              <label htmlFor={`${uid}-name`} className="mb-1.5 block text-[15px] font-medium">
                Your name
              </label>
              <input id={`${uid}-name`} name="name" autoComplete="name" className="field" />
            </div>
            <div>
              <label htmlFor={`${uid}-email`} className="mb-1.5 block text-[15px] font-medium">
                Email
              </label>
              <input id={`${uid}-email`} name="email" type="email" autoComplete="email" className="field" />
            </div>
            <button type="submit" disabled={status === "loading"} className="btn btn-cta">
              {status === "loading" ? <Loader2 size={18} className="animate-spin" /> : null}
              Send my numbers
            </button>
          </div>
          <p role="status" className="mt-3 font-medium empty:hidden">
            {status === "success" && "Got it. We will get back to you within one working day."}
            {status === "invalid" && "Please enter your name and a valid email address."}
            {status === "error" && "That did not go through. Please call +91 78922 18476."}
          </p>
        </form>
      </div>
    </section>
  );
}
