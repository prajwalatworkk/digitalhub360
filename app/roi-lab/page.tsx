"use client";

import { RoiLab } from "@/components/home/roi-lab";
import { useRoiLab } from "@/components/home/use-roi-lab";

export default function RoiLabPage() {
  const roiLab = useRoiLab();

  return (
    <main>
      <div className="mx-auto max-w-3xl px-5 pt-10 text-center sm:px-6 sm:pt-16">
        <h1 className="font-display text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-foreground sm:text-5xl">
          Ad budget calculator
        </h1>
        <p className="mt-4 text-lg text-muted">Move the slider to see how many enquiries and sales your ad budget could bring.</p>
      </div>
      <RoiLab roiLab={roiLab} />
    </main>
  );
}
