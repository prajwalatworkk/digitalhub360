"use client";

import { Loader2 } from "lucide-react";
import { useId, useState } from "react";
import { formatCurrency, industryBenchmarks } from "@/content/home/data";
import { sendLead } from "@/lib/send-lead";
import type { RoiLabState } from "./use-roi-lab";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function RoiLab({ roiLab }: { roiLab: RoiLabState }) {
  const { activeIndustry, setActiveIndustry, budget, setBudget, updateIndustryInput, metrics } = roiLab;
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "invalid">("idle");
  const uid = useId();

  const handleForecastSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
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

    const payload = {
      name,
      email,
      goal: "ROI Lab Forecast",
      budget: formatCurrency(budget),
      message: `Industry: ${industryBenchmarks[activeIndustry].label}\nLeads: ${metrics.leads}\nQualified: ${metrics.qualified}\nSales-ready: ${metrics.salesReady}\nRevenue: ${formatCurrency(metrics.revenue)}\nROI: ${metrics.roi}x\nCPL: ${formatCurrency(metrics.cpl)}\nQualification rate: ${metrics.qualRate}%\nClose rate: ${metrics.closeRate}%\nAvg value: ${formatCurrency(metrics.avgValue)}`
    };

    try {
      setStatus("loading");
      await sendLead(payload);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const funnel = [
    { label: "Leads", value: metrics.leads, share: 1 },
    {
      label: "Qualified leads",
      value: metrics.qualified,
      share: metrics.leads ? metrics.qualified / metrics.leads : 0
    },
    { label: "Customers", value: metrics.salesReady, share: metrics.leads ? metrics.salesReady / metrics.leads : 0 }
  ];

  return (
    <section id="roi" className="px-5 pb-12 pt-6 sm:px-6 sm:pb-20 sm:pt-10">
      <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
          <label htmlFor={`${uid}-budget`} className="font-medium">
            Your monthly ad budget
          </label>
          <p className="mt-1 text-3xl font-bold tabular-nums">{formatCurrency(budget)}</p>
          <input
            id={`${uid}-budget`}
            type="range"
            min={20000}
            max={150000}
            step={1000}
            value={budget}
            onChange={(event) => setBudget(Number(event.target.value))}
            className="mt-3 h-8 w-full accent-accent-tertiary"
          />

          <label htmlFor={`${uid}-industry`} className="mb-1.5 mt-5 block font-medium">
            Your industry
          </label>
          <select
            id={`${uid}-industry`}
            className="field"
            value={activeIndustry}
            onChange={(event) => setActiveIndustry(event.target.value as typeof activeIndustry)}
          >
            {Object.entries(industryBenchmarks).map(([key, industry]) => (
              <option key={key} value={key}>
                {industry.label}
              </option>
            ))}
          </select>

          <details className="mt-5 rounded-xl border border-border px-4">
            <summary className="min-h-[52px] cursor-pointer py-3 font-medium">Use my own numbers</summary>
            <div className="grid gap-4 pb-5 pt-2">
              <BenchmarkSlider
                label="Cost per lead"
                value={metrics.cpl}
                display={formatCurrency(metrics.cpl)}
                min={50}
                max={2000}
                step={10}
                onChange={(value) => updateIndustryInput("cpl", value)}
              />
              <BenchmarkSlider
                label="Leads that are a good fit"
                value={metrics.qualRate}
                display={`${metrics.qualRate}%`}
                min={20}
                max={90}
                step={1}
                onChange={(value) => updateIndustryInput("qualRate", value)}
              />
              <BenchmarkSlider
                label="Good leads that buy"
                value={metrics.closeRate}
                display={`${metrics.closeRate}%`}
                min={1}
                max={40}
                step={1}
                onChange={(value) => updateIndustryInput("closeRate", value)}
              />
              <BenchmarkSlider
                label="Average sale value"
                value={metrics.avgValue}
                display={formatCurrency(metrics.avgValue)}
                min={1000}
                max={10000000}
                step={1000}
                onChange={(value) => updateIndustryInput("avgValue", value)}
              />
            </div>
          </details>
        </div>

        <div className="panel-blue on-colour rounded-2xl p-5 sm:p-7" aria-live="polite">
          <p className="font-medium">Estimated sales per month</p>
          <p className="mt-1 text-4xl font-bold tabular-nums text-key">{formatCurrency(metrics.revenue)}</p>
          {metrics.roi > 0 && metrics.roi <= 30 && (
            <p className="mt-1 text-white/90">That is {metrics.roi}x your ad budget.</p>
          )}
          <dl className="mt-6 space-y-4">
            {funnel.map((step) => (
              <div key={step.label}>
                <div className="flex items-baseline justify-between gap-4">
                  <dt>{step.label}</dt>
                  <dd className="text-lg font-semibold tabular-nums">{step.value}</dd>
                </div>
                <div className="mt-1.5 h-3 rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-white transition-[width] duration-300"
                    style={{ width: `${Math.max(3, step.share * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[15px] text-white/90">
            This is an estimate, not a promise. It uses example figures for your industry until you add your own.
          </p>
        </div>

        <form
          className="rounded-2xl bg-soft p-5 sm:p-7 lg:col-span-2"
          onSubmit={handleForecastSubmit}
          noValidate
          onChange={() => status !== "loading" && setStatus("idle")}
        >
          <h2 className="font-display text-xl font-bold">Send me this forecast</h2>
          <p className="mt-1.5 text-muted">We will check the numbers for your business and get back to you.</p>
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
              Send my forecast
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

function BenchmarkSlider({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-center justify-between gap-4">
        <span>{label}</span>
        <span className="font-semibold tabular-nums">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-1 h-8 w-full accent-accent-tertiary"
      />
    </label>
  );
}
