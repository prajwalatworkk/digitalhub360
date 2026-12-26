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
    <div className={`mb-5 max-w-2xl sm:mb-9 ${className}`}>
      <h2 className="font-display text-[1.85rem] font-bold leading-[1.08] tracking-[-0.035em] sm:text-[3.1rem]">
        {title}
      </h2>
      {children ? <p className="mt-2.5 text-base opacity-80 sm:text-lg">{children}</p> : null}
    </div>
  );
}
