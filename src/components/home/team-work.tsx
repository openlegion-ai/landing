import Image from "next/image";
import { CalendarClock, FileText, MessageSquare, ShieldCheck } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CtaLink } from "@/components/site/cta-link";
import { IconArrow } from "@/components/site/icons";
import styles from "./team-work.module.css";

const examples = [
  {
    id: "research", label: "teamWork.researchFile", icon: FileText,
    image: "research-chat.webp", width: 780, height: 674,
  },
  {
    id: "schedule", label: "home.demo.scheduled", icon: CalendarClock,
    image: "weekly-schedule.webp", width: 700, height: 506,
  },
  {
    id: "approval", label: "home.stack.items.2.title", icon: ShieldCheck,
    image: "email-approval.webp", width: 724, height: 437,
  },
] as const;

export function TeamWork() {
  const t = useTranslations();
  const app = useTranslations("teamApp");
  const locale = useLocale();
  const chatAlt = `${t("entry.prompt")} ${t("entry.delivered")} · notes.md`;

  return (
    <section id="use-cases" aria-labelledby="app-proof-label" className={styles.section}>
      <div id="how-it-works" className={`wrap ${styles.gallery}`}>
        <header className={styles.header}>
          <p id="app-proof-label" className={styles.product}>
            <MessageSquare aria-hidden="true" size={17} /> {t("entry.exampleLabel")}
          </p>
          <fieldset aria-labelledby="app-proof-label" className={styles.choices}>
            {examples.map(({ id, icon: Icon, label }, index) => (
              <label key={id} className={styles.choice}>
                <input
                  type="radio" name="app-proof" value={id}
                  defaultChecked={index === 0} aria-controls={`app-proof-${id}`}
                />
                <span><Icon aria-hidden="true" size={15} /> {t(label)}</span>
              </label>
            ))}
          </fieldset>
        </header>

        {examples.map(({ id, image, width, height }) => (
          <article key={id} id={`app-proof-${id}`} data-example={id}
            aria-labelledby={`app-proof-${id}-title`} className={styles.example}>
            <div className={styles.copy}>
              <h2 id={`app-proof-${id}-title`} className={styles.title}>{app(`${id}Title`)}</h2>
              <p className={styles.body}>{app(`${id}Body`)}</p>
              {id === "schedule" && <p className={styles.caption}>{app("scheduleCaption")}</p>}
              <CtaLink href={`/${locale}/app#${id}`} product="app" destination="walkthrough"
                location="home_app" className={`link-arrow ${styles.cta}`}>
                {t("teamWork.openApp")} <IconArrow className="size-4 shrink-0 rtl:-scale-x-100" />
              </CtaLink>
            </div>
            <div className={styles.capture}>
              <Image src={`/team-app/${image}`} width={width} height={height}
                alt={id === "research" ? chatAlt : app(`${id}Alt`)} unoptimized className={styles.image} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
