"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * One modal for the whole site, on the native <dialog>: it traps focus, closes
 * on Escape and returns focus by itself. The inner wrapper is min-h-full, so a
 * form taller than the phone scrolls from its top instead of being cut off.
 */
export function Modal({
  open,
  onClose,
  label,
  children,
  className = "max-w-lg"
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    if (!dialog.open) dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      if (dialog.open) dialog.close();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent p-0 text-foreground backdrop:bg-[#0a1130]/80"
    >
      {open && (
        <div
          className="flex min-h-full items-center justify-center p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <div className={`relative w-full ${className}`}>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0a1130] shadow-glow transition active:scale-95"
            >
              <X size={20} />
            </button>
            {children}
          </div>
        </div>
      )}
    </dialog>
  );
}
