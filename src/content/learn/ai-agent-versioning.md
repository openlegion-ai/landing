---
title: "Prompt Versioning for AI Agents: Pin, Promote, Roll Back"
description: "Prompt versioning for AI agents: version prompts, tools, models and templates together, pin model snapshots, gate promotion on evals, roll back."
slug: /learn/ai-agent-versioning
primary_keyword: prompt versioning
secondary_keywords:
  - ai agent versioning
  - agent versioning
  - prompt version control
  - prompt management
  - prompt registry
  - model pinning
  - llm versioning
last_updated: "2026-12-04"
schema_types: ["FAQPage"]
related:
  - /learn/ai-agent-deployment
  - /learn/ai-agent-evaluation
  - /learn/ai-agent-testing
  - /learn/llm-fine-tuning
  - /learn/ai-agent-tool-use
  - /learn/ai-agent-observability
---

# Prompt Versioning for AI Agents: Prompts, Tools and Models Together

Prompt versioning gives every change to a prompt an identifier, so you can test it, ship it to some users, and roll it back. For an agent, the prompt is only one of the things that change its behavior. Tool descriptions, the model and its version, API settings and limits matter as much. Version them as one unit, run evals before you promote a version, and make "live" a pointer you can move back.

<!-- SCHEMA: DefinitionBlock -->

> **What is prompt versioning?**
> Prompt versioning is keeping every published prompt as an immutable, numbered version with a record of what changed, and choosing which version each environment or customer uses by a label or pointer rather than by editing text in place. Agent versioning extends the same idea to the tools, model, settings and limits that ship with the prompt.

## Why Prompt Versioning Alone Is Not Enough for Agents

A chatbot's behavior mostly comes from its prompt and its model. An agent's also comes from what it can do. If you version only the prompt, these changes still reach production unrecorded:

- **A tool description is edited.** The model reads tool names and descriptions on every step. Rewording "search orders" changes when the agent calls it.
- **A tool's input schema changes.** A new required field breaks calls the old prompt taught the model to make.
- **The model behind an alias moves.** The same prompt on a newer snapshot can behave very differently.
- **The provider's API changes.** Anthropic's API version `2026-10-21` removed the `temperature`, `top_p` and `top_k` parameters; a request that sends them now gets a 400 error on every model ([Claude API versions](https://platform.claude.com/docs/en/api/versioning), checked December 2026).
- **A budget or approval rule changes.** A lower run budget makes the agent stop mid-task; removing an approval lets it act alone.

## What to Put in One Agent Version

| Component | Example | What goes wrong if it changes unversioned |
|---|---|---|
| Instructions and examples | System prompt, few-shot examples | Tone, refusals and task boundaries drift |
| Tool declarations | Names, descriptions, input schemas, which agent gets which tool | Wrong tool chosen, malformed calls |
| Model and its version | A pinned snapshot ID, or a named preset | Quality, cost and latency change together |
| API version and settings | Provider API version, reasoning effort, max tokens | Requests start failing or behave differently |
| Retrieval and memory settings | Index, filters, number of results | Answers change with no prompt change |
| Limits and policy | Run budget, approvals, allowed sites | The agent stops early or acts without asking |
| Eval results | Suite version, pass rate, date | No evidence the version was ever tested |

Your tool code is versioned with your application, not with the prompt. Record which application release each agent version was tested against.

## Model Pinning: Snapshots, Aliases and Retirement Dates

Model pinning means calling a fixed model snapshot rather than a name that the provider can move. The classic evidence for why: researchers ran the same prompts against the March and June 2023 versions of GPT-4 and found its rate of directly executable generated code fell from 52% to 10% ([Chen, Zaharia and Zou, 2023](https://arxiv.org/abs/2307.09009)).

How the main providers handle it today (checked December 2026):

- **Anthropic.** "Every Claude model ID is a pinned snapshot, including the dateless IDs used from the 4.6 generation on." For older models, the alias was a pointer to a dated ID. Anthropic gives at least 60 days' notice before retiring a public model ([Claude models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)).
- **OpenAI.** Generally available models get at least 6 months' notice before shutdown; preview models can be retired much faster. The List models endpoint returns an optional `shutdown_date` you can monitor ([OpenAI deprecations](https://developers.openai.com/api/docs/deprecations)).
- **Cloud platforms set their own dates.** Amazon Bedrock and Google Cloud publish their own lifecycle schedules for the same models, so check the one you call.

A pin doesn't last forever. It buys you the time to test the next model on your schedule instead of the provider's. Put every pinned model's retirement date in your calendar, and treat a model upgrade as a new agent version that goes through the same evals.

## Prompt Version Control: Git, Prompt Registries and Platform Versions

There are three common places to keep versions. Pick one source of truth.

| Where | How versions work | Good for |
|---|---|---|
| **Git** | Prompts as files next to the code; a commit or tag is the version | Small teams where engineers make every change |
| **[Langfuse](https://langfuse.com/docs/prompt-management/features/prompt-version-control)** | Each save is a numbered version; labels such as `production` choose what the app fetches; roll back by moving the label | Non-engineers editing prompts without a deploy |
| **[MLflow Prompt Registry](https://mlflow.org/docs/latest/genai/prompt-registry/)** | Immutable versions with commit messages; aliases such as `production` move between versions; model settings can be stored with the prompt | Teams already on MLflow (Apache-2.0) |
| **[AgentCore Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html)** | Each update makes an immutable version of the whole runtime; named endpoints point at a version; the `DEFAULT` endpoint follows the latest | Agents deployed on AWS |
| **OpenLegion Platform** | Each template push is an immutable version of the whole agent; promotion moves customers; a workspace can pin a version | SaaS products with an agent per customer |

Each source was checked on 2026-12-04. A registry that stores only prompt text leaves the tools and model to Git; that is workable as long as each prompt version records the model and tool versions it was tested with.

## Evals Before Promotion: The Gate Between Versions

A new version should reach customers only after it beats, or at least matches, the current one on a fixed test set. For agents, check more than the final answer:

1. **Task success** on 50 to 200 real, anonymized cases, including past failures.
2. **Tool calls:** the right tools, valid arguments, no calls that should have waited for approval.
3. **Cost and latency** per task against the current version.
4. **Safety cases:** prompt injection in retrieved content, requests for another customer's data, attempts to skip an approval.

Run the old and new versions on the same cases, in an environment with real models, and promote only on a pass. OpenAI retired its hosted Evals API and dashboard on 2026-11-30 and names Promptfoo as a replacement ([OpenAI deprecations](https://developers.openai.com/api/docs/deprecations)); Promptfoo is open source under the MIT license (GitHub, checked 2026-12-04). For building the eval set itself, see [AI agent evaluation](/learn/ai-agent-evaluation) and [AI agent testing](/learn/ai-agent-testing).

## Rollout and Rollback for Agent Versions

- **Never edit a published version.** Publish a new one. Rollback then means moving a pointer, not rewriting text under pressure.
- **Canary first.** Move a few customers or a small share of traffic to the new version, compare task success, cost and complaints, then move everyone.
- **Let running work finish.** A run that started on version 4 should end on version 4.
- **Migrate state on purpose.** Agents keep memory, schedules and pending approvals. Decide what happens to each when a version adds, renames or removes an agent or tool.
- **Write down why.** Every version gets a one-line reason and the eval result. When a customer asks why the agent changed last Tuesday, that line is the answer.

For the deployment side (environments, keys and monitoring), see [how to deploy AI agents](/learn/ai-agent-deployment).

## How OpenLegion Platform Versions an Agent

On OpenLegion Platform the unit of versioning is the template: the agent's instructions, model preset, platform tools, which of your tools each agent gets, run budget, approval policy, schedules and what your customers may change ([Template spec](https://platform.openlegion.ai/docs/template-spec)).

- **Push creates an immutable version.** `npx openlegion templates push --dry-run` shows what a push would create and promote without changing anything.
- **Promote moves customers.** `npx openlegion templates promote <slug> <version>` moves every workspace that tracks the template to that version from its next run. Rolling back is promoting an older version; `templates versions <slug>` lists them. A `template.promoted` event is written.
- **Pin a workspace.** A workspace created or updated with `support@3` stays on version 3 while others follow promotions. That is how to canary a version on a few customers.
- **No accidental roll-forward.** While the promoted version is not the latest, the CLI treats it as a deliberate choice: `dev` and `templates push --promote` push without promoting unless you pass `--force-promote` ([CLI reference](https://platform.openlegion.ai/docs/cli)).
- **State is kept.** Agents are keyed across versions, so an updated agent keeps its threads, memory and history. A version that would drop an agent your customers' own agents still follow is refused (`409 template_agent_in_use`), and nothing moves.
- **The API is versioned too.** The first dated Platform API version is `2026-12-01`, sent as `OpenLegion-Version`; after a breaking change, old versions keep working for at least 12 months ([Changelog](https://platform.openlegion.ai/docs/changelog)).

What it doesn't do, so you can plan around it:

- **A preset is not a pinned snapshot.** Templates choose `background`, `fast`, `reasoning` or `frontier`, and the model behind a preset can change without a new template version. `GET /model_presets` names each preset's model now, and every run records the `model` it ended on ([API reference](https://platform.openlegion.ai/docs/api)).
- **No built-in evals.** Run your suite against test mode, which uses real models on a free monthly allowance, before you promote.
- **Your tool code ships with your app.** The template versions which of your tools each agent gets, with their trust, effect and approval settings. The tools' descriptions and input schemas are pinned on the connector, and the code behind them is your deployment. When a description or input changes, re-pin (`npx openlegion connectors pin`).
- **v0 refuses a promote that would move more than 500 workspaces at once.**

## OpenLegion's Take

Most teams version the prompt text and nothing else, then lose a week to a regression caused by a reworded tool description or a model alias that moved. The fix is a habit more than a tool: one version holds everything the model sees and every limit it runs under, every version has an eval result, and production points at a version instead of containing one.

A prompt registry is enough if your agent is one prompt and one model. When the agent has tools, budgets and approvals and serves many customers, version the whole agent. OpenLegion Platform does that with immutable template versions, promotion, pinning and rollback, and leaves evals and exact model snapshots to you. If you need to pin an exact model snapshot for an audit, call the provider directly or use a runtime that pins the model ID.

## CTA

**Push a template, promote it in test mode, and roll it back.**
[Read the Platform quickstart](https://platform.openlegion.ai/docs/quickstart) | [CLI reference](https://platform.openlegion.ai/docs/cli) | [How to deploy AI agents](/learn/ai-agent-deployment)

---

<!-- SCHEMA: FAQPage -->

## Frequently Asked Questions

### What is prompt versioning?

Prompt versioning keeps every published prompt as an immutable, numbered version with a note of what changed. Your application asks for a label such as `production`, and you choose which version that label points to. Rolling back means pointing the label at the previous version.

### What is the difference between prompt versioning and agent versioning?

Prompt versioning tracks the prompt text. Agent versioning tracks everything that changes an agent's behavior together: instructions, tool descriptions and schemas, the model and its version, API settings, retrieval settings, budgets and approval rules. For an agent with tools, a prompt version alone can't reproduce what ran.

### Should prompts live in Git or a prompt registry?

Git, if engineers make every change and you deploy often. A registry such as Langfuse or MLflow, if product or domain experts edit prompts and you want to change one without a deploy. Either way, keep one source of truth, and record the model and tool versions each prompt version was tested with.

### How do I pin a model version?

Call a fixed snapshot ID rather than an alias the provider can move, store it in versioned configuration, and watch its retirement date. On Anthropic's API, every current model ID is a pinned snapshot. OpenAI's List models endpoint can return a `shutdown_date`. Treat moving to a new model as a new agent version that goes through your evals.

### How do I roll back a prompt change in production?

If versions are immutable and production reads a label or pointer, move the pointer back to the last good version; runs already in progress finish on the version they started. On OpenLegion Platform, rolling back is promoting the older template version, and tracking workspaces take it on their next run.

### What evals should run before promoting a new agent version?

Task success on a fixed set of real cases, tool-call checks (right tool, valid arguments, approvals respected), cost and latency per task, and safety cases such as prompt injection and cross-customer requests. Compare the new version with the current one on the same cases and promote only if it holds up.

### Does semantic versioning work for prompts?

It can, if you agree what counts as breaking. A common rule: a major version changes an output format or tool contract that something else parses, a minor version adds behavior, a patch fixes wording. Many teams just number versions sequentially and write the reason down, which is enough when the eval result travels with the version.

## Related Pages

- [How to deploy AI agents to production](/learn/ai-agent-deployment)
- [AI agent evaluation](/learn/ai-agent-evaluation)
- [AI agent testing](/learn/ai-agent-testing)
- [Fine-tuning vs RAG for AI agents](/learn/llm-fine-tuning)
- [AI agent tool use](/learn/ai-agent-tool-use)
- [AI agent observability](/learn/ai-agent-observability)
