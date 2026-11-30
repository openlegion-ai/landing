import { ArrowRight, Terminal } from "lucide-react";
import { NextIntlClientProvider, useLocale, useMessages, useTranslations } from "next-intl";
import { CtaLink } from "@/components/site/cta-link";
import { pickMessages } from "@/i18n/pick-messages";
import { CopyText } from "@/components/site/copy-text";
import { DEMO_URL } from "@/lib/constants";
import { TeamRelay } from "./team-relay";
import styles from "./home.module.css";

// Only the two interactive examples need these messages in the browser.
const sceneMessages = [
  "workspace", "teamWork", "entry.delivered", "entry.quickstart", "entry.orderQuestion",
  "home.demo.app", "home.parties.cust.label", "trustPage.api.3.title",
];

export function Hero() {
  const t = useTranslations();
  const locale = useLocale();
  const messages = pickMessages(useMessages(), sceneMessages);
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={`wrap ${styles.spread}`}>
        <div id="product-summary" className={styles.opening}>
          <header className={styles.primary}>
            <h1 id="hero-title" className={styles.title}>{t("entry.title")}</h1>
            <p id="team-intro" className={styles.teamIntro}>{t("entry.appIntro")}</p>
            <div className={styles.actions}>
              <CtaLink href={`/${locale}/app`} product="app" location="hero_app" destination="walkthrough" className="btn">
                {t("entry.seeApp")} <ArrowRight className="rtl:rotate-180" size={16} aria-hidden="true" />
              </CtaLink>
              <CtaLink href={DEMO_URL} product="app" location="hero_app" destination="call" className="link-arrow">
                {t("nav.bookDemo")}
              </CtaLink>
            </div>
          </header>
          <aside className={styles.builder} aria-labelledby="builder-title">
            <h2 id="builder-title">
              <CtaLink href={`/${locale}/platform`} product="platform" location="hero_platform" destination="overview" className={styles.builderLink}>
                {t("entry.buildPlatform")} <ArrowRight className="rtl:rotate-180" size={17} aria-hidden="true" />
              </CtaLink>
            </h2>
            <p id="builder-intro">{t("entry.platformIntro")}</p>
            <div className={styles.command}>
              <Terminal size={15} aria-hidden="true" />
              <code id="home-setup-command" dir="ltr">npx openlegion setup</code>
              <CopyText targetId="home-setup-command" label={t("common.copyToClipboard")}
                copied={t("common.copiedLabel")} copyFailed={t("common.copyManually")}
                analytics={{ product: "platform", destination: "setup_command_copy", location: "hero_platform", locale }}
                iconOnly className={styles.copyTools} buttonClassName={styles.copyButton} feedbackClassName={styles.feedback} />
            </div>
          </aside>
        </div>
        <div className={styles.stage}>
          <NextIntlClientProvider messages={messages}>
            <TeamRelay
              name={t("teamWork.example")}
              products={{ app: t("entry.teamExample"), platform: t("entry.embedExample") }}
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
