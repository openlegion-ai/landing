import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/home/hero";
import { PlatformStory } from "@/components/home/platform-story";
import { TeamWork } from "@/components/home/team-work";
import { HomeFaq, ReadingAndClose } from "@/components/home/sections";
import { JsonLd } from "@/components/json-ld";
import { productSharePath } from "@/lib/content-page-helpers";
import { navPageAlternates, OG_LOCALE_MAP, PRODUCT_COPY_UPDATED, SITE_URL } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const [meta, entry] = await Promise.all([
    getTranslations({ locale, namespace: "platformMeta" }),
    getTranslations({ locale, namespace: "entry" }),
  ]);
  const title = meta("homeOgTitle");
  const description = entry("lede");
  const image = productSharePath(locale, "home");

  return {
    title: { absolute: meta("homeTitle") },
    description,
    alternates: navPageAlternates(locale, "/"),
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "OpenLegion",
      url: `${SITE_URL}/${locale}`,
      locale: OG_LOCALE_MAP[locale],
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@openlegion",
      title,
      description,
      images: [image],
    },
  };
}

export default async function Home({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [meta, entry, production] = await Promise.all([
    getTranslations("platformMeta"),
    getTranslations("entry"),
    getTranslations("homeFaq.production"),
  ]);
  const faqItems = ["app", "salesPrep", "platform", "production", "approval", "access"].map((topic) =>
    topic === "production"
      ? { topic, q: production("q"), a: production("a") }
      : { topic, q: entry(`${topic}Question`), a: entry(`${topic}Answer`) },
  );
  const url = `${SITE_URL}/${locale}`;
  const webPageId = `${url}#webpage`;
  const faqId = `${url}#faq`;
  const products = [{ "@id": `${SITE_URL}/#app` }, { "@id": `${SITE_URL}/#software` }];
  const webPage = {
    "@type": "WebPage",
    "@id": webPageId,
    url,
    name: meta("homeTitle"),
    headline: entry("title"),
    description: entry("lede"),
    datePublished: "2026-02-18",
    dateModified: PRODUCT_COPY_UPDATED,
    inLanguage: locale,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: products,
    mainEntity: products,
    hasPart: { "@id": faqId },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITE_URL}${productSharePath(locale, "home")}`,
      width: 1200,
      height: 630,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#hero-title", "#team-intro", "#builder-intro"],
    },
  };
  const faq = {
    "@type": "FAQPage",
    "@id": faqId,
    inLanguage: locale,
    isPartOf: { "@id": webPageId },
    mainEntity: faqItems.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <JsonLd data={[webPage, faq]} />
      <main id="main">
        <Hero />
        <TeamWork />
        <PlatformStory />
        <HomeFaq items={faqItems} />
        <ReadingAndClose />
      </main>
      <Footer />
    </>
  );
}
