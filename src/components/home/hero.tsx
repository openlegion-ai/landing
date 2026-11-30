import { ArrowUpRight, Braces } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CtaLink } from "@/components/site/cta-link";
import { TeamRelay } from "./team-relay";
import styles from "./home.module.css";

export function ProductActions({ location }: { location: "hero" | "close" }) {
  const t = useTranslations("entry");
  const locale = useLocale();

  return (
    <div className={styles.actions}>
      <CtaLink href={`/${locale}/app`} product="app" destination="walkthrough" location={`${location}_app`} className="btn">
        {t("seeApp")} <ArrowUpRight aria-hidden="true" size={17} className="rtl:-scale-x-100" />
      </CtaLink>
      <CtaLink href={`/${locale}/platform`} product="platform" destination="overview" location={`${location}_platform`} className="btn btn-secondary">
        <Braces aria-hidden="true" size={16} /> {t("buildPlatform")}
      </CtaLink>
    </div>
  );
}

export function Hero() {
  const t = useTranslations("entry");
  const labels = useTranslations();
  const locale = useLocale();
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={`wrap ${styles.spread}`}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.title}>{t("title")}</h1>
          <p className={styles.intro}>{t("lede")}</p>
          <ProductActions location="hero" />
        </div>
        <TeamRelay
          name={t("relay")}
          app={t("exampleLabel")}
          platform={labels("platformPage.name")}
          artifactHref={`/${locale}/app#research`}
          stages={[
            { label: t("assign"), caption: labels("teamWork.assignment"), line: t("prompt") },
            { label: t("research"), caption: t("assistant"), line: t("researchLine") },
            { label: t("deliver"), caption: "notes.md", line: t("briefTitle") },
          ]}
          playback={{ pause: t("pause"), play: t("play"), replay: t("replay") }}
        />
      </div>
    </section>
  );
}
