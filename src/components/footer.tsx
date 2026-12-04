import Image from "next/image";
import { PageLink } from "@/components/site/page-link";
import { useTranslations, useLocale } from "next-intl";
import { API_REFERENCE_URL, QUICKSTART_URL, DEMO_URL, DISCORD_URL, V1_DOCS_URL, GITHUB_URL, V1_LICENSE_URL, TWITTER_URL } from "@/lib/constants";
import { linkLocaleFor } from "@/lib/markdown";
import { PreferredSourceButton } from "@/components/preferred-source-button";
import { CookieSettingsButton } from "@/components/consent-manager";
import { LanguageSwitcher } from "@/components/language-switcher";

type Col = { title: string; links: Array<{ href: string; label: string; external?: boolean }> };

export function Footer() {
  const t = useTranslations("footer");
  const s = useTranslations("site.footer");
  const tc = useTranslations("consent");
  const locale = useLocale();
  const entry = useTranslations("entry");

  // Learn, Comparisons and Legal keep their translated labels: they are the
  // site's internal links to its ranking pages.
  const translatedColumn = (idx: 1 | 2 | 5, hrefs: string[]): Col => ({
    title: t(`columns.${idx}.title`),
    links: hrefs.map((href, i) => ({
      href,
      label: t(`columns.${idx}.links.${i}`),
      external: href.startsWith("http"),
    })),
  });

  const columns: Col[] = [
    {
      title: s("product"),
      links: [
        { href: "/app", label: entry("navApp") },
        { href: "/platform", label: entry("navPlatform") },
        { href: "/pricing", label: entry("pricing") },
        { href: "/security", label: s("productLinks.security") },
        { href: "/faq", label: s("productLinks.faq") },
      ],
    },
    translatedColumn(1, [
      "/learn/ai-agent-platform", "/learn/ai-agent-orchestration", "/learn/ai-agent-frameworks",
      "/learn/ai-agent-security", "/deepseek-v4-agents", "/tools/ai-agent-cost-calculator",
    ]),
    translatedColumn(2, [
      "/comparison", "/openclaw-alternative", "/comparison/openclaw", "/comparison/langgraph-vs-openlegion",
      "/comparison/crewai", "/comparison/grok-bot",
    ]),
    {
      title: s("developers"),
      links: [
        { href: QUICKSTART_URL, label: entry("quickstart"), external: true },
        { href: API_REFERENCE_URL, label: entry("apiLink"), external: true },
        { href: GITHUB_URL, label: s("developerLinks.v1"), external: true },
        { href: V1_DOCS_URL, label: s("developerLinks.v1docs"), external: true },
        { href: DISCORD_URL, label: s("developerLinks.discord"), external: true },
        { href: TWITTER_URL, label: s("developerLinks.x"), external: true },
        { href: DEMO_URL, label: s("contactLinks.call"), external: true },
      ],
    },
    translatedColumn(5, ["/terms", "/privacy", V1_LICENSE_URL]),
  ];

  const linkCls = "inline-block py-1 text-[0.875rem] text-[var(--fg-2)] transition-colors hover:text-[var(--fg)]";

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg-2)]">
      <div className="wrap pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_2fr] lg:gap-16">
          <div className="max-w-sm">
            <PageLink href="/" className="inline-flex items-center gap-2.5" aria-label="OpenLegion">
              <Image src="/logo.png" alt="" width={32} height={32} sizes="32px" className="rounded-full" />
              <span className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-[var(--fg)]">OpenLegion</span>
            </PageLink>
            <p className="t-small mt-5">{s("brandDescription")}</p>
            <p className="t-fine mt-5">{s("aiDisclosure")}</p>
          </div>
          <div className="grid min-w-0 grid-cols-2 gap-x-6 gap-y-10 [overflow-wrap:anywhere] sm:grid-cols-3 xl:grid-cols-5">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-[0.8125rem] font-semibold text-[var(--fg)]">{col.title}</p>
                <ul className="mt-3 grid gap-0.5">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      {l.external ? (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                          {l.label}
                        </a>
                      ) : (
                        <PageLink href={l.href} locale={linkLocaleFor(l.href, locale)} className={linkCls}>
                          {l.label}
                        </PageLink>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-[var(--line)] pt-6 text-[0.75rem] text-[var(--fg-3)] md:flex-row md:items-center md:justify-between">
          <p>{s("license", { year: new Date().getFullYear() })}</p>
          <div className="flex flex-wrap items-center gap-5">
            <LanguageSwitcher />
            <CookieSettingsButton label={tc("settings")} />
            <PreferredSourceButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
