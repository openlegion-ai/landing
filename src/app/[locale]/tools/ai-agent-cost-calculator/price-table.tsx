"use client";

import type { PriceTable } from "@/lib/tools/agent-cost";
import { PRICE_LOG } from "./price-log";

/** Never rounds a published price: $2.50, $0.125, $0.006. */
const money = (v: number | null | undefined) => {
  if (v == null) return "–";
  if (Math.abs(v * 100 - Math.round(v * 100)) < 1e-9) return `$${v.toFixed(2)}`;
  return `$${v.toFixed(4).replace(/0+$/, "")}`;
};

function clickSource(provider: string) {
  window.gtag?.("event", "tool_price_source_click", { tool_id: "agent_cost", provider });
}

/** The full price table: what can rank for "claude api pricing" and friends, and what AI answers can cite. */
export function PriceTableSection({ table, checkedLong }: { table: PriceTable; checkedLong: string }) {
  const providers = [...new Set(table.models.map((m) => m.provider))];
  return (
    <div>
      <h2 id="prices" className="t-h2 max-w-[24ch] scroll-mt-24">Current API prices: Claude, OpenAI, Gemini, Grok, DeepSeek and more</h2>
      <p className="t-body mt-5 max-w-[46rem]">
        US dollars per million tokens on each provider&apos;s standard paid API, checked {checkedLong}. Every row links to the official
        pricing page it came from. &ldquo;Long context&rdquo; is the higher rate some providers charge once a prompt passes a length;
        &ldquo;batch&rdquo; is the discount for asynchronous jobs. <a className="link" href="/tools/llm-api-prices.csv">Download as CSV</a>.
      </p>
      <div className="mt-8 overflow-x-auto rounded-[var(--r)] border border-[var(--line-2)] bg-[var(--surface)]">
        <table className="w-full min-w-[720px] border-collapse text-[0.8125rem]">
          <thead className="bg-[var(--surface-2)] text-[var(--fg)]">
            <tr>
              <th scope="col" className="px-3.5 py-2.5 text-start font-semibold">Model</th>
              <th scope="col" className="px-3.5 py-2.5 text-end font-semibold">Input</th>
              <th scope="col" className="px-3.5 py-2.5 text-end font-semibold">Output</th>
              <th scope="col" className="px-3.5 py-2.5 text-end font-semibold">Cache read</th>
              <th scope="col" className="px-3.5 py-2.5 text-end font-semibold">Cache write</th>
              <th scope="col" className="px-3.5 py-2.5 text-end font-semibold">Batch</th>
              <th scope="col" className="px-3.5 py-2.5 text-start font-semibold">Long context</th>
              <th scope="col" className="px-3.5 py-2.5 text-start font-semibold">Source</th>
            </tr>
          </thead>
          {providers.map((p) => (
            <tbody key={p}>
              <tr>
                <th scope="colgroup" colSpan={8} className="border-t border-[var(--line-2)] bg-[var(--tint-1)] px-3.5 py-2 text-start text-[0.75rem] font-semibold uppercase tracking-[0.04em] text-[var(--fg-3)]">
                  {p}
                </th>
              </tr>
              {table.models
                .filter((m) => m.provider === p)
                .map((m) => (
                  <tr key={m.id} className="border-t border-[var(--line)] text-[var(--fg-2)]">
                    <th scope="row" className="px-3.5 py-2.5 text-start font-medium text-[var(--fg)]">
                      <span className="whitespace-nowrap" title={m.api_model ?? undefined}>{m.name}</span>
                    </th>
                    <td className="t-num px-3.5 py-2.5 text-end">{money(m.input)}</td>
                    <td className="t-num px-3.5 py-2.5 text-end">{money(m.output)}</td>
                    <td className="t-num px-3.5 py-2.5 text-end">{money(m.cache_read)}</td>
                    <td className="t-num px-3.5 py-2.5 text-end" title={m.cache_write_note ?? undefined}>{money(m.cache_write)}</td>
                    <td className="t-num px-3.5 py-2.5 text-end">{m.batch_discount == null ? "–" : `−${Math.round(m.batch_discount * 100)}%`}</td>
                    <td className="t-num whitespace-nowrap px-3.5 py-2.5">
                      {m.long_context ? `>${Math.round(m.long_context.threshold_tokens / 1000)}k: ${money(m.long_context.input)} / ${money(m.long_context.output)}` : "–"}
                    </td>
                    <td className="px-3.5 py-2.5">
                      <a className="link whitespace-nowrap" href={m.source} rel="noopener" target="_blank" onClick={() => clickSource(m.provider)}>
                        {new URL(m.source).hostname.replace(/^www\./, "")}
                      </a>
                    </td>
                  </tr>
                ))}
            </tbody>
          ))}
        </table>
      </div>
      {table.models.some((m) => m.notes) && (
        <details className="mt-5">
          <summary className="cursor-pointer text-[0.875rem] font-medium text-[var(--fg)]">Pricing notes by model</summary>
          <ul className="t-small mt-3 grid max-w-[46rem] gap-2">
            {table.models
              .filter((m) => m.notes)
              .map((m) => (
                <li key={m.id}>
                  <strong className="text-[var(--fg)]">{m.name}:</strong> {m.notes}
                </li>
              ))}
          </ul>
        </details>
      )}
      <h3 id="price-changes" className="t-h3 mt-10">Price change log</h3>
      <ul className="t-small mt-3 grid max-w-[46rem] gap-2">
        {PRICE_LOG.map((e) => (
          <li key={e.date + e.text}>
            <strong className="text-[var(--fg)]">{e.date}:</strong> {e.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PriceSourceLink() {
  return (
    <a className="link" href="#prices">
      Price table and sources
    </a>
  );
}
