"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type InquirySource =
  | "navbar"
  | "hero-enroll"
  | "hero-counsel"
  | "course"
  | "admission-cta"
  | "footer"
  | "mobile-bar"
  | "generic";

type InquiryContextValue = {
  open: boolean;
  source: InquirySource;
  preset?: { course?: string };
  openInquiry: (source?: InquirySource, preset?: { course?: string }) => void;
  closeInquiry: () => void;
};

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState<InquirySource>("generic");
  const [preset, setPreset] = useState<{ course?: string } | undefined>();

  const openInquiry = useCallback(
    (src: InquirySource = "generic", p?: { course?: string }) => {
      setSource(src);
      setPreset(p);
      setOpen(true);
    },
    [],
  );

  const closeInquiry = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ open, source, preset, openInquiry, closeInquiry }),
    [open, source, preset, openInquiry, closeInquiry],
  );

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>;
}

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error("useInquiry must be used inside <InquiryProvider>");
  return ctx;
}
