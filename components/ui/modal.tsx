"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

const CLOSE_MS = 170;

/**
 * One modal for the whole site, on the native <dialog>: it traps focus and
 * returns focus by itself. The inner wrapper is min-h-full, so a form taller
 * than the phone scrolls from its top instead of being cut off. Every way of
 * closing goes through `leave`, so it always eases out before it is removed.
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
  const timer = useRef(0);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    if (!dialog.open) dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer.current);
      timer.current = 0;
      delete dialog.dataset.leaving;
      document.body.style.overflow = previous;
      if (dialog.open) dialog.close();
    };
  }, [open]);

  const leave = () => {
    if (timer.current || !ref.current) return;
    ref.current.dataset.leaving = "";
    timer.current = window.setTimeout(onClose, CLOSE_MS);
  };

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        leave();
      }}
      onClose={() => {
        if (open) onClose();
      }}
      className="modal fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent p-0 text-foreground"
    >
      {open && (
        <div
          className="flex min-h-full items-center justify-center p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) leave();
          }}
        >
          <div className={`modal-body relative w-full ${className}`}>
            <button
              type="button"
              aria-label="Close"
              onClick={leave}
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#001d52] shadow-glow transition active:scale-95"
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
