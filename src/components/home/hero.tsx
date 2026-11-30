import Image from "next/image";
import { FileText } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { AgentField } from "@/components/site/agent-field";
import { CtaLink } from "@/components/site/cta-link";
import { IconArrow, IconCheck } from "@/components/site/icons";
import { QUICKSTART_URL } from "@/lib/constants";
import styles from "./home.module.css";

export function ProductActions({ location }: { location: "hero" | "close" }) {
  const t = useTranslations("entry");
  const locale = useLocale();

  return (
    <div className={styles.actions}>
      <CtaLink
        href={QUICKSTART_URL}
        product="platform"
        destination="quickstart"
        location={`${location}_quickstart`}
        className="btn"
      >
        {t("quickstart")} <IconArrow className="arrow size-4 shrink-0" />
      </CtaLink>
      <CtaLink
        href={`/${locale}/app`}
        product="app"
        destination="walkthrough"
        location={`${location}_app`}
        className="btn btn-secondary"
      >
        {t("seeApp")}
      </CtaLink>
    </div>
  );
}

/** A localized excerpt of the notes.md delivery in the recorded App walkthrough. */
function DeliveredFile() {
  const t = useTranslations("entry");

  return (
    <figure className={styles.example}>
      <div className={styles.window} data-field-anchor>
        <div className={styles.appBar}>
          <Image src="/logo.png" width={22} height={22} sizes="22px" alt="" className="rounded-full" />
          <span>{t("exampleLabel")}</span>
        </div>
        <div className={styles.thread}>
          <p className={styles.prompt}>{t("prompt")}</p>
          <div className={styles.response}>
            <span className="font-semibold">{t("assistant")}</span>
            <span className={styles.delivery}>
              <IconCheck className="size-3.5 shrink-0" /> {t("delivered")}
            </span>
          </div>
          <div className={styles.document}>
            <div className={styles.fileBar}>
              <FileText size={17} strokeWidth={1.6} aria-hidden="true" />
              <bdi dir="ltr">notes.md</bdi>
            </div>
            <div className={styles.fileContent}>
              <p className={styles.fileTitle}>{t("briefTitle")}</p>
              <p className={styles.fileBody}>{t("briefBody")}</p>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="t-fine mt-3" data-field-clear>{t("exampleCaption")}</figcaption>
    </figure>
  );
}

export function Hero() {
  const t = useTranslations("entry");

  return (
    <section id="hero" className="stage stage-top" aria-labelledby="hero-title">
      <AgentField quiet />
      <div className={`wrap ${styles.heroGrid}`}>
        <div className="min-w-0" data-field-copy>
          <h1 id="hero-title" className={`t-display ${styles.title}`}>{t("title")}</h1>
          <p className={`t-lede ${styles.lede}`}>{t("lede")}</p>
          <ProductActions location="hero" />
        </div>
        <DeliveredFile />
      </div>
    </section>
  );
}
