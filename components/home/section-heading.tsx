import type { ReactNode } from "react";

/** One heading style for every section: a clear headline and one plain line under it. */
export function SectionHeading({
  title,
  children,
  className = ""
}: {
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mb-6 max-w-2xl sm:mb-9 ${className}`}>
      <h2 className="font-display text-[1.65rem] font-extrabold leading-[1.18] tracking-[-0.015em] sm:text-4xl">
        {title}
      </h2>
      {children ? <p className="mt-3 text-base opacity-85 sm:text-lg">{children}</p> : null}
    </div>
  );
}
