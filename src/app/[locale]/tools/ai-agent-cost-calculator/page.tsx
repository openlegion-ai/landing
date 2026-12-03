import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/footer";
import { JsonLd, buildFAQSchema } from "@/components/json-ld";
import { FaqList, CtaBand } from "@/components/site/page-parts";
import { CtaLink } from "@/components/site/cta-link";
import { IconArrow } from "@/components/site/icons";
import { Link } from "@/i18n/navigation";
import { APP_SIGNIN_URL, QUICKSTART_URL, WAITLIST_URL } from "@/lib/constants";
import { SITE_URL } from "@/lib/seo";
import { ogImagePath } from "@/lib/content-page-helpers";
import { DEFAULT_SHAPE, PRESETS, taskCost, totalInput, usd, tokens, type PriceTable } from "@/lib/tools/agent-cost";
import priceData from "@/data/model-prices.json";
import { Calculator } from "./calculator";
import { TokenCounter } from "./token-counter";
import css from "./calculator.module.css";
import { PriceTableSection, PriceSourceLink } from "./price-table";

const PRICES = priceData as PriceTable;
const PATH = "/tools/ai-agent-cost-calculator";
const URL_EN = `${SITE_URL}/en${PATH}`;
/** Shown first: one mid-tier model from each of four providers. */
const DEFAULT_MODELS = (priceData as { defaults?: string[] }).defaults ?? PRICES.models.slice(0, 3).map((m) => m.id);
const CHECKED_LONG = new Date(`${PRICES.checked}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const MONTH = new Date(`${PRICES.checked}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
const SOURCES = new Set(PRICES.models.map((m) => new URL(m.source).hostname)).size;

const TITLE = `AI Agent Cost Calculator: Claude, GPT, Gemini API Prices (${MONTH})`;
const DESCRIPTION =
  "Estimate what an AI agent task costs per run, per month and per customer. Compare API prices with caching and batch, count tokens, share the result. Free, no sign-up.";

// English only at launch: the tool's copy and the price notes are not translated.
export function generateStaticParams() {
  return [{ locale: "en" }];
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};
  return {
    title: { absolute: `${TITLE} | OpenLegion` },
    description: DESCRIPTION,
    // Shared links carry their inputs in the query string; they all point here.
    alternates: { canonical: URL_EN, languages: { en: URL_EN, "x-default": URL_EN } },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      type: "website",
      siteName: "OpenLegion",
      url: URL_EN,
      locale: "en_US",
      images: [{ url: ogImagePath(PATH, "en"), width: 1200, height: 630, alt: TITLE }],
    },
    twitter: { card: "summary_large_image", site: "@openlegion", title: TITLE, description: DESCRIPTION, images: [ogImagePath(PATH, "en")] },
  };
}

const FAQ = [
  {
    q: "How much does an AI agent cost to run?",
    a: "It depends on three things: how many model calls the task takes, how much context each call carries, and the model's price. A 12-step research task on a mid-tier model typically costs a few cents to a few tens of cents in API fees; a 30-step coding task on a flagship model can cost a dollar or more. Put your own numbers into the calculator above for an estimate.",
  },
  {
    q: "Why does my agent cost more than the chat price suggests?",
    a: "Chat prices are quoted per token, but an agent makes many calls per task and re-sends the whole conversation every time. Input grows with every step, so a task with twice the steps costs much more than twice as much. Retries and tool results that pull in long documents add to it.",
  },
  {
    q: "How much does prompt caching save?",
    a: "On providers that price it, a cached read costs a fraction of normal input: often a tenth. Because agents re-send the same growing prefix, caching usually cuts input cost by more than half. Some providers charge extra to write to the cache, which the calculator includes.",
  },
  {
    q: "How accurate is the token count for Claude and Gemini?",
    a: "The counter is exact for OpenAI's o200k_base encoding. Anthropic, Google and the other providers use their own tokenizers and don't publish them for the browser, so for their models treat the count as an estimate. For an exact count, use the provider's token-counting endpoint with your own API key.",
  },
  {
    q: "How often are the prices updated?",
    a: `Every row links to the provider's official pricing page and was checked on ${CHECKED_LONG}. We re-check weekly and log changes below the table. If you spot a stale price, email support@openlegion.ai and we'll fix it.`,
  },
];

export default async function CostCalculatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);

  // The worked example uses the first default model and the research preset, caching off, so the arithmetic is easy to follow.
  const example = PRICES.models.find((m) => m.id === DEFAULT_MODELS[0]) ?? PRICES.models[0];
  const exShape = { ...DEFAULT_SHAPE, ...PRESETS.research.shape, caching: false, retries: 0, batch: false };
  const exCost = taskCost(example, exShape);
  const exInput = totalInput(exShape);
  const exOutput = exShape.output * exShape.steps;
  const exCached = taskCost(example, { ...exShape, caching: true, cacheHit: 70 });
  // Loop growth on the same model and shape: 5 steps vs 60 steps.
  const short = taskCost(example, { ...exShape, steps: 5 }).total;
  const long = taskCost(example, { ...exShape, steps: 60 }).total;
  // Caching savings across every model with a published cache-read price.
  const savings = PRICES.models
    .filter((m) => m.cache_read != null)
    .map((m) => 1 - taskCost(m, { ...exShape, caching: true, cacheHit: 70 }).total / taskCost(m, exShape).total);
  const saveLo = Math.round(Math.min(...savings) * 100);
  const saveHi = Math.round(Math.max(...savings) * 100);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "AI agent cost calculator",
      url: URL_EN,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      publisher: { "@id": `${SITE_URL}/#organization` },
      dateModified: PRICES.checked,
      featureList: ["Cost per agent task", "Cost per month", "Cost per customer and price floor", "Prompt caching and batch pricing", "Token counter", "Dated API price table"],
    },
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: `LLM API prices for agent workloads (checked ${PRICES.checked})`,
      description: "Input, output, cache and batch prices per 1M tokens for the models agents commonly use, each row linked to the provider's official pricing page.",
      url: `${URL_EN}#prices`,
      dateModified: PRICES.checked,
      temporalCoverage: PRICES.checked,
      creator: { "@id": `${SITE_URL}/#organization` },
      isAccessibleForFree: true,
      license: "https://creativecommons.org/licenses/by/4.0/",
      distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE_URL}/tools/llm-api-prices.csv` }],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "AI agent cost calculator", item: URL_EN },
      ],
    },
    buildFAQSchema(FAQ.map((f) => ({ question: f.q, answer: f.a })), PATH, "en"),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <main id="main">
        {/* A compact header: the tool is the page, so it starts above the fold. */}
        <header className="stage stage-top stage-quiet">
          <div className="wrap pb-8 pt-8 md:pt-12">
            <nav aria-label="Breadcrumb" className="breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">AI agent cost calculator</span>
            </nav>
            <h1 className="t-h1 mt-6">AI agent cost calculator</h1>
            <p className="t-lede mt-4 max-w-[46rem]">
              Estimate what an agent task costs in model fees, per run, per month and per customer, across Claude, GPT, Gemini, Grok,
              DeepSeek and more. Free, no sign-up, and nothing you type leaves your browser.
            </p>
            <p className="t-fine mt-3">
              Prices checked {CHECKED_LONG} from {SOURCES} official pricing pages. <a className="link" href="#prices">See the table</a>.
            </p>
          </div>
          <div className="wrap grid gap-6 pb-14 md:pb-20">
            <Calculator prices={PRICES.models} checked={PRICES.checked} checkedLong={CHECKED_LONG} defaultModels={DEFAULT_MODELS} />
            <TokenCounter />
          </div>
        </header>

        <article className="hairline">
          <div className="wrap py-14 md:py-20">
            <div className="prose mx-auto max-w-[820px]">
              <h2 id="how-the-math-works">How the math works</h2>
              <p>
                An agent works in a loop: the model reads the task, calls a tool, reads the result, and decides what to do next. Every call
                re-sends the conversation so far, so the input grows each step.
              </p>
              <ul>
                <li>Input at step <em>i</em> = starting context + (<em>i</em> − 1) × context added per step</li>
                <li>Total input for <em>n</em> steps = <em>n</em> × start + added × <em>n</em>(<em>n</em> − 1) / 2</li>
                <li>Cost = Σ over steps of (new input × input price + cached input × cache-read price + output × output price), × (1 + retries), × the batch discount if used</li>
              </ul>
              <p>
                Where a provider charges more above a prompt length (a long-context tier), that step is priced at the higher rate. Where it
                charges to write to the cache, new input is priced at the cache-write rate when caching is on.
              </p>
              <h3>Worked example: a 12-step research task on {example.name}</h3>
              <p>
                Start with {tokens(exShape.start)} tokens of instructions and tools, add {tokens(exShape.added)} tokens of search results and
                pages each step, and write {tokens(exShape.output)} tokens per step. Over 12 steps that is {tokens(exInput)} input tokens and{" "}
                {tokens(exOutput)} output tokens. At {usd(example.input)} per million input and {usd(example.output)} per million output, the
                task costs <strong>{usd(exCost.total)}</strong>. With prompt caching serving 70% of the repeated input, it costs{" "}
                <strong>{usd(exCached.total)}</strong>.
              </p>

            </div>
          </div>
        </article>

        <section className="hairline" aria-labelledby="prices">
          <div className="wrap py-14 md:py-20">
            <PriceTableSection table={PRICES} checkedLong={CHECKED_LONG} />
          </div>
        </section>

        <article className="hairline">
          <div className="wrap py-14 md:py-20">
            <div className="prose mx-auto max-w-[820px]">
              <h2 id="why-agents-cost-more">Why agents cost more than chat</h2>
              <p>
                A chat reply is one call. An agent task is ten, thirty, sometimes a hundred, and each one carries everything before it. That is
                why cost grows faster than the number of steps (the curve in the calculator), and why the same model can look cheap in a
                chat window and expensive in production. Three things drive it: the number of steps, how much each tool result adds to the
                context, and retries after failed tool calls. On {example.name} with the research shape above, 5 steps cost{" "}
                <strong>{usd(short)}</strong> and 60 steps cost <strong>{usd(long)}</strong>: twelve times the steps, about{" "}
                {Math.round(long / short)} times the cost. Caching helps most where the loop is longest: across the {savings.length} models
                in the table with a published cache price, serving 70% of the repeated input from cache cut this task&apos;s cost by{" "}
                {saveLo}% to {saveHi}%. Our guide to{" "}
                <Link href="/learn/ai-agent-cost">what AI agents cost</Link> goes deeper.
              </p>

              <h2 id="cut-agent-cost">Five ways to cut agent cost</h2>
              <ol>
                <li><strong>Turn on prompt caching.</strong> The repeated prefix is most of an agent&apos;s input.</li>
                <li><strong>Trim tool results before they enter the context.</strong> Return the five relevant rows, not the whole page.</li>
                <li><strong>Route by difficulty.</strong> A fast model for lookups and formatting, a flagship only for the hard step.</li>
                <li><strong>Cap the loop.</strong> A step limit and a spending cap stop a stuck agent from running all night.</li>
                <li><strong>Batch what nobody is waiting for.</strong> Overnight reports and bulk labelling rarely need an instant answer.</li>
              </ol>
              <p>
                More in <Link href="/learn/llm-cost-optimization">LLM cost optimization</Link>.
              </p>

              <h2 id="cap-per-customer">Capping cost per customer</h2>
              <p>
                If you put agents in front of your own customers, the average matters less than the heaviest user. OpenLegion Platform gives
                each of your customers a workspace with its own credit cap, so one account can&apos;t spend another&apos;s budget, and every
                model call and tool action is recorded against that customer. Use the per-customer tab above to pick a cap and a price floor.
              </p>
              <div className={`${css.ctaRow} flex flex-wrap gap-3`}>
                <CtaLink href={WAITLIST_URL} product="platform" destination="access" location="tool_agent_cost_platform" className="btn btn-sm">
                  Request Platform access
                </CtaLink>
                <CtaLink href={QUICKSTART_URL} product="platform" destination="docs" location="tool_agent_cost_quickstart" className="btn btn-secondary btn-sm">
                  Read the quickstart
                </CtaLink>
              </div>

              <h2 id="rather-not-run-agents">If you&apos;d rather not run agents yourself</h2>
              <p>
                OpenLegion App is a team of AI agents for one person, with flat plans instead of API bills: Plus is $20 a month with 10,000
                credits, Pro is $50 a month with 30,000 credits and the option to use your own AI provider key. You set a daily credit limit,
                and work stops at the limit instead of running up a bill. The App is invite-only for now.
              </p>
              <div className={`${css.ctaRow} flex flex-wrap gap-3`}>
                <CtaLink href={APP_SIGNIN_URL} product="app" destination="access" location="tool_agent_cost_app" className="btn btn-secondary btn-sm">
                  Request an invitation
                </CtaLink>
              </div>
            </div>
          </div>
        </article>

        <section className="section hairline !pt-12" aria-labelledby="calc-faq">
          <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
            <div>
              <h2 id="calc-faq" className="t-h2">Questions</h2>
              <p className="t-body mt-6 max-w-[24rem]">
                Maintained by the OpenLegion team. Prices are re-checked weekly against each provider&apos;s own pricing page; corrections to
                support@openlegion.ai. <PriceSourceLink />
              </p>
            </div>
            <FaqList items={FAQ} name="calc-faq" />
          </div>
        </section>

        <CtaBand id="calc-cta" title="Agents with a spending limit built in" body="A credit cap per customer on the Platform, or a flat plan in the App.">
          <CtaLink href={WAITLIST_URL} product="platform" destination="access" location="tool_agent_cost_cta_platform" className="btn">
            Request Platform access <IconArrow />
          </CtaLink>
          <CtaLink href={`/${locale}/app`} product="app" destination="walkthrough" location="tool_agent_cost_cta_app" className="btn btn-secondary">
            See the App
          </CtaLink>
        </CtaBand>
      </main>
      <Footer />
    </>
  );
}
