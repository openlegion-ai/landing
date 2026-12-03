/**
 * Outbound attribution for CTAs that leave the site for the App or Platform.
 *
 * The destination learns which page sent the visitor from the link itself:
 * nothing is stored in the browser, so no consent question arises. Links to
 * any other host (docs, GitHub, npm) are returned unchanged.
 */
// Calendly keeps utm_* on each booking, so calls booked from a page are credited too.
const PRODUCT_HOSTS = new Set(["app.openlegion.ai", "platform.openlegion.ai", "calendly.com"]);
const LOCALE_PREFIX = /^\/(en|ar|de|es|fr|hi|ja|ko|pt|ru|th|zh|zh-TW)(?=\/|$)/;

/** The page type used as utm_campaign: one value per kind of entry page. */
export function pageType(path: string): string {
  const p = path.replace(LOCALE_PREFIX, "") || "/";
  if (p === "/") return "home";
  if (p.startsWith("/comparison")) return "compare";
  if (p.startsWith("/alternatives")) return "alternative";
  if (p.startsWith("/tools")) return "tool";
  if (p.startsWith("/learn")) return "learn";
  const first = p.split("/")[1];
  return ["app", "platform", "pricing", "faq", "security"].includes(first) ? first : "content";
}

export function withAttribution(href: string, pagePath: string, location: string): string {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href; // relative link: stays on this site
  }
  if (!PRODUCT_HOSTS.has(url.hostname)) return href;
  const ref = pagePath.replace(LOCALE_PREFIX, "") || "/";
  const set = (k: string, v: string) => { if (!url.searchParams.has(k)) url.searchParams.set(k, v); };
  set("ref", ref);
  set("utm_source", "openlegion.ai");
  set("utm_medium", "website");
  set("utm_campaign", pageType(pagePath));
  set("utm_content", location);
  return url.toString();
}
