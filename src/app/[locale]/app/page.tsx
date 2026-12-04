import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CalendarClock, FileText, ShieldCheck } from "lucide-react";
import { ogImagePath } from "@/lib/content-page-helpers";
import { Footer } from "@/components/footer";
import { buildBreadcrumbSchema, JsonLd } from "@/components/json-ld";
import { CtaLink } from "@/components/site/cta-link";
import { IconArrow, IconLock } from "@/components/site/icons";
import { Link } from "@/i18n/navigation";
import { APP_SIGNIN_URL, DEMO_URL } from "@/lib/constants";
import { navPageAlternates, OG_LOCALE_MAP, PRODUCT_COPY_UPDATED, SITE_URL } from "@/lib/seo";
import styles from "./page.module.css";

type PageProps = { params: Promise<{ locale: string }> };

const appId = `${SITE_URL}/#app`;
const assetPath = "/team-app";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "teamApp" });
  const title = t("metaTitle");
  const description = t("metaDescription");
  const alternates = navPageAlternates(locale, "/app");
  const image = locale === "en"
    ? { url: `${SITE_URL}${assetPath}/research-share.webp`, width: 892, height: 468, alt: t("researchAlt") }
    : { url: `${SITE_URL}${ogImagePath("/app", locale)}`, width: 1200, height: 630, alt: t("title") };

  return {
    title: { absolute: title },
    description,
    alternates,
    openGraph: {
      type: "website",
      siteName: "OpenLegion",
      url: alternates.canonical,
      locale: OG_LOCALE_MAP[locale],
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", site: "@openlegion", title, description, images: [image] },
  };
}

// These are individual examples from the recorded walkthrough.
const controls = [
  {
    id: "schedule", title: "scheduleTitle", body: "scheduleBody", alt: "scheduleAlt",
    file: "weekly-schedule.webp", width: 700, height: 506, icon: CalendarClock,
  },
  {
    id: "approval", title: "approvalTitle", body: "approvalBody", alt: "approvalAlt",
    file: "email-approval.webp", width: 724, height: 437, icon: ShieldCheck,
  },
] as const;

export default async function TeamAppPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tc, work, entry] = await Promise.all([
    getTranslations("teamApp"), getTranslations("contentPage"),
    getTranslations("teamWork"), getTranslations("entry"),
  ]);
  const { canonical } = navPageAlternates(locale, "/app");
  const breadcrumb = buildBreadcrumbSchema(t("name"), "/app", locale, { home: tc("breadcrumbHome") });
  const schema = [
    { ...breadcrumb, "@id": `${canonical}#breadcrumb` },
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      inLanguage: locale,
      dateModified: PRODUCT_COPY_UPDATED,
      name: t("metaTitle"),
      description: t("metaDescription"),
      mainEntity: { "@id": appId },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${canonical}#breadcrumb` },
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <main id="main" className={styles.page}>
        <header className={styles.hero}>
          <div className="wrap">
            <nav className="breadcrumb" aria-label={tc("breadcrumbAriaLabel")}>
              <Link href="/">{tc("breadcrumbHome")}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t("name")}</span>
            </nav>
            <div className={styles.spread}>
              <div className={styles.introduction}>
                <h1 className={`t-display ${styles.title}`}>{t("title")}</h1>
                <p className={`t-lede ${styles.lede}`}>{t("lede")}</p>
                <div className={styles.actions}>
                  <CtaLink href="#research" product="app" destination="walkthrough" location="app_hero" className="btn">
                    {t("walk")} <IconArrow />
                  </CtaLink>
                  <CtaLink href={DEMO_URL} product="app" destination="call" location="app_hero" className="btn btn-secondary">
                    {t("bookDemo")}
                  </CtaLink>
                </div>
                <Link href="/pricing#app-plans" className={styles.invitation}>
                  <IconLock /> {t("invite")}
                </Link>
              </div>
              <CtaLink
                href="#research" product="app" destination="walkthrough" location="app_file_preview"
                aria-label={t("walk")} className={styles.chat}
              >
                <Image
                  src={`${assetPath}/research-chat.webp`} width={780} height={674}
                  alt="" unoptimized preload
                />
              </CtaLink>
            </div>
          </div>
        </header>

        <section id="research" aria-labelledby="research-title" className={styles.research}>
          <div className={`wrap ${styles.researchSpread}`}>
            <div className={styles.fileCopy}>
              <span className={styles.filename} dir="ltr"><FileText aria-hidden="true" /> notes.md</span>
              <h2 id="research-title" className="t-h2">{t("researchTitle")}</h2>
              <p className="t-lede">{t("researchBody")}</p>
            </div>
            <div className={styles.fileStage}>
              <Image
                src={`${assetPath}/research-preview.webp`} width={724} height={918}
                alt={t("researchAlt")} unoptimized
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="team-setup-title">
          <div className={`wrap ${styles.teamSetup}`}>
            <div>
              <h2 id="team-setup-title" className="t-h2">{t("teamHeading")}</h2>
              <p className="t-lede mt-4">{t("teamBody")}</p>
              <section id="sales-prep" aria-labelledby="sales-prep-title" className={styles.salesPrep}>
                <h3 id="sales-prep-title" className="t-h3">{t("salesPrepTitle")}</h3>
                <p className={styles.caption}>{work("example")}</p>
                <blockquote><q>{work("salesBrief")}</q></blockquote>
                <p className="t-body">{work("salesResult")}</p>
              </section>
            </div>
            <Image src={`${assetPath}/team-roles.webp`} width={520} height={742}
              alt={t("rolesAlt")} className={styles.teamRoles} unoptimized />
          </div>
        </section>

        <div className={`wrap ${styles.controls}`}>
          {controls.map(({ id, title, body, alt, file, width, height, icon: Icon }) => (
            <section key={id} id={id} className={styles.control} aria-labelledby={title}>
              <div className={styles.controlCopy}>
                <Icon className={styles.controlIcon} aria-hidden="true" />
                <h2 id={title} className="t-h2">{t(title)}</h2>
                <p className="t-body">{t(body)}</p>
                {id === "approval" && (
                  <Link href="/security" className="link-arrow mt-2">{entry("securityLink")} <IconArrow /></Link>
                )}
              </div>
              <figure>
                <div className={styles.controlStage}>
                  <Image
                    src={`${assetPath}/${file}`} width={width} height={height}
                    alt={t(alt)} unoptimized className={styles.controlShot}
                  />
                </div>
                {id === "schedule" && <figcaption className={styles.scheduleCaption}>{t("scheduleCaption")}</figcaption>}
              </figure>
            </section>
          ))}
        </div>

        <div className={styles.accessBand}>
          <div className={`wrap ${styles.access}`}>
            <section id="access" aria-labelledby="access-title">
              <h2 id="access-title" className="t-h2">{t("accessTitle")}</h2>
              <p className="t-body">{t("accessBody")}</p>
              <CtaLink
                href={APP_SIGNIN_URL} product="app" destination="signin" location="app_access" className="btn"
                aria-label={`${t("accessTitle")} ${t("signin")}`}
              >
                {t("signin")} <IconArrow />
              </CtaLink>
            </section>
            <section className={styles.accessLinks} aria-labelledby="demo-title">
              <h2 id="demo-title" className="t-h3">{t("demoHeading")}</h2>
              <CtaLink href={DEMO_URL} product="app" destination="call" location="app_access" className="btn">
                {t("bookDemo")} <IconArrow />
              </CtaLink>
              <CtaLink href={`/${locale}/platform`} product="platform" destination="overview" location="app_access" className="link-arrow">
                {t("build")} <IconArrow />
              </CtaLink>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
