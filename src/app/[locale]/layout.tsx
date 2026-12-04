import { pickMessages } from "@/i18n/pick-messages";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { DISCORD_URL, TWITTER_URL, RTL_LOCALES, SUPPORTED_LOCALES } from "@/lib/constants";
import { ogImagePath } from "@/lib/content-page-helpers";
import { OG_LOCALE_MAP, SITE_URL, navPageAlternates } from "@/lib/seo";
import { Navbar } from "@/components/navbar";
import { ConsentManager } from "@/components/consent-manager";
import { gaBootstrapScript } from "@/lib/consent";

// No web fonts: the site renders in the system UI font. The Geist and Noto Sans SC
// variables were set on <body>, but --font-sans and --font-mono resolve at :root,
// so they never applied, while every page still preloaded three Geist files and
// carried Noto's @font-face rules.

// The browser chrome follows the page, which follows the system setting.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#07080b" },
    { color: "#ffffff" },
  ],
  colorScheme: "light dark",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("platformMeta");
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("homeTitle"),
      template: "%s | OpenLegion",
    },
    description: t("homeDescription"),
    keywords: [
      "AI agents for SaaS",
      "AI agent platform",
      "agent harness",
      "add AI agents to your app",
      "embedded AI agents",
      "AI agent API",
      "white-label AI agents",
      "multi-tenant AI agents",
      "AI agent infrastructure",
      "AI agent security",
      "AI agent approvals",
      "AI agent cost control",
    ],
    authors: [{ name: "OpenLegion Contributors" }],
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png",
    },
    manifest: "/site.webmanifest",
    alternates: navPageAlternates(locale, "/"),
    openGraph: {
      title: t("homeOgTitle"),
      description: t("homeOgDescription"),
      type: "website",
      siteName: "OpenLegion",
      url: `${SITE_URL}/${locale}`,
      locale: OG_LOCALE_MAP[locale] || "en_US",
      images: [{ url: ogImagePath("/home", locale), width: 1200, height: 630, alt: t("homeOgTitle") }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@openlegion",
      title: t("homeOgTitle"),
      description: t("homeOgDescription"),
      images: [ogImagePath("/home", locale)],
    },
    robots: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large" as const,
      "max-video-preview": -1,
    },
  };
}

/** Send only the messages needed by interactive navigation and consent controls. */
const CLIENT_MESSAGE_PATHS = ["common", "consent", "nav", "site", "entry.navApp", "entry.navPlatform", "entry.partnerPricing", "entry.pricing"];

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  // Only what client components read goes to the browser; server components
  // translate on the server. Add a path here when a client component gains a
  // useTranslations namespace.
  const messages = pickMessages(await getMessages(), CLIENT_MESSAGE_PATHS);
  const tNav = await getTranslations("common");
  const tSchema = await getTranslations("platformSchema");
  const app = await getTranslations("teamApp");

  // Stable @id refs let AI assistants and search engines resolve every entity
  // on this site to the same canonical record — Organization, WebSite,
  // the App and Platform SoftwareApplications, and the managed-hosting Service.
  // The retired v1 engine is deliberately absent: describing it site-wide kept
  // search engines and AI answers calling OpenLegion a self-hosted Python/Docker
  // framework.
  // These entities share a single @graph so the relationships (publisher,
  // author, provider) collapse to ID references rather than
  // duplicated nested objects.
  const ORG_ID = "https://www.openlegion.ai/#organization";
  const WEBSITE_ID = "https://www.openlegion.ai/#website";
  const SOFTWARE_ID = "https://www.openlegion.ai/#software";
  const SERVICE_ID = "https://www.openlegion.ai/#managed-hosting";

  const siteGraphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "OpenLegion",
        alternateName: "Open Legion",
        url: "https://www.openlegion.ai",
        logo: {
          "@type": "ImageObject",
          url: "https://www.openlegion.ai/logo.png",
          width: 256,
          height: 256,
        },
        description: tSchema("orgDescription"),
        foundingDate: "2025",
        knowsAbout: [
          "AI agents",
          "Personal AI assistants",
          "Human-in-the-loop approval for AI agents",
          "AI agent security",
          "Multi-tenant AI agent infrastructure",
          "Usage-based billing for AI agents",
        ],
        sameAs: ["https://github.com/openlegion-ai", TWITTER_URL, DISCORD_URL],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: "OpenLegion",
        url: "https://www.openlegion.ai",
        publisher: { "@id": ORG_ID },
        inLanguage: SUPPORTED_LOCALES,
        // No SearchAction: the only search we run is the v1 docs site, which
        // is not a search of openlegion.ai.
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://www.openlegion.ai/#app",
        name: app("name"),
        url: `https://www.openlegion.ai/${locale}/app`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web browser",
        description: app("metaDescription"),
        publisher: { "@id": ORG_ID },
        screenshot: "https://www.openlegion.ai/team-app/research-preview.webp",
        // Published prices (J1, 2026-12-04). Keep in sync with /pricing and the
        // App's Stripe plans. Access is by invitation; there is no free plan.
        offers: [
          { name: "Plus", credits: 10000, price: "20.00" },
          { name: "Pro", credits: 30000, price: "50.00" },
        ].map((plan) => ({
          "@type": "Offer",
          name: `OpenLegion App ${plan.name}`,
          price: plan.price,
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: plan.price,
            priceCurrency: "USD",
            unitCode: "MON",
            referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
          },
          description: `${plan.credits.toLocaleString("en-US")} credits a month`,
          url: `https://www.openlegion.ai/${locale}/pricing`,
        })),
      },
      {
        "@type": "SoftwareApplication",
        "@id": SOFTWARE_ID,
        name: "OpenLegion Platform",
        applicationCategory: "DeveloperApplication",
        applicationSubCategory: tSchema("applicationSubCategory"),
        operatingSystem: "Web browser",
        url: `https://www.openlegion.ai/${locale}/platform`,
        softwareVersion: "2.0",
        description: tSchema("softwareDescription"),
        publisher: { "@id": ORG_ID },
        author: { "@id": ORG_ID },
        // No license / codeRepository: the hosted product is not the public
        // GitHub repo (that is the retired v1 engine).
        softwareRequirements: "An HTTPS endpoint for your tools and webhooks",
        // No `offers`: hosted plans are waitlist-only right now, and structured
        // data must match what a visitor can actually buy on the page.
        featureList: tSchema.raw("softwareFeatureList") as string[],
      },
      {
        "@type": "Service",
        "@id": SERVICE_ID,
        name: tSchema("serviceName"),
        serviceType: tSchema("serviceType"),
        provider: { "@id": ORG_ID },
        areaServed: tSchema("areaServed"),
        description: tSchema("serviceDescription"),
        url: `https://www.openlegion.ai/${locale}/pricing`,
      },
    ],
  };

  return (
    <html lang={locale} data-scroll-behavior="smooth" dir={RTL_LOCALES.has(locale) ? "rtl" : "ltr"}>
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM-friendly site summary"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="LLM-friendly full reference"
        />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
        <link rel="dns-prefetch" href="https://embed.tawk.to" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraphJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body
        className="antialiased"
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <a href="#main" className="skip-nav">{tNav("skipToContent")}</a>
          <header className="sticky top-0 z-50">
            <Navbar />
          </header>
          {children}
          <ConsentManager />
        </NextIntlClientProvider>
        {/* GA with Consent Mode v2, production host only. Clarity, the Meta
            Pixel and Tawk.to chat are loaded by <ConsentManager /> — see
            src/lib/consent.ts. */}
        <Script id="google-analytics" strategy="afterInteractive">
          {gaBootstrapScript()}
        </Script>
      </body>
    </html>
  );
}
