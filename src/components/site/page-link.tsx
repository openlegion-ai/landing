"use client";

import { useRef, type ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

/** Reopening the current page from the site navigation should return to its beginning. */
export function PageLink(props: Omit<ComponentProps<typeof Link>, "ref" | "onNavigate">) {
  const link = useRef<HTMLAnchorElement>(null);
  return (
    <Link
      {...props}
      ref={link}
      onNavigate={() => {
        const target = link.current;
        if (target && target.pathname === window.location.pathname && !target.hash) {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
      }}
    />
  );
}
