// Product sections reviewed against the hosted App and Platform. Keep a slug here
// while its article retains the earlier description, even if an unrelated section changes.
const productSnapshots = new Set([
  // Comparisons retain earlier sandbox, preset, budget or coordination claims.
  "/comparison/agentops",
  "/comparison/agno",
  "/comparison/autogen",
  "/comparison/aws-strands",
  "/comparison/crewai",
  "/comparison/dify",
  "/comparison/flowise",
  "/comparison/langchain-vs-openlegion",
  "/comparison/langgraph",
  "/comparison/langgraph-vs-openlegion",
  "/comparison/litellm",
  "/comparison/manus-ai",
  "/comparison/mastra",
  "/comparison/memu",
  "/comparison/n8n",
  "/comparison/nanobot",
  "/comparison/nanoclaw",
  "/comparison/openai-agents-sdk",
  "/comparison/openclaw",
  "/comparison/openfang",
  "/comparison/picoclaw",
  "/comparison/pydantic-ai",
  "/comparison/semantic-kernel",
  "/comparison/zapier",
  "/comparison/zeroclaw",
  // Earlier App onboarding, browser availability, model presets and limits.
  "/ai-social-media-management",
  "/learn/ai-coding-agents",
  "/learn/browser-use-agents",
  "/learn/managed-ai-agent-hosting",
  // Earlier security boundaries, spending controls and framework comparison tables.
  "/learn/agent-as-a-service",
  "/learn/agentic-loop",
  "/learn/agentic-workflows",
  "/learn/ai-agent-access-control",
  "/learn/ai-agent-architecture",
  "/learn/ai-agent-cost",
  "/learn/ai-agent-deployment",
  "/learn/ai-agent-frameworks",
  "/learn/ai-agent-governance",
  "/learn/ai-agent-guardrails",
  "/learn/ai-agent-mcp-security",
  "/learn/ai-agent-multi-tenancy",
  "/learn/ai-agent-observability",
  "/learn/ai-agent-prompt-injection",
  "/learn/ai-agent-rate-limiting",
  "/learn/ai-agent-sandboxing",
  "/learn/autonomous-ai-agents",
  "/learn/build-ai-agent",
  "/learn/credential-management-ai-agents",
  "/learn/human-in-the-loop-ai-agents",
  "/learn/llm-cost-optimization",
  "/learn/llm-gateway",
  "/learn/llm-observability",
  "/learn/mcp-tools",
  // Earlier handoff, tracing, replay, checkpoint and evaluation examples or product tables.
  "/learn/agent-handoff-patterns",
  "/learn/agent2agent-protocol",
  "/learn/agentic-ai-design-patterns",
  "/learn/agentic-rag",
  "/learn/ai-agent-context-window",
  "/learn/ai-agent-debugging",
  "/learn/ai-agent-error-handling",
  "/learn/ai-agent-evaluation",
  "/learn/ai-agent-long-running-tasks",
  "/learn/ai-agent-memory",
  "/learn/ai-agent-monitoring",
  "/learn/ai-agent-orchestration",
  "/learn/ai-agent-parallelization",
  "/learn/ai-agent-planning",
  "/learn/ai-agent-reliability",
  "/learn/ai-agent-state-management",
  "/learn/ai-agent-testing",
  "/learn/ai-agent-versioning",
  "/learn/ai-agent-workflow",
  "/learn/context-engineering",
  "/learn/llm-fine-tuning",
  "/learn/llm-prompt-caching",
]);

// These articles specifically describe selecting providers or retired model presets.
const modelSnapshots = new Set([
  "/deepseek-v4-agents",
  "/learn/claude-opus-4-8",
  "/learn/grok-4",
  "/learn/llm-routing",
  "/learn/model-context-protocol",
  "/openclaw-alternative",
]);

// These specific translations retain earlier editions of guides rewritten in English.
const originalFullTranslationSet = new Set(["ar", "de", "es", "fr", "hi", "ja", "ko", "pt", "ru", "th", "zh", "zh-TW"]);
const olderTranslations = new Map([
  ["/learn/ai-agent-audit-log", new Set(["hi", "ru", "th"])],
  ["/learn/ai-agent-tool-use", originalFullTranslationSet],
  ["/learn/multi-agent-systems", originalFullTranslationSet],
]);

/** @param {string} slug @param {string} locale */
export function getArticleProductNote(slug, locale) {
  if (modelSnapshots.has(slug)) return "legacyModelsNote";
  if (productSnapshots.has(slug) || olderTranslations.get(slug)?.has(locale)) return "legacyRuntimeNote";
  return undefined;
}

// The docs root now hosts the current manual. Old Markdown also links there with
// a generic “Read the docs” label, which still points to the right destination.
/** @param {string} markdown */
export function resolveV1ManualLinks(markdown) {
  return markdown.replace(/(\[[^\]\n]*v1[^\]\n]*\]\()https:\/\/docs\.openlegion\.ai\/?\)/gi,
    "$1https://docs.openlegion.ai/previous-system)");
}
