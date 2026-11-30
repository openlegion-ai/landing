---
title: AI Agent Platform — Deploy Secure Agents
description: >-
  Compare managed and self-hosted AI agents. Learn how OpenLegion scopes customer workspaces, sandboxes code, handles credentials and enforces spending limits.
slug: /learn/ai-agent-platform
primary_keyword: ai agent platform
secondary_keywords:
 - managed ai agent platform
 - self-hosted agent deployment
 - ai agent cost control
 - ai agent credential security
 - production ai agent infrastructure
date_published: 2026-03
last_updated: 2026-12
schema_types:
 - FAQPage
related:
 - /learn/ai-agent-orchestration
 - /learn/ai-agent-security
 - /learn/ai-agent-frameworks
 - /comparison
---

# The AI Agent Platform Built for Production

Most teams start with a framework. They string together LangGraph nodes or CrewAI crews, get a demo working, and then hit a wall: who manages the containers? Where do the API keys go? What stops a rogue agent from burning $500 in tokens overnight?

OpenLegion hosts the runtime for your agents. Your application identifies the customer, the Platform scopes work to that customer’s workspace, and a tool policy determines which actions can run. Code execution uses a temporary sandbox.

<!-- SCHEMA: DefinitionBlock -->

> **What is an AI agent platform?**
> An AI agent platform is managed infrastructure for deploying, orchestrating, and governing autonomous AI agents in production. Unlike raw frameworks, a platform handles isolation, credential management, cost controls, and observability so teams ship agents without building DevOps from scratch.

## TL;DR

- **Platform, not framework** — OpenLegion manages runs, credentials, budgets, and approvals. You manage agent logic.
- **Vault-held credentials** — Credentials are injected outside the model, which only ever holds a handle. Agents never see raw keys.
- **Tool boundaries.** Code runs in a temporary sandbox. Web search and page fetches run on OpenLegion servers outside it.
- **Workspace budgets.** Partners can set daily and monthly spending caps for each customer.
- **App modes.** An invited App workspace with an active plan can run tasks in Fast or Thorough mode.
- **App staffing.** You start with one Assistant and add each specialist yourself.
- **Tool access.** The workspace template determines which tools an agent may call.
- **Persistent agent memory** — Agents remember across sessions with vector search, workspace files, and error learnings. Context managed automatically.

## Managed vs Self-Hosted: When Each Makes Sense

The distinction between AI agent frameworks and AI agent platforms matters most at deploy time. A framework gives you building blocks — agent definitions, tool integrations, conversation patterns. A platform gives you the production layer: where agents run, how they access credentials, what stops them from going off the rails.

**Self-hosted frameworks** (LangGraph, CrewAI, AutoGen) give you maximum control. You own the infrastructure. You configure the containers. You build the credential pipeline. This works when your team has dedicated DevOps capacity and existing infrastructure that agents need to integrate with deeply.

**Managed AI agent platforms** handle the operational layer so your team focuses on agent logic. The archived V1 engine is available under the PolyForm Perimeter License 1.0.1. OpenLegion runs the current App and Platform as hosted services.

The question isn't which is "better." It's whether your team should spend engineering hours on agent security infrastructure or on the agents themselves.

### When self-hosted makes sense

- You have strict data residency requirements that preclude any managed service
- Your agents need deep integration with existing on-prem infrastructure
- Your team already operates Kubernetes clusters and has mature DevOps practices
- You need to customize the runtime environment at a level managed platforms don't expose

### When a managed AI agent platform makes sense

- You need agents in production within days, not months
- Your team is 1–5 engineers and can't dedicate headcount to infrastructure
- You need [AI agent security](/learn/ai-agent-security) guarantees without building them yourself
- You want cost controls and request tracing without instrumenting everything manually

## The Model Preset System — Why It Matters

Most managed AI platforms make model choice your problem: pick a provider, wire up a key, rotate it, re-tune when it moves. This creates two problems: cost opacity and provider lock-in.

The hosted App offers Fast and Thorough modes. A run reserves credits before starting and releases unused credits when it finishes.

This matters for three reasons:

**Cost transparency.** In the App, Settings shows credits used today and this month. Platform partners can inspect the credits used, reserved and remaining for each customer workspace.

**Model flexibility.** On the App’s Pro plan, you can use your own Anthropic or OpenAI model key.

**No lock-in.** If you leave OpenLegion, you can export the workspace — agents, tasks, receipts and deliverables — and erase what stays behind. There's no proprietary model layer to migrate away from.

## Who It's For

### Solo developers building agent products

With the Platform, your server maps each signed-in customer to a workspace. You expose a business function as a tool and use the signed customer context to verify whose data it may access.

### Startup teams shipping fast

OpenLegion shares Platform pricing with prospective partners. [Read the Platform quickstart](https://platform.openlegion.ai/docs/quickstart).

### Enterprise security teams

Workspace isolation, brokered credentials and action receipts let you check who requested a tool call and which workspace it affected. See the [AI agent security guide](/learn/ai-agent-security) for the documented controls and limits.

## Production Readiness: What OpenLegion Handles vs DIY

| Capability | DIY (Framework Only) | OpenLegion |
|---|---|---|
| **Agent runtime** | You configure Docker, manage images, handle networking | On-demand runs. A temporary sandbox handles code execution. |
| **Credential management** | Environment variables or custom vault integration | Vault-held credentials injected outside the model — agents never see raw keys |
| **Cost controls** | Manual tracking, no hard limits | Workspace credit accounting with daily and monthly caps |
| **Orchestration** | Code your own routing logic or use LLM-based routing | Before an action runs, the Platform records its input and checks it against the template policy. Completed actions include a receipt. |
| **Observability** | Integrate LangSmith, Datadog, or custom logging | Built-in dashboard with live streaming, cost charts, request traces |
| **Multi-channel deployment** | Build integrations per channel | Web chat in the App |
| **Browser automation** | Configure Playwright/Puppeteer, manage Chrome instances | Interactive browser tools require a supported deployment and permission for the site. |
| **Tool extensibility** | Build custom integrations or use LangChain tools | The workspace template determines which tools the agent can use. |
| **Agent memory** | Build custom RAG or state management | Persistent vector memory per agent with auto context management |
| **Model selection** | Select and configure your provider and model | The App offers Fast and Thorough modes. |

The summary: if you're evaluating [AI agent frameworks](/learn/ai-agent-frameworks) and find yourself building more infrastructure than agent logic, you're solving a platform problem with framework tools. OpenLegion handles the platform layer so you can focus on what your agents actually do.

## Built-In Tool Extensibility

The workspace template determines which tools the agent can use. Expose a function as a tool. The signed request tells your handler which customer it serves.

Before an action runs, the Platform records its input and checks it against the template policy. Completed actions include a receipt.

## Persistent Agent Memory

Agents in OpenLegion maintain memory across sessions using vector search, workspace files, and error learnings. When an agent encounters a problem and solves it, the solution is stored and recalled in future sessions — reducing repeated failures and improving execution quality over time.

Memory is scoped per agent and isolated from every other agent and every other workspace. Auto context management keeps token usage efficient by surfacing only relevant memories for the current task, rather than loading entire conversation histories.

## Architecture: One Policy Engine in Front of Every Action

A tool call crosses several boundaries between incoming content, generated code, credentials and workspace permissions.

**Untrusted external input.** After a run reads untrusted content, the Platform flags subsequent tool calls with ctx.tainted. Your tool can use that signal to restrict what it does.

**The agent's run (untrusted).** OpenLegion runs code in a temporary sandbox. Web search and page fetches run on OpenLegion servers outside that sandbox.

**The policy engine (trusted).** Before an action runs, the Platform records its input and checks it against the template policy. Completed actions include a receipt. Secrets are encrypted at rest, brokered and injected outside the model, which only holds a handle. A leak scan checks tool output on the way back.

Tools and template policies determine which actions need approval. An authorized user reviews the held action in the workspace.

**Internal-only control plane.** The most-restricted tier: administrative operations such as creating agents, granting tool permissions and changing plans, reached through one admin API that is scoped to a single workspace.

This architecture means [AI agent orchestration](/learn/ai-agent-orchestration) and security aren't separate concerns — they're the same system.

## Getting Started

```text
1. Open the workspace using the email address on your App invitation.
2. With an active App plan, send your first task to the Assistant.
3. Review its result. If you need a specialist, add an agent and give it a role.
```

Access to [OpenLegion App](/app) is by invitation. OpenLegion shares [Platform](/pricing) pricing with prospective partners.

## CTA

**Ready to deploy secure agents?**
[Read the Platform quickstart](https://platform.openlegion.ai/docs/quickstart) | [V1 engine documentation (archived)](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## Frequently Asked Questions

### What is an AI agent platform?

An AI agent platform is managed infrastructure that handles the operational concerns of running autonomous AI agents: container isolation, credential management, cost controls, orchestration, and observability. It sits above frameworks like LangGraph or CrewAI and provides the production layer that frameworks leave to you.

### What is the best AI agent platform for production?

The best AI agent platform for production depends on your security and operational requirements. Keep credentials outside the model, require approval for selected tools and set a spending cap for each customer. For teams deeply invested in the Microsoft ecosystem, Azure AI Agent Service is worth evaluating. For maximum flexibility with more DIY effort, self-hosting LangGraph with LangSmith gives strong observability.

### What is an enterprise AI agent platform?

An enterprise AI agent platform adds governance, compliance, and security controls on top of basic agent orchestration. Key requirements include: credential isolation (agents should never see raw API keys), workflow traceability, budget enforcement to prevent runaway costs, role-based access control, and deployment options that support data residency requirements. OpenLegion's architecture is designed for environments that require these controls.

### Can I host AI agents with my own API keys?

Yes. The App’s Pro plan supports your own Anthropic or OpenAI model key. The provider bills its model calls to your account. Tasks still need available App credits for the reservation and other work.

### Managed vs self-hosted AI agents: what's the difference?

Managed AI agent platforms handle provisioning, credential vaulting, cost controls, and observability for you. Self-hosted means you deploy a framework (LangGraph, CrewAI, AutoGen) on your own infrastructure and build these operational layers yourself. Managed is faster to production and requires less DevOps investment. Self-hosted gives maximum infrastructure control. The archived V1 engine is available under the PolyForm Perimeter License 1.0.1. OpenLegion runs the current App and Platform as hosted services.

### How does OpenLegion compare to other AI agent platforms?

When evaluating an [AI agent framework](/learn/ai-agent-frameworks), compare the boundary for each activity. OpenLegion hosts one workspace per customer, runs code in a sandbox, brokers credentials and applies spending limits to the workspace. See the [frameworks comparison](/learn/ai-agent-frameworks) for other options.

### What license does OpenLegion use?

The archived V1 engine is available on [GitHub](https://github.com/openlegion-ai/openlegion) under the PolyForm Perimeter License 1.0.1. OpenLegion runs the current App and Platform as hosted services.

### How quickly can I deploy my first agent?

An invitation opens [OpenLegion App](/app) with one Assistant. With an active App plan, you can send your first task in chat and open its result there. You add any specialist agents you need.

---

## Internal Links to Include

| Anchor Text | Destination |
|---|---|
| AI agent platform | /learn/ai-agent-platform |
| AI agent orchestration | /learn/ai-agent-orchestration |
| AI agent frameworks comparison | /learn/ai-agent-frameworks |
| AI agent security | /learn/ai-agent-security |
| OpenClaw alternative | /openclaw-alternative |
| OpenLegion vs OpenClaw | /comparison/openclaw |
| Documentation | /docs |
| GitHub | https://github.com/openlegion-ai/openlegion |
