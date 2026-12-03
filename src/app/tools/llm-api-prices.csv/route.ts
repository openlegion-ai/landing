import priceData from "@/data/model-prices.json";
import type { PriceTable } from "@/lib/tools/agent-cost";

// The calculator's price table as CSV, so the dated table can be cited and reused.
export const dynamic = "force-static";

const cell = (v: unknown) => (v == null ? "" : typeof v === "number" ? String(v) : `"${String(v).replace(/"/g, '""')}"`);

export function GET() {
  const table = priceData as PriceTable;
  const head = ["provider", "model", "api_model", "input_usd_per_1m", "output_usd_per_1m", "cache_read_usd_per_1m", "cache_write_usd_per_1m", "batch_discount", "long_context_threshold_tokens", "long_context_input_usd_per_1m", "long_context_output_usd_per_1m", "context_window", "checked", "source"];
  const rows = table.models.map((m) =>
    [m.provider, m.name, m.api_model ?? null, m.input, m.output, m.cache_read, m.cache_write, m.batch_discount, m.long_context?.threshold_tokens ?? null, m.long_context?.input ?? null, m.long_context?.output ?? null, m.context_window, table.checked, m.source].map(cell).join(","),
  );
  const body = [head.join(","), ...rows, "", cell("Source: OpenLegion AI agent cost calculator, https://www.openlegion.ai/en/tools/ai-agent-cost-calculator (CC BY 4.0)")].join("\n");
  return new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `inline; filename="llm-api-prices-${table.checked}.csv"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
