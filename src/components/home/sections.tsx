import { useLocale, useTranslations } from "next-intl";
import { CtaLink } from "@/components/site/cta-link";
import { IconArrow } from "@/components/site/icons";
import { FaqList } from "@/components/site/page-parts";
import { Link } from "@/i18n/navigation";
import { linkLocaleFor } from "@/lib/markdown";
import { DEMO_URL, QUICKSTART_URL, WAITLIST_URL } from "@/lib/constants";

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

export function AppDemoAction({ location }: { location: string }) {
  const t = useTranslations("teamApp");
  return (
    <CtaLink href={DEMO_URL} product="app" destination="call" location={location} className="link-arrow mt-2 min-h-11">
      {t("bookDemo")} <LinkArrow />
    </CtaLink>
  );
}

export function HomeFaq({ items }: { items: Array<{ q: string; a: string; topic: string }> }) {
  const t = useTranslations("entry");
  const faq = useTranslations("home.faq");

  return (
    <section id="faq" className="wrap grid gap-6 py-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12 md:py-20" aria-labelledby="faq-title">
      <div>
        <h2 id="faq-title" className="t-h2 max-w-[16ch]">{t("questions")}</h2>
        <Link href="/faq" className="link-arrow mt-4">{faq("more")} <LinkArrow /></Link>
      </div>
      <FaqList items={items.map((item) => item.topic === "access"
        ? { ...item, action: <AppDemoAction location="home_faq" /> }
        : item)} name="home-faq" />
    </section>
  );
}

export function ReadingAndClose() {
  const t = useTranslations("entry");
  const reading = useTranslations("home.reading");
  const comparisons = useTranslations("relatedPages.comparisons");
  const work = useTranslations("teamWork");
  const app = useTranslations("teamApp");
  const locale = useLocale();
  const englishName = new Intl.DisplayNames([locale], { type: "language" }).of("en");
  const guides = [
    { href: "/learn/add-ai-agents-to-your-app", label: reading("addAgents") },
    { href: "/learn/agent-harness", label: reading("harness") },
    { href: "/learn/ai-agent-security", label: reading("security") },
    { href: "/learn/ai-agent-multi-tenancy", label: reading("multiTenancy") },
    { href: "/learn/ai-agent-audit-log", label: reading("audit") },
    { href: "/learn/ai-agent-platform", label: reading("platform") },
    { href: "/comparison/google-adk", label: comparisons("googleAdk") },
  ];

  return (
    <div className="hairline bg-[var(--bg-2)]">
      <div className="wrap py-10 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 md:gap-16">
          <section aria-labelledby="close-app" className="flex flex-col items-start justify-between gap-4">
            <h2 id="close-app" className="t-h2">{t("runTeam")}</h2>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <CtaLink href={DEMO_URL} product="app" destination="call" location="close_app" className="btn">
                {app("bookDemo")} <LinkArrow />
              </CtaLink>
              <CtaLink href={`/${locale}/app`} product="app" destination="walkthrough" location="close_app" className="link-arrow">
                {work("openApp")} <LinkArrow />
              </CtaLink>
            </div>
          </section>
          <section aria-labelledby="close-platform" className="flex flex-col items-start justify-between gap-4">
            <h2 id="close-platform" className="t-h2">{t("buildPlatform")}</h2>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <CtaLink href={WAITLIST_URL} product="platform" destination="access" location="close_platform" className="btn">
                {t("platformAccess")} <LinkArrow />
              </CtaLink>
              <CtaLink href={QUICKSTART_URL} product="platform" destination="quickstart" location="close_platform" className="link-arrow">
                {t("quickstart")} <LinkArrow />
              </CtaLink>
            </div>
          </section>
        </div>
        <nav aria-labelledby="reading-title" className="mt-10 border-t border-[var(--line-2)] pt-8 md:mt-14">
          <h2 id="reading-title" className="t-h3">{t("related")}</h2>
          <ul className="mt-2 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map(({ href, label }) => {
              const targetLocale = linkLocaleFor(href, locale);
              return (
                <li key={href} className="border-b border-[var(--line)]">
                  <Link href={href} locale={targetLocale} hrefLang={targetLocale}
                    className="flex min-h-12 items-center justify-between gap-3 py-2 text-[0.9375rem] text-[var(--fg-2)] hover:text-[var(--blue-ink)]">
                    <span>{label}{targetLocale !== locale && <small className="ms-1">({englishName})</small>}</span>
                    <LinkArrow />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
