"use client";

import { ArrowUpRight, Check, FileSearch, FileText, Inbox } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef } from "react";
import { CtaLink } from "@/components/site/cta-link";
import styles from "./workspace-scene.module.css";

const departments = ["sales", "ops", "research"] as const;
type Department = (typeof departments)[number];

// The fixed App avatars for Meeting prep, Weekly report and Researcher.
const examples = {
  sales: { avatar: 2, file: "account-brief.md", walkthrough: "sales-prep" },
  ops: { avatar: 32, file: "vendor-pricing.md", walkthrough: "schedule" },
  research: { avatar: 14, file: "notes.md", walkthrough: "research" },
} as const;

function departmentFromHash() {
  const match = /^#(?:department|workflow)-(sales|ops|research)$/.exec(window.location.hash);
  return match?.[1] as Department | undefined;
}

function PriceComparison() {
  const locale = useLocale();
  const t = useTranslations("workspace");
  const previous = 20;
  const current = 25;
  const dollars = new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const change = new Intl.NumberFormat(locale, { style: "percent", signDisplay: "always" }).format((current - previous) / previous);

  return (
    <div className={styles.pricing}>
      <div className={styles.evidenceHead}>
        <bdi>Folio Pro</bdi>
        <span>{t("priceUnit")}</span>
      </div>
      <div className={styles.chart} role="img"
        aria-label={`${t("previous")} ${dollars.format(previous)}, ${t("current")} ${dollars.format(current)} (${change})`}>
        <svg className={styles.plot} viewBox="0 0 320 70" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 61 320 26V70H0Z" fill="currentColor" opacity=".065" />
          <path d="m0 61 320-35" fill="none" stroke="currentColor" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
          <path className={styles.trace} d="m0 61 320-35" pathLength="1" fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
        <bdi className={styles.lastPrice}>{dollars.format(previous)}</bdi>
        <div className={styles.newPrice}><bdi className={styles.delta}>{change}</bdi><bdi>{dollars.format(current)}</bdi></div>
        <i className={styles.startPoint} aria-hidden="true" /><i className={styles.endPoint} aria-hidden="true" />
      </div>
      <div className={styles.axis} aria-hidden="true"><span>{t("previous")}</span><span>{t("current")}</span></div>
    </div>
  );
}

function FileEvidence({ department }: { department: Department }) {
  const t = useTranslations("workspace");
  if (department === "ops") return <PriceComparison />;

  if (department === "sales") return (
    <div className={styles.salesEvidence}>
      <div className={styles.evidenceHead}><bdi>Orchid Works</bdi></div>
      <p className={styles.finding}>{t("salesFinding")}</p>
      <div className={styles.question}><small>{t("callQuestion")}</small><p>{t("salesQuestion")}</p></div>
    </div>
  );

  return (
    <div className={styles.researchEvidence}>
      <div className={styles.evidenceHead}><strong>{t("researchFinding")}</strong></div>
      <dl>
        <div><dt><bdi>Inkrail</bdi></dt><dd>{t("researchNote")}</dd></div>
        <div><dt><bdi>Leafgrid</bdi></dt><dd>{t("researchGap")}</dd></div>
      </dl>
    </div>
  );
}

function WorkingEvidence({ department }: { department: Department }) {
  const locale = useLocale();
  const t = useTranslations("workspace");
  if (department === "ops") {
    const price = new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(20);
    return (
      <div className={styles.workingNotes}>
        <div className={styles.evidenceHead}><bdi>Folio Pro</bdi><span>{t("priceUnit")}</span></div>
        <p className={styles.lookup}><span>{t("previous")}</span><bdi>{price}</bdi></p>
      </div>
    );
  }
  return (
    <div className={styles.workingNotes}>
      <div className={styles.evidenceHead}><bdi>{department === "sales" ? "Orchid Works" : "Inkrail"}</bdi></div>
      <p>{t(department === "sales" ? "salesFinding" : "researchNote")}</p>
    </div>
  );
}

export function WorkspaceScene({ stage, running, onChangeDepartment }: {
  stage: number;
  running: boolean;
  onChangeDepartment: () => void;
}) {
  const scene = useRef<HTMLDivElement>(null);
  const work = useTranslations("teamWork");
  const t = useTranslations("workspace");
  const entry = useTranslations("entry");
  const locale = useLocale();
  const sceneId = useId();

  useEffect(() => {
    let frame = 0;
    const sync = () => {
      const linked = departmentFromHash();
      if (!linked) return;
      const input = scene.current?.querySelector<HTMLInputElement>(`input[value="${linked}"]`);
      if (input) input.checked = true;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "start", behavior: "instant" });
      });
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  function selectDepartment(next: Department) {
    if (departmentFromHash()) {
      const nextHash = window.location.hash.replace(/-(sales|ops|research)$/, `-${next}`);
      window.history.replaceState(window.history.state, "", nextHash);
    }
    onChangeDepartment();
  }

  return (
    <div ref={scene} className={styles.scene} data-stage={stage} data-running={running}>
      <div className={styles.workspace}>
        <fieldset className={styles.roster}>
          <legend className="sr-only">{t("team")}</legend>
          <div className={styles.roles}>
            {departments.map((key) => (
              <label className={styles.role} id={`department-${key}`} key={key}>
                <input type="radio" name={`${sceneId}-department`} value={key} defaultChecked={key === "ops"}
                  onChange={() => selectDepartment(key)} aria-controls={`workflow-${key} ${sceneId}-${key}-report`} />
                <span><Image src={`/avatars/${examples[key].avatar}.svg`} alt="" width={32} height={32} />{work(key)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {departments.map((department) => (
          <div key={department} className={styles.workflow} data-department={department}>
            <section className={styles.assignment} id={`workflow-${department}`} aria-labelledby={`${sceneId}-${department}-prompt`}>
              <div className={styles.prompt}>
                <p className={styles.caption}>{work("assignment")}</p>
                <h3 id={`${sceneId}-${department}-prompt`}><q>{work(`${department}Brief`)}</q></h3>
              </div>
              <div className={styles.tasks}>
                <div>
                  <h4>{t(`${department}Role`)} <small>· {work("actions")}</small></h4>
                  <ol>
                    {(["Step1", "Step2"] as const).map((step, index) => (
                      <li key={step} data-done={stage === 2 || (stage === 1 && index === 0)} data-active={stage === 1 && index === 1}>
                        <span className={styles.taskMark} aria-hidden="true"><Check size={10} strokeWidth={2.8} /></span>
                        <span>{work(`${department}${step}`)}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>
            <div className={styles.desk} id={`${sceneId}-${department}-report`}>
              <div className={styles.sheets}>
                <article className={`${styles.paper} ${styles.briefCard}`} aria-hidden={stage !== 0}>
                  <div className={styles.fileMeta}><span><Inbox size={15} aria-hidden="true" />{work("delivery")}</span></div>
                  <h3 className={styles.fileTitle}>{work(`${department}File`)}</h3>
                  <p className={styles.requestedOutput}>{work(`${department}Result`)}</p>
                </article>
                <article className={styles.paper} aria-hidden={stage !== 1}>
                  <div className={styles.fileMeta}><span><FileSearch size={15} aria-hidden="true" />{work("actions")}</span></div>
                  <h3 className={styles.fileTitle}>{t(`${department}Role`)}</h3>
                  <WorkingEvidence department={department} />
                </article>
                <article className={styles.paper} aria-hidden={stage !== 2} aria-labelledby={`${sceneId}-${department}-title`}>
                  <div className={styles.fileMeta}>
                    <span><FileText size={14} aria-hidden="true" /><bdi dir="ltr">{examples[department].file}</bdi></span>
                    <span className={styles.receipt}><Check size={12} aria-hidden="true" />{entry("delivered")}</span>
                  </div>
                  <h3 className={styles.fileTitle} id={`${sceneId}-${department}-title`}>{work(`${department}File`)}</h3>
                  <div className={styles.excerpt}><FileEvidence department={department} /></div>
                  <footer className={styles.fileFoot}>
                    <CtaLink className={styles.walkthrough} href={`/${locale}/app#${examples[department].walkthrough}`}
                      product="app" destination="walkthrough" location={`hero_${department}_report`}>
                      {work("openApp")} <ArrowUpRight aria-hidden="true" size={14} />
                    </CtaLink>
                  </footer>
                </article>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
