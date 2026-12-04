---
title: "How to Deploy AI Agents to Production: A 9-Step Guide"
description: "How to deploy AI agents: environments, secrets, per-customer isolation, approvals, budgets, versioned rollouts, monitoring and a kill switch, in order."
slug: /learn/ai-agent-deployment
primary_keyword: how to deploy ai agents
secondary_keywords:
  - ai agent deployment
  - deploy ai agents
  - deploying ai agents in production
  - ai agent deployment checklist
  - agent rollout and rollback
  - agent kill switch
last_updated: "2026-12-04"
schema_types: ["FAQPage"]
related:
  - /learn/add-ai-agents-to-your-app
  - /learn/ai-agent-versioning
  - /learn/ai-agent-multi-tenancy
  - /learn/human-in-the-loop-ai-agents
  - /learn/ai-agent-observability
  - /learn/credential-management-ai-agents
---

# How to Deploy AI Agents to Production, Step by Step

How to deploy AI agents comes down to nine decisions, made in order: separate test from production, keep secrets on the server, isolate each customer, hold risky actions for approval, cap what each run and customer can spend, version the agent and roll it out gradually, watch what it does, survive interruptions, and keep a kill switch. This guide covers each step for any stack, then shows where OpenLegion Platform handles it.

<!-- SCHEMA: DefinitionBlock -->

> **What is AI agent deployment?**
> AI agent deployment is moving an agent from a prototype to a service real users depend on: a place for it to run, credentials it can use but not leak, limits on what it can do and spend, a way to ship changes and undo them, and a record of every action it took. Unlike a web service, a deployed agent makes decisions you didn't code, so the controls around it matter more than the hosting.

## Where Agents Run: Your Servers, a Managed Runtime or a Hosted Harness

Pick where the agent loop runs before anything else, because it decides how many of the nine steps you build yourself.

| Option | What it gives you | What you still build | Choose it when |
|---|---|---|---|
| **Your own servers** (containers, a queue, a durable workflow engine) | Full control of code, data location and models | All nine steps | You have a platform team and strict hosting rules |
| **[Amazon Bedrock AgentCore Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html)** | Any framework and model; each user session in its own microVM; sessions up to 8 hours (14 days on Instances); immutable versions and named endpoints | Approvals, per-customer budgets, your product's customer model | You are on AWS and bring your own framework |
| **[Google Agent Runtime](https://docs.cloud.google.com/agent-builder/agent-engine/overview)** (Gemini Enterprise Agent Platform) | Managed deployment and scaling for ADK, LangChain, LangGraph, LlamaIndex, A2A and AG2 agents, with built-in observability | Approvals, per-customer budgets, your customer model | You are on Google Cloud |
| **[LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment)** | Durable execution, streaming and scaling for LangGraph agents; cloud, hybrid or self-hosted | Approvals inbox, per-customer budgets | Your agent is already a LangGraph graph |
| **OpenLegion Platform** | Hosted runtime: a workspace per customer, signed calls to your tools, approvals, budgets and caps, events | Your tools, your sign-in, your UI | You are adding an agent to a SaaS product with many customers |

Each managed option above was checked against its official docs on 2026-12-04. If you already run on AWS or Google Cloud and your agent serves your own staff, their runtimes are the natural choice. For the build-or-buy question in depth, see [managed agents](/learn/managed-agents).

## How to Deploy AI Agents in 9 Steps

### Step 1: Separate test and production

Run the agent in at least two environments with separate keys, data and model budgets. Test should use real models, because a mock won't show you what the model does with your tools. Never point a test deployment at production customer data.

**On OpenLegion Platform:** test and live are two separate modes in one organization, each with its own keys (`olp_test_…`, `olp_live_…`), templates, connectors, webhook endpoints and credit pool. A test key never sees a live workspace. Test mode runs real models on a free monthly allowance and holds up to 100 workspaces. Live access is reviewed: an owner or admin requests it once five test-mode checks pass, including a promoted template with a default spending limit ([Usage and launch](https://docs.openlegion.ai/platform/usage-and-launch)).

### Step 2: Keep secrets on the server and scope every key

Model keys and service credentials stay on your server, never in a browser, a prompt or a log. Give each caller its own key with only the permissions it needs, and plan rotation before you need it. Environment variables are fine for your server's own key; credentials the agent uses on a customer's behalf belong in a vault the model can't read ([credential management for AI agents](/learn/credential-management-ai-agents)).

**On OpenLegion Platform:** the API sends no CORS headers and the SDK refuses an organization key in a browser page. Keys carry scopes: the key `npx openlegion init` writes can't raise a spending cap, and a deploy-pipeline key can't read workspaces or messages. Rotation lets the old key keep working for a period you choose, and a live key is shown once. A template version that contains anything shaped like a secret is refused. Agents use stored credentials by handle, sealed to the hosts or origins they may be sent to ([Keys, your team and going live](https://platform.openlegion.ai/docs/guides/keys-and-team), [API reference](https://platform.openlegion.ai/docs/api)).

### Step 3: Isolate each customer

If the agent serves more than one customer, every conversation, memory, connected account, file and limit needs an owner, and every tool call needs to know which customer it is for. Take that customer from your authenticated session, not from the model's arguments ([AI agent multi-tenancy](/learn/ai-agent-multi-tenancy)).

**On OpenLegion Platform:** each customer gets a workspace, created once with your customer ID as `external_ref`. Nothing in one workspace is visible from another. When the agent calls one of your functions, the request is signed and carries `ctx.external_ref` and the person in `ctx.subject` ([How the Platform runs an agent](https://docs.openlegion.ai/platform/how-it-works)).

### Step 4: Hold risky actions for approval

Decide which tool calls change things outside the conversation (sending email, refunds, deletes, posts) and hold those for a person. The approval must bind to the exact input that was shown, and it must survive the person taking an hour to answer ([human-in-the-loop AI agents](/learn/human-in-the-loop-ai-agents)).

**On OpenLegion Platform:** a tool declares its `effect` (`read`, `draft`, `write` or `egress`) and `requiresApproval`. The held action is saved with its input, the run ends, and a later run executes exactly the approved input. Workspace owners and admins can decide any held action; a member decides those from their own threads. A run that read untrusted content is marked tainted, and your tools see `ctx.tainted` so a sending tool can refuse ([Identity and tools](https://docs.openlegion.ai/platform/identity-and-tools)).

### Step 5: Cap spend per run, per agent and per customer

An agent loop can call a model dozens of times for one task. Set a budget for one run, a daily limit for one agent, and a monthly cap for one customer that matches what they pay you. Enforce the caps before a run starts, not on next month's invoice ([AI agent cost](/learn/ai-agent-cost)).

**On OpenLegion Platform:** a template sets `budget.run_credits`, which a run reserves before it starts and gives back unused. `budget.agent_daily_run_cap` and `budget.agent_daily_credit_cap` limit one agent over 24 hours. Each workspace has a period cap and an optional daily cap, hard or soft. A refused run says which limit it hit (`cap_reached`, `credits_exhausted`, `run_budget_exhausted`) ([Credits, budgets and limits](https://platform.openlegion.ai/docs/guides/money)).

### Step 6: Version the agent and roll out gradually

Treat the prompt, tool declarations, model choice and limits as one versioned unit. Ship a new version to a few customers first, watch it, then move everyone; roll back by pointing back at the previous version. Runs already in progress should finish on the version they started with ([prompt versioning for agents](/learn/ai-agent-versioning)).

**On OpenLegion Platform:** each template push creates an immutable version. Promoting a version moves every workspace that tracks the template on its next run; rolling back is promoting an older version. A workspace can be pinned to one version (`support@3`), so you can run a canary: pin a few workspaces to the new version, watch them, then promote. `npx openlegion deploy` can run from CI after each deploy to test the connector, pin your tools and push and promote the template ([CLI reference](https://platform.openlegion.ai/docs/cli)).

### Step 7: Wire events, receipts and alerts

You need to know what the agent did after the browser tab closed: runs that failed, approvals waiting, a customer near their cap, a connected account that needs signing in again. Record every action with its input, the policy decision and the outcome, so support can answer "why did the agent do that?" ([AI agent observability](/learn/ai-agent-observability)).

**On OpenLegion Platform:** signed webhooks include `run.completed`, `run.failed`, `action.requires_approval`, `workspace.cap_reached`, `usage.threshold_reached`, `org.credits.low`, `connection.needs_reauth` and `schedule.missed`. `GET /events` reconciles after downtime. Every action is saved before it runs with its policy decision and, once done, a receipt; runs report their `cost_micro` and the model they ended on ([Events and recovery](https://docs.openlegion.ai/platform/events-and-recovery)).

### Step 8: Plan for interruptions

Agent runs take minutes, and deployments, restarts and network failures happen mid-run. Keep state outside the process, make every external write idempotent, and let a client reattach to a run that is still going.

**On OpenLegion Platform:** the hosted engine keeps agent state in Postgres, so a waiting approval or an idle agent survives deployments. Closing the chat doesn't stop a run, and the kit can reattach to it. Every `POST` takes an `Idempotency-Key`, and your tools get `ctx.action` to use as an idempotency key for the external operation ([How it works](https://platform.openlegion.ai/docs/how-it-works), [Identity and tools](https://docs.openlegion.ai/platform/identity-and-tools)).

### Step 9: Keep a kill switch and a runbook

Know how to stop one run, one agent, one customer and everything, and write down who does it and when. Test the switch before launch.

**On OpenLegion Platform:** `POST /runs/{id}/cancel` stops a run, `POST /agents/{id}/pause` stops an agent (queued work is kept for the resume), `POST /schedules/{id}/pause` stops a schedule, and `POST /workspaces/{id}/suspend` is the documented kill switch for a customer: a started run stops at its next step and schedules stop firing. OpenLegion can also pause an agent itself on its spend, failure or taint guards ([API reference](https://platform.openlegion.ai/docs/api)).

## AI Agent Deployment Checklist

| Check before launch | Done when |
|---|---|
| Environments | Test and production have separate keys, data and budgets |
| Secrets | No key in the browser, prompt, template or logs; each caller has its own scoped key |
| Customer isolation | Every tool call is scoped to the signed-in customer, and a test proves one customer can't read another's data |
| Approvals | Every tool that sends, pays, deletes or posts waits for a person |
| Budgets | Per-run, per-agent and per-customer limits are set, and a refused run shows the customer a clear message |
| Versions | The live version can be named, and rolling back has been rehearsed |
| Monitoring | Failures, waiting approvals and cap events reach a person |
| Recovery | External writes are idempotent; a restart mid-run loses nothing |
| Kill switch | Someone has stopped a test agent and a test customer, on purpose |

## OpenLegion's Take

The hosting is the easy part of deploying an agent. Containers, serverless and managed runtimes all run a loop well. What breaks in production is everything around the loop: a tool that trusts the model about which customer it's serving, an approval stored in memory that a deploy wipes out, a budget that exists only in a dashboard, a prompt change that reaches every customer at once.

That is the part OpenLegion Platform hosts: workspaces per customer, signed tool calls, saved approvals, budgets enforced before a run starts, immutable template versions with promote and rollback, and events for everything. You still write your tools, your sign-in and your UI, and you run your own app. The kit and CLI are TypeScript and the quickstart targets Next.js, so a Python team serving its own staff will usually do better with a framework on AgentCore, Agent Runtime or its own servers.

For the earlier step of designing the agent and its tools, see [how to add AI agents to your app](/learn/add-ai-agents-to-your-app).

## CTA

**Run a test workspace, then follow the go-live checks.**
[Read the Platform quickstart](https://platform.openlegion.ai/docs/quickstart) | [Usage and launch](https://docs.openlegion.ai/platform/usage-and-launch) | [How to add AI agents to your app](/learn/add-ai-agents-to-your-app)

---

<!-- SCHEMA: FAQPage -->

## Frequently Asked Questions

### How do I deploy an AI agent to production?

Separate test and production, keep secrets on the server, scope every tool call to the signed-in customer, hold risky actions for approval, set spending limits per run, agent and customer, version the agent and roll it out to a few customers first, wire alerts for failures and waiting approvals, make external writes idempotent, and test a kill switch before launch.

### Where should I host an AI agent?

On your own servers if you need full control; on Amazon Bedrock AgentCore Runtime or Google's Agent Runtime if you are on those clouds and bring your own framework; on LangSmith if your agent is a LangGraph graph; or on a hosted harness such as OpenLegion Platform if you are adding an agent to a SaaS product with many customers and want the workspaces, approvals and budgets hosted.

### How do I roll back a bad agent change?

Keep every version immutable and make "live" a pointer you can move. Roll back by pointing it at the previous version, and let runs that already started finish. On OpenLegion Platform, rolling back is promoting an older template version; workspaces that track the template take it on their next run.

### How do I stop an AI agent from running up costs?

Reserve a budget for each run before it starts, cap each agent per day, and cap each customer per month at what their plan covers. Check the caps before the run, not afterwards. A dashboard alert is not a limit; the run has to be refused.

### Do I need Kubernetes to deploy AI agents?

No. Kubernetes is one way to run your own servers. Serverless functions with a durable queue, a managed agent runtime, or a hosted harness all work. Choose by who operates it and where your data must live, not by the agent framework.

### How do I monitor AI agents in production?

Record every action with its input, the policy decision and the result, and send events for failed runs, waiting approvals, cap hits and accounts that need reconnecting. Traces show what the model thought; action records show what it did, which is what your support team needs.

## Related Pages

- [How to add AI agents to your app: the 8-step design guide](/learn/add-ai-agents-to-your-app)
- [Prompt versioning for AI agents](/learn/ai-agent-versioning)
- [AI agent multi-tenancy](/learn/ai-agent-multi-tenancy)
- [Human-in-the-loop AI agents](/learn/human-in-the-loop-ai-agents)
- [AI agent observability](/learn/ai-agent-observability)
- [Credential management for AI agents](/learn/credential-management-ai-agents)
