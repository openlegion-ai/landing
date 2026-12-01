import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { ContentPage as ContentPageData } from "@/lib/markdown";
import { getContentEntry } from "@/lib/markdown";
import { getArticleProductNote } from "@/lib/article-product-context.mjs";
import { normalizeDate, resolvePageType } from "@/lib/content-page-helpers";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFAQSchema,
  buildArticleSchema,
  buildCollectionPageSchema,
  buildHowToSchema,
  buildWebPageSchema,
  type EntityMention,
} from "@/components/json-ld";
import { PAGE_MENTIONS } from "@/lib/page-mentions";
import { QUICKSTART_URL } from "@/lib/constants";
import { CtaLink } from "@/components/site/cta-link";
import { RelatedPages } from "@/components/related-pages";
import { PreferredSourceButton } from "@/components/preferred-source-button";

// Only these articles directly answer an implementation or end-user buying question.
const BUILDER_GUIDES = new Set([
  "/learn/add-ai-agents-to-your-app", "/learn/agent-harness", "/learn/ai-agent-multi-tenancy",
  "/learn/ai-agent-audit-log", "/learn/ai-agent-frameworks", "/learn/ai-agent-security",
  "/learn/build-vs-buy-ai-agents", "/learn/managed-agents",
  "/comparison/pydantic-ai", "/comparison/google-adk", "/comparison/autogen",
]);
const APP_COMPARISONS = new Set(["/comparison/openclaw", "/openclaw-alternative"]);

interface ContentPageProps {
  page: ContentPageData;
  /** Locale this page is being rendered for — drives schema inLanguage and canonical URL. */
  locale: string;
}

// Sub-page detection: pages under a section hub (`/comparison/<x>` or
// `/learn/<x>`) get a 3-level breadcrumb so the hub is one click away.
const sectionForSlug = (slug: string): { hub: string; labelKey: "breadcrumbComparisons" | "breadcrumbLearn" } | null => {
  if (/^\/comparison\/.+$/.test(slug)) return { hub: "/comparison", labelKey: "breadcrumbComparisons" };
  if (/^\/learn\/.+$/.test(slug)) return { hub: "/learn", labelKey: "breadcrumbLearn" };
  return null;
};

function formatDate(iso: string, locale: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return date.toLocaleDateString(locale, { month: "long", year: "numeric", timeZone: "UTC" });
}

export function ContentPage({ page, locale }: ContentPageProps) {
  const t = useTranslations("contentPage");
  const entryCopy = useTranslations("entry");
  const tApp = useTranslations("teamApp");
  const { frontmatter, html, faqs, howTo } = page;
  const lastUpdated = normalizeDate(frontmatter.last_updated);
  const slug = frontmatter.slug;

  // The *effective* locale is the one the page is canonically served at.
  // If a translation exists for the current locale, the canonical URL is
  // /<locale>/<slug>. If no translation exists, `withLocaleAlternates` falls
  // the canonical back to /en/<slug> and emits `noindex,follow` — so the
  // JSON-LD must declare English to match the canonical link.
  const entry = getContentEntry(slug);
  const hasTranslation =
    locale === "en" || (entry?.availableLocales.includes(locale) ?? false);
  const effectiveLocale = hasTranslation ? locale : "en";
  const productNote = getArticleProductNote(slug, effectiveLocale);
  const platformHref = `/${effectiveLocale}/platform`;
  const salesPrepHref = `/${effectiveLocale}/app#sales-prep`;
  const offerPlatform = BUILDER_GUIDES.has(slug) && !html.includes(`href="${platformHref}"`);
  const offerSalesExample = slug === "/learn/build-vs-buy-ai-agents" && !html.includes(`href="${salesPrepHref}"`);

  // Translated breadcrumb labels match the on-page breadcrumb the user sees
  // and keep BreadcrumbList JSON-LD localized for SERP rich results.
  const breadcrumbLabels = {
    home: t("breadcrumbHome"),
    comparisons: t("breadcrumbComparisons"),
    learn: t("breadcrumbLearn"),
  };

  // Build JSON-LD schemas based on frontmatter.schema_types
  const published = frontmatter.date_published
    ? normalizeDate(frontmatter.date_published)
    : undefined;

  // Hub pages (page_type: "hub", e.g. /comparison) describe a curated list of
  // sibling pages — CollectionPage is the canonical schema. Everything else
  // gets a WebPage + Article pair with topical entity mentions layered on.
  // `resolvePageType` falls back to slug-shape inference so future hubs that
  // forget the frontmatter still emit the right schema.
  const isHub = resolvePageType(slug, frontmatter.page_type) === "hub";
  const readAloudSections = ["definition-block", "faq-section"]
    .filter((name) => html.includes(`class="${name}"`))
    .map((name) => "." + name);
  if (productNote) readAloudSections.unshift("#product-context");
  const extraMentions: EntityMention[] = PAGE_MENTIONS[slug] ?? [];

  // Every page emits a single consolidated @graph (JsonLd auto-wraps an
  // array into @graph). Cross-links via @id collapse repeated Organization /
  // WebSite blocks down to references — that's the form AI engines and
  // Google's structured-data tester prefer for entity resolution.
  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema(frontmatter.title, slug, effectiveLocale, breadcrumbLabels),
  ];

  if (isHub) {
    schemas.push(
      buildCollectionPageSchema(frontmatter.title, frontmatter.description, lastUpdated, slug, published, effectiveLocale, readAloudSections),
    );
  } else {
    schemas.push(
      buildWebPageSchema(frontmatter.title, frontmatter.description, lastUpdated, slug, published, effectiveLocale, readAloudSections),
      buildArticleSchema(frontmatter.title, frontmatter.description, lastUpdated, slug, published, extraMentions, effectiveLocale, readAloudSections),
    );
  }

  if (frontmatter.schema_types.includes("FAQPage") && faqs.length > 0) {
    const faq = buildFAQSchema(faqs, slug, effectiveLocale);
    schemas.push(productNote ? {
      ...faq,
      temporalCoverage: lastUpdated,
      description: t.markup(productNote, {
        app: (text) => text,
        platform: (text) => text,
        pricing: (text) => text,
        security: (text) => text,
      }),
    } : faq);
  }

  // The retained DeepSeek walkthrough describes retired App setup steps.
  const historicalHowTo = slug === "/deepseek-v4-agents" && productNote !== undefined;
  if (!historicalHowTo && frontmatter.schema_types.includes("HowTo") && howTo) {
    schemas.push(buildHowToSchema(
      howTo.sectionName,
      frontmatter.description,
      howTo.steps,
      {
        totalTime: frontmatter.howto_total_time,
        tools: frontmatter.howto_tools,
        slug,
        locale: effectiveLocale,
      },
    ));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <div className="content-page top-light">
        <div className="content-page-header">
          <nav aria-label={t("breadcrumbAriaLabel")} className="breadcrumb">
            <Link href="/">{t("breadcrumbHome")}</Link>
            {(() => {
              const section = sectionForSlug(slug);
              if (!section) return null;
              return (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={section.hub}>{t(section.labelKey)}</Link>
                </>
              );
            })()}
            <span aria-hidden="true">/</span>
            <span aria-current="page">{frontmatter.title}</span>
          </nav>
          <div className="content-date">
            {published && published !== lastUpdated && (
              <time dateTime={published}>
                {t("publishedPrefix")}{formatDate(published, locale)}
              </time>
            )}
            {published && published !== lastUpdated && (
              <span aria-hidden="true"> · </span>
            )}
            <time dateTime={lastUpdated}>
              {t("updatedPrefix")}{formatDate(lastUpdated, locale)}
            </time>
          </div>
          {productNote && (
            <p role="note" id="product-context" className="t-small mt-4 border-s-2 border-[var(--line-2)] ps-4">
              {t.rich(productNote, {
                app: (label) => <Link href="/app" className="link">{label}</Link>,
                platform: (label) => <Link href="/platform" className="link">{label}</Link>,
                pricing: (label) => <Link href="/pricing" className="link">{label}</Link>,
                security: (label) => <Link href="/security" className="link">{label}</Link>,
              })}
            </p>
          )}
        </div>

        <article className="prose" aria-describedby={productNote ? "product-context" : undefined}>
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </article>

        {(offerPlatform || offerSalesExample) && (
          <aside className="mt-8 border-s-2 border-[var(--blue-ink)] ps-5">
            {!offerSalesExample && <p className="t-h3">{entryCopy("platformHeading")}</p>}
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
              {offerSalesExample && (
                <CtaLink href={salesPrepHref} location="article_end" product="app" destination="walkthrough" className="link-arrow">{tApp("salesPrepTitle")}</CtaLink>
              )}
              {offerPlatform && <CtaLink href={platformHref} location="article_end" product="platform" destination="overview" className="link-arrow">{entryCopy("buildPlatform")}</CtaLink>}
              {!html.includes(QUICKSTART_URL) && <CtaLink href={QUICKSTART_URL} location="article_end" product="platform" destination="quickstart" className="link-arrow">{entryCopy("quickstart")}</CtaLink>}
            </div>
          </aside>
        )}
        {APP_COMPARISONS.has(slug) && !html.includes(`href="/${effectiveLocale}/app"`) && (
          <CtaLink href={`/${effectiveLocale}/app`} location="article_end" product="app" destination="walkthrough" className="link-arrow mt-6">{entryCopy("seeApp")}</CtaLink>
        )}
        <PreferredSourceButton className="mt-10 flex justify-center" />

        <aside aria-label={t("relatedContentAriaLabel")}>
          <RelatedPages currentSlug={slug} locale={effectiveLocale} />
        </aside>
      </div>
    </>
  );
}
