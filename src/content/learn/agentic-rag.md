---
title: "Agentic RAG: What It Is, vs RAG, and When to Use It"
description: "What agentic RAG is, how it differs from classic RAG, the main patterns, when the extra cost is worth it, and how to evaluate it, with dated sources."
slug: /learn/agentic-rag
primary_keyword: agentic rag
secondary_keywords:
  - what is agentic rag
  - agentic rag vs rag
  - agentic retrieval
  - agentic rag architecture
  - agentic rag evaluation
date_published: "2026-06"
last_updated: "2026-12-04"
schema_types:
  - FAQPage
related:
  - /learn/ai-agent-tool-use
  - /learn/ai-agent-memory
  - /learn/ai-agent-evaluation
  - /learn/ai-agent-prompt-injection
  - /learn/agentic-workflows
---

# Agentic RAG: What It Is and How It Differs From RAG

Agentic RAG is retrieval-augmented generation in which an AI agent runs the retrieval. Instead of searching once and answering, the model decides whether to search, which source or tool to use, and what query to write. It reads the results, judges whether they are enough, and searches again or rewrites the question until it can answer. Classic RAG is a fixed pipeline; agentic RAG is a loop the model controls.

<!-- SCHEMA: DefinitionBlock -->

> **What is agentic RAG?**
> Agentic RAG puts an agent in charge of retrieval-augmented generation. The agent plans queries, chooses among retrieval tools, checks what comes back and repeats until the evidence answers the question. The term is surveyed in Singh et al., *Agentic Retrieval-Augmented Generation: A Survey on Agentic RAG* ([arXiv:2501.09136](https://arxiv.org/abs/2501.09136), January 2025, revised April 2026), which describes agents that use reflection, planning, tool use and multi-agent collaboration inside the RAG pipeline.

## Agentic RAG vs RAG

RAG, as introduced by Lewis et al. in 2020 ([arXiv:2005.11401](https://arxiv.org/abs/2005.11401)), retrieves passages for a query and conditions the model's answer on them. Most production RAG still follows that shape: embed the question, fetch the top chunks, put them in the prompt, generate. Agentic RAG keeps the retrieval and the grounding, and changes who decides what happens between them.

| | Classic RAG | Agentic RAG |
|---|---|---|
| **Who decides to retrieve** | The pipeline, on every request | The model, per question; it may answer without retrieving |
| **Queries** | The user's question, maybe rewritten once | Planned by the model: split into sub-questions, rewritten after a miss |
| **Retrieval passes** | One | As many as the loop allows |
| **Sources** | Usually one index | Several tools: vector index, keyword search, SQL, web search, APIs |
| **Checking the evidence** | None; whatever is retrieved goes to the model | The model or a grader judges relevance and retries |
| **Cost and latency** | Predictable: one search, one generation | Variable: several model calls and searches per answer |
| **Failure mode** | Wrong or missing chunks give a confident wrong answer | Loops, over-searching, and more places for injected text to enter |
| **Debugging** | Inspect one query and its chunks | Inspect a trajectory: every query, tool call and decision |
| **Good fit** | Lookups answered by one passage | Multi-part questions, several sources, questions that need follow-up searches |

The short version: classic RAG is cheaper, faster and easier to test. Agentic RAG answers questions classic RAG cannot, at the price of more model calls and a harder evaluation job.

## How an Agentic RAG Loop Works

Most agentic RAG systems are a tool-calling agent whose tools retrieve. A typical loop has five steps:

1. **Decide.** The model reads the question and decides whether it needs to retrieve at all. Small talk and questions it can answer from the conversation skip retrieval.
2. **Plan the query.** It writes a search query, or splits a compound question into sub-questions, and picks a tool for each: the product docs index, the ticket database, web search.
3. **Retrieve.** The tools run, often in parallel, and return passages with their sources.
4. **Judge.** The model, or a separate grader, decides whether the evidence answers the question. If not, it rewrites the query or tries another source.
5. **Answer.** It writes a grounded answer with citations, or says what it could not find.

This is the ReAct pattern of interleaved reasoning and actions ([Yao et al., arXiv:2210.03629](https://arxiv.org/abs/2210.03629), October 2022) applied to search. LangChain's tutorial *Build a custom RAG agent with LangGraph* builds the same loop as a graph: a node that either calls the retriever or answers directly, a document grader, a question rewriter that sends control back for another try, and an answer node ([LangChain docs](https://docs.langchain.com/oss/python/langgraph/agentic-rag), checked December 2026).

Why the loop helps is easiest to see on multi-hop questions, where the second search depends on what the first one found. IRCoT interleaved retrieval with chain-of-thought steps and, with GPT-3, improved retrieval by up to 21 points and downstream question answering by up to 15 points on HotpotQA, 2WikiMultihopQA, MuSiQue and IIRC ([Trivedi et al., arXiv:2212.10509](https://arxiv.org/abs/2212.10509), December 2022).

## Agentic RAG Patterns

The patterns below range from one extra decision to fully autonomous search. Start at the top of the list and move down only when the simpler pattern fails on your questions.

### Routing

The model picks one source per question: the API reference for code questions, the billing database for invoices. One retrieval, one extra model decision. This is often enough when your sources are clearly separated.

### Query planning and decomposition

The model splits a compound question into sub-questions and runs them, often in parallel, then merges the results. Microsoft's Foundry IQ (Azure AI Search) ships this as a managed feature called *agentic retrieval*: an LLM plans subqueries, they run in parallel as keyword, vector or hybrid searches, each is reranked, and the results come back with references and an activity log. Microsoft's docs say it adds latency compared with a single query, and it bills by tokens rather than per query ([Agentic retrieval overview](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview), updated November 2026, checked December 2026).

### Corrective retrieval

After retrieving, a grader scores the evidence and the system acts on the score: use it, rewrite and retry, or go to another source such as web search. Corrective RAG (CRAG) adds a lightweight retrieval evaluator whose confidence score triggers different retrieval actions, extends to web search when the static corpus is not enough, and filters retrieved documents before generation ([Yan et al., arXiv:2401.15884](https://arxiv.org/abs/2401.15884), January 2024).

### Self-reflective and adaptive retrieval

Self-RAG trains one model to retrieve on demand and to critique both the passages and its own output with special reflection tokens ([Asai et al., arXiv:2310.11511](https://arxiv.org/abs/2310.11511), October 2023). Adaptive-RAG classifies each question's complexity and picks no retrieval, single-step retrieval or multi-step retrieval accordingly ([Jeong et al., arXiv:2403.14403](https://arxiv.org/abs/2403.14403), NAACL 2024). The adaptive idea is the one most teams can use without training a model: route easy questions to the cheap path.

### Trained search agents

A newer line of work trains models with reinforcement learning to decide when and what to search during reasoning, as in Search-R1 ([Jin et al., arXiv:2503.09516](https://arxiv.org/abs/2503.09516), March 2025). The deep-research features in commercial assistants work in this spirit: many searches and page reads before one long answer.

### Multi-agent retrieval

Separate agents own separate sources or steps, for example one agent per knowledge base and a coordinator that merges their findings. This helps when sources need different permissions or tools. It also multiplies model calls, so use it when one agent with several tools is not enough.

## When Agentic RAG Is Worth It

Anthropic's guidance on agents applies directly: find the simplest solution that works, and add agentic steps only when simpler ones fall short, because agents trade latency and cost for better task performance ([Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), December 2024). Before you build a loop, check three cheaper options.

- **No retrieval at all.** Anthropic notes that a knowledge base under about 200,000 tokens (roughly 500 pages) can go into the prompt whole, with prompt caching to cut cost and latency ([Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval), September 2024).
- **Better single-pass retrieval.** In the same post, adding context to chunks before embedding and adding BM25 keyword search cut the top-20 retrieval failure rate by 49%, and 67% with reranking. Hybrid search and a reranker fix many failures people try to fix with an agent.
- **One fixed rewrite.** A single query-rewriting call, without a loop, handles vague or misspelled questions at a predictable cost.

Agentic RAG earns its cost when:

- questions need facts from several documents or systems, and the second lookup depends on the first;
- the right source differs per question, and a static router gets it wrong often;
- answers must combine your data with live data from an API or the web;
- users ask follow-ups that only make sense with the conversation's context;
- a wrong answer costs more than a slower one.

It is usually the wrong choice for high-volume, single-fact lookups, for strict latency budgets, and for teams that cannot yet measure whether their classic RAG retrieves the right passages. Fix measurement first.

## How to Evaluate Agentic RAG

Evaluate in three layers, and keep them apart so you can tell which one failed.

**1. Retrieval.** Did the right passages come back at any point in the loop? Use a labelled set of questions with the passages that answer them, and measure recall and precision of what was retrieved. Ragas, an open-source evaluation library ([Es et al., arXiv:2309.15217](https://arxiv.org/abs/2309.15217)), provides context precision and context recall for this ([Ragas metrics](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/), checked December 2026).

**2. The answer.** Is it supported by the retrieved text (faithfulness), and does it address the question (response relevancy)? Both are LLM-judged in Ragas. Spot-check the judge against human labels before you trust it.

**3. The trajectory.** This is the layer classic RAG does not have. Did the agent call the right tools with sensible queries, stop when it had enough, and avoid loops? Ragas includes tool call accuracy, tool call F1 and agent goal accuracy for agent runs. Also log, per answer: number of retrieval calls, model calls, tokens, cost and latency. An agentic system that gets 3% more answers right at five times the cost may not be an improvement.

For public benchmarks, multi-hop sets such as HotpotQA and MuSiQue test whether retrieval chains facts together. FRAMES tests factuality, retrieval and reasoning together; its authors report that state-of-the-art models scored 0.40 accuracy without retrieval and 0.66 with their multi-step retrieval pipeline ([Krishna et al., arXiv:2409.12941](https://arxiv.org/abs/2409.12941), September 2024). Public benchmarks tell you little about your own corpus, though. A few hundred real user questions with known answers is the test set that matters, and the baseline is your classic RAG on the same questions.

## Security: Retrieved Text Is Untrusted Input

Every retrieved passage enters the model's context, and an agent that retrieves more reads more text it did not write. The OWASP Top 10 for LLM Applications 2025 lists Prompt Injection as LLM01, which includes instructions hidden in documents and web pages, and Vector and Embedding Weaknesses as LLM08, which covers poisoned embeddings and retrieval that ignores access rights ([OWASP GenAI](https://genai.owasp.org/llm-top-10/), checked December 2026).

Three practices matter more than any prompt wording:

- **Enforce access per user at retrieval time.** Filter the index by the asking user's permissions, so the agent never sees passages that user may not read.
- **Treat what the agent read as a reason to restrict what it does.** An agent that has read a support ticket or a web page should not be able to send email or change records on the strength of that text without a check.
- **Bound the loop.** Cap retrieval calls, model calls and spend per answer, so a confused or manipulated agent cannot search forever.

## OpenLegion's Take

Most teams that ask for agentic RAG need better retrieval first: hybrid search, a reranker, and an evaluation set. Add the loop when your evaluation shows questions that one search cannot answer, and keep the cheap path for the questions that can.

When you do add it, the hard part is rarely the loop. Frameworks make a retrieve-grade-rewrite loop a few dozen lines. The hard parts are the ones the loop exposes: which user's permissions the search runs under, what the agent may do after reading untrusted text, how much one answer may cost, and how you reconstruct what happened when an answer is wrong.

## Agentic RAG on the OpenLegion Platform

OpenLegion Platform is a hosted runtime for putting an agent inside your own product, one workspace per customer. It does not host your document index. Your retrieval stays in your app, and the agent reaches it as one of your tools.

- **Your search as a tool.** You declare a function with `defineTool`. OpenLegion calls it signed, with your customer's ID in `ctx.external_ref` and the person in `ctx.subject`, so the search can filter by that customer and that user's permissions ([Your functions as tools](https://platform.openlegion.ai/docs/guides/tools)).
- **Trust labels and tainted runs.** A tool declares `trust`: `tool_verified` for your own data, `web_low` when results carry other people's words, such as ticket text or reviews. Once a run reads untrusted content, including `web.fetch` results or a `web_low` tool result, it is marked tainted, and your write tools see `ctx.tainted` and can refuse with `refuseIfTainted`. A tool marked `requiresApproval` waits for a person every time.
- **Built-in retrieval tools.** Templates can give agents `web.search`, `web.fetch`, `files.read_attachment`, and `memory.search` over the workspace's saved memory ([Identity and tools](https://docs.openlegion.ai/platform/identity-and-tools)). In the engine, memory search combines vector and full-text search with reciprocal rank fusion.
- **A budget per run.** A run reserves its budget before it starts and ends when the budget is spent, and each workspace has daily and period caps ([Usage and launch](https://docs.openlegion.ai/platform/usage-and-launch)).
- **A record of each run.** In the Platform console, a run page lists its steps with model calls and actions, and the API returns events and usage with cost in micro-dollars.

What it does not do: host or index your documents, provide rerankers or an evaluation harness, or let you run the loop in your own process. If you want full control of the retrieval graph in Python, a framework such as LangGraph or LlamaIndex is the better fit.

## CTA

**Give an agent your search as a signed, per-customer tool.**
[Read the Platform quickstart](https://platform.openlegion.ai/docs/quickstart) | [How the Platform runs an agent](https://docs.openlegion.ai/platform/how-it-works) | [AI agent tool use](/learn/ai-agent-tool-use)

---

<!-- SCHEMA: FAQPage -->

## Frequently Asked Questions

### What is agentic RAG in simple terms?

Agentic RAG is RAG where the model drives the search. Classic RAG searches once with the user's question and answers from whatever comes back. In agentic RAG, the model decides whether to search, writes its own queries, picks among several sources, checks whether the results answer the question, and searches again if they don't, before it writes a grounded answer.

### What is the difference between RAG and agentic RAG?

Classic RAG is a fixed pipeline: one retrieval, then generation. Agentic RAG is a loop the model controls: it can skip retrieval, split the question, use several tools, grade the evidence and retry. Agentic RAG handles multi-part and multi-hop questions better, and it costs more per answer, adds latency, and is harder to test because each answer follows its own path.

### Is agentic RAG just an AI agent with a search tool?

Mostly, yes. A tool-calling agent whose tools retrieve from your data is the most common form of agentic RAG. The term adds emphasis on what makes retrieval work in a loop: query planning, grading the evidence, retrying with a better query, and citing sources. Managed products such as Azure AI Search's agentic retrieval package the planning and parallel subqueries as a service.

### Is agentic RAG better than RAG?

Not by default. It is better on questions that need several searches or sources. On single-fact lookups it adds cost and latency for no gain. Anthropic's published results show that better single-pass retrieval, such as contextual chunk embeddings, BM25 and reranking, cuts retrieval failures by up to 67%, so improve retrieval and measure it before adding a loop.

### How do you evaluate an agentic RAG system?

Measure three layers separately. Retrieval: did the right passages come back (context precision and recall)? Answer: is it faithful to the retrieved text and relevant to the question? Trajectory: did the agent call the right tools, stop at the right time, and stay within a cost and latency budget? Compare against classic RAG on the same set of real questions.

### What frameworks support agentic RAG?

Any framework with tool calling can build it. LangGraph has an official agentic RAG tutorial with a grader and a query rewriter. LlamaIndex and Haystack have retrieval-focused agents and pipelines. Azure AI Search offers agentic retrieval as a managed service. OpenLegion Platform runs the agent on its hosted runtime and calls your own search as a signed tool for each customer.

### Is GraphRAG the same as agentic RAG?

No. GraphRAG, from Microsoft Research ([arXiv:2404.16130](https://arxiv.org/abs/2404.16130), April 2024), builds a knowledge graph and community summaries from your documents to answer broad questions about a whole corpus. It changes how the index is built. Agentic RAG changes who controls retrieval at question time. An agent can use a graph index as one of its tools.

### What are the security risks of agentic RAG?

Retrieved text can carry instructions aimed at the agent, which OWASP lists as prompt injection (LLM01:2025), and indexes can be poisoned or leak documents across permission boundaries (LLM08:2025). Filter retrieval by the asking user's permissions, restrict what the agent may do after it reads untrusted text, require approval for actions that send or change things, and cap each answer's cost.

## Related Pages

- [AI agent tool use: function calling, MCP and approvals](/learn/ai-agent-tool-use)
- [AI agent memory: what agents remember and how they recall it](/learn/ai-agent-memory)
- [AI agent evaluation](/learn/ai-agent-evaluation)
- [AI agent prompt injection](/learn/ai-agent-prompt-injection)
- [Agentic workflows](/learn/agentic-workflows)
