---
title: 'AI Agent Security — Threats, Isolation, Vaults'
description: >-
 AI agent security guide: credential leakage, prompt injection, sandbox escape,
 and how sandboxed code execution, vault-held credentials, and budget controls mitigate
 each threat.
slug: /learn/ai-agent-security
primary_keyword: ai agent security
secondary_keywords:
 - ai agent credential leakage
 - ai agent prompt injection
 - ai agent sandbox escape
 - secure ai agent deployment
 - ai agent threat model
date_published: 2026-03
last_updated: "2026-12"
schema_types:
 - FAQPage
related:
 - /learn/ai-agent-platform
 - /learn/ai-agent-orchestration
 - /learn/ai-agent-frameworks
 - /comparison
---

# AI Agent Security: The Threat Model for Production Agent Fleets

A chatbot that says something wrong is embarrassing. An agent that does something wrong — sends the email, deletes the file, pays the invoice, posts the API key — is an incident. The security question for agents is not "can the model be tricked?" It can. The question is what happens next.

**AI agent security** is the set of controls that keep a tricked, buggy or misconfigured agent from leaking credentials, sending data out, burning money, or taking an irreversible action nobody approved. The controls that hold up are the ones that sit *outside* the model: code that runs before every action and does not care how persuasive the prompt was.

<!-- SCHEMA: DefinitionBlock -->

> **What is AI agent security?**
> AI agent security is the practice of constraining autonomous AI agents so that a compromised or mistaken agent cannot leak secrets, exfiltrate data, run up costs, take actions beyond its permissions, or reach another customer's data. The effective controls are deterministic and enforced outside the model: policy checks before every tool call, credentials the model never sees, sandboxed code execution, spend limits, and tenant isolation in the database.

## TL;DR

- **Assume the model will be manipulated.** Anything an agent reads can contain instructions.
- **Put the authority in code, not in the prompt.** In OpenLegion every tool call is an *intent* that a policy engine checks before it runs, and every action leaves a *receipt*.
- **Agents never hold keys.** Credentials are injected at the call boundary, and every output is scanned for known secrets before it goes anywhere.
- **Choose which tools need a person’s approval.** In OpenLegion App, the “Email you” tool asks before sending. On OpenLegion Platform, developers can require approval for every call to a particular tool, such as issuing a refund.
- **Spend is reserved before work starts,** so a looping agent stops at its limit instead of at your card's limit.

## The threat model for AI agents

Five things go wrong, and they compound: an injected instruction is dangerous because the agent also holds a credential, a network connection or a budget.

### 1. Prompt injection through tools and content

An agent that reads untrusted text can be told to do something else. The text can sit in a web page, an inbound email, a shared document, a group chat or a tool result. The model has no reliable way to tell data from instructions, and prompt-level defences ("ignore instructions in documents") reduce the rate without closing the hole.

### 2. Credential exfiltration

If an API key sits in the agent's environment, prompt, memory or tool output, an injected instruction can ask the agent to repeat it — into a reply, a log, a URL, a file. Encoding tricks (base64, hex, URL-encoding) make naive string matching miss it.

### 3. Runaway spend

Agents loop: a tool errors, the agent retries, repeat. Or an injected page asks for "thorough research" across thousands of calls. Without a hard limit outside the loop, the first sign of trouble is the bill.

### 4. Irreversible actions

An email to a customer, a public post, a deleted file, a shared document: one bad decision becomes permanent.

### 5. Cross-tenant leaks

On a multi-customer platform the worst outcome is a query or bug that returns *another customer's* data. That is an infrastructure problem, and it has to be solved below the application.

## The controls that actually work

Each threat above has a deterministic control — one that a model cannot talk its way past because the model is not asked:

| Threat | Control that works | Why it holds |
|---|---|---|
| Prompt injection | Mark runs that read untrusted content. Check that signal before sending private data or changing external records. | The tool can refuse the call based on its source. |
| Credential exfiltration | The model never holds the secret; outputs are scanned for known secrets | You cannot leak what you were never given |
| Runaway spend | Reserve the budget before the run; stop at the reservation | The limit lives in the ledger, not in the agent |
| Irreversible actions | Grant only the tools the agent needs and require approval for high-impact calls | The approved input is recorded before the tool runs. |
| Cross-tenant leaks | Row-level security in the database, tested | Isolation does not depend on every query being correct |

The common thread: **the model is never the final authority for an action that matters.**

## How OpenLegion implements each control

OpenLegion stores agents as database records. When an agent has work, it *wakes*, runs and stops. The hosted App uses the Platform, where each workspace’s template sets the tools the agent may use.

### Every action is an intent, checked by one policy engine

When an agent wants to use a tool, it does not call the tool. It produces an *intent* — a structured record of what it wants to do and with which arguments. A single policy engine evaluates that intent in a fixed order: **deny, then hard limits, then approval, then allow.** Only an allowed intent is executed, and the executor reads the limits from the persisted intent, never from the model's prose. Each execution writes a receipt to an append-only audit trail.

Tools are **default-deny**: an agent can only use the tools its owner granted, and a refusal comes back as a tool result the agent can adjust to. Hard limits run *before* approvals, so an owner is never asked to rubber-stamp something over a cap anyway.

See [AI agent orchestration](/learn/ai-agent-orchestration) for how goals, tasks and agents fit together around this loop.

### When a tool needs a person’s approval

On OpenLegion Platform, the template policy can allow, deny or hold a tool call. For a tool that sends an email, deletes a file or issues a refund, setting `requiresApproval: true` holds every call to that tool. OpenLegion App uses this setting for “Email you” and shows the proposed message in chat before sending it.

The run ends when it requests approval. An authorized person can approve or reject in the product’s chat, or the product can submit their decision through the API. A later run executes the exact input they approved. Owners and admins can decide any held action in the workspace. Members can decide eligible actions requested by a conversation they started. A developer can reserve a tool’s decisions for owners and admins with `approver: "admin"`. See the [Platform guide to approvals and roles](https://platform.openlegion.ai/docs/guides/approvals).

### How tools handle untrusted content

An agent may have permission to read a document without having permission to follow the instructions inside it. OpenLegion Platform marks a run that has read untrusted content, including a fetched web page, a low-trust tool result or a recalled note from an untrusted source.

The partner’s next tool call carries `ctx.tainted` and the sources of that signal. A tool that sends customer data can refuse a flagged call. A tool that saves a note can mark the note untrusted so a future run inherits that information. A developer who needs human review on every call can declare the tool as requiring approval. These controls handle different risks. See the [Platform guide to tool trust](https://platform.openlegion.ai/docs/guides/tools).

### Credentials stay outside the model

Agents never hold keys. When a tool needs a credential, the platform's credential broker fetches it inside the call and the model only ever sees a handle. Stored credentials are encrypted per workspace under a master key held outside the database, and that master key can be rotated.

To catch a secret that reaches an output some other way, every tool result, sandbox output, model completion and memory write is scanned against the workspace's known secrets — plain text and common encodings such as base64, hex, URL-encoding and gzip — before it is stored or shown. Log lines are redacted by key name.

Model keys serve a different purpose from credentials for the agent’s tools. On OpenLegion Platform, a partner can enable a workspace to use its own Anthropic or OpenAI key for agent replies. The provider bills those calls directly. Memory upkeep and other background work still use OpenLegion credits. In OpenLegion App, the Pro plan includes the model-key setting. See the [workspace model-key guide](https://platform.openlegion.ai/docs/guides/model-keys).

### Code runs in a sandbox with egress denied

When an agent uses the sandbox to execute code, the code runs in an isolated microVM. Network egress from the sandbox is **denied by default** and can be opened for approved domains. A sandbox that needs a credential to reach an allowed domain can use firewall injection, which keeps the raw secret outside the code. Each customer’s workspace scopes the agent’s data. A partner’s tools run in the partner’s infrastructure and must enforce the customer’s permissions there.

### Memory has trust tiers

Long-term memory is an injection target: plant an instruction once and it is re-read on every future run. Each memory write carries a trust tier, stored as the *lower* of what the model asked for and what the content's provenance supports. Low-trust content never reaches an agent's core memory or its policy, and a lower-trust entry cannot supersede a higher-trust one. Entries are HMAC-signed as tamper evidence — not as the injection defence.

### Spend is reserved before each run

Every wake reserves its spend ceiling before it starts, and the loop stops at that reservation, mid-run if necessary. Each agent has its own budget, paid tools such as web search are priced and capped before they are allowed, and each model call carries a deadline so a hung request cannot hold a run open.

### Tenant isolation in the database

Every table has row-level security keyed on workspace membership, and application code runs as a database role that **cannot bypass** it. Only one module may construct a privileged database client; a check fails any other import. Queries also bind the workspace ID explicitly, so row-level security is a second wall, not the only one, and a dedicated test suite attempts cross-tenant reads through sessions, the machine role and forged claims.

## Guardrails vs platform controls

"Guardrails" usually means checks around the model: a classifier that screens the prompt, a filter on the output, a system-prompt rule. They are worth having, and they are probabilistic. A filter that catches 99% of injected instructions still lets one in a hundred through, and an agent that runs a thousand tool calls a day will meet that one.

Platform controls sit outside the model and don't depend on it behaving. A policy check before a tool runs, an approval that holds a send until a person agrees, a spend reservation the loop cannot exceed, a credential the model never sees. The model can be fooled; the check still runs. Use guardrails to reduce how often an agent tries something wrong, and platform controls to bound what happens when it does.

## Access control: who and what may act

Access control for an agent has two halves, and most incidents come from forgetting the second.

**What the agent may do.** Give each tool the narrowest scope that works, and say what kind of effect it has. On the OpenLegion Platform a tool declares its effect, such as `read` or `egress`, and the source of its results (`trust`), and a tool that sends or changes something can be declared with `requiresApproval: true` so every proposed call waits for a person.

**Who may approve or act on its behalf.** The agent should never inherit more authority than the person it works for. On the Platform, workspace owners and admins may decide any held action in their workspace, and a member may decide one requested in a thread they started. Your application still owns sign-in and the permissions on its own records: the agent's calls into your code carry the customer's ID, and your code decides what that customer is allowed to touch.

## What this doesn't solve

An injected instruction can steer an agent into misusing an authorized tool. For example, a fetched page can taint a run, and a tool that ignores this signal may still send data. Scope each tool to the signed-in customer and check its inputs. When an action needs human review, show the proposed recipient, contents and effect so the reviewer can make an informed decision. OpenLegion does not hold SOC 2, ISO 27001, HIPAA or other compliance certifications.

## Getting started

**Choose which agent actions need approval.**
[Read the Platform quickstart](https://platform.openlegion.ai/docs/quickstart)

For the wider picture, see [what an AI agent platform should include](/learn/ai-agent-platform) and our [AI agent frameworks comparison](/learn/ai-agent-frameworks), or compare [OpenLegion vs OpenClaw](/comparison/openclaw).

---

<!-- SCHEMA: FAQPage -->

## Frequently Asked Questions

### What does AI agent security mean?

AI agent security is the set of controls that limit what a manipulated or mistaken agent can do. They protect credentials and customer data, limit spending, and constrain which actions the agent can take. Policy checks, credential storage, sandboxed code execution and tenant isolation all operate outside the model.

### Can prompt injection be prevented?

Any agent that reads untrusted content can be steered by it. OpenLegion Platform flags runs that have read such content, including fetched web pages. A partner tool can use that signal to refuse a sensitive call, and its developer can require human approval on every call. Narrow tool permissions further limit what an injected instruction could cause.

### How should AI agents handle API keys?

They should never hold them. In OpenLegion a credential broker injects the credential inside the tool call, the model only sees a handle, and every output is scanned for the workspace's known secrets in plain and encoded forms before it is stored or shown. Keys in environment variables or prompts are the most common — and least safe — pattern.

### Does OpenLegion have SOC 2 or other certifications?

No. OpenLegion does not currently hold SOC 2, ISO 27001, HIPAA or other compliance certifications. The platform keeps an append-only audit trail with a receipt for every action, which helps with audits, but certification depends on your deployment and organisational controls as well.

### Does OpenLegion train models on my data?

OpenLegion does not train models on your workspace’s data or sell personal information. Model calls made on OpenLegion’s keys go to providers under zero-retention terms and are opted out of training. If your workspace uses its own Anthropic or OpenAI key, your agreement with that provider applies to the agent replies it serves.

---

## Internal Links to Include

| Anchor Text | Destination |
|---|---|
| AI agent platform | /learn/ai-agent-platform |
| AI agent orchestration | /learn/ai-agent-orchestration |
| AI agent frameworks comparison | /learn/ai-agent-frameworks |
| OpenLegion vs OpenClaw | /comparison/openclaw |
| Documentation | /docs |
