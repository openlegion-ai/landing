"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { trackCtaClick } from "@/lib/analytics";
import styles from "./page.module.css";

type Props = {
  prompt: string;
  locale: string;
  copy: string;
  copied: string;
  copyFailed: string;
};

export function CopyIntegration({ prompt, locale, copy, copied, copyFailed }: Props) {
  const [result, setResult] = useState<"idle" | "copied" | "failed">("idle");

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      const promptElement = document.getElementById("integration-prompt");
      const selection = window.getSelection();
      if (promptElement && selection) {
        const range = document.createRange();
        range.selectNodeContents(promptElement);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setResult("failed");
      return;
    }
    setResult("copied");
    trackCtaClick({ product: "platform", destination: "integration_prompt_copy", location: "platform_agent", locale });
  }

  return (
    <div className={styles.copyTools}>
      <button className={styles.copy} type="button" onClick={copyPrompt} aria-controls="integration-prompt">
        {result === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        {copy}
      </button>
      <span role="status" className={styles.feedback}>{result === "copied" ? copied : result === "failed" ? copyFailed : ""}</span>
    </div>
  );
}
