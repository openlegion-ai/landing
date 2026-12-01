declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export type CtaProduct = "app" | "platform";

type CtaParams = {
  location: string;
  product: CtaProduct;
  destination: string;
  locale: string;
};

/** A click measures intent. The destination owns any confirmed lead or booking. */
export function trackCtaClick(params: CtaParams): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "cta_click", { ...params, placement: params.location });
}
