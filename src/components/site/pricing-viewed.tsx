"use client";

import { useEffect } from "react";
import { trackPricingView } from "@/lib/analytics";

/** Tells the Meta Pixel the pricing page was seen. Renders nothing. */
export function PricingViewed() {
  useEffect(() => trackPricingView(), []);
  return null;
}
