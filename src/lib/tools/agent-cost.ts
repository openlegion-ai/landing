/**
 * AI agent cost calculator: the maths, kept free of React and of imports so it
 * can be unit-tested with plain Node (`npm run test:tools`).
 *
 * An agent task is a loop of model calls. Every step re-sends the whole
 * conversation so far, so input grows by the context each step adds:
 *   input at step i   = start + (i - 1) × added
 *   total input       = n × start + added × n(n - 1) / 2
 * With prompt caching, the part of a step's input that the previous step
 * already sent can be read from cache (at the cache-read price); the rest is
 * new and, where the provider charges for it, written to cache.
 */

/** One row of the price table, USD per 1M tokens. `null` = not offered. */
export type ModelPrice = {
  id: string;
  provider: string;
  name: string;
  api_model?: string | null;
  input: number;
  output: number;
  cache_read: number | null;
  cache_write: number | null;
  cache_write_note?: string | null;
  batch_discount: number | null;
  long_context: {
    threshold_tokens: number;
    input: number;
    output: number;
    cache_read?: number | null;
  } | null;
  context_window: number | null;
  tier: "flagship" | "mid" | "fast" | string;
  source: string;
  notes?: string | null;
};

export type PriceTable = {
  checked: string;
  currency: "USD";
  unit: string;
  models: ModelPrice[];
};

export type TaskShape = {
  /** Model calls in the loop, 1–60. */
  steps: number;
  /** System prompt + tool definitions + the task, in tokens. */
  start: number;
  /** Tool results and reasoning added per step, in tokens. */
  added: number;
  /** Output per step, in tokens. */
  output: number;
  /** Extra calls lost to retries, as a percentage. */
  retries: number;
  caching: boolean;
  /** Share of the repeated input served from cache, as a percentage. */
  cacheHit: number;
  batch: boolean;
};

export type TaskCost = {
  /** USD per task, retries and batch included. */
  total: number;
  tokens: { input: number; cached: number; output: number };
  /** Largest single-step prompt, to check against the context window. */
  peakInput: number;
  overflows: boolean;
  /** True when a step crossed the provider's long-context price threshold. */
  longContext: boolean;
  /** Caching was asked for but this model has no cache price, so it bills as input. */
  cachingUnsupported: boolean;
  batchApplied: boolean;
};

const PER_TOKEN = 1 / 1_000_000;

export function stepInput(shape: Pick<TaskShape, "start" | "added">, step: number): number {
  return shape.start + (step - 1) * shape.added;
}

export function totalInput(shape: Pick<TaskShape, "start" | "added" | "steps">): number {
  const n = shape.steps;
  return n * shape.start + (shape.added * n * (n - 1)) / 2;
}

export function taskCost(model: ModelPrice, shape: TaskShape): TaskCost {
  const lc = model.long_context;
  const canCache = shape.caching && model.cache_read != null;
  const hit = Math.min(Math.max(shape.cacheHit, 0), 100) / 100;
  let cost = 0;
  let cachedTokens = 0;
  let peak = 0;
  let longUsed = false;

  for (let i = 1; i <= shape.steps; i++) {
    const input = stepInput(shape, i);
    peak = Math.max(peak, input);
    const long = lc != null && input > lc.threshold_tokens ? lc : null;
    if (long) longUsed = true;
    const inPrice = long ? long.input : model.input;
    const outPrice = long ? long.output : model.output;

    let cached = 0;
    let fresh = input;
    let freshPrice = inPrice;
    let cachedPrice = inPrice;
    if (canCache) {
      const repeated = i === 1 ? 0 : stepInput(shape, i - 1);
      cached = Math.round(repeated * hit);
      fresh = input - cached;
      cachedPrice = long?.cache_read != null ? long.cache_read : (model.cache_read as number);
      // A cache-write premium is quoted against the base input price; keep the
      // same ratio above the long-context threshold.
      if (model.cache_write != null) freshPrice = model.cache_write * (inPrice / model.input);
    }
    cachedTokens += cached;
    cost += (fresh * freshPrice + cached * cachedPrice + shape.output * outPrice) * PER_TOKEN;
  }

  const batchApplied = shape.batch && model.batch_discount != null;
  cost *= 1 + Math.max(shape.retries, 0) / 100;
  if (batchApplied) cost *= 1 - (model.batch_discount as number);

  return {
    total: cost,
    tokens: { input: totalInput(shape), cached: cachedTokens, output: shape.output * shape.steps },
    peakInput: peak,
    overflows: model.context_window != null && peak > model.context_window,
    longContext: longUsed,
    cachingUnsupported: shape.caching && model.cache_read == null,
    batchApplied,
  };
}

/** Cost per task for every step count from 1 to `max`: the loop amplification line. */
export function costCurve(model: ModelPrice, shape: TaskShape, max = 60): number[] {
  return Array.from({ length: max }, (_, i) => taskCost(model, { ...shape, steps: i + 1 }).total);
}

export type Volume = { tasksPerDay: number; daysPerMonth: number };
export type CustomerPlan = { customers: number; tasksPerCustomer: number; margin: number };

export function monthlyCost(perTask: number, v: Volume): number {
  return perTask * v.tasksPerDay * v.daysPerMonth;
}

export function perCustomer(perTask: number, plan: CustomerPlan) {
  const cost = perTask * plan.tasksPerCustomer;
  const margin = Math.min(Math.max(plan.margin, 0), 95) / 100;
  return {
    /** Model spend per customer per month. */
    cost,
    /** A spend cap with headroom for heavy months. */
    cap: cost * 1.5,
    /** The lowest monthly price that keeps the target gross margin on model spend. */
    priceFloor: cost / (1 - margin),
    /** Model spend across every customer. */
    total: cost * plan.customers,
  };
}

// ── Presets ──────────────────────────────────────────────────────────────

export type PresetId = "research" | "inbox" | "support" | "coding" | "custom";

export const PRESETS: Record<Exclude<PresetId, "custom">, { label: string; interactive: boolean; shape: Omit<TaskShape, "caching" | "cacheHit" | "batch">; note: string }> = {
  research: {
    label: "Research task",
    interactive: false,
    shape: { steps: 12, start: 6000, added: 2500, output: 500, retries: 10 },
    note: "Searches, reads a dozen pages and writes a short report. Web pages make each step heavy.",
  },
  inbox: {
    label: "Inbox triage",
    interactive: false,
    shape: { steps: 6, start: 4000, added: 1200, output: 300, retries: 5 },
    note: "Reads a batch of emails, labels them and drafts replies for approval.",
  },
  support: {
    label: "Support reply",
    interactive: true,
    shape: { steps: 4, start: 5000, added: 1000, output: 350, retries: 5 },
    note: "Looks up the customer and the help centre, then answers. Someone is waiting, so no batch.",
  },
  coding: {
    label: "Coding task",
    interactive: true,
    shape: { steps: 30, start: 12000, added: 2000, output: 600, retries: 15 },
    note: "Reads files, edits, runs tests and fixes failures. Long loops dominate the cost.",
  },
};

export const DEFAULT_SHAPE: TaskShape = { ...PRESETS.research.shape, caching: true, cacheHit: 70, batch: false };

// ── URL state ────────────────────────────────────────────────────────────

export type CalcState = {
  preset: PresetId;
  shape: TaskShape;
  models: string[];
  volume: Volume;
  plan: CustomerPlan;
  tab: "task" | "monthly" | "customer";
};

export const LIMITS = {
  steps: [1, 60],
  start: [100, 400_000],
  added: [0, 100_000],
  output: [1, 32_000],
  retries: [0, 100],
  cacheHit: [0, 100],
  tasksPerDay: [0, 100_000],
  daysPerMonth: [1, 31],
  customers: [1, 1_000_000],
  tasksPerCustomer: [0, 1_000_000],
  margin: [0, 95],
} as const;

const clamp = (v: number, [lo, hi]: readonly [number, number]) => Math.min(Math.max(v, lo), hi);

function num(params: URLSearchParams, key: string, fallback: number, range: readonly [number, number]): number {
  const raw = params.get(key);
  if (raw == null || raw.trim() === "") return fallback;
  const v = Number(raw);
  return Number.isFinite(v) ? clamp(Math.round(v), range) : fallback;
}

export const MAX_MODELS = 4;

export function defaultState(defaultModels: string[]): CalcState {
  return {
    preset: "research",
    shape: { ...DEFAULT_SHAPE },
    models: defaultModels.slice(0, MAX_MODELS),
    volume: { tasksPerDay: 20, daysPerMonth: 22 },
    plan: { customers: 100, tasksPerCustomer: 200, margin: 70 },
    tab: "task",
  };
}

/** Read state from a query string; anything missing or invalid keeps its default. */
export function parseState(query: string, knownModels: string[], defaults: CalcState): CalcState {
  const p = new URLSearchParams(query);
  const presetRaw = p.get("p");
  const preset: PresetId = presetRaw && (presetRaw === "custom" || presetRaw in PRESETS) ? (presetRaw as PresetId) : defaults.preset;
  const base = preset === "custom" ? defaults.shape : { ...defaults.shape, ...PRESETS[preset].shape };
  const known = new Set(knownModels);
  const models = (p.get("m") ?? "").split(",").filter((id) => known.has(id));
  const tabRaw = p.get("tab");
  return {
    preset,
    shape: {
      steps: num(p, "s", base.steps, LIMITS.steps),
      start: num(p, "b", base.start, LIMITS.start),
      added: num(p, "g", base.added, LIMITS.added),
      output: num(p, "o", base.output, LIMITS.output),
      retries: num(p, "r", base.retries, LIMITS.retries),
      caching: p.has("k") ? p.get("k") === "1" : base.caching,
      cacheHit: num(p, "c", base.cacheHit, LIMITS.cacheHit),
      batch: p.has("bt") ? p.get("bt") === "1" && !(preset !== "custom" && PRESETS[preset].interactive) : base.batch,
    },
    models: models.length ? [...new Set(models)].slice(0, MAX_MODELS) : defaults.models,
    volume: {
      tasksPerDay: num(p, "t", defaults.volume.tasksPerDay, LIMITS.tasksPerDay),
      daysPerMonth: num(p, "d", defaults.volume.daysPerMonth, LIMITS.daysPerMonth),
    },
    plan: {
      customers: num(p, "cu", defaults.plan.customers, LIMITS.customers),
      tasksPerCustomer: num(p, "tc", defaults.plan.tasksPerCustomer, LIMITS.tasksPerCustomer),
      margin: num(p, "mg", defaults.plan.margin, LIMITS.margin),
    },
    tab: tabRaw === "monthly" || tabRaw === "customer" ? tabRaw : "task",
  };
}

/** The share link's query string. `pv` pins the price-table date the numbers used. */
export function serializeState(s: CalcState, priceDate: string): string {
  const p = new URLSearchParams();
  p.set("p", s.preset);
  p.set("s", String(s.shape.steps));
  p.set("b", String(s.shape.start));
  p.set("g", String(s.shape.added));
  p.set("o", String(s.shape.output));
  p.set("r", String(s.shape.retries));
  p.set("k", s.shape.caching ? "1" : "0");
  p.set("c", String(s.shape.cacheHit));
  if (s.shape.batch) p.set("bt", "1");
  p.set("m", s.models.join(","));
  p.set("t", String(s.volume.tasksPerDay));
  p.set("d", String(s.volume.daysPerMonth));
  p.set("cu", String(s.plan.customers));
  p.set("tc", String(s.plan.tasksPerCustomer));
  p.set("mg", String(s.plan.margin));
  if (s.tab !== "task") p.set("tab", s.tab);
  p.set("pv", priceDate);
  return p.toString();
}

// ── Formatting and exports ───────────────────────────────────────────────

export function usd(v: number): string {
  if (!Number.isFinite(v)) return "–";
  if (v === 0) return "$0";
  if (v < 0.01) return `$${v.toFixed(4)}`;
  if (v < 1) return `$${v.toFixed(3)}`;
  if (v < 1000) return `$${v.toFixed(2)}`;
  return `$${Math.round(v).toLocaleString("en-US")}`;
}

export function tokens(v: number): string {
  return Math.round(v).toLocaleString("en-US");
}

export type ResultRow = { model: ModelPrice; cost: TaskCost; monthly: number; customer: ReturnType<typeof perCustomer> };

export function buildRows(prices: ModelPrice[], s: CalcState): ResultRow[] {
  return s.models
    .map((id) => prices.find((m) => m.id === id))
    .filter((m): m is ModelPrice => m != null)
    .map((model) => {
      const cost = taskCost(model, s.shape);
      return { model, cost, monthly: monthlyCost(cost.total, s.volume), customer: perCustomer(cost.total, s.plan) };
    });
}

function assumptions(s: CalcState): string {
  const sh = s.shape;
  return [
    `${sh.steps} model calls per task`,
    `${tokens(sh.start)} starting tokens`,
    `${tokens(sh.added)} tokens added per call`,
    `${tokens(sh.output)} output tokens per call`,
    `${sh.retries}% retries`,
    sh.caching ? `prompt caching on, ${sh.cacheHit}% of repeated input from cache` : "no prompt caching",
    sh.batch ? "batch API" : "standard API",
  ].join(", ");
}

export function toMarkdown(rows: ResultRow[], s: CalcState, priceDate: string, url: string): string {
  const head = "| Model | Per task | Per month | Per customer / month |\n|---|---:|---:|---:|";
  const body = rows
    .map((r) => `| ${r.model.name} | ${usd(r.cost.total)} | ${usd(r.monthly)} | ${usd(r.customer.cost)} |`)
    .join("\n");
  return [
    `**AI agent cost estimate:** ${assumptions(s)}. ${s.volume.tasksPerDay} tasks a day, ${s.volume.daysPerMonth} days a month; ${s.plan.tasksPerCustomer} tasks per customer a month.`,
    "",
    head,
    body,
    "",
    `Estimated with OpenLegion's AI agent cost calculator, prices checked ${priceDate}: ${url}`,
  ].join("\n");
}

const csvCell = (v: string | number) => (typeof v === "number" ? String(Number(v.toFixed(6))) : `"${v.replace(/"/g, '""')}"`);

export function toCsv(rows: ResultRow[], s: CalcState, priceDate: string, url: string): string {
  const lines = [
    ["model", "provider", "cost_per_task_usd", "cost_per_month_usd", "cost_per_customer_month_usd", "input_tokens", "cached_tokens", "output_tokens"].join(","),
    ...rows.map((r) =>
      [
        csvCell(r.model.name),
        csvCell(r.model.provider),
        csvCell(r.cost.total),
        csvCell(r.monthly),
        csvCell(r.customer.cost),
        r.cost.tokens.input,
        r.cost.tokens.cached,
        r.cost.tokens.output,
      ].join(","),
    ),
    "",
    csvCell(`Assumptions: ${assumptions(s)}`),
    csvCell(`Estimated with OpenLegion's AI agent cost calculator, prices checked ${priceDate}: ${url}`),
  ];
  return lines.join("\n");
}
