import {
  BookOpenText,
  BriefcaseBusiness,
  FileCheck2,
  FileText,
  Layers2,
  ListChecks,
  Rows3,
  Search,
  UsersRound,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CtaLink } from "@/components/site/cta-link";
import { IconArrow, IconCheck } from "@/components/site/icons";
import styles from "./team-work.module.css";

const departments = [
  { key: "sales", icon: BriefcaseBusiness, fileIcon: UsersRound },
  { key: "ops", icon: Rows3, fileIcon: ListChecks },
  { key: "research", icon: Search, fileIcon: BookOpenText },
] as const;

export function TeamWork() {
  const t = useTranslations("teamWork");
  const locale = useLocale();

  return (
    <section id="use-cases" aria-labelledby="team-work-title" className={styles.section}>
      <div className="wrap">
        <header className={styles.intro}>
          <div>
            <p className={styles.product}><Layers2 aria-hidden="true" size={17} /> {t("label")}</p>
            <h2 id="team-work-title" className={styles.title}>{t("title")}</h2>
          </div>
          <p className={styles.description}>{t("intro")}</p>
        </header>

        <div id="how-it-works" className={styles.bench}>
          <div className={styles.bar}>
            <fieldset aria-labelledby="team-work-title" className={styles.choices}>
              {departments.map(({ key, icon: Icon }, index) => (
                <label key={key} className={styles.choice} id={`department-${key}`}>
                  <input
                    type="radio"
                    name="team-department"
                    value={key}
                    defaultChecked={index === 0}
                    aria-controls={`workflow-${key}`}
                  />
                  <span><Icon aria-hidden="true" size={16} strokeWidth={1.7} /> {t(key)}</span>
                </label>
              ))}
            </fieldset>
            <p className={styles.example}>{t("example")}</p>
          </div>

          {departments.map(({ key, fileIcon: FileIcon }) => (
            <article
              key={key}
              id={`workflow-${key}`}
              data-department={key}
              aria-labelledby={`department-${key}`}
              className={styles.workflow}
            >
              <div className={styles.request}>
                <div>
                  <h3 className={styles.caption}>{t("assignment")}</h3>
                  <p className={styles.brief}>{t(`${key}Brief`)}</p>
                </div>
                <div>
                  <h3 className={styles.caption}>{t("actions")}</h3>
                  <ol className={styles.steps}>
                    {(["Step1", "Step2"] as const).map((step) => (
                      <li key={step}>
                        <span className={styles.check}><IconCheck /></span>
                        <span>{t(`${key}${step}`)}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className={styles.tray}>
                <div className={styles.folder}>
                  <div className={styles.paper}>
                    <div className={styles.fileHead}>
                      <FileText size={17} strokeWidth={1.6} aria-hidden="true" />
                      <h3 className={styles.caption}>{t("delivery")}</h3>
                    </div>
                    <div className={styles.fileBody}>
                      <FileIcon size={28} strokeWidth={1.35} aria-hidden="true" className={styles.fileMark} />
                      <h4 className={styles.fileName}>{t(`${key}File`)}</h4>
                      <p className={styles.result}>{t(`${key}Result`)}</p>
                    </div>
                  </div>
                  <span className={styles.pocket} aria-hidden="true"><FileCheck2 size={18} strokeWidth={1.6} /></span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <CtaLink href={`/${locale}/app`} product="app" destination="walkthrough" location="home_app" className={`link-arrow ${styles.cta}`}>
          {t("openApp")} <IconArrow className="size-4 shrink-0 rtl:-scale-x-100" />
        </CtaLink>
      </div>
    </section>
  );
}
