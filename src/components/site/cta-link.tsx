"use client";

import type { ComponentProps } from "react";
import { useLocale } from "next-intl";
import { trackCtaClick, type CtaProduct } from "@/lib/analytics";

type CtaLinkProps = Pick<ComponentProps<"a">, "href" | "className" | "children" | "aria-label"> & {
  href: string;
  location: string;
  product: CtaProduct;
  destination: string;
};

export function CtaLink({ location, product, destination, ...link }: CtaLinkProps) {
  const locale = useLocale();
  return <a {...link} onClick={() => trackCtaClick({ location, product, destination, locale })} />;
}
