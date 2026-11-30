"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { UserRound } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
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
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const accounts = useRef<HTMLDetailsElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const links = [
    { label: entry("navApp"), href: "/app" },
    { label: entry("navPlatform"), href: "/#platform" },
    { label: s("security"), href: "/security" },
    { label: entry("partnerPricing"), href: "/pricing" },
    { label: s("learn"), href: "/learn" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (accounts.current && !accounts.current.contains(event.target as Node)) accounts.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (accounts.current?.open) {
        accounts.current.open = false;
        accounts.current.querySelector("summary")?.focus();
      } else if (open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function follow(href: string) {
    setOpen(false);
    if (href === "/app" || href === "/#platform") {
      trackCtaClick({ location: "nav_product", locale, product: href === "/app" ? "app" : "platform", destination: href === "/app" ? "walkthrough" : "overview" });
    }
  }

  return (
    <nav aria-label={t("ariaLabel")} className={`w-full border-b bg-[var(--bg)] ${scrolled || open ? "border-[var(--line-2)]" : "nav-top border-transparent"}`}>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-2.5" aria-label={t("homeAriaLabel")}>
          <Image src="/logo.png" alt="" width={28} height={28} sizes="28px" priority className="rounded-full" />
          <span className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-[var(--fg)]">OpenLegion</span>
        </Link>
        <div className="hidden items-center gap-1 xl:flex">
          {links.map(({ label, href }) => <Link key={href} href={href} onClick={() => follow(href)} className="nav-link">{label}</Link>)}
        </div>
        <div className="flex items-center gap-2">
          <details ref={accounts} className="group relative" onToggle={event => { if (event.currentTarget.open) setOpen(false); }}>
            <summary className="btn btn-secondary btn-sm max-xl:min-h-11 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="max-[375px]:sr-only">{t("signIn")}</span>
              <UserRound size={16} aria-hidden="true" className="hidden max-[375px]:block" />
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="group-open:rotate-180">
                <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <div className="absolute end-0 z-50 mt-2 grid min-w-44 rounded-xl border border-[var(--line-2)] bg-[var(--bg)] p-2 shadow-lg">
              <CtaLink href={APP_SIGNIN_URL} location="nav_signin" product="app" destination="signin" className="nav-link">OpenLegion App</CtaLink>
              <CtaLink href={PLATFORM_SIGNIN_URL} location="nav_signin" product="platform" destination="signin" className="nav-link">OpenLegion Platform</CtaLink>
            </div>
          </details>
          <button ref={menuButton} type="button" onClick={() => setOpen(value => !value)} className="inline-flex size-11 items-center justify-center rounded-lg text-[var(--fg)] hover:bg-[var(--tint-1)] xl:hidden" aria-label={t("toggleMenuAriaLabel")} aria-expanded={open} aria-controls="mobile-menu">
            <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              {open ? <path d="M4.5 4.5l11 11M15.5 4.5l-11 11" /> : <path d="M3 6.5h14M3 10h14M3 13.5h14" />}
            </svg>
          </button>
        </div>
      </div>
      <div id="mobile-menu" hidden={!open} className="border-t border-[var(--line)] bg-[var(--bg)] xl:hidden">
        <ul className="wrap py-2">
          {links.map(({ label, href }) => (
            <li key={href} className="border-b border-[var(--line)]">
              <Link href={href} onClick={() => follow(href)} className="flex min-h-12 items-center justify-between text-base font-medium text-[var(--fg)]">
                {label}<IconArrow className="size-4 text-[var(--fg-3)] rtl:-scale-x-100" />
              </Link>
            </li>
          ))}
          <li className="py-4"><LanguageSwitcher /></li>
        </ul>
      </div>
    </nav>
  );
}
