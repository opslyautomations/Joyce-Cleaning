"use client";

import { useEffect } from "react";
import { LEAD_CONVERSION_SEND_TO } from "@/lib/tracking";

// Event snippet for the "Submit lead form" Google Ads conversion.
// Fires once when the thank-you page mounts. window.gtag is defined by the
// inline bootstrap in the root layout <head>, so calls queue on dataLayer
// even if gtag.js hasn't finished loading.
export default function LeadConversion() {
  useEffect(() => {
    window.gtag?.("event", "conversion", { send_to: LEAD_CONVERSION_SEND_TO });
  }, []);
  return null;
}
