"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { UserRound } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { PageLink } from "@/components/site/page-link";
import { APP_SIGNIN_URL, PLATFORM_SIGNIN_URL } from "@/lib/constants";
import { trackCtaClick } from "@/lib/analytics";
import { LanguageSwitcher } from "@/components/language-switcher";
import { CtaLink } from "@/components/site/cta-link";
import { IconArrow } from "@/components/site/icons";

export function Navbar() {
  const t = useTranslations("nav");
  const s = useTranslations("site.nav.links");
  const entry = useTranslations("entry");
  const locale = useLocale();
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  const links = [
    { label: entry("navApp"), href: "/app" },
    { label: entry("navPlatform"), href: "/platform" },
    { label: s("security"), href: "/security" },
    { label: entry("partnerPricing"), href: "/pricing" },
    { label: s("learn"), href: "/learn" },
  ];

  useEffect(() => {
    const dismissOutside = (event: Event) => {
      const menu = nav.current?.querySelector<HTMLDetailsElement>("details[open]");
      if (menu && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const menu = nav.current?.querySelector<HTMLDetailsElement>("details[open]");
      if (menu) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  function current(href: string) {
    if (pathname === href) return "page";
    if (pathname.startsWith(href + "/")) return "location";
  }

  function follow(href: string) {
    const menu = nav.current?.querySelector<HTMLDetailsElement>("details[open]");
    if (menu) menu.open = false;
    if (href === "/app" || href === "/platform") {
      trackCtaClick({ location: "nav_product", locale, product: href === "/app" ? "app" : "platform", destination: href === "/app" ? "walkthrough" : "overview" });
    }
  }

  return (
    <nav ref={nav} aria-label={t("ariaLabel")} className="site-nav">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <PageLink href="/" onClick={() => follow("/")} className="flex shrink-0 items-center gap-2.5" aria-label={t("homeAriaLabel")}>
          <Image src="/logo.png" alt="" width={32} height={32} sizes="32px" loading="eager" className="rounded-full" />
          <span className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-[var(--fg)]">OpenLegion</span>
        </PageLink>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map(({ label, href }) => (
            <PageLink key={href} href={href} aria-current={current(href)} onClick={() => follow(href)} className="nav-link">{label}</PageLink>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {/* Visitors can open either native disclosure before hydration. */}
          <details name="site-navigation" suppressHydrationWarning className="group relative">
            <summary className="btn btn-secondary btn-sm max-lg:min-h-11 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="max-[375px]:sr-only">{t("signIn")}</span>
              <UserRound size={16} aria-hidden="true" className="hidden max-[375px]:block" />
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="group-open:rotate-180">
                <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <div className="nav-accounts absolute end-0 z-50 mt-2 grid min-w-44 rounded-xl p-2">
              <CtaLink href={APP_SIGNIN_URL} location="nav_signin" product="app" destination="signin" className="nav-link">OpenLegion App</CtaLink>
              <CtaLink href={PLATFORM_SIGNIN_URL} location="nav_signin" product="platform" destination="signin" className="nav-link">OpenLegion Platform</CtaLink>
            </div>
          </details>
          <details name="site-navigation" suppressHydrationWarning className="group lg:hidden">
            <summary aria-label={t("toggleMenuAriaLabel")} className="inline-flex size-11 cursor-pointer list-none items-center justify-center rounded-lg text-[var(--fg)] hover:bg-[var(--tint-1)] group-open:bg-[var(--tint-2)] [&::-webkit-details-marker]:hidden">
              <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path className="group-open:hidden" d="M3 6.5h14M3 10h14M3 13.5h14" />
                <path className="hidden group-open:block" d="M4.5 4.5l11 11M15.5 4.5l-11 11" />
              </svg>
            </summary>
            <div className="nav-mobile">
              <ul className="wrap py-2">
                {links.map(({ label, href }) => (
                  <li key={href} className="border-b border-[var(--line)]">
                    <PageLink href={href} aria-current={current(href)} onClick={() => follow(href)} className="flex min-h-12 items-center justify-between gap-3 text-base font-medium text-[var(--fg)]">
                      {label}<IconArrow className="size-4 shrink-0 text-[var(--fg-3)] rtl:-scale-x-100" />
                    </PageLink>
                  </li>
                ))}
                <li className="py-4"><LanguageSwitcher /></li>
              </ul>
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
}
