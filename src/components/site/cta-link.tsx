"use client";

import type { ComponentProps } from "react";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { trackCtaClick, type CtaProduct } from "@/lib/analytics";
import { withAttribution } from "@/lib/attribution";

type CtaLinkProps = Pick<ComponentProps<"a">, "href" | "className" | "children" | "aria-label"> & {
  href: string;
  location: string;
  product: CtaProduct;
  destination: string;
};

export function CtaLink({ location, product, destination, href, ...link }: CtaLinkProps) {
  const locale = useLocale();
  const pathname = usePathname() ?? "/";
  return (
    <a
      {...link}
      href={withAttribution(href, pathname, location)}
      onClick={() => trackCtaClick({ location, product, destination, locale })}
    />
  );
}
