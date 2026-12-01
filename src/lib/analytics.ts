declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

export type CtaProduct = "app" | "platform";

type CtaParams = {
  location: string;
  product: CtaProduct;
  destination: string;
  locale: string;
};

/** Fired on the window once the Meta Pixel stub exists (see ConsentManager). */
export const MARKETING_READY_EVENT = "ol:marketing-ready";

/**
 * A click measures intent. For Meta every CTA is one top-of-funnel `Lead`:
 * no CTA on this site starts a checkout, so the later funnel events belong
 * to the destination and are never sent from here.
 */
export function trackCtaClick(params: CtaParams): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "cta_click", { ...params, placement: params.location });
  window.fbq?.("track", "Lead", { content_name: params.location, content_category: params.product });
}

/**
 * The pricing page was seen: Meta's `ViewContent`, used for retargeting.
 * The pixel loads when the browser is idle, so this waits for it when the
 * page mounts first. Returns the cleanup for an effect.
 */
export function trackPricingView(): () => void {
  const send = () => window.fbq?.("track", "ViewContent", { content_name: "pricing" });
  if (window.fbq) {
    send();
    return () => {};
  }
  window.addEventListener(MARKETING_READY_EVENT, send, { once: true });
  return () => window.removeEventListener(MARKETING_READY_EVENT, send);
}
