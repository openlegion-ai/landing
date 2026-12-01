// ── i18n ─────────────────────────────────────────────────────────────────────

export const SUPPORTED_LOCALES = [
  "en",      // English
  "zh",      // Chinese (Simplified)
  "zh-TW",   // Chinese (Traditional)
  "ja",      // Japanese
  "ko",      // Korean
  "es",      // Spanish
  "fr",      // French
  "de",      // German
  "pt",      // Portuguese
  "ar",      // Arabic
  "hi",      // Hindi
  "ru",      // Russian
  "th",      // Thai
];

export const DEFAULT_LOCALE = "en";

/** Locales that use right-to-left script direction. */
export const RTL_LOCALES = new Set(["ar", "he", "fa", "ur"]);

/** Display labels for each locale — shown in the language switcher (always in the native language). */
export const LOCALE_LABELS: Record<string, string> = {
  en: "English",
  zh: "简体中文",
  "zh-TW": "繁體中文",
  ja: "日本語",
  ko: "한국어",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  pt: "Português",
  ar: "العربية",
  hi: "हिन्दी",
  ru: "Русский",
  th: "ไทย",
};

export const APP_SIGNIN_URL = "https://openlegion-app.vercel.app/sign-in";
export const PLATFORM_SIGNIN_URL = "https://platform.openlegion.ai/sign-in?for=developers";
export const QUICKSTART_URL = "https://platform.openlegion.ai/docs/quickstart";
export const API_REFERENCE_URL = "https://platform.openlegion.ai/docs/api";
// Sign-up is waitlist-only until the v2 platform opens. The legacy app's
// sign-in page is the waitlist: signing in with Google joins it (nothing is
// charged) and existing customers can still manage their account.
export const WAITLIST_URL = "https://app.openlegion.ai/signin";
export const GITHUB_URL = "https://github.com/openlegion-ai/openlegion";
export const V1_LICENSE_URL = "https://raw.githubusercontent.com/openlegion-ai/openlegion/main/LICENSE";
export const V1_DOCS_URL = "https://docs.openlegion.ai/previous-system";
export const DISCORD_URL = "https://discord.gg/mXNkjpDvvr";
export const TWITTER_URL = "https://x.com/openlegion";
export const DEMO_URL = "https://calendly.com/admin-openlegion/30min";
