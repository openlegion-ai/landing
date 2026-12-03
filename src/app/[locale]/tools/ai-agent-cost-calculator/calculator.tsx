"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  LIMITS,
  MAX_MODELS,
  PRESETS,
  buildRows,
  costCurve,
  defaultState,
  parseState,
  serializeState,
  toCsv,
  toMarkdown,
  tokens,
  usd,
  type CalcState,
  type ModelPrice,
  type PresetId,
  type TaskShape,
} from "@/lib/tools/agent-cost";
import s from "./calculator.module.css";

export const TOOL_PATH = "/en/tools/ai-agent-cost-calculator";
const TOOL_URL = `https://www.openlegion.ai${TOOL_PATH}`;

type Props = { prices: ModelPrice[]; checked: string; checkedLong: string; defaultModels: string[] };

const noSubscribe = () => () => {};

function track(name: string, params: Record<string, string | number | boolean>) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", name, { tool_id: "agent_cost", ...params });
}

const bucket = (n: number, edges: number[]) => {
  const i = edges.findIndex((e) => n <= e);
  return i === -1 ? `>${edges[edges.length - 1]}` : `<=${edges[i]}`;
};

export function Calculator({ prices, checked, checkedLong, defaultModels }: Props) {
  const ids = useMemo(() => prices.map((m) => m.id), [prices]);
  const defaults = useMemo(() => defaultState(defaultModels), [defaultModels]);
  // A shared link carries its inputs in the query string. It is read from the
  // browser (the server snapshot is empty), so the static HTML is the same for
  // everyone and a shared view hydrates into its own numbers.
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => "");
  const fromLink = useMemo(() => {
    const params = new URLSearchParams(search);
    return params.has("p") || params.has("m") ? { state: parseState(search, ids, defaults), priceDate: params.get("pv") } : null;
  }, [search, ids, defaults]);
  const [edited, setEdited] = useState<CalcState | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const state = edited ?? fromLink?.state ?? defaults;
  const setState = (update: (prev: CalcState) => CalcState) => setEdited((prev) => update(prev ?? fromLink?.state ?? defaults));
  const shared = fromLink && !dismissed ? { priceDate: fromLink.priceDate } : null;
  const [status, setStatus] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    track("tool_view", { entry: params.get("ref") === "share" ? "shared" : document.referrer.includes("openlegion.ai") ? "internal" : "organic" });
  }, []);

  // One analytics event per settled set of inputs.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = window.setTimeout(() => {
      track("tool_calculate", {
        preset: state.preset,
        steps_bucket: bucket(state.shape.steps, [5, 10, 20, 40, 60]),
        models_count: state.models.length,
        caching: state.shape.caching,
        batch: state.shape.batch,
      });
    }, 1500);
    return () => window.clearTimeout(t);
  }, [state.preset, state.shape, state.models]);

  const rows = useMemo(() => buildRows(prices, state), [prices, state]);
  const interactive = state.preset !== "custom" && PRESETS[state.preset].interactive;

  const setShape = (patch: Partial<TaskShape>, keepPreset = false) =>
    setState((prev) => ({ ...prev, preset: keepPreset ? prev.preset : "custom", shape: { ...prev.shape, ...patch } }));

  const choosePreset = (id: PresetId) => {
    setState((prev) => {
      if (id === "custom") return { ...prev, preset: id };
      const p = PRESETS[id];
      return { ...prev, preset: id, shape: { ...prev.shape, ...p.shape, batch: p.interactive ? false : prev.shape.batch } };
    });
  };

  const shareUrl = useCallback(() => `${TOOL_URL}?${serializeState(state, checked)}&ref=share`, [state, checked]);

  const copy = async (text: string, done: string, event: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(done);
    } catch {
      setStatus("Copy failed: your browser blocked the clipboard.");
    }
    track(event, {});
    window.setTimeout(() => setStatus(""), 2500);
  };

  const downloadCsv = () => {
    const blob = new Blob([toCsv(rows, state, checked, shareUrl())], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `ai-agent-cost-${checked}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
    track("tool_download_csv", {});
  };

  const cheapest = rows.length > 1 ? rows.reduce((a, b) => (b.cost.total < a.cost.total ? b : a)) : null;

  return (
    <div className="grid gap-5">
      {shared && (
        <p className={s.banner} role="status">
          <span className="tag tag-blue">Shared estimate</span>
          <span>
            {PRESETS[state.preset as keyof typeof PRESETS]?.label ?? "Custom task"}, {state.shape.steps} steps, {state.models.length}{" "}
            {state.models.length === 1 ? "model" : "models"}.{" "}
            {shared.priceDate && shared.priceDate !== checked
              ? `It was made with prices checked ${shared.priceDate}; these numbers use today's prices (checked ${checked}).`
              : `Prices checked ${checked}.`}
          </span>
        </p>
      )}

      <div className={s.grid}>
        {/* ── Inputs ── */}
        <section className="panel" aria-labelledby="calc-inputs">
          <div className="panel-head">
            <h2 id="calc-inputs" className="font-semibold text-[var(--fg)]">The task</h2>
            <button type="button" className="link text-[0.8125rem]" onClick={() => { setEdited(defaults); setDismissed(true); }}>
              Reset
            </button>
          </div>
          <div className={s.body}>
            <fieldset className="grid gap-3">
              <legend className={s.legend}>Start from</legend>
              <div className={`${s.segmented} ${s.presets}`}>
                {(Object.keys(PRESETS) as Array<keyof typeof PRESETS>).map((id) => (
                  <button key={id} type="button" className={s.segment} aria-pressed={state.preset === id} onClick={() => choosePreset(id)}>
                    {PRESETS[id].label}
                  </button>
                ))}
                <button type="button" className={s.segment} aria-pressed={state.preset === "custom"} onClick={() => choosePreset("custom")}>
                  Custom
                </button>
              </div>
              <p className={s.hint}>
                {state.preset === "custom"
                  ? "Your own numbers."
                  : `${PRESETS[state.preset].note} Preset values are assumptions, not measurements.`}
              </p>
            </fieldset>

            <Slider label="Steps per task" hint="Model calls in the agent loop." value={state.shape.steps} range={LIMITS.steps} onChange={(v) => setShape({ steps: v })} />
            <Slider label="Starting context" unit="tokens" hint="System prompt, tool definitions and the task." value={state.shape.start} range={[500, 100_000]} step={500} max={LIMITS.start[1]} onChange={(v) => setShape({ start: v })} />
            <Slider label="Context added per step" unit="tokens" hint="Tool results and reasoning carried into the next call." value={state.shape.added} range={[0, 20_000]} step={100} max={LIMITS.added[1]} onChange={(v) => setShape({ added: v })} />
            <Slider label="Output per step" unit="tokens" hint="Reasoning (thinking) tokens bill as output on most models." value={state.shape.output} range={[50, 8_000]} step={50} max={LIMITS.output[1]} onChange={(v) => setShape({ output: v })} />
            <Slider label="Retries" unit="%" hint="Calls repeated after errors or bad tool calls." value={state.shape.retries} range={LIMITS.retries} onChange={(v) => setShape({ retries: v })} />

            <div className="grid gap-3">
              <Switch label="Prompt caching" checked={state.shape.caching} onChange={(v) => setShape({ caching: v }, true)} />
              {state.shape.caching && (
                <Slider label="Repeated input read from cache" unit="%" value={state.shape.cacheHit} range={LIMITS.cacheHit} onChange={(v) => setShape({ cacheHit: v }, true)} />
              )}
              {!interactive && (
                <Switch label="Batch API" hint="Half price or so, results within hours. Only for work nobody is waiting on." checked={state.shape.batch} onChange={(v) => setShape({ batch: v }, true)} />
              )}
            </div>

            <ModelPicker prices={prices} selected={state.models} onChange={(models) => setState((p) => ({ ...p, models }))} />
          </div>
        </section>

        {/* ── Results ── */}
        <section className={`panel ${s.sticky}`} aria-labelledby="calc-results">
          <div className="panel-head">
            <h2 id="calc-results" className="font-semibold text-[var(--fg)]">Estimated model cost</h2>
            <span className="t-fine">Prices checked {checkedLong}</span>
          </div>
          <div className={s.body}>
            <div className={s.segmented} role="tablist" aria-label="Show cost">
              {(
                [
                  ["task", "Per task"],
                  ["monthly", "Per month"],
                  ["customer", "Per customer"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={state.tab === id}
                  className={s.segment}
                  onClick={() => {
                    setState((p) => ({ ...p, tab: id }));
                    track("tool_tab", { tab: id === "customer" ? "per_customer" : id });
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {state.tab === "monthly" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberField label="Tasks per day" value={state.volume.tasksPerDay} range={LIMITS.tasksPerDay} onChange={(v) => setState((p) => ({ ...p, volume: { ...p.volume, tasksPerDay: v } }))} />
                <NumberField label="Working days per month" value={state.volume.daysPerMonth} range={LIMITS.daysPerMonth} onChange={(v) => setState((p) => ({ ...p, volume: { ...p.volume, daysPerMonth: v } }))} />
              </div>
            )}
            {state.tab === "customer" && (
              <div className="grid gap-4 sm:grid-cols-3">
                <NumberField label="Customers" value={state.plan.customers} range={LIMITS.customers} onChange={(v) => setState((p) => ({ ...p, plan: { ...p.plan, customers: v } }))} />
                <NumberField label="Tasks per customer / month" value={state.plan.tasksPerCustomer} range={LIMITS.tasksPerCustomer} onChange={(v) => setState((p) => ({ ...p, plan: { ...p.plan, tasksPerCustomer: v } }))} />
                <NumberField label="Target gross margin %" value={state.plan.margin} range={LIMITS.margin} onChange={(v) => setState((p) => ({ ...p, plan: { ...p.plan, margin: v } }))} />
              </div>
            )}

            {rows.length === 0 ? (
              <p className="t-body">Pick at least one model.</p>
            ) : (
              <ResultsTable rows={rows} tab={state.tab} cheapestId={cheapest?.model.id ?? null} />
            )}

            {rows.length > 0 && <Notes rows={rows} shape={state.shape} />}

            {rows[0] && <LoopChart model={rows[0].model} shape={state.shape} />}

            <div className="grid gap-2">
              <div className={s.actions}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => copy(shareUrl(), "Link copied.", "tool_share_link")}>
                  Copy link
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => copy(toMarkdown(rows, state, checked, shareUrl()), "Markdown copied.", "tool_copy_markdown")}>
                  Copy as Markdown
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={downloadCsv}>
                  Download CSV
                </button>
              </div>
              <p className={s.status} role="status" aria-live="polite">{status}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// ── Controls ─────────────────────────────────────────────────────────────

function Slider({
  label,
  hint,
  unit,
  value,
  range,
  step = 1,
  max,
  onChange,
}: {
  label: string;
  hint?: string;
  unit?: string;
  value: number;
  range: readonly [number, number];
  step?: number;
  /** The number field may go past the slider's range, up to this. */
  max?: number;
  onChange: (v: number) => void;
}) {
  const id = useId();
  const [lo, hi] = range;
  const fill = `${Math.min(100, Math.max(0, ((value - lo) / (hi - lo)) * 100))}%`;
  return (
    <div className={s.field}>
      <label htmlFor={id} className={s.label}>
        <span>{label}</span>
        {unit && <span className="t-fine">{unit}</span>}
      </label>
      <div className={s.row}>
        <input
          type="range"
          className={s.range}
          min={lo}
          max={hi}
          step={step}
          value={Math.min(value, hi)}
          style={{ "--fill": fill } as React.CSSProperties}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-describedby={hint ? `${id}-hint` : undefined}
          aria-label={label}
          tabIndex={-1}
        />
        <NumberInput id={id} value={value} min={lo} max={max ?? hi} onChange={onChange} describedBy={hint ? `${id}-hint` : undefined} />
      </div>
      {hint && <p id={`${id}-hint`} className={s.hint} style={{ marginTop: 0 }}>{hint}</p>}
    </div>
  );
}

/** Edits freely while focused; clamps when it settles. */
function NumberInput({ id, value, min, max, onChange, describedBy }: { id: string; value: number; min: number; max: number; onChange: (v: number) => void; describedBy?: string }) {
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <input
      id={id}
      type="number"
      inputMode="numeric"
      className={s.number}
      min={min}
      max={max}
      value={draft ?? String(value)}
      aria-describedby={describedBy}
      onChange={(e) => {
        setDraft(e.target.value);
        const v = Number(e.target.value);
        if (e.target.value !== "" && Number.isFinite(v) && v >= min && v <= max) onChange(Math.round(v));
      }}
      onBlur={() => {
        if (draft != null) {
          const v = Number(draft);
          onChange(Number.isFinite(v) && draft !== "" ? Math.min(max, Math.max(min, Math.round(v))) : value);
        }
        setDraft(null);
      }}
    />
  );
}

function NumberField({ label, value, range, onChange }: { label: string; value: number; range: readonly [number, number]; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div className={s.field}>
      <label htmlFor={id} className={s.label}>{label}</label>
      <NumberInput id={id} value={value} min={range[0]} max={range[1]} onChange={onChange} />
    </div>
  );
}

function Switch({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  const id = useId();
  return (
    <div>
      <div className={s.switchRow}>
        <span id={id} className={s.label}>{label}</span>
        <button type="button" role="switch" aria-checked={checked} aria-labelledby={id} className={s.switch} onClick={() => onChange(!checked)} />
      </div>
      {hint && <p className={s.hint}>{hint}</p>}
    </div>
  );
}

function ModelPicker({ prices, selected, onChange }: { prices: ModelPrice[]; selected: string[]; onChange: (ids: string[]) => void }) {
  const id = useId();
  const providers = [...new Set(prices.map((m) => m.provider))];
  const byId = new Map(prices.map((m) => [m.id, m]));
  return (
    <div className="grid gap-3">
      <label htmlFor={id} className={s.label}>
        <span>Models to compare</span>
        <span className="t-fine">up to {MAX_MODELS}</span>
      </label>
      {selected.length > 0 && (
        <ul className={s.picked}>
          {selected.map((mid) => (
            <li key={mid} className={s.pick}>
              {byId.get(mid)?.name ?? mid}
              <button type="button" className={s.pickX} aria-label={`Remove ${byId.get(mid)?.name ?? mid}`} onClick={() => onChange(selected.filter((x) => x !== mid))}>
                <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </button>
            </li>
          ))}
        </ul>
      )}
      <select
        id={id}
        className={s.select}
        value=""
        disabled={selected.length >= MAX_MODELS}
        onChange={(e) => e.target.value && onChange([...selected, e.target.value].slice(0, MAX_MODELS))}
      >
        <option value="">{selected.length >= MAX_MODELS ? "Remove a model to add another" : "Add a model…"}</option>
        {providers.map((p) => (
          <optgroup key={p} label={p}>
            {prices
              .filter((m) => m.provider === p && !selected.includes(m.id))
              .map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} (${m.input} in / ${m.output} out)
                </option>
              ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}

// ── Results ──────────────────────────────────────────────────────────────

function ResultsTable({ rows, tab, cheapestId }: { rows: ReturnType<typeof buildRows>; tab: CalcState["tab"]; cheapestId: string | null }) {
  const value = (r: (typeof rows)[number]) => (tab === "task" ? r.cost.total : tab === "monthly" ? r.monthly : r.customer.cost);
  const top = Math.max(...rows.map(value), 1e-12);
  const label = tab === "task" ? "Per task" : tab === "monthly" ? "Per month" : "Per customer / month";
  return (
    <div className="grid gap-4">
      <table className={s.results}>
        <caption className={s.srOnly}>Estimated model cost, {label.toLowerCase()}</caption>
        <thead>
          <tr>
            <th scope="col">Model</th>
            <th scope="col" className={s.barCell}><span className={s.srOnly}>Relative cost</span></th>
            <th scope="col" style={{ textAlign: "end" }}>{label}</th>
            {tab === "customer" && <th scope="col" style={{ textAlign: "end" }}>Price floor</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const v = value(r);
            const isCheapest = r.model.id === cheapestId;
            return (
              <tr key={r.model.id}>
                <th scope="row" className={s.rowHead}>
                  <span className={s.modelName}>{r.model.name}</span>
                  {isCheapest && <span className="tag tag-ok ms-2 align-middle">Lowest</span>}
                  <span className={s.modelSub}>
                    {r.model.provider} · {tokens(r.cost.tokens.input)} in{r.cost.tokens.cached ? ` (${tokens(r.cost.tokens.cached)} cached)` : ""} · {tokens(r.cost.tokens.output)} out
                  </span>
                </th>
                <td className={s.barCell} aria-hidden="true">
                  <div className={`${s.bar} ${isCheapest || !cheapestId ? "" : s.barMuted}`} style={{ width: `${(v / top) * 100}%` }} title={`${r.model.name}: ${usd(v)}`} />
                </td>
                <td className={s.num}>{usd(v)}</td>
                {tab === "customer" && <td className={s.num}>{usd(r.customer.priceFloor)}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
      {tab === "customer" && rows[0] && (
        <p className="t-small">
          Price floor: the lowest monthly price per customer that keeps your target margin on model spend alone. A spend cap of about 1.5× the
          average ({usd(rows[0].customer.cap)} a month on {rows[0].model.name}) leaves room for heavy months without letting one customer run up
          the bill.
        </p>
      )}
    </div>
  );
}

function Notes({ rows, shape }: { rows: ReturnType<typeof buildRows>; shape: TaskShape }) {
  const lines: ReactNode[] = [];
  for (const r of rows) {
    if (r.cost.overflows)
      lines.push(<span className={s.warn}>{r.model.name}: the last step needs {tokens(r.cost.peakInput)} tokens, more than its {tokens(r.model.context_window ?? 0)}-token context window. A real agent would have to trim or summarise.</span>);
    if (r.cost.longContext) lines.push(<>{r.model.name}: some steps cross its long-context price threshold, so they bill at the higher rate.</>);
    if (r.cost.cachingUnsupported) lines.push(<>{r.model.name}: no published cache price, so repeated input bills at the normal rate.</>);
    if (shape.batch && !r.cost.batchApplied) lines.push(<>{r.model.name}: no batch discount published, so batch is ignored.</>);
  }
  lines.push(<>Not included: search and other tool API fees, hosting, and taxes.</>);
  return (
    <ul className={s.notes}>
      {lines.map((l, i) => (
        <li key={i}>{l}</li>
      ))}
    </ul>
  );
}

/** Cost per task against steps, for the first model: why agents cost more than chat. */
function LoopChart({ model, shape }: { model: ModelPrice; shape: TaskShape }) {
  const W = 560;
  const H = 180;
  const pad = { l: 8, r: 8, t: 12, b: 24 };
  const curve = useMemo(() => costCurve(model, shape, 60), [model, shape]);
  const [hover, setHover] = useState<number | null>(null);
  const maxY = Math.max(...curve);
  const x = (i: number) => pad.l + (i / (curve.length - 1)) * (W - pad.l - pad.r);
  const y = (v: number) => H - pad.b - (v / maxY) * (H - pad.t - pad.b);
  const path = curve.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const at = Math.min(shape.steps, 60) - 1;
  const shown = hover ?? at;

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rel = ((e.clientX - rect.left) / rect.width) * W;
    const i = Math.round(((rel - pad.l) / (W - pad.l - pad.r)) * (curve.length - 1));
    setHover(Math.min(curve.length - 1, Math.max(0, i)));
  };

  return (
    <figure className="grid gap-2">
      <figcaption className={s.label}>
        <span>Cost per task as the loop grows ({model.name})</span>
      </figcaption>
      <div className={s.chart}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${model.name}: ${usd(curve[0])} for 1 step, ${usd(curve[9])} for 10 steps, ${usd(curve[29])} for 30 steps, ${usd(curve[59])} for 60 steps.`} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
          <line x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} stroke="var(--line-2)" />
          {[0, 9, 19, 29, 39, 49, 59].map((i) => (
            <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill="var(--fg-3)">{i + 1}</text>
          ))}
          <path d={path} fill="none" stroke="var(--blue-2)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          <line x1={x(shown)} x2={x(shown)} y1={pad.t} y2={H - pad.b} stroke="var(--line-3)" strokeDasharray="3 3" />
          <circle cx={x(shown)} cy={y(curve[shown])} r="4.5" fill="var(--blue-2)" stroke="var(--surface)" strokeWidth="2" />
        </svg>
        <div className={s.tip} style={{ left: `${(x(shown) / W) * 100}%` }} aria-hidden="true">
          {shown + 1} {shown ? "steps" : "step"}: {usd(curve[shown])}
        </div>
      </div>
      <p className={s.hint} style={{ marginTop: 0 }}>Steps per task. Each step re-sends the conversation so far, so cost grows faster than the step count.</p>
    </figure>
  );
}
