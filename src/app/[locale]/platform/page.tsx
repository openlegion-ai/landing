import type { Metadata } from "next";
import { Braces, CodeXml, ExternalLink, Terminal } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/footer";
import { buildBreadcrumbSchema, JsonLd } from "@/components/json-ld";
import { CtaLink } from "@/components/site/cta-link";
import { CopyText } from "@/components/site/copy-text";
import { IconArrow } from "@/components/site/icons";
import { Link } from "@/i18n/navigation";
import { API_REFERENCE_URL, QUICKSTART_URL, WAITLIST_URL } from "@/lib/constants";
import { productSharePath } from "@/lib/content-page-helpers";
import { navPageAlternates, OG_LOCALE_MAP, PRODUCT_COPY_UPDATED, SITE_URL } from "@/lib/seo";
import styles from "./page.module.css";

type PageProps = { params: Promise<{ locale: string }> };

const PLATFORM_ORIGIN = new URL(QUICKSTART_URL).origin;
const AGENT_GUIDE = `${PLATFORM_ORIGIN}/docs/add-to-your-app`;
const APP_GUIDE = `${PLATFORM_ORIGIN}/docs/guides/assistant-in-your-product`;
const GO_LIVE_GUIDE = `${PLATFORM_ORIGIN}/docs/guides/keys-and-team#going-live`;

const implementation = [
  { key: "setup1", file: "openlegion/session.ts", code: "currentSession()", section: "1-who-is-signed-in" },
  { key: "setup2", file: "openlegion/tools.ts", code: "ctx.external_ref", section: "3-tools-on-your-own-data" },
  { key: "setup3", file: "app/agent/page.tsx", code: "<AgentChat />", section: "5-the-chat-where-your-customers-are" },
] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "platformPage" });
  const title = t("metaTitle");
  const description = t("metaDescription");
  const alternates = navPageAlternates(locale, "/platform");
  const image = { url: `${SITE_URL}${productSharePath(locale, "platform")}`, width: 1200, height: 630, alt: t("title") };

  return {
    title: { absolute: title },
    description,
    alternates,
    openGraph: {
      type: "website", siteName: "OpenLegion", url: alternates.canonical,
      locale: OG_LOCALE_MAP[locale], title, description, images: [image],
    },
    twitter: { card: "summary_large_image", site: "@openlegion", title, description, images: [image] },
  };
}

export default async function PlatformPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tc, entry, common] = await Promise.all([
    getTranslations("platformPage"), getTranslations("contentPage"), getTranslations("entry"), getTranslations("common"),
  ]);
  const { canonical } = navPageAlternates(locale, "/platform");
  const breadcrumb = buildBreadcrumbSchema(t("name"), "/platform", locale, { home: tc("breadcrumbHome") });
  const software = { "@id": `${SITE_URL}/#software` };

  return (
    <>
      <JsonLd data={[
        { ...breadcrumb, "@id": `${canonical}#breadcrumb` },
        {
          "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical,
          name: t("metaTitle"), headline: t("title"), description: t("metaDescription"),
          inLanguage: locale, dateModified: PRODUCT_COPY_UPDATED, mainEntity: software,
          isPartOf: { "@id": `${SITE_URL}/#website` }, publisher: { "@id": `${SITE_URL}/#organization` },
          breadcrumb: { "@id": `${canonical}#breadcrumb` },
        },
      ]} />
      <main id="main" className={styles.page}>
        <div className={styles.hero}>
          <div className="wrap">
            <nav className="breadcrumb" aria-label={tc("breadcrumbAriaLabel")}>
              <Link href="/">{tc("breadcrumbHome")}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t("name")}</span>
            </nav>
            <div className={styles.spread}>
              <header className={styles.intro}>
                <h1 className={`t-display ${styles.title}`}>{t("title")}</h1>
                <p className={`t-lede ${styles.lede}`}>{t("lede")}</p>
                <div className={styles.actions}>
                  <CtaLink href={QUICKSTART_URL} product="platform" destination="quickstart" location="platform_hero" className="btn">
                    {t("quickstart")} <IconArrow />
                  </CtaLink>
                  <CtaLink href={API_REFERENCE_URL} product="platform" destination="api_reference" location="platform_hero" className="link-arrow">
                    {entry("apiLink")} <IconArrow />
                  </CtaLink>
                </div>
                <p className={styles.hostedAccess}>
                  {t("testAccess")}{" "}
                  <CtaLink href={WAITLIST_URL} product="platform" destination="access" location="platform_hero">
                    {entry("platformAccess")}
                  </CtaLink>
                </p>
              </header>
              <section id="coding-agent" aria-labelledby="agent-title" className={styles.agent}>
                <div className={styles.agentIntro}>
                  <h2 id="agent-title">{t("agentHeading")}</h2>
                  <p>{t("agentBody")}</p>
                </div>
                <div className={`code-panel ${styles.promptBox}`}>
                  <div className={styles.command} dir="ltr">
                    <Terminal size={18} aria-hidden="true" />
                    <code>npx <strong>openlegion</strong> setup</code>
                  </div>
                  <CopyText targetId="integration-prompt" label={t("copy")} copied={t("copied")} copyFailed={common("copyManually")}
                    analytics={{ product: "platform", destination: "integration_prompt_copy", location: "platform_agent", locale }}
                    className={styles.copyTools} buttonClassName={styles.copy} feedbackClassName={styles.feedback} />
                  <pre className={styles.prompt} id="integration-prompt" dir="auto">{t("prompt")}{"\n"}<a href={AGENT_GUIDE} dir="ltr">{AGENT_GUIDE}</a></pre>
                </div>
                <a className={styles.docIndex} href={`${PLATFORM_ORIGIN}/llms.txt`}>
                  <Braces size={16} aria-hidden="true" /> {t("agentIndex")} <ExternalLink size={13} aria-hidden="true" />
                </a>
              </section>
            </div>
          </div>
        </div>

        <section className={`wrap ${styles.setup}`} aria-labelledby="setup-title">
          <h2 id="setup-title" className="t-h2">{t("setupHeading")}</h2>
          <ol className={styles.files}>
            {implementation.map(({ key, file, code, section }) => (
              <li key={key}>
                <a href={`${APP_GUIDE}#${section}`} className={styles.file} dir="ltr">
                  <CodeXml size={16} aria-hidden="true" /> {file} <ExternalLink size={12} aria-hidden="true" />
                </a>
                <p className="t-body">{t(key)}</p>
                <code className={styles.symbol} dir="ltr">{code}</code>
              </li>
            ))}
          </ol>
        </section>

        <section id="production" className={styles.production} aria-labelledby="production-title">
          <div className={`wrap ${styles.productionInner}`}>
            <div>
              <h2 id="production-title" className="t-h2">
                <a className={styles.guide} href={GO_LIVE_GUIDE}>{t("productionHeading")} <ExternalLink size={17} aria-hidden="true" /></a>
              </h2>
              <p className="t-body">{t("productionBody")}</p>
            </div>
            <div className={styles.productionLinks}>
              <CtaLink href={`${PLATFORM_ORIGIN}/org`} product="platform" destination="console" location="platform_production" className="btn">
                {t("consoleLink")} <IconArrow />
              </CtaLink>
              <Link href="/pricing" className="link-arrow">{entry("partnerPricing")} <IconArrow /></Link>
              <Link href="/security" className="link-arrow">{entry("securityLink")} <IconArrow /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
