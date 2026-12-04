---
title: "AgentOps: Features, Pricing and Alternatives (2026)"
description: "What AgentOps does, its SDK, pricing and release activity, how it fits AI agent observability, and the main AgentOps alternatives. Checked December 2026."
slug: /comparison/agentops
primary_keyword: agentops
secondary_keywords:
  - agentops alternatives
  - agentops alternative
  - agentops pricing
  - ai agent observability
  - agentops vs langfuse
  - agentops competitors
date_published: "2026-05"
last_updated: "2026-12-04"
schema_types:
  - FAQPage
page_type: comparison
related:
  - /learn/ai-agent-observability
  - /learn/llm-observability
  - /learn/ai-agent-monitoring
  - /learn/ai-agent-debugging
  - /comparison/langchain-vs-openlegion
  - /learn/ai-agent-audit-log
---

# AgentOps: Features, Pricing and AgentOps Alternatives

AgentOps is an observability tool for AI agents: a Python SDK that records what your agents do and a dashboard that replays each run with its LLM calls, tool calls and cost. This page explains how it works, what it costs, how actively it is maintained, and which AgentOps alternatives to consider for AI agent observability. Every fact about AgentOps and the other tools was checked at their own sites on 2026-12-04.

<!-- SCHEMA: DefinitionBlock -->

> **What is AgentOps?**
> AgentOps is an observability and debugging platform for AI agents from AgentOps-AI. Its open-source SDK (MIT, Python) instruments agent frameworks and LLM clients and sends traces to the AgentOps dashboard, which shows session replays, execution graphs, token counts and cost. Its README describes it as helping developers "build, evaluate, and monitor AI agents". The SDK is built on OpenTelemetry.

## AgentOps at a Glance

| | AgentOps (checked 2026-12-04) |
|---|---|
| **What it is** | Observability SDK plus a hosted dashboard for agent runs |
| **Main features** | Session and trace replay ("time travel debugging"), execution graphs, token and cost tracking, fine-tuning on saved completions |
| **SDK** | Python package `agentops`; a TypeScript SDK (`agentops` on npm, v0.1.0) |
| **Instrumentation** | OpenTelemetry-based; decorators such as `@agent`, `@tool`, `@trace` |
| **Integrations** | OpenAI, Anthropic, OpenAI Agents SDK, CrewAI, AutoGen/AG2, LangChain, LangGraph, LlamaIndex, Google ADK, Agno, Haystack, LiteLLM, Smolagents and others |
| **License** | SDK: MIT. The self-hostable app's `app/LICENSE` file is the Elastic License 2.0 (the README says MIT) |
| **Latest Python release** | 0.4.21, 2025-08-29 |
| **GitHub** | 5,985 stars, 665 forks |
| **Price** | Basic free up to 5,000 events; Pro from $40 a month; Enterprise custom |

Sources: [AgentOps GitHub](https://github.com/AgentOps-AI/agentops), [PyPI](https://pypi.org/project/agentops/), [AgentOps docs](https://docs.agentops.ai/), [agentops.ai](https://www.agentops.ai/).

## How AgentOps Works

You install the SDK and call `agentops.init()` with an API key, either passed directly or read from the `AGENTOPS_API_KEY` environment variable ([quickstart](https://docs.agentops.ai/v2/quickstart)). From then on, supported LLM clients and frameworks are instrumented automatically, and their calls appear as spans in a trace.

For your own code, the SDK provides decorators. `@agent`, `@task`, `@workflow`, `@tool` and `@trace` mark functions so they appear in the trace tree with their inputs, outputs and timing. The older `@session` decorator is deprecated in favour of `@trace`. If you turn off automatic sessions (`auto_start_session=False`), nothing is recorded until you start a trace yourself.

Because the SDK is built on OpenTelemetry ([core concepts](https://docs.agentops.ai/v2/concepts/core-concepts)), what it records is standard spans. The dashboard turns them into a session view: a timeline of each LLM call and tool call, the prompts and completions, token counts, latency and estimated cost, and a graph of how the steps relate.

AgentOps observes; it does not run your agents. Your framework still executes the loop, holds the credentials and decides what each tool may do. That makes it easy to add to an existing system and means it covers whatever framework you already use.

## AgentOps Pricing

From the pricing section of [agentops.ai](https://www.agentops.ai/), checked December 2026 (the old `/pricing` URL now returns a 404):

- **Basic, $0 a month:** up to 5,000 events, the SDK, cost tracking and replay analytics.
- **Pro, from $40 a month:** pay as you go, unlimited events and log retention, session and event export, role-based permissions, Slack and email support.
- **Enterprise, custom:** SLA, SSO, on-premise deployment and self-hosting on AWS, GCP or Azure, custom retention, and the compliance programmes the page lists (SOC 2, HIPAA, NIST AI RMF).

The page does not state the Basic plan's retention period. Self-hosting outside Enterprise is possible from the repository's `app/` folder (API, dashboard, ClickHouse, Supabase and an OpenTelemetry collector), under the Elastic License 2.0, which allows self-hosting but not offering the software as a hosted service to others.

## Is AgentOps Still Maintained?

Check this before you adopt it. On 2026-12-04:

- The latest Python SDK release is 0.4.21, published on 2025-08-29.
- The repository's last three commits are dated 2025-10-23, 2026-03-19 and 2026-06-25.
- The TypeScript SDK is at v0.1.0 (June 2025).

The hosted service is running, and the SDK still works with the integrations it lists. But agent frameworks change monthly, and an instrumentation library that has not shipped a release in over a year may lag new framework versions. If you choose AgentOps, pin versions and test the integration you depend on. If you are starting fresh, an actively released tool, or plain OpenTelemetry, lowers that risk.

## AI Agent Observability: What to Look For

AI agent observability means recording enough about each run to answer three questions afterwards: what did the agent do, why, and what did it cost. For an agent, the unit is a trajectory, not a request: a run can make many model calls, call tools with side effects, and loop. Our guide to [AI agent observability](/learn/ai-agent-observability) covers the signals in depth. When comparing tools, check these:

- **Trace shape.** Nested spans for the agent, each model call and each tool call, with inputs and outputs, so you can replay a run.
- **Cost and tokens** per call, per run and per user or customer.
- **Evaluation.** Can you score runs, build datasets from production traces, and compare versions? AgentOps focuses on replay and cost; several alternatives are built around evals.
- **OpenTelemetry.** The OpenTelemetry GenAI semantic conventions define agent spans such as `invoke_agent` and `execute_tool`. They moved to their own repository, whose first standalone release, v0.1.0, shipped on 2026-11-21, and they are still at "Development" status ([semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai)). Expect attribute names to change.
- **Data handling.** Traces contain prompts, retrieved documents and tool outputs, which often include personal data. Check retention, redaction and where the data is stored, or self-host.
- **Hosting and license.** Self-hostable open source, source-available, or SaaS only.

## AgentOps Alternatives

Each line was checked at the vendor's site or repository on 2026-12-04. Prices are entry points, not full price lists.

- **Langfuse.** Open-source LLM and agent observability with tracing, prompt management and evals. MIT outside its `ee/` folders, self-hostable with Docker, 38,183 GitHub stars. Cloud Hobby is free with 50,000 units a month; Core is $29 a month ([pricing](https://langfuse.com/pricing)). Accepts OpenTelemetry traces. The closest open-source swap for AgentOps.
- **LangSmith.** LangChain Inc.'s hosted tracing, evaluation and deployment platform, usable without LangChain and with OpenTelemetry. Developer is free for one seat with 5,000 base traces a month; Plus is $39 per seat per month ([pricing](https://www.langchain.com/pricing)). Self-hosting is an Enterprise option.
- **Arize Phoenix.** Open-source tracing and evaluation built on OpenTelemetry and OpenInference, free to self-host with no feature limits, under the Elastic License 2.0 (12,533 stars). Arize AX, the hosted product, has a free tier with 25,000 spans a month and Pro at $50 a month ([pricing](https://arize.com/pricing/)).
- **Opik (Comet).** Open-source tracing and evaluation under Apache 2.0, free to self-host in full (23,563 stars). Cloud Free has 25,000 spans a month; Pro is $19 a month ([pricing](https://www.comet.com/site/pricing/)).
- **Braintrust.** A hosted evaluation and observability platform focused on evals, datasets and prompt experiments. Starter is free with 1 GB of processed data; Pro is $249 a month ([pricing](https://www.braintrust.dev/pricing)). Accepts OpenTelemetry. Choose it when evaluation is the main job.
- **Pydantic Logfire.** An observability platform built as a wrapper around OpenTelemetry, with an MIT SDK and a closed-source server (self-hosting needs an enterprise licence). Personal is free with 10 million records a month; Team is $49 a month ([pricing](https://pydantic.dev/pricing)). Good if you want agent traces next to your application traces.
- **Laminar.** Open-source observability for AI agents under Apache 2.0, self-hostable (3,546 stars). Free cloud tier with 1 GB of data; Pro is $30 a month ([pricing](https://www.lmnr.ai/pricing)).
- **Datadog LLM Observability.** For teams already on Datadog. A free tier with up to 40,000 LLM spans a month; Pro is $160 a month with 100,000 LLM spans, billed annually, and only LLM spans are billed ([pricing](https://www.datadoghq.com/pricing/?product=llm-observability)). Accepts OpenTelemetry GenAI traces.

Two former favourites have changed hands: Helicone's site says it "is now part of Experiential Labs", and Traceloop, maker of OpenLLMetry, says it is joining ServiceNow. Both projects remain open source.

## OpenLegion's Take

For most teams replacing AgentOps, the decision is simple. If you want open source you can self-host, start with Langfuse, Phoenix or Opik. If evaluation is the main job, look at Braintrust or LangSmith. If you already pay for Datadog or use Logfire, keep agent traces there. In every case, instrument with OpenTelemetry where you can, so changing vendors later means changing an exporter, not your code.

An earlier version of this page argued that AgentOps was unsafe because its API key sits in the agent's environment. That was unfair. An observability key is a write key for telemetry, and every tool of this kind needs one. The real decision is about which tool records what you need, who stores your traces, and how actively the tool is maintained.

## Where OpenLegion Fits

OpenLegion is not an observability tool, and it cannot trace agents you run elsewhere. OpenLegion Platform is a hosted runtime for putting agents inside your own product, one workspace per customer. Because the Platform runs the agent, it records what each run did without extra instrumentation:

- **Runs.** What started each run (a message, a schedule, an API call, an approval), its status and its cost. The Platform console shows each run step by step, with its model calls and actions.
- **Actions and receipts.** Every side effect the agent asks for is saved before it runs, with the tool, its input, the policy's decision and, once done, a receipt ([How it works](https://platform.openlegion.ai/docs/how-it-works)).
- **Events.** `run.completed`, `run.failed`, `action.requires_approval` and others, readable with `GET /events` and delivered to your webhooks, signed ([Events and recovery](https://docs.openlegion.ai/platform/events-and-recovery)).
- **Cost per customer.** Runs, receipts and usage rows report `cost_micro`, and each workspace has its own daily and period caps.

What it does not offer: OpenTelemetry export, a general trace viewer for your other services, or an evaluation suite. If you build on the Platform and want evals or cross-service traces, you would still use one of the tools above for the rest of your stack.

**Choose AgentOps or an alternative above** when you run your own agents on a framework and need to see inside them. **Consider OpenLegion Platform** when you are adding an agent to a SaaS product and would rather not build per-customer workspaces, budgets and approvals, with the run record included.

## CTA

**See a run, its actions and their receipts in a test workspace.**
[Read the Platform quickstart](https://platform.openlegion.ai/docs/quickstart) | [AI agent observability guide](/learn/ai-agent-observability) | [See All Comparisons](/comparison)

---

<!-- SCHEMA: FAQPage -->

## Frequently Asked Questions

### What is AgentOps used for?

AgentOps is used to monitor and debug AI agents. Its Python SDK records LLM calls, tool calls and costs from frameworks such as CrewAI, the OpenAI Agents SDK, LangChain and AutoGen, and its dashboard replays each session step by step. Developers use it to find why a run failed, which step was slow, and what a run cost.

### Is AgentOps free?

It has a free plan. Basic costs $0 a month for up to 5,000 events. Pro starts at $40 a month, pay as you go, with unlimited events and retention. Enterprise is custom and adds SSO, self-hosting and on-premise deployment. The SDK is MIT-licensed, and the app can be self-hosted under the Elastic License 2.0 (checked December 2026).

### Is AgentOps open source?

Partly. The Python SDK is MIT-licensed. The repository also contains the dashboard and API backend in its `app/` folder, whose license file is the Elastic License 2.0, a source-available license that allows self-hosting but not reselling it as a hosted service. The README describes the app as MIT, so check the license file for the version you deploy.

### Does AgentOps use OpenTelemetry?

Yes. AgentOps' docs say the SDK is built on OpenTelemetry, and it depends on the OpenTelemetry SDK and OTLP exporter. Its traces are standard spans. The OpenTelemetry GenAI semantic conventions for agent spans, such as `invoke_agent` and `execute_tool`, are still at Development status, so attribute names across tools may change.

### What are the best AgentOps alternatives?

For open-source and self-hosting: Langfuse, Arize Phoenix, Opik and Laminar. For evaluation-heavy work: Braintrust and LangSmith. For teams already on a platform: Datadog LLM Observability or Pydantic Logfire. Choose by whether you need self-hosting, how central evaluation is, and which frameworks you use.

### What is AI agent observability?

AI agent observability is recording each agent run in enough detail to replay it: every model call, tool call, input, output, decision, token count and cost, linked as one trajectory. It differs from LLM monitoring because an agent's path is chosen at run time and can include many steps and side effects. Our [AI agent observability guide](/learn/ai-agent-observability) covers what to track.

### Can I use AgentOps with OpenLegion?

Not for agents running on OpenLegion Platform: AgentOps instruments Python code in your process, and Platform agents run on OpenLegion's servers. The Platform records runs, actions, receipts, events and costs itself. You can still use AgentOps or an alternative for agents and LLM calls you run in your own services.

## Related Pages

- [AI agent observability: what to track in production](/learn/ai-agent-observability)
- [LLM observability](/learn/llm-observability)
- [AI agent monitoring](/learn/ai-agent-monitoring)
- [AI agent debugging](/learn/ai-agent-debugging)
- [LangChain alternatives: frameworks and platforms](/comparison/langchain-vs-openlegion)
- [AI agent audit log](/learn/ai-agent-audit-log)
