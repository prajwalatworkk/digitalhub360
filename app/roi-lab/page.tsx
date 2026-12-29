import { RoiLab } from "@/components/home/roi-lab";

export default function RoiLabPage() {
  return (
    <main>
      <div className="mx-auto max-w-3xl px-5 pt-10 text-center sm:px-6 sm:pt-16">
        <h1 className="font-display text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-foreground sm:text-5xl">
          Ad budget calculator
        </h1>
        <p className="mt-4 text-lg text-muted">
          See how many enquiries and customers your ad budget could bring, and what one customer may cost you.
        </p>
      </div>
      <RoiLab />
    </main>
  );
}
