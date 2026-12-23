import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/**
 * Shared heading rhythm for every top-level section: a small eyebrow, the
 * heading, a short gradient rule, then the sub-line. Having one treatment
 * everywhere is what makes the page scan as designed rather than assembled.
 */
export function SectionHeading({
  eyebrow,
  title,
  children,
  className = ""
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={`mx-auto mb-8 max-w-2xl text-center sm:mb-12 ${className}`}>
      <p className="text-[10px] uppercase tracking-[0.35em] text-muted sm:text-xs sm:tracking-[0.4em]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-[1.6rem] leading-tight text-foreground sm:mt-4 sm:text-4xl">
        {title}
      </h2>
      <span
        aria-hidden
        className="mx-auto mt-4 block h-0.5 w-12 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary"
      />
      {children ? <div className="mt-4 text-sm text-muted sm:text-base">{children}</div> : null}
    </Reveal>
  );
}
