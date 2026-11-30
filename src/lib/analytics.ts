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

/** A click measures intent. The destination owns any confirmed lead or booking. */
export function trackCtaClick(params: CtaParams): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "cta_click", { ...params, placement: params.location });
}

// GA4 standard ecommerce events fired from the landing /pricing page so
// it joins the same prebuilt funnel as the app side:
//   view_item_list → select_item → begin_checkout → purchase
// `cta_click` keeps its own helper because it's a custom event used in
// many non-pricing locations (hero, nav, inline, final).
type EcommerceEventName = "view_item_list" | "select_item";

export function trackEvent(
  name: EcommerceEventName,
  params: Record<string, unknown>,
): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", name, params);

  if (name === "view_item_list") {
    window.fbq?.("track", "ViewContent", {
      content_name: typeof params.plan === "string" ? params.plan : "pricing_tiers",
      ...(typeof params.billing === "string" ? { content_category: params.billing } : {}),
    });
  }
}
