import { useLocale, useTranslations } from "next-intl";
import { IconArrow } from "@/components/site/icons";
import { FaqList } from "@/components/site/page-parts";
import { Link } from "@/i18n/navigation";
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
    { href: "/learn/ai-agent-security", label: reading("security") },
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
