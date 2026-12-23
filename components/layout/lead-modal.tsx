"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { HeroLeadForm } from "@/components/home/hero-lead-form";
import { Modal } from "@/components/ui/modal";

type LeadModalContextValue = {
  open: (service?: string, branch?: string) => void;
  close: () => void;
};

const LeadModalContext = createContext<LeadModalContextValue | null>(null);

export function useLeadModal() {
  const ctx = useContext(LeadModalContext);
  if (!ctx) throw new Error("useLeadModal must be used within LeadModalProvider");
  return ctx;
}

export function LeadModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [service, setService] = useState<string | undefined>(undefined);
  const [branch, setBranch] = useState<string | undefined>(undefined);

  const open = useCallback((svc?: string, br?: string) => {
    setService(svc);
    setBranch(br);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <LeadModalContext.Provider value={value}>
      {children}
      <Modal open={isOpen} onClose={close} label="Get my growth plan">
        <HeroLeadForm defaultService={service} branchName={branch} />
      </Modal>
    </LeadModalContext.Provider>
  );
}
