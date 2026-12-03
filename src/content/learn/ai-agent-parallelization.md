---
title: "Parallel AI Agents: Tool Calls, Fan-Out and Rate Limits"
description: "How to run AI agents in parallel: parallel tool calls in OpenAI, Claude and Gemini, fan-out and fan-in, rate limits, cost, and when to stay sequential."
slug: /learn/ai-agent-parallelization
primary_keyword: parallel agents
secondary_keywords:
  - parallel ai agents
  - parallel tool calling
  - parallel function calling
  - run multiple ai agents in parallel
  - fan out fan in
  - disable parallel tool calls
last_updated: "2026-12"
schema_types: ["FAQPage"]
related:
  - /learn/ai-agent-orchestration
  - /learn/multi-agent-systems
  - /learn/ai-agent-tool-use
  - /learn/ai-agent-rate-limiting
  - /learn/llm-cost-optimization
  - /learn/ai-agent-debugging
---

# Parallel AI Agents: Parallel Tool Calls, Fan-Out and When Not to Parallelize

Parallel agents are model calls or whole agent runs working at the same time on independent parts of one task, with their results merged at the end. There are two levels: one model asking for several tool calls in a single turn, and your code fanning out separate agents. This guide covers both as OpenAI, Anthropic and Google document them in December 2026, then rate limits, cost and the cases where sequential work is the better choice.

<!-- SCHEMA: DefinitionBlock -->

> **What are parallel agents?**
> Parallel agents split a task into branches that do not depend on each other, run them concurrently, and combine the results (fan-out, then fan-in). Each branch keeps its own context, so one branch's search results or logs do not crowd another's. The gain is wall-clock time; the cost is more tokens and more requests at once.

## Two Kinds of Parallelism

| | Parallel tool calls | Parallel agents (fan-out) |
|---|---|---|
| Who decides to parallelize | The model, in one response | Your code, or your framework's workflow |
| What runs at once | Several tool calls from one model turn | Several agent runs, each with its own model calls |
| Context | One shared conversation | One context per branch |
| Typical use | Look up three records, fetch two pages | Research five companies, review a document from three angles |
| Main risks | Calls that depend on each other arrive together | Rate limits, token cost, merging conflicting results |

Start with parallel tool calls. They need no new architecture, and every major provider supports them. Reach for parallel agents when the branches need separate context or separate instructions.

## Parallel Tool Calls by Provider

Each provider lets the model request several tool calls in one response. The model asks; your code decides how to run them.

| | OpenAI | Anthropic (Claude) | Google (Gemini) |
|---|---|---|---|
| Default | The model may call multiple functions in a single turn | On by default; Claude 4 and later models make parallel calls when a request benefits from several tools | Calls multiple functions at once when they are independent |
| Turn it off | `parallel_tool_calls: false`: zero or one tool per turn | `disable_parallel_tool_use: true` inside `tool_choice` (not top level): at most one call with `auto`, exactly one with `any` or `tool` | The function-calling guide documents no separate switch; `tool_choice` modes are `auto`, `any`, `none` and `validated` |
| Sending results back | Match each result to its call by ID | One `tool_result` per call, all in the next user message, before any text; `is_error: true` for a call you skipped | Return model steps exactly as received; the SDKs handle thought signatures for Gemini 3 models |
| Caveats | The guide documents it for supported models beginning with GPT-5. Built-in tools cannot join a parallel batch. Disable it for the `gpt-4.1-nano-2025-04-14` snapshot, which can repeat calls to the same tool | Sending each result in its own message teaches Claude to stop making parallel calls. Computer use and browser use batches must run in order and stop at the first failure | Dependent calls are made in sequence (compositional calling), for example a location lookup before a weather call |

Sources, all checked December 2026: [OpenAI function calling](https://developers.openai.com/api/docs/guides/function-calling), [Anthropic parallel tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use), [Gemini function calling](https://aistudio.google.com/docs/function-calling).

### Running the calls: concurrently or in order

Anthropic's docs put it plainly: the API does not prescribe an execution order. You can run the calls concurrently, sequentially in the order they appear, or a mix. Independent, read-only operations are usually safe to run in parallel. Tools with side effects, shared state or ordering requirements may be better run in sequence. The OpenAI Agents SDK starts all local function tool calls a model emits in a turn, and lets you cap how many run at once ([running agents](https://openai.github.io/openai-agents-python/running_agents/), checked December 2026).

Here is the pattern for Claude in Python: run the calls with `asyncio.gather`, turn exceptions into error results, and send every result back in one message.

```python
import asyncio, json
import anthropic

client = anthropic.AsyncAnthropic()

async def run_tool(call, tools_by_name):
    try:
        result = await tools_by_name[call.name](**call.input)
        return {"type": "tool_result", "tool_use_id": call.id, "content": json.dumps(result)}
    except Exception as exc:
        return {"type": "tool_result", "tool_use_id": call.id,
                "content": f"{type(exc).__name__}: {exc}", "is_error": True}

async def agent_step(messages, tool_specs, tools_by_name):
    response = await client.messages.create(
        model="claude-sonnet-5-5", max_tokens=2048, tools=tool_specs, messages=messages)
    messages.append({"role": "assistant", "content": response.content})
    calls = [block for block in response.content if block.type == "tool_use"]
    if not calls:
        return response  # final answer
    results = await asyncio.gather(*(run_tool(c, tools_by_name) for c in calls))
    messages.append({"role": "user", "content": list(results)})  # one message, results only
    return None
```

If two calls in a batch depend on each other, you have two options from Anthropic's troubleshooting guide: run the batch in order and stop at the first failure, returning `is_error: true` for the rest, or run in parallel and return the natural error for a call whose prerequisite was missing. Claude reissues it next turn. Adding "Only batch tool calls that are independent of each other" to the system prompt reduces such batches.

## Fan-Out and Fan-In: Running Whole Agents in Parallel

Anthropic's "Building effective agents" (December 19, 2024) describes two forms of parallelization: **sectioning**, which breaks a task into independent subtasks run in parallel, and **voting**, which runs the same task several times for diverse outputs. Its examples include one model answering while another screens the query, and several prompts each reviewing code for vulnerabilities ([article](https://www.anthropic.com/engineering/building-effective-agents), checked December 2026).

### Framework primitives

| Framework | Primitive | How results merge (checked December 2026) |
|---|---|---|
| LangGraph | `Send`, to run the same node once per item with its own input; several outgoing edges also run in parallel | Parallel nodes share one super-step. Without a reducer, an update overwrites the previous value; use a reducer such as `operator.add` on a list to collect every branch ([graph API](https://docs.langchain.com/oss/python/langgraph/graph-api)) |
| Google ADK | `ParallelAgent`, which starts every sub-agent's `run_async()` concurrently | Branches do not share conversation history, but they share session state. Give each sub-agent an `output_key` and read them in a later agent; event order is not deterministic. ADK now recommends graph-based workflows over these template workflows ([parallel agents](https://adk.dev/agents/workflow-agents/parallel-agents/)) |
| Claude Code | Subagents, agent view, agent teams (experimental, off by default), dynamic workflows and projects | Subagents report a summary back to the session that started them. Worktrees give each session its own checkout so parallel edits do not collide. The docs note that several sessions or subagents at once multiply token usage ([run agents in parallel](https://code.claude.com/docs/en/agents)) |
| Plain code | `asyncio.gather`, `Promise.all` or a job queue | You choose the merge, the timeout and what happens when a branch fails |

### Fan-out in plain Python, with a concurrency cap

```python
import asyncio

async def fan_out(subtasks, run_agent, max_concurrent=4, timeout_s=120):
    gate = asyncio.Semaphore(max_concurrent)   # stay under your rate limits

    async def branch(key, task):
        async with gate:
            return key, await asyncio.wait_for(run_agent(task), timeout=timeout_s)

    results = await asyncio.gather(*(branch(k, t) for k, t in subtasks.items()),
                                   return_exceptions=True)
    merged, failed = {}, []
    for item in results:
        if isinstance(item, BaseException):
            failed.append(repr(item))
        else:
            key, output = item
            merged[key] = output               # merge by key, never by arrival order
    return merged, failed
```

### Fan-in rules that save debugging time

- **Merge by key, not by arrival order.** Branches finish in a different order every run.
- **Decide in advance which branches are required.** If the pricing branch fails, can the report ship without it? Write that rule down instead of discovering it.
- **Give every branch a timeout and a budget.** One slow branch should not hold the whole result, and one looping branch should not spend the whole budget.
- **Keep shared state write-once per branch.** Two branches writing the same key is the parallel version of a race condition. ADK's docs advise against one branch reading a key another branch is still writing.
- **Write side effects after the merge,** from one place, not from inside branches.

## Rate Limits: Where Parallel Agents Fail First

Parallelism converts time into concurrent requests, and providers limit requests and tokens per minute.

- **OpenAI** limits requests per minute and per day, tokens per minute and per day, and images per minute, at the organization and project level. Exceeding them returns a `429`. Treat `Retry-After` as a minimum wait; without it, back off with growing, randomised waits. Failed requests count toward the per-minute limit, so tight retry loops make things worse ([rate limits](https://developers.openai.com/api/docs/guides/rate-limits), checked December 2026).
- **Anthropic** limits requests, input tokens and output tokens per minute for each model class, using a token bucket that refills continuously. Short bursts can exceed a limit: 60 requests per minute may be enforced as 1 per second. A sharp increase in usage can return a 429 even under your limits (a ramp limit, `ramp_limit_exceeded`), so start bulk jobs at a low rate and spread requests. Cached input tokens do not count toward the input-token limit ([rate limits](https://platform.claude.com/docs/en/api/rate-limits), checked December 2026).

In practice: size your concurrency cap from your actual limits, not from the number of subtasks; read the remaining-quota headers; ramp up instead of firing everything at once; and cache the prefix every branch shares (instructions, tool definitions, the source document). More on limits in [AI agent rate limiting](/learn/ai-agent-rate-limiting).

## Cost: Faster Is Not Cheaper

Parallel agents save wall-clock time. They do not save tokens, and usually add them, because each branch repeats the shared context. Anthropic reported that in its multi-agent research system, agents used about 4 times the tokens of chat and multi-agent systems about 15 times, while parallel subagents and parallel tool calls cut research time by up to 90% for complex queries ([how we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), checked December 2026).

If nobody is waiting for the answer, a batch API is often the better trade: OpenAI's Batch API costs 50% less than synchronous calls and completes within 24 hours, with its own rate limits ([Batch API](https://developers.openai.com/api/docs/guides/batch)); Anthropic's Message Batches API also costs 50% less, with most batches finishing in under an hour ([batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)), both checked December 2026. For other levers, see [LLM cost optimization](/learn/llm-cost-optimization).

## When Not to Parallelize

- **The steps depend on each other.** If step B needs A's output, running them together only produces a failed B.
- **The work changes things.** Sends, writes, payments and deletes need a defined order, one idempotency key each, and usually a person's approval for some of them. Parallelize the reads before them.
- **The branches need the same context.** Anthropic notes that domains where all agents must share the same context, or with many dependencies between agents, are a poor fit for multi-agent systems today, and that coding has fewer truly parallelizable subtasks than research.
- **The subtasks are small.** Below a few seconds each, the overhead of another agent (instructions, tool definitions, a merge step) costs more than it saves.
- **Your rate limits are low.** Ten parallel branches on a limit that allows two concurrent requests are just ten queued requests with extra retries.
- **You need one consistent voice.** Five branches drafting five sections will read like five authors. Draft in parallel, then edit in one pass.

## Parallel Agents on OpenLegion Platform

On OpenLegion Platform, the documented unit of work is a run, and runs on one agent take turns: a message sent while the agent is busy is saved and answered when the current run ends ([how it works](https://platform.openlegion.ai/docs/how-it-works)). Parallel work therefore happens across agents, not inside one agent's queue.

- **`team.delegate`** starts a temporary helper agent for one self-contained objective, with narrowed tools and budget, and it reports back once ([platform tools](https://platform.openlegion.ai/docs/platform-tools)). In the engine's code, a helper is its own agent rather than a second run of its parent, so it does not wait for the parent's turn. Its tools are limited to a subset of the parent's, its budget is a slice of the parent's, it gets no credentials, channels or schedules, and delegation is capped at two levels below the starting agent.
- **`team.hand_off` and `team.ask`** pass a task or a question to another agent on the template's team, with a deadline.
- **Budgets bound the fan-out.** Each run reserves its whole budget before it starts. If runs in flight hold the credits a new one needs, it waits (`workspace_busy`), and each workspace has daily and period caps ([usage and launch](https://docs.openlegion.ai/platform/usage-and-launch)).

What OpenLegion does not give you is a general fan-out primitive such as LangGraph's `Send` or ADK's `ParallelAgent`. If your product is a fixed data pipeline that maps one step over thousands of items, a workflow framework or a batch API fits that job better.

## OpenLegion's Take

Parallelize reads, serialize writes. Most of the latency win comes from parallel tool calls inside one agent: three lookups in one turn instead of three turns. That costs almost nothing to adopt. Whole parallel agents are worth their extra tokens when each branch needs its own context, such as researching five companies, and not before.

When you do fan out, treat each branch like a small job with a budget, a timeout and a required-or-optional flag, and merge in code you can read. The failures in parallel agent systems are rarely clever. They are a branch that never returned, two branches that wrote the same key, or a burst that ran into a rate limit.

## CTA

**Give each helper agent its own tools and budget slice, in a test workspace.**
[Read the Platform quickstart](https://platform.openlegion.ai/docs/quickstart) | [How the Platform runs an agent](https://docs.openlegion.ai/platform/how-it-works)

---

<!-- SCHEMA: FAQPage -->

## Frequently Asked Questions

### What are parallel agents?

Parallel agents are agent runs, or tool calls, that work at the same time on independent parts of one task, with their results merged afterwards. They shorten wall-clock time and keep each branch's context focused. They cost more tokens and more concurrent requests, so they suit tasks that split cleanly into independent pieces.

### How do I turn off parallel tool calls in OpenAI?

Set `parallel_tool_calls` to `false`. The model then calls zero or one tool per turn. OpenAI's docs recommend this for the `gpt-4.1-nano-2025-04-14` snapshot, which can repeat calls to the same tool, and note that built-in tools cannot be part of a parallel batch.

### How do I disable parallel tool use in Claude?

Set `disable_parallel_tool_use: true` inside the `tool_choice` object, not at the top level of the request. With `tool_choice` set to `auto`, Claude calls at most one tool per response. With `any` or `tool`, it calls exactly one, on models that support forced tool use.

### Why is Claude not making parallel tool calls?

The most common cause is message formatting. If you send each tool result in its own user message, Claude learns to stop batching. Send every `tool_result` for a turn together in one user message, before any text. A system prompt that asks for independent calls to be batched also helps.

### Does Gemini support parallel function calling?

Yes. Gemini's function-calling guide shows the model calling multiple functions at once when they are independent, and calling them in sequence when one depends on another. With the Gemini 3 series, return the model's steps exactly as received; the SDKs handle thought signatures for you.

### How many AI agents can I run in parallel?

As many as your rate limits and budget allow, which is usually fewer than you expect. Count requests and tokens per minute for your tier, cap concurrency below that, and ramp up gradually: Anthropic's ramp limits can return 429 errors after a sudden jump even when you are under your limits.

### Are parallel agents the same as a multi-agent system?

Not quite. Parallel agents are one pattern inside multi-agent systems: independent branches run at once and merge. Multi-agent systems also include hand-offs, supervisors and agents that talk to each other in sequence. See [multi-agent systems](/learn/multi-agent-systems) for the other patterns.

## Related Pages

- [AI agent orchestration: routing, hand-offs and supervisors](/learn/ai-agent-orchestration)
- [Multi-agent systems: architectures and coordination patterns](/learn/multi-agent-systems)
- [AI agent tool use: function calling, MCP and approvals](/learn/ai-agent-tool-use)
- [AI agent rate limiting](/learn/ai-agent-rate-limiting)
- [LLM cost optimization](/learn/llm-cost-optimization)
- [AI agent debugging: agent tracing and replay](/learn/ai-agent-debugging)
