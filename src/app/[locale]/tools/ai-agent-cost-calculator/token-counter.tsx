"use client";

import { useEffect, useId, useRef, useState } from "react";
import s from "./calculator.module.css";

type Counter = (text: string) => number;

/**
 * Counts tokens in the browser. The tokenizer (OpenAI's o200k_base) loads only
 * when someone types, and the text never leaves the page: nothing is sent.
 */
export function TokenCounter() {
  const id = useId();
  const [text, setText] = useState("");
  const [count, setCount] = useState<number | null>(null);
  const counter = useRef<Counter | null>(null);
  const reported = useRef(false);

  useEffect(() => {
    if (!text) return;
    let cancelled = false;
    const t = window.setTimeout(async () => {
      if (!counter.current) {
        const mod = await import("gpt-tokenizer/encoding/o200k_base");
        counter.current = (v: string) => mod.countTokens(v);
      }
      if (cancelled) return;
      setCount(counter.current(text));
      if (!reported.current) {
        reported.current = true;
        const n = text.length;
        window.gtag?.("event", "tool_tokenize", { tool_id: "agent_cost", chars_bucket: n <= 1000 ? "<=1k" : n <= 10000 ? "<=10k" : n <= 100000 ? "<=100k" : ">100k" });
      }
    }, 200);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [text]);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="panel">
      <div className="panel-head">
        <label htmlFor={id} className="font-semibold text-[var(--fg)]">Token counter</label>
        <span className="t-fine">Runs in your browser. Nothing is uploaded.</span>
      </div>
      <div className={s.body}>
        <textarea
          id={id}
          className={s.textarea}
          placeholder="Paste a prompt, a tool result or a document…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck={false}
        />
        <dl className={s.counts}>
          <div>
            <dt className="t-fine">Tokens (OpenAI o200k_base)</dt>
            <dd className={s.count}>{!text || count == null ? "–" : count.toLocaleString("en-US")}</dd>
          </div>
          <div>
            <dt className="t-fine">Characters</dt>
            <dd className={s.count}>{text.length.toLocaleString("en-US")}</dd>
          </div>
          <div>
            <dt className="t-fine">Words</dt>
            <dd className={s.count}>{words.toLocaleString("en-US")}</dd>
          </div>
        </dl>
        <p className={s.hint} style={{ marginTop: 0 }}>
          Exact for OpenAI&apos;s o200k_base encoding (GPT-4o and the GPT-5 models). Claude, Gemini, Grok, DeepSeek and others use their own
          tokenizers, so for them treat it as an estimate. Anthropic says Claude models from 4.7 on produce about 30% more tokens for the
          same text than earlier Claude models, so expect Claude counts to run higher.
        </p>
      </div>
    </div>
  );
}
