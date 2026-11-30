"use client";

import { ArrowUpRight, Check, ChevronRight, FileText, MessageSquareText, UsersRound } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef } from "react";
import { CtaLink } from "@/components/site/cta-link";
import styles from "./workspace-scene.module.css";

const departments = ["sales", "ops", "research"] as const;
type Department = (typeof departments)[number];

const appSections = { sales: "sales-prep", ops: "schedule", research: "research" } as const;

const files = {
  sales: "account-brief.md",
  ops: "vendor-pricing.md",
  research: "notes.md",
} as const;

function departmentFromHash() {
  const match = /^#(?:department|workflow)-(sales|ops|research)$/.exec(window.location.hash);
  return match?.[1] as Department | undefined;
}

// Three geometric role marks work at both roster and compact switcher sizes.
function RoleMark({ department }: { department: Department }) {
  return (
    <svg className={styles.roleMark} data-role={department} aria-hidden="true" viewBox="0 0 42 42" fill="none">
      {department === "sales" && <>
        <path fill="#f2c5a6" d="M0 0h42v42H0z" />
        <g fill="#8b4237">
          <path d="M6 29 29 6h7L13 29z" />
          <path d="m6 35 29-29v7L13 35z" />
          <path d="m16 35 19-19v8L24 35z" />
        </g>
      </>}
      {department === "ops" && <>
        <path fill="#ceccff" d="M0 0h42v42H0z" />
        <g fill="#4844bd">
          <path d="m5 24 16 8 16-8v4l-16 8-16-8z" />
          <path d="m5 17 16 8 16-8v4l-16 8-16-8z" />
          <path d="m5 14 16-8 16 8-16 8z" />
        </g>
        <path d="m21 8 11.8 6L21 20l-11.8-6z" stroke="#bbb9ff" strokeWidth=".8" />
      </>}
      {department === "research" && <>
        <path fill="#c2deca" d="M0 0h42v42H0z" />
        <g fill="#386956">
          <path d="M19.5 34 5 24V9l14.5 11zM22 34l15-10V9L22 20z" />
          <path d="m21 17-8-6 8-5 8 5z" />
        </g>
        <path d="m7 15 10 7.5m-10-3.8 10 7.5m18-11.2-10 7.5m10-3.8-10 7.5" stroke="#c2deca" strokeWidth="1" />
      </>}
    </svg>
  );
}

function PriceComparison() {
  const locale = useLocale();
  const t = useTranslations("workspace");
  const id = useId();
  const previous = 20;
  const current = 25;
  const dollars = new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const change = new Intl.NumberFormat(locale, { style: "percent", signDisplay: "always" }).format((current - previous) / previous);
  const chartLabel = `${t("previous")} ${dollars.format(previous)}, ${t("current")} ${dollars.format(current)} (${change})`;

  return (
    <div className={styles.pricing}>
      <div className={styles.evidenceHead}>
        <bdi>Folio Pro</bdi>
        <span>{t("priceUnit")}</span>
      </div>
      <div className={styles.chart} role="img" aria-label={chartLabel}>
        <div className={styles.chartGrid} aria-hidden="true" />
        <svg className={styles.plot} aria-hidden="true" viewBox="0 0 300 80" preserveAspectRatio="none">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#817cee" stopOpacity=".30" />
              <stop offset="1" stopColor="#817cee" stopOpacity=".04" />
            </linearGradient>
          </defs>
          <path d="M0 66 300 31V80H0Z" fill={`url(#${id})`} />
          <path d="M0 66 300 31" fill="none" stroke="#9892d9" strokeWidth="1.7" vectorEffect="non-scaling-stroke" />
          <path className={styles.trace} d="M0 66 300 31" pathLength="1" fill="none" stroke="#4d4be4" strokeWidth="2.3" />
        </svg>
        <div className={styles.lastPrice}><bdi>{dollars.format(previous)}</bdi></div>
        <div className={styles.newPrice}><span className={styles.delta}><bdi>{change}</bdi></span><bdi>{dollars.format(current)}</bdi></div>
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
      <div className={styles.evidenceHead}><span>{t("researchFinding")}</span></div>
      <dl>
        <div><dt><bdi>Inkrail</bdi></dt><dd>{t("researchNote")}</dd></div>
        <div><dt><bdi>Leafgrid</bdi></dt><dd>{t("researchGap")}</dd></div>
      </dl>
    </div>
  );
}

export function WorkspaceScene({ stage, running }: { stage: number; running: boolean }) {
  const scene = useRef<HTMLDivElement>(null);
  const work = useTranslations("teamWork");
  const t = useTranslations("workspace");
  const entry = useTranslations("entry");
  const locale = useLocale();
  const sceneId = useId();
  const delivered = stage === 2;

  useEffect(() => {
    const sync = () => {
      const linked = departmentFromHash();
      if (!linked) return;
      const input = scene.current?.querySelector<HTMLInputElement>(`input[value="${linked}"]`);
      if (input) input.checked = true;
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "start", behavior: "instant" });
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  function updateFragment(next: Department) {
    if (departmentFromHash()) {
      const nextHash = window.location.hash.replace(/-(sales|ops|research)$/, `-${next}`);
      window.history.replaceState(window.history.state, "", nextHash);
    }
  }

  return (
    <div ref={scene} className={styles.scene} data-stage={stage} data-running={running}>
      <div className={styles.workspace}>
        <div className={styles.rail}>
          <fieldset className={styles.roster}>
            <legend><span><UsersRound size={15} aria-hidden="true" />{t("team")}</span></legend>
            <div className={styles.roles}>
              {departments.map((key) => (
                <label className={styles.role} id={`department-${key}`} key={key}>
                  <input type="radio" name={`${sceneId}-department`} value={key} defaultChecked={key === "ops"}
                    onChange={() => updateFragment(key)} aria-controls={`workflow-${key}`} />
                  <span className={styles.roleInner}>
                    <RoleMark department={key} />
                    <span className={styles.roleText}><strong>{work(key)}</strong><small>{t(`${key}Role`)}</small></span>
                    <ChevronRight className={styles.activeChevron} size={13} aria-hidden="true" />
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        {departments.map((department) => (
          <div key={department} className={styles.workflow} id={`workflow-${department}`} data-department={department}>
            <section className={styles.assignment} aria-labelledby={`${sceneId}-${department}-prompt`}>
              <div className={styles.prompt}>
                <p className={styles.caption}><MessageSquareText size={15} aria-hidden="true" />{work("assignment")}</p>
                <h3 id={`${sceneId}-${department}-prompt`}>{work(`${department}Brief`)}</h3>
              </div>
              <div className={styles.tasks}>
                <h4 className={styles.caption}>{work("actions")}</h4>
                <ol>
                  {(["Step1", "Step2"] as const).map((step, index) => {
                    const checked = delivered || (stage === 1 && index === 0);
                    return (
                      <li key={step} data-done={checked} data-active={stage === 1 && index === 1}>
                        <span className={styles.taskDot} aria-hidden="true">{checked && <Check size={11} strokeWidth={2.7} />}</span>
                        <span>{work(`${department}${step}`)}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </section>
            <div className={styles.desk}>
              <div className={styles.sheets}>
                <article className={styles.paper} aria-labelledby={`${sceneId}-${department}-title`}>
                  <div className={styles.fileMeta}>
                    <span><FileText size={13} aria-hidden="true" /><bdi dir="ltr">{files[department]}</bdi></span>
                    <span className={styles.paperMark} aria-hidden="true"><i /><i /><i /><i /><i /></span>
                  </div>
                  <h3 className={styles.fileTitle} id={`${sceneId}-${department}-title`}>{work(`${department}File`)}</h3>
                  <div className={styles.excerpt}><FileEvidence department={department} /></div>
                  <footer className={styles.fileFoot}>
                    <CtaLink className={styles.walkthrough} href={`/${locale}/app#${appSections[department]}`}
                      product="app" destination="walkthrough" location={`hero_${department}_report`}>
                      {work("openApp")} <ArrowUpRight aria-hidden="true" size={14} />
                    </CtaLink>
                  </footer>
                  {delivered && <div className={styles.deliveryReceipt}>
                    <span className={styles.fileSeal}><Check size={13} strokeWidth={2.4} aria-hidden="true" /></span>
                    {entry("delivered")}
                  </div>}
                </article>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
