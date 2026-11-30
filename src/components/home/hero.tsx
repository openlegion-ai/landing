import { ArrowUpRight, Braces } from "lucide-react";
import { NextIntlClientProvider, useLocale, useMessages, useTranslations } from "next-intl";
import { CtaLink } from "@/components/site/cta-link";
import { pickMessages } from "@/i18n/pick-messages";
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

// Only the two interactive examples need these messages in the browser.
const sceneMessages = [
  "workspace", "teamWork", "entry.delivered", "entry.quickstart", "entry.orderQuestion",
  "home.demo.app", "home.parties.cust.label", "trustPage.api.3.title",
];

export function Hero() {
  const t = useTranslations();
  const locale = useLocale();
  const title = t("entry.title");
  const sentences = Array.from(new Intl.Segmenter(locale, { granularity: "sentence" }).segment(title));
  const messages = pickMessages(useMessages(), sceneMessages);
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={`wrap ${styles.spread}`}>
        <div className={styles.opening}>
          <h1 id="hero-title" className={styles.title}>
            {sentences.map(({ index, segment }) => <span key={index}>{segment}</span>)}
          </h1>
          <div className={styles.copy}>
            <p id="product-summary" className={styles.intro}>{t("entry.lede")}</p>
            <ProductActions location="hero" />
          </div>
        </div>
        <div className={styles.stage}>
          <NextIntlClientProvider messages={messages}>
            <TeamRelay
              name={t("teamWork.example")}
              products={{ app: t("entry.exampleLabel"), platform: t("platformPage.name") }}
              stages={{
                app: [t("entry.assign"), t("entry.research"), t("entry.deliver")],
                platform: [t("home.demo.steps.0"), t("home.demo.steps.1"), t("home.stack.vis.returns")],
              }}
              playback={{ pause: t("entry.pause"), play: t("entry.play"), replay: t("entry.replay") }}
            />
          </NextIntlClientProvider>
        </div>
      </div>
    </section>
  );
}
