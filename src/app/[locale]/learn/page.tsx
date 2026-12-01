import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getArticleListing, getLearnEntries, linkLocaleFor } from "@/lib/markdown";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildItemListSchema,
} from "@/components/json-ld";
import { Footer } from "@/components/footer";
import { SUPPORTED_LOCALES } from "@/lib/constants";
import { navPageAlternates, OG_LOCALE_MAP, SITE_URL } from "@/lib/seo";
import { normalizeDate, ogImagePath } from "@/lib/content-page-helpers";

const SLUG = "/learn";
const BASE_URL = SITE_URL;

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("metadata");
  const title = t("learnTitle");
  const description = t("learnDescription");
  return {
    title,
    description,
    alternates: navPageAlternates(locale, SLUG),
    openGraph: {
      title: t("learnOgTitle"),
      description: t("learnOgDescription"),
      type: "website",
      siteName: "OpenLegion",
      url: `${BASE_URL}/${locale}${SLUG}`,
      locale: OG_LOCALE_MAP[locale] || "en_US",
      images: [
        {
          url: ogImagePath("/learn", locale),
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@openlegion",
      title: t("learnTwitterTitle"),
      description: t("learnTwitterDescription"),
      images: [ogImagePath("/learn", locale)],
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

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tCommon = await getTranslations("contentPage");
  const tMeta = await getTranslations("metadata");
  const entries = getLearnEntries().map((entry) => {
    const lang = linkLocaleFor(entry.slug, locale);
    return { slug: entry.slug, lang, ...getArticleListing(entry, lang) };
  });
  const languages = new Intl.DisplayNames([locale], { type: "language" });
  const groups = [...new Set([locale, "en"])]
    .map((lang) => ({ lang, articles: entries.filter((entry) => entry.lang === lang) }))
    .filter((group) => group.articles.length > 0);
  const CardTitle = groups.length > 1 ? "h3" : "h2";
  const title = tMeta("learnTitle");
  const description = tMeta("learnDescription");
  const itemListItems = groups.flatMap((group) => group.articles).map((entry, index) => ({
    name: entry.title,
    url: `${BASE_URL}/${entry.lang}${entry.slug}`,
    position: index + 1,
  }));
  const lastUpdated = entries.reduce((newest, entry) => {
    const date = normalizeDate(entry.last_updated);
    return date > newest ? date : newest;
  }, "");
  const breadcrumbLabels = {
    home: tCommon("breadcrumbHome"),
    learn: tCommon("breadcrumbLearn"),
  };

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(title, SLUG, locale, breadcrumbLabels),
          buildCollectionPageSchema(title, description, lastUpdated, SLUG, undefined, locale, ["#learn-intro"]),
          buildItemListSchema(itemListItems, SLUG, locale),
        ]}
      />
      <main id="main" className="top-light mx-auto max-w-4xl px-6 pb-24 pt-12 md:px-8">
        <nav aria-label={tCommon("breadcrumbAriaLabel")} className="breadcrumb">
          <Link href="/">{tCommon("breadcrumbHome")}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{tCommon("breadcrumbLearn")}</span>
        </nav>

        <header className="mt-6">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {tCommon("breadcrumbLearn")}
          </h1>
          <p id="learn-intro" className="mt-3 max-w-2xl text-muted">{description}</p>
        </header>

        {groups.map(({ lang, articles }) => (
          <div key={lang} className="mt-10">
            {groups.length > 1 && <h2 className="t-h3 mb-4">{languages.of(lang)}</h2>}
            <ul className="grid gap-x-8 md:grid-cols-2">
              {articles.map((entry) => (
                <li key={entry.slug} className="min-w-0 border-t border-[var(--line-2)]">
                  <Link href={entry.slug} locale={lang} hrefLang={lang}
                    className="group block py-5 text-[var(--fg)]">
                    <CardTitle lang={lang} dir="auto"
                      className="text-lg font-semibold leading-snug group-hover:text-[var(--blue-ink)]">
                      {entry.title}
                    </CardTitle>
                    <p lang={lang} dir="auto" className="mt-2 text-sm leading-relaxed text-muted">
                      {entry.description}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </main>
      <Footer />
    </>
  );
}
