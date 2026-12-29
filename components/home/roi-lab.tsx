"use client";

import { Loader2 } from "lucide-react";
import { useId, useState } from "react";
import { industries, industryGroups, platforms, type Industry, type Platform, type Range, type Words } from "@/content/ad-costs";
import { countRange, estimateAds, roughly, rupeeRange, rupees } from "@/lib/ad-estimate";
import { sendLead } from "@/lib/send-lead";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Digits typed by the visitor, or null when the box is empty or not usable. */
function typedNumber(text: string, max: number) {
  const value = Number(text.replace(/[,₹\s]/g, ""));
  return text.trim() && Number.isFinite(value) && value > 0 && value <= max ? value : null;
}

const defaultWords: Words = { enquiry: "enquiry", enquiries: "enquiries", customer: "customer", customers: "customers" };
const capital = (word: string) => word[0].toUpperCase() + word.slice(1);

export function RoiLab() {
  const [platform, setPlatform] = useState<Platform>("google");
  const [industry, setIndustry] = useState<Industry>("education");
  const [budget, setBudget] = useState(30000);
  const [ownCost, setOwnCost] = useState("");
  const [ownBuyers, setOwnBuyers] = useState("");
  const [profitText, setProfitText] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "invalid">("idle");
  const uid = useId();

  const business = industries[industry];
  const typical = business[platform];
  const words = { ...defaultWords, ...business.words };
  const cost = typedNumber(ownCost, 100000);
  const buyers = typedNumber(ownBuyers, 100);
  const profit = typedNumber(profitText, 100000000);
  const costRange: Range = cost ? [cost, cost] : typical.enquiryCost;
  const buyersRange: Range = buyers ? [buyers, buyers] : typical.buyers;

  const result = estimateAds(budget, costRange, buyersRange);
  const company = platforms[platform].company;
  const breakEven = rupees(roughly(result.costPerCustomer.middle));
  const months = Math.ceil(1 / result.customers.middle);
  const balance = profit ? result.customers.middle * profit - result.paid : 0;

  // Own numbers belong to one kind of ad for one kind of business, so a new choice starts fresh.
  const choose = (change: () => void) => {
    change();
    setOwnCost("");
    setOwnBuyers("");
    setProfitText("");
  };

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
          `Monthly bill with GST: ${rupees(result.paid)}`,
          `${capital(words.enquiries)}: ${countRange(result.enquiries)}`,
          `${capital(words.customers)}: ${countRange(result.customers)}`,
          `Cost of one ${words.customer}: ${rupeeRange(result.costPerCustomer)}`,
          cost && `Their own cost per ${words.enquiry}: ${rupees(cost)}`,
          buyers && `Their own ${words.customers} per 100 ${words.enquiries}: ${buyers}`,
          profit && `Their profit from one ${words.customer}: ${rupees(profit)}`
        ]
          .filter(Boolean)
          .join("\n")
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
                    onChange={() => choose(() => setPlatform(key))}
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
            onChange={(event) => choose(() => setIndustry(event.target.value as Industry))}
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
          <p className="text-[15px] text-muted">
            {company} adds 18% GST, so you pay {rupees(result.paid)}.
          </p>

          <details className="mt-5 rounded-xl border border-border px-4">
            <summary className="min-h-[52px] cursor-pointer py-3 font-medium">I know my own numbers</summary>
            <div className="grid gap-4 pb-5 pt-2">
              <NumberField
                label={`What one ${words.enquiry} costs you, before GST (₹)`}
                value={ownCost}
                onChange={setOwnCost}
                placeholder={`Usually ${typical.enquiryCost[0]} to ${typical.enquiryCost[1]}`}
                wrong={Boolean(ownCost.trim()) && !cost}
              />
              <NumberField
                label={`Out of 100 ${words.enquiries}, how many buy or book?`}
                value={ownBuyers}
                onChange={setOwnBuyers}
                placeholder={`Usually ${typical.buyers[0]} to ${typical.buyers[1]}`}
                wrong={Boolean(ownBuyers.trim()) && !buyers}
              />
            </div>
          </details>
        </div>

        <div className="panel-blue rounded-2xl p-5 sm:p-7">
          <div aria-live="polite">
            <p className="font-medium">{capital(words.customers)} in a month</p>
            <p className="mt-1 text-4xl font-bold tabular-nums">{countRange(result.customers)}</p>
            <dl className="mt-5 divide-y divide-border border-y border-border">
              <Row label={`${capital(words.enquiries)} in a month`} value={countRange(result.enquiries)} />
              <Row label={`Cost of one ${words.customer}, with GST`} value={rupeeRange(result.costPerCustomer)} />
            </dl>
            <p className="mt-5">
              {months > 1
                ? `This budget may take about ${months} months to bring one ${words.customer}. Each ${words.customer} should earn you more than about ${breakEven}, or the ads lose money.`
                : `Each ${words.customer} should earn you more than about ${breakEven}, or the ads lose money.`}
            </p>
            {business.note && <p className="mt-3 text-[15px] text-muted">{business.note}</p>}
            {business.rough && !buyers && (
              <p className="mt-3 text-[15px] text-muted">
                Little is published about how many {words.enquiries} turn into {words.customers} for this business, so treat
                this as a rough guide.
              </p>
            )}
          </div>

          <div className="mt-5">
            <NumberField
              label={business.profitLabel ?? `Your profit from one ${words.customer} (₹)`}
              value={profitText}
              onChange={setProfitText}
              placeholder="Type it to check"
              wrong={Boolean(profitText.trim()) && !profit}
            />
            <p role="status" className="mt-3 font-semibold empty:hidden">
              {profit &&
                (Math.abs(balance) < result.paid * 0.1
                  ? "You would about break even in a typical month."
                  : balance > 0
                    ? `In a typical month you would earn about ${rupees(roughly(balance))} after paying for the ads.`
                    : `In a typical month you would lose about ${rupees(roughly(-balance))} on the ads.`)}
            </p>
          </div>
        </div>

        <p className="text-[15px] text-muted lg:col-span-2">
          This is an estimate, not a promise. The ranges come from ad cost guides published by marketing companies, mostly
          Indian, collected in December 2026. No official average exists. Your area, offer, page and how fast you call back can
          change the result a lot. Our fee is not included.
        </p>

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

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 py-3">
      <dt>{label}</dt>
      <dd className="whitespace-nowrap text-lg font-semibold tabular-nums">{value}</dd>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  placeholder,
  wrong
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  wrong: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-medium">{label}</span>
      <input
        type="text"
        inputMode="decimal"
        autoComplete="off"
        className={`field ${wrong ? "field-error" : ""}`}
        value={value}
        placeholder={placeholder}
        aria-invalid={wrong}
        onChange={(event) => onChange(event.target.value)}
      />
      {wrong && <span className="mt-1.5 block text-[15px]">Please type a number, like 500.</span>}
    </label>
  );
}
