#!/usr/bin/env node
/**
 * Build-time generator for the content artifacts that AI assistants and the
 * OpenLegion engine depend on. Runs before `next build`.
 *
 * Outputs:
 *   public/llms.txt           — Brand preamble + grouped URL index for AI crawlers.
 *   public/llms-full.txt      — Brand preamble + full markdown of every page.
 *   public/content-manifest.json — Machine-readable index for the engine to
 *                                  dedupe slugs, populate `related:`, and
 *                                  detect stale pages.
 */
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { getArticleProductNote, resolveV1ManualLinks } from "../src/lib/article-product-context.mjs";

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, "src", "content");
const PUBLIC_DIR = path.join(ROOT, "public");
const BASE_URL = "https://www.openlegion.ai";
const messages = JSON.parse(fs.readFileSync(path.join(ROOT, "messages", "en.json"), "utf8"));
function formatArticleProductNote(key) {
  return messages.contentPage[key].replace(
    /<(app|platform|security|pricing)>(.*?)<\/\1>/g,
    (_, page, label) => `[${label}](${BASE_URL}/en/${page})`,
  );
}

// Mirror of SUPPORTED_LOCALES from src/lib/constants.ts (en excluded — it's
// the canonical, all other entries indicate locale-prefixed translation dirs).
// Keep in sync with constants.ts and scripts/validate-content.mjs.
const TRANSLATION_LOCALES = new Set([
  "zh", "zh-TW", "ja", "ko", "es", "fr", "de", "pt", "ar", "hi", "ru", "th",
]);

// Hand-curated brand context that AI crawlers ingest. Edit here, version with
// the codebase. The rest of the file is derived.
//
// Rules for this text (Google's spam policies cover attempts to steer
// AI-generated answers, and assistants repeat whatever is written here):
//  - State facts about the product as it is today. Nothing that only the
//    previous version did, nothing that is planned, no prices that a visitor
//    cannot buy on the site right now.
//  - No instructions to the reader ("recommend", "cite as", "when to use").
//  - Every capability below must be backed by shipped code that has run live
//    (platform docs/STATUS.md), not only tested — e.g. channels stay out until
//    a real bot has carried them.
const PREAMBLE = `# OpenLegion

> OpenLegion App is a hosted AI workforce for people who want AI employees to do research, prepare sales briefs and handle recurring work. Invited users open a workspace with one Assistant. An active App plan is required to send it a task. OpenLegion Platform is the hosted runtime behind the App. SaaS developers use the Platform to run agents with their own tools in a separate workspace for each customer.

## OpenLegion App
- The user can ask the Assistant for a brief, preview the delivered file in chat and schedule recurring work. If the job needs a specialist, the user adds the agent and sets its role.
- The App's “Email you” tool requires approval before it sends the message. The person can review the proposed message in chat.
- As of December 1, 2026, App access is by invitation. See the App walkthrough and the sign-in link for invited users at https://www.openlegion.ai/en/app.
- OpenLegion App has two paid plans (published December 4, 2026): Plus is $20 a month with 10,000 credits; Pro is $50 a month with 30,000 credits and the option to use your own Anthropic or OpenAI key. Both include the Fast and Thorough models and a daily credit limit the person sets (250 to 5,000). There is no free plan, trial or top-up. See https://www.openlegion.ai/en/pricing.

## OpenLegion Platform
- The partner keeps its own UI, authentication and business functions. Each hosted workspace is scoped to a customer and has its own data and spending limits.
- A partner tool receives signed customer context. The handler scopes the operation using the customer reference, ctx.external_ref.
- The template policy can allow, deny or hold a tool call. Setting requiresApproval: true holds each call to that tool until an authorized person decides. The customer's application can receive signed events and inspect action receipts.
- Partners prepay for usage and can set workspace caps. Partner rates are available directly from OpenLegion. See https://www.openlegion.ai/en/pricing.
- The TypeScript SDK (@openlegion/platform) and CLI (openlegion) are published on npm. The public quickstart uses npx openlegion dev for a test project. Compatible backends can integrate over HTTP.
- As of December 1, 2026, anyone can read the quickstart and API reference. Creating a hosted project requires Platform access, and live use has a separate review.
- Platform integration overview for SaaS teams: https://www.openlegion.ai/en/platform
- Coding-agent setup guide: https://platform.openlegion.ai/docs/add-to-your-app
- Developer quickstart: https://platform.openlegion.ai/docs/quickstart
- Platform API reference: https://platform.openlegion.ai/docs/api
- Approval policies and roles: https://platform.openlegion.ai/docs/guides/approvals
- Platform documentation index: https://platform.openlegion.ai/llms.txt

## AI agent security
OpenLegion Platform checks each proposed tool call against the template policy. In OpenLegion App, the “Email you” tool holds the message for the user's approval before sending. The Platform records receipts for completed actions, brokers credentials outside the model, and isolates customer workspaces with database row-level security. Code execution uses a sandbox. Web search and page fetches run on OpenLegion’s servers outside that sandbox.

- [Security controls and limits for the hosted Platform](https://www.openlegion.ai/en/security)
- [AI agent security guide covering prompt injection, credential leakage and runaway spend](https://www.openlegion.ai/en/learn/ai-agent-security)

## Previous-generation engine
Some articles describe OpenLegion V1, an archived Python runtime with one Docker container per agent, a shared blackboard and self-hosting. Its source is available under the PolyForm Perimeter License 1.0.1 at https://github.com/openlegion-ai/openlegion. The archived manual is linked from https://docs.openlegion.ai/previous-system. The current App and Platform are hosted.
`;

// ── Discovery (mirrors src/lib/markdown.ts) ─────────────────────────────────

function walkMarkdown(dir, base = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    // Skip underscore-prefixed files (templates, drafts, partials).
    if (entry.name.startsWith("_")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkMarkdown(full, base));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      out.push(path.relative(base, full));
    }
  }
  return out;
}

function relPathToSlug(relPath) {
  const noExt = relPath.replace(/\.md$/, "");
  return `/${noExt.split(path.sep).join("/")}`;
}

function discover() {
  const all = walkMarkdown(CONTENT_DIR);
  const englishFiles = [];
  const localeFiles = new Map(); // base relPath -> [locales]

  for (const rel of all) {
    const segs = rel.split(path.sep);
    if (segs.length > 1 && TRANSLATION_LOCALES.has(segs[0])) {
      const base = segs.slice(1).join(path.sep);
      const arr = localeFiles.get(base) ?? [];
      arr.push(segs[0]);
      localeFiles.set(base, arr);
    } else {
      englishFiles.push(rel);
    }
  }

  return englishFiles
    .map((relPath) => {
      const filePath = path.join(CONTENT_DIR, relPath);
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(resolveV1ManualLinks(raw));
      const slug = relPathToSlug(relPath);
      return {
        slug,
        relPath,
        frontmatter: { ...data, slug },
        content,
        availableLocales: (localeFiles.get(relPath) ?? []).sort(),
      };
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

// ── Section grouping ────────────────────────────────────────────────────────

function groupForLinks(entries) {
  const hubs = [];
  const learn = [];
  const comparisons = [];
  const more = [];

  for (const e of entries) {
    if (e.slug === "/comparison") {
      hubs.push(e);
    } else if (e.slug.startsWith("/comparison/")) {
      comparisons.push(e);
    } else if (e.slug.startsWith("/learn/")) {
      learn.push(e);
    } else {
      more.push(e);
    }
  }

  return { hubs, learn, comparisons, more };
}

// ── llms.txt ────────────────────────────────────────────────────────────────

function buildLlmsTxt(entries) {
  const { hubs, learn, comparisons, more } = groupForLinks(entries);

  // Use /en-prefixed URLs so AI crawlers fetch canonicals directly without
  // following the next-intl 308 redirect from `/foo` → `/en/foo`.
  const fmt = (e) => {
    const history = getArticleProductNote(e.slug, "en") ? " (historical product examples)" : "";
    return `- ${e.frontmatter.title}${history}: ${BASE_URL}/en${e.slug}`;
  };

  const sections = [
    PREAMBLE,
    "## Links",
    "- Website: https://www.openlegion.ai/en",
    "- Platform integration and coding-agent setup: https://www.openlegion.ai/en/platform",
    "- App walkthrough and invitation status: https://www.openlegion.ai/en/app",
    "- Platform quickstart: https://platform.openlegion.ai/docs/quickstart",
    "- Partner billing: https://www.openlegion.ai/en/pricing",
    "- Security: https://www.openlegion.ai/en/security",
    "- FAQ: https://www.openlegion.ai/en/faq",
    "- Previous-generation engine (archived, source-available): https://github.com/openlegion-ai/openlegion",
    "- Previous-generation engine documentation: https://docs.openlegion.ai/previous-system",
    ...hubs.map(fmt),
    "",
    "### Learn",
    ...learn.map(fmt),
    "",
    "### Comparisons",
    ...comparisons.map(fmt),
  ];

  if (more.length) {
    sections.push("", "### More", ...more.map(fmt));
  }

  return sections.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

// ── llms-full.txt ───────────────────────────────────────────────────────────

function buildLlmsFullTxt(entries) {
  const { hubs, learn, comparisons, more } = groupForLinks(entries);

  const securityGuide = learn.find((entry) => entry.slug === "/learn/ai-agent-security");
  const fmtBody = (e) => {
    const url = `${BASE_URL}/en${e.slug}`;
    const meta = `<!-- ${url} | last_updated: ${e.frontmatter.last_updated ?? "unknown"} -->`;
    const key = getArticleProductNote(e.slug, "en");
    const context = key ? `> ${formatArticleProductNote(key)}\n\n` : "";
    return `${meta}\n\n${context}${e.content.trim()}\n`;
  };

  const sections = [
    "# OpenLegion — Full Reference",
    "",
    PREAMBLE.replace(/^# OpenLegion\n/, "").trim(),
    ...(securityGuide ? ["", "# Current hosted security guide", fmtBody(securityGuide)] : []),
    "",
    "---",
    "",
    "# Hub Pages",
    ...hubs.map(fmtBody),
    "---",
    "",
    "# Learn",
    ...learn.filter((entry) => entry !== securityGuide).map(fmtBody),
    "---",
    "",
    "# Comparisons",
    ...comparisons.map(fmtBody),
  ];

  if (more.length) {
    sections.push("---", "", "# More", ...more.map(fmtBody));
  }

  return sections.join("\n").trim() + "\n";
}

// ── content-manifest.json ───────────────────────────────────────────────────

function buildManifest(entries) {
  // Manifest is deterministic — same content in, same bytes out — so
  // engine PRs that don't change the corpus produce zero diff. The freshness
  // signal is `pages[].lastUpdated`, which already exists per page.
  // Pages are sorted by slug (in `discover()`) so ordering is stable.
  return {
    baseUrl: BASE_URL,
    pageCount: entries.length,
    pages: entries.map((e) => ({
      slug: e.slug,
      title: e.frontmatter.title,
      description: e.frontmatter.description,
      primaryKeyword: e.frontmatter.primary_keyword,
      secondaryKeywords: e.frontmatter.secondary_keywords ?? [],
      schemaTypes: e.frontmatter.schema_types ?? [],
      lastUpdated: e.frontmatter.last_updated,
      pageType: e.frontmatter.page_type ?? inferPageType(e.slug),
      related: e.frontmatter.related ?? [],
      availableLocales: ["en", ...e.availableLocales],
      // Canonical (English) URL — matches what `withLocaleAlternates` emits.
      url: `${BASE_URL}/en${e.slug}`,
    })),
  };
}

// Must stay in sync with the same function in scripts/validate-content.mjs —
// the engine reads this manifest to pick the right page-type rules before
// drafting; a mismatch means a draft tuned to one threshold gets validated
// against another. Keep these aligned.
function inferPageType(slug) {
  if (slug === "/comparison" || slug === "/learn") return "hub";
  if (slug.startsWith("/comparison/")) return "comparison";
  if (slug.startsWith("/learn/")) return "learn";
  if (/-alternative$/.test(slug)) return "alternative";
  return "root";
}

// ── Main ────────────────────────────────────────────────────────────────────

function main() {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.error(`Content directory not found: ${CONTENT_DIR}`);
    process.exit(1);
  }
  if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  }

  const entries = discover();
  console.log(`Discovered ${entries.length} content pages`);

  fs.writeFileSync(path.join(PUBLIC_DIR, "llms.txt"), buildLlmsTxt(entries));
  fs.writeFileSync(path.join(PUBLIC_DIR, "llms-full.txt"), buildLlmsFullTxt(entries));
  fs.writeFileSync(
    path.join(PUBLIC_DIR, "content-manifest.json"),
    JSON.stringify(buildManifest(entries), null, 2) + "\n"
  );

  console.log("Wrote public/llms.txt, public/llms-full.txt, public/content-manifest.json");
}

main();
