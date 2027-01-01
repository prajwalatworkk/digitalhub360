"use client";

import { useEffect } from "react";
import { rememberSource } from "@/lib/lead-source";

/** Notes where the visitor came from, for the lead sheet. Shows nothing. */
export function RememberSource() {
  useEffect(rememberSource, []);
  return null;
}
