import { ArrowLeftRight, Braces, CircleDollarSign, Fingerprint, KeyRound, Layers, PanelsTopLeft, Webhook } from "lucide-react";
import { useTranslations } from "next-intl";
import { CtaLink } from "@/components/site/cta-link";
import { IconArrow } from "@/components/site/icons";
import { Link } from "@/i18n/navigation";
import { API_REFERENCE_URL, QUICKSTART_URL, WAITLIST_URL } from "@/lib/constants";
import styles from "./platform-story.module.css";

function Arrow() {
  return <IconArrow className="size-4 shrink-0 rtl:-scale-x-100" />;
}

function IntegrationMap() {
  const t = useTranslations();

  return (
    <ol id="architecture" className={styles.map}>
      <li className={styles.product}>
        <div className={styles.window}>
          <div className={styles.windowHead}>
            <PanelsTopLeft size={17} aria-hidden="true" />
            <strong>{t("home.demo.app")}</strong>
          </div>
          <div className={styles.windowBody}>
            <code dir="ltr">app/agent/page.tsx</code>
            <code className={styles.component} dir="ltr">{"<AgentChat />"}</code>
          </div>
        </div>
      </li>
      <li className={styles.connection}>
        <div className={styles.signal}><ArrowLeftRight size={20} aria-hidden="true" /></div>
        <strong>{t("trustPage.api.3.title")}</strong>
        <code dir="ltr">ctx.external_ref</code>
      </li>
      <li className={styles.workspace}>
        <div className={styles.workspaceSheet}>
          <span className={styles.workspaceId} dir="ltr">ws_…</span>
          <strong>{t("trustPage.api.0.title")}</strong>
          <ul className={styles.resources}>
            {["agents", "memory", "receipts"].map((resource) => (
              <li key={resource}>{t(`home.stack.vis.${resource}`)}</li>
            ))}
          </ul>
        </div>
      </li>
    </ol>
  );
}

// From the public quickstart's get_account scaffold.
const TOOL_SOURCE = `import { defineTool } from "@openlegion/platform";
import { z } from "zod";

export const getAccount = defineTool({
  description:
    "Look up the signed-in customer's account in my-app: who they are.",
  input: z.object({}),
  trust: "tool_verified",
  effect: "read",
  run: (_input, ctx) => ({
    customer: ctx.external_ref,
    app: "my-app",
  }),
});`;

const syntax: Record<string, string> = {
  import: styles.keyword,
  from: styles.keyword,
  export: styles.keyword,
  const: styles.keyword,
  defineTool: styles.call,
  "ctx.external_ref": styles.customerRef,
};

function ToolSource() {
  const t = useTranslations();
  const tokens = TOOL_SOURCE.split(/("[^"]*"|\b(?:import|from|export|const|defineTool)\b|ctx\.external_ref)/g);

  return (
    <div id="quickstart" className={styles.source}>
      <figure className={`code-panel ${styles.editor}`}>
        <figcaption className={styles.editorBar}>
          <Braces size={16} aria-hidden="true" />
          <bdi dir="ltr">openlegion/tools.ts</bdi>
        </figcaption>
        <pre dir="ltr" className={styles.sourceText}><code>{tokens.map((token, index) => {
          const className = token.startsWith('"') ? styles.string : syntax[token];
          return className ? <span key={index} className={className}>{token}</span> : token;
        })}</code></pre>
      </figure>
      <div id="api" className={styles.sourceLinks}>
        <a href={API_REFERENCE_URL} className="link-arrow">{t("entry.apiLink")} <Arrow /></a>
        <CtaLink href={WAITLIST_URL} product="platform" destination="access" location="home_platform" className="link-arrow">
          {t("entry.platformAccess")} <Arrow />
        </CtaLink>
      </div>
    </div>
  );
}

function ControlsLedger() {
  const t = useTranslations();
  const controls = [
    {
      icon: Fingerprint,
      title: t("trustPage.now.1.title"),
      body: t("trustPage.now.1.body"),
    },
    {
      icon: KeyRound,
      title: t("home.stack.items.4.title"),
      body: t("trustPage.now.2.body"),
    },
    {
      icon: Layers,
      title: t("trustPage.api.0.title"),
      body: t("trustPage.now.4.body"),
    },
    {
      icon: Webhook,
      title: t("home.stack.items.5.title"),
      body: t("home.features.notes.5.body"),
    },
    {
      id: "money",
      icon: CircleDollarSign,
      title: t("home.stack.items.3.title"),
      body: t("billingPage.items.1.body"),
    },
  ];

  return (
    <section id="controls" className={styles.controls} aria-labelledby="features">
      <div id="security" className={styles.controlIntro}>
        <h3 id="features" className={styles.controlsHeading}>{t("entry.controlsHeading")}</h3>
        <p className="t-body">{t("entry.controlsBody")}</p>
        <div className={styles.moreLinks}>
          <Link href="/security" className="link-arrow">{t("entry.securityLink")} <Arrow /></Link>
          <Link href="/pricing" className="link-arrow">{t("entry.partnerPricing")} <Arrow /></Link>
        </div>
      </div>
      <dl className={styles.ledger}>
        {controls.map(({ id, icon: Icon, title, body }) => (
          <div key={title} id={id} className={styles.controlRow}>
            <dt><Icon size={19} aria-hidden="true" />{title}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function PlatformStory() {
  const t = useTranslations("entry");
  const platform = useTranslations("platformPage");

  return (
    <section id="platform" className={styles.platform} aria-labelledby="platform-title">
      <div className="wrap">
        <div className={styles.intro}>
          <div>
            <p className={styles.productName}><Braces size={16} aria-hidden="true" /> OpenLegion Platform</p>
            <h2 id="platform-title" className={styles.title}>{t("securePlatformHeading")}</h2>
            <p className={styles.introText}>{t("platformBody")}</p>
            <div className={styles.introLinks}>
              <CtaLink href={QUICKSTART_URL} product="platform" destination="quickstart" location="home_platform" className="btn">
                {t("quickstart")} <Arrow />
              </CtaLink>
              <Link href="/platform" className="link-arrow">{t("buildPlatform")} <Arrow /></Link>
            </div>
            <p className={styles.hostedAccess}>{platform("testAccess")}</p>
          </div>
          <ToolSource />
        </div>
        <IntegrationMap />
        <ControlsLedger />
      </div>
    </section>
  );
}
