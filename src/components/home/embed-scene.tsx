import {
  ArrowUpRight, BookOpen, Boxes, Braces, CornerDownLeft, FileCode2,
  FileJson, Fingerprint, PackageCheck, PanelsTopLeft, Store,
} from "lucide-react";
import { useTranslations } from "next-intl";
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

export function EmbedScene({ stage, running }: { stage: number; running: boolean }) {
  const t = useTranslations();
  const index = stage === 1 || stage === 2 ? stage : 0;
  const { file, kind, icon: FileIcon, source, focus } = frames[index];
  const activeLines: readonly number[] = focus;

  return (
    <div className={styles.scene} data-running={running}>
      <figure className={styles.editor}>
        <figcaption className={styles.editorHead}>
          <FileIcon size={18} aria-hidden="true" />
          <bdi dir="ltr">{file}</bdi>
          <span className={styles.fileKind} dir="ltr">{kind}</span>
        </figcaption>
        <pre className={styles.source} dir="ltr"><code key={file}>{source.map((line, i) => (
          <span key={i} className={styles.line} data-active={activeLines.includes(i + 1)}>
            <span className={styles.lineNumber} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <span className={styles.lineText}><SourceLine text={line} />{i + 1 < source.length && "\n"}</span>
          </span>
        ))}</code></pre>
        <CtaLink href={QUICKSTART_URL} location="home_hero" product="platform" destination="quickstart" className={styles.guide}>
          <BookOpen size={15} aria-hidden="true" />
          {t("entry.quickstart")}
          <ArrowUpRight size={15} aria-hidden="true" className={styles.arrow} />
        </CtaLink>
      </figure>

      <div className={styles.preview}>
        <div className={styles.previewHead}>
          <PanelsTopLeft size={16} aria-hidden="true" />
          {t("home.demo.app")}
        </div>
        <div className={styles.stageArea}>
          <div className={styles.card} key={index}>
            {index === 0 ? (
              <>
                <div className={styles.cardHead}>
                  <span className={styles.stamp}><Store size={21} aria-hidden="true" /></span>
                  <div>
                    <p className={styles.fieldLabel}>{t("home.parties.cust.label")}</p>
                    <p className={styles.account} dir="ltr">Acme Coffee</p>
                  </div>
                </div>
                <div className={styles.conversation}>
                  <p className={styles.question}>{t("entry.orderQuestion")}</p>
                  <CornerDownLeft size={17} aria-hidden="true" />
                </div>
              </>
            ) : index === 1 ? (
              <>
                <div className={styles.cardHead}>
                  <span className={styles.stamp}><Fingerprint size={22} aria-hidden="true" /></span>
                  <div>
                    <p className={styles.fieldLabel}>{t("trustPage.api.3.title")}</p>
                    <p className={styles.tool} dir="ltr">lookup_order</p>
                  </div>
                </div>
                <dl className={styles.fields}>
                  <div><dt><bdi dir="ltr">ctx.external_ref</bdi></dt><dd><bdi dir="ltr">cust_acme</bdi></dd></div>
                  <div><dt><bdi dir="ltr">number</bdi></dt><dd><bdi dir="ltr">A-1001</bdi></dd></div>
                </dl>
              </>
            ) : (
              <>
                <div className={styles.cardHead}>
                  <span className={styles.stamp}><Boxes size={22} aria-hidden="true" /></span>
                  <div>
                    <p className={styles.fieldLabel}><bdi dir="ltr">A-1001</bdi></p>
                    <p className={styles.account} dir="ltr">Espresso machine</p>
                  </div>
                </div>
                <dl className={styles.fields}>
                  <div><dt><bdi dir="ltr">status</bdi></dt><dd className={styles.shipped}><PackageCheck size={15} aria-hidden="true" /><bdi dir="ltr">shipped</bdi></dd></div>
                  <div><dt><bdi dir="ltr">eta</bdi></dt><dd><bdi dir="ltr">2026-11-08</bdi></dd></div>
                </dl>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
