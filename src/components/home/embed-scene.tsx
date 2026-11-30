import {
  ArrowUpRight, BookOpen, Braces, FileCode2, FileJson, Fingerprint, PackageCheck, PanelsTopLeft,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CtaLink } from "@/components/site/cta-link";
import { QUICKSTART_URL } from "@/lib/constants";
import styles from "./embed-scene.module.css";

// Excerpts from examples/next-quickstart. The second frame is the MCP request
// the quickstart route accepts. The final frame uses its cust_acme fixture.
const frames = [
  {
    file: "app/chat.tsx",
    kind: "TSX",
    icon: FileCode2,
    focus: [4, 5, 6, 7],
    source: [
      'import { AgentChat }',
      '  from "@openlegion/platform/react";',
      '',
      '<AgentChat',
      '  threadId={threadId}',
      '  initialMessages={initialMessages}',
      '/>',
    ],
  },
  {
    file: "POST /api/openlegion/mcp",
    kind: "JSON-RPC",
    icon: FileJson,
    focus: [4, 6, 7],
    source: [
      '{',
      '  "jsonrpc": "2.0",',
      '  "id": 1,',
      '  "method": "tools/call",',
      '  "params": {',
      '    "name": "lookup_order",',
      '    "arguments": { "number": "A-1001" }',
      '  }',
      '}',
    ],
  },
  {
    file: "openlegion/tools.ts",
    kind: "TS",
    icon: Braces,
    focus: [4],
    source: [
      '  trust: "tool_verified",',
      '  effect: "read",',
      '  run: ({ number }, ctx) => {',
      '    const order = findOrder(ctx.external_ref, number);',
      '    return order ?? refuse(',
      '      `There is no order ${number} for this customer.`,',
      '      "order_not_found"',
      '    );',
      '  },',
    ],
  },
] as const;

const tokens = /("[^"]*"|`[^`]*`|\b(?:import|from|const|return|AgentChat|findOrder|refuse|ctx\.external_ref)\b)/g;

function SourceLine({ text }: { text: string }) {
  return text.split(tokens).map((token, i) => {
    if (!token) return null;
    if (token[0] === '"' || token[0] === "`") return <span key={i} className={styles.string}>{token}</span>;
    if (/^(import|from|const|return)$/.test(token)) return <span key={i} className={styles.keyword}>{token}</span>;
    if (/^(AgentChat|findOrder|refuse|ctx\.external_ref)$/.test(token)) return <span key={i} className={styles.functionName}>{token}</span>;
    return token;
  });
}

function CustomerCard({ stage }: { stage: number }) {
  const t = useTranslations();
  const locale = useLocale();
  const eta = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" })
    .format(new Date("2026-11-08T00:00:00Z"));

  return (
    <div className={styles.card}>
      <div className={styles.previewHead}>
        <span><PanelsTopLeft size={16} aria-hidden="true" />{t("home.demo.app")}</span>
        <span className={styles.customer}><span className="sr-only">{t("home.parties.cust.label")} · </span><bdi>Acme Coffee</bdi></span>
      </div>
      <div className={styles.thread}>
        <p className={styles.question}>{t("entry.orderQuestion")}</p>
        <div className={styles.call} aria-hidden={stage < 1}>
          <Fingerprint size={18} aria-hidden="true" />
          <div>
            <p className={styles.fieldLabel}>{t("trustPage.api.3.title")}</p>
            <bdi className={styles.tool} dir="ltr">lookup_order</bdi>
            <p className={styles.scope} dir="ltr">ctx.external_ref = <b>cust_acme</b></p>
          </div>
        </div>
        <div className={styles.result} aria-hidden={stage < 2}>
          <div className={styles.order}>
            <bdi className={styles.orderNumber}>A-1001</bdi>
            <span className={styles.item}>{t("workspace.orderItem")}</span>
          </div>
          <dl className={styles.fields}>
            <div><dt>{t("workspace.orderStatus")}</dt><dd className={styles.shipped}><PackageCheck size={14} aria-hidden="true" />{t("workspace.orderShipped")}</dd></div>
            <div><dt>{t("workspace.orderEta")}</dt><dd><time dateTime="2026-11-08">{eta}</time></dd></div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export function EmbedScene({ stage, running }: { stage: number; running: boolean }) {
  const t = useTranslations();

  return (
    <div className={styles.scene} data-stage={stage} data-running={running}>
      <figure className={styles.editor}>
        <figcaption className={styles.headers}>
          {frames.map(({ file, kind, icon: Icon }, index) => (
            <span className={styles.editorHead} aria-hidden={index !== stage} key={file}>
              <Icon size={18} aria-hidden="true" />
              <bdi dir="ltr">{file}</bdi>
              <span className={styles.fileKind} dir="ltr">{kind}</span>
            </span>
          ))}
        </figcaption>
        <pre className={styles.source} dir="ltr">{frames.map(({ file, source, focus }, index) => (
          <code key={file} aria-hidden={index !== stage}>{source.map((line, i) => (
            <span key={i} className={styles.line} data-active={(focus as readonly number[]).includes(i + 1)}>
              <span className={styles.lineNumber} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.lineText}><SourceLine text={line} />{i + 1 < source.length && "\n"}</span>
            </span>
          ))}</code>
        ))}</pre>
        <CtaLink href={QUICKSTART_URL} location="home_hero" product="platform" destination="quickstart" className={styles.guide}>
          <BookOpen size={15} aria-hidden="true" />
          {t("entry.quickstart")}
          <ArrowUpRight size={15} aria-hidden="true" className={styles.arrow} />
        </CtaLink>
      </figure>
      <div className={styles.preview}>
        <CustomerCard stage={stage} />
      </div>
    </div>
  );
}
