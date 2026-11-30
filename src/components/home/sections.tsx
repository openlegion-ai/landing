import { Braces } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { CtaLink } from "@/components/site/cta-link";
import { IconArrow } from "@/components/site/icons";
import { FaqList } from "@/components/site/page-parts";
import { Link } from "@/i18n/navigation";
import { API_REFERENCE_URL, DEMO_URL, QUICKSTART_URL, WAITLIST_URL } from "@/lib/constants";
import { linkLocaleFor } from "@/lib/markdown";
import { ProductActions } from "./hero";

// The full /faq page still uses this order from the homeFaq message namespace.
export const HOME_FAQ_COUNT = 14;
export const HOME_FAQ_KEYS = [
  "items.0",
  "items.1",
  "production",
  ...Array.from({ length: HOME_FAQ_COUNT - 2 }, (_, i) => `items.${i + 2}`),
];

function LinkArrow() {
  return <IconArrow className="size-4 shrink-0 rtl:-scale-x-100" />;
}

export function ProductPaths() {
  const t = useTranslations("entry");
  const app = useTranslations("teamApp");
  const locale = useLocale();

  return (
    <div id="how-it-works" className="hairline">
      <div className="definition-block wrap grid gap-10 py-12 md:grid-cols-2 md:gap-12 md:py-20 lg:gap-20">
        <section id="use-cases" aria-labelledby="app-title">
          <p className="mb-3 text-sm font-semibold text-[var(--blue-ink)]">{t("exampleLabel")}</p>
          <h2 id="app-title" className="t-h2 max-w-[18ch]">{app("title")}</h2>
          <p className="t-body mt-4 max-w-[44ch]">{app("lede")}</p>
          <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <CtaLink href={`/${locale}/app#research`} product="app" destination="walkthrough" location="home_app" className="link-arrow">
              {app("walk")} <LinkArrow />
            </CtaLink>
            <span className="t-small">{app("invite")}</span>
          </div>
        </section>
        <section id="platform" className="border-t border-[var(--line)] pt-9 md:border-s md:border-t-0 md:ps-12 md:pt-0 lg:ps-16" aria-labelledby="platform-title">
          <p className="mb-3 text-sm font-semibold text-[var(--blue-ink)]">OpenLegion Platform</p>
          <h2 id="platform-title" className="t-h2 max-w-[18ch]">{t("platformHeading")}</h2>
          <p className="t-body mt-4 max-w-[46ch]">{t("platformBody")}</p>
          <div id="quickstart" className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-3">
            <CtaLink href={QUICKSTART_URL} product="platform" destination="quickstart" location="home_platform" className="link-arrow">
              {t("quickstart")} <LinkArrow />
            </CtaLink>
            <a id="api" href={API_REFERENCE_URL} className="link text-sm">{t("apiLink")}</a>
          </div>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-3">
            <CtaLink href={WAITLIST_URL} product="platform" destination="access" location="home_platform" className="link text-sm">
              {t("platformAccess")}
            </CtaLink>
            <CtaLink href={DEMO_URL} product="platform" destination="call" location="home_platform" className="link text-sm">
              {t("book")}
            </CtaLink>
          </div>
        </section>
      </div>
    </div>
  );
}

export function Controls() {
  const t = useTranslations("entry");
  const app = useTranslations("teamApp");

  return (
    <section id="controls" className="section-alt py-12 md:py-16" aria-labelledby="features">
      <div className="wrap grid items-center gap-7 md:grid-cols-2 md:gap-12 lg:gap-20">
        <div>
          <h2 id="features" className="t-h2 max-w-[19ch]">{t("controlsHeading")}</h2>
          <p className="t-body mt-4 max-w-[46ch]">{t("controlsBody")}</p>
          <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-3">
            <Link href="/security" className="link-arrow">{t("securityLink")} <LinkArrow /></Link>
            <Link id="money" href="/pricing" className="link-arrow">{t("partnerPricing")} <LinkArrow /></Link>
          </div>
        </div>
        <figure className="min-w-0">
          <div className="code-panel">
            <div className="border-b border-[var(--line-2)] px-5 py-5">
              <Image
                src="/team-app/email-approval.webp"
                alt={app("approvalAlt")}
                width={724}
                height={437}
                unoptimized
                className="mx-auto h-auto w-full max-w-[22.625rem] rounded-[var(--r)]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--code-head)] px-5 pt-4 font-mono text-sm text-[var(--fg-2)]" dir="ltr">
              <span className="flex items-center gap-2"><Braces size={16} aria-hidden="true" /> openlegion/tools.ts</span>
              <span>email_me</span>
            </div>
            <pre dir="ltr">
              <code>
                {'effect: "egress",\n'}
                <span className="tok-key">requiresApproval: true,</span>
              </code>
            </pre>
          </div>
          <figcaption className="t-small mt-3">{t("toolCaption")}</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function HomeFaq({ items }: { items: Array<{ q: string; a: string }> }) {
  const t = useTranslations("entry");
  const faq = useTranslations("home.faq");

  return (
    <section id="faq" className="wrap grid gap-6 py-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12 md:py-20" aria-labelledby="faq-title">
      <div>
        <h2 id="faq-title" className="t-h2 max-w-[16ch]">{t("questions")}</h2>
        <Link href="/faq" className="link-arrow mt-4">{faq("more")} <LinkArrow /></Link>
      </div>
      <FaqList items={items} name="home-faq" />
    </section>
  );
}

export function ReadingAndClose() {
  const t = useTranslations("entry");
  const reading = useTranslations("home.reading");
  const nav = useTranslations("site.nav.links");
  const locale = useLocale();
  const guides = [
    { href: "/learn/add-ai-agents-to-your-app", label: reading("addAgents") },
    { href: "/learn/agent-harness", label: reading("harness") },
    { href: "/learn/ai-agent-multi-tenancy", label: reading("multiTenancy") },
    { href: "/learn/ai-agent-audit-log", label: reading("audit") },
    { href: "/comparison", label: reading("comparisons") },
    { href: "/learn", label: nav("learn") },
  ];

  return (
    <div className="hairline stage stage-close">
      <div className="wrap py-10 md:py-16">
        <nav aria-labelledby="reading-title">
          <h2 id="reading-title" className="t-h3">{t("related")}</h2>
          <ul className="mt-2 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map(({ href, label }) => (
              <li key={href} className="border-b border-[var(--line)]">
                <Link href={href} locale={linkLocaleFor(href, locale)} className="flex min-h-12 items-center justify-between gap-3 py-2 text-[0.9375rem] text-[var(--fg-2)] hover:text-[var(--blue-ink)]">
                  {label} <LinkArrow />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8"><ProductActions location="close" /></div>
      </div>
    </div>
  );
}
