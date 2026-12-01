"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { trackCtaClick } from "@/lib/analytics";
import styles from "./copy-text.module.css";

type CopyTextProps = {
  targetId: string;
  label: string;
  copied: string;
  copyFailed: string;
  analytics: Parameters<typeof trackCtaClick>[0];
  iconOnly?: boolean;
  className?: string;
  buttonClassName?: string;
  feedbackClassName?: string;
};

export function CopyText({
  targetId, label, copied, copyFailed, analytics, iconOnly, className, buttonClassName, feedbackClassName,
}: CopyTextProps) {
  const [result, setResult] = useState<"idle" | "copied" | "failed">("idle");

  async function copyTarget() {
    const target = document.getElementById(targetId);
    if (!target?.textContent) {
      setResult("failed");
      return;
    }

    try {
      await navigator.clipboard.writeText(target.textContent);
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(target);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setResult("failed");
      return;
    }

    setResult("copied");
    trackCtaClick(analytics);
  }

  const Icon = result === "copied" ? Check : Copy;
  return (
    <span className={[styles.tools, className].filter(Boolean).join(" ")}>
      <button type="button" className={buttonClassName} onClick={copyTarget} aria-controls={targetId}
        aria-label={iconOnly ? label : undefined} title={iconOnly ? label : undefined}>
        <Icon size={15} aria-hidden="true" />
        {!iconOnly && label}
      </button>
      <span role="status" className={feedbackClassName} data-result={result}>
        {result === "copied" ? copied : result === "failed" ? copyFailed : ""}
      </span>
    </span>
  );
}
