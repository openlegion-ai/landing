---
title: "AI Agent Debugging: Agent Tracing, Replay and Fixes"
description: "Debug AI agents with agent tracing: a symptom, cause and fix table for loops, tool errors, context overflow and wrong tools, and how to replay failed runs."
slug: /learn/ai-agent-debugging
primary_keyword: agent tracing
secondary_keywords:
  - ai agent debugging
  - debug ai agents
  - ai agent tracing
  - agent trace
  - ai agent stuck in a loop
  - reproduce agent failures
last_updated: "2026-12-04"
schema_types: ["FAQPage"]
related:
  - /learn/ai-agent-observability
  - /learn/ai-agent-testing
  - /learn/ai-agent-error-handling
  - /learn/ai-agent-tool-use
  - /learn/ai-agent-context-window
  - /learn/ai-agent-parallelization
---

# AI Agent Debugging: Agent Tracing, Replay and Fixes for the Common Failures

To debug an AI agent, start from its trace: the ordered record of every model call, tool call, input and result in one run. Most agent failures throw no exception. The API answered 200 and the agent still did the wrong thing. This guide maps each symptom to its usual cause and fix, shows how to turn on agent tracing in common tools, and explains how to replay a failed run until the fix holds.

<!-- SCHEMA: DefinitionBlock -->

> **What is agent tracing?**
> Agent tracing records one agent run as a tree of spans: the run itself, each model call with what the model was sent and what it returned, each tool call with its arguments and result, and any hand-off to another agent. OpenTelemetry's GenAI conventions, still at Development status in December 2026, name an agent invocation span `invoke_agent {gen_ai.agent.name}`.

## Symptom, Cause, Fix: The Debugging Table

Find your symptom, check the cause in the trace, then apply the fix. The trace column says where to look.

| Symptom | Usual cause | Where to look in the trace | Fix |
|---|---|---|---|
| Repeats the same tool call until it hits the turn limit | The tool returns an error or empty result the model cannot act on, and nothing tells it to stop | The last 5 tool spans: same name, same or near-same arguments, same result | Return errors as readable results the model can act on. Add a retry rule ("after two identical failures, report the error"). Keep a hard turn limit |
| Alternates between two tools (A, B, A, B) | One tool's output lacks what the next call needs, or two tools overlap | The output of A, then the arguments of B | Return the ID or field the next step needs. Merge or rename overlapping tools |
| Calls a tool that does not exist | The tool list changed, the instructions name an old tool, or two names are close | The tool list in the model span vs the requested name | Check instruction text against the tool list at startup. Prefix names by service (`github_list_prs`) |
| Right tool, invalid arguments | A loose schema: no enums, vague parameter descriptions | The tool span's arguments and the validation error | Tighten the schema, use strict tool schemas where the provider offers them, add input examples, return the validation message to the model |
| Wrong tool for the job | Short or overlapping descriptions, too many tools | The model span's tool list and the chosen call | Write 3 to 4 sentences per tool description, cut or group tools |
| Forgets the goal late in a long run | Tool output has filled the context and diluted the instructions | Input token counts per model span, rising step by step | Trim tool results, summarise older steps, keep durable facts outside the transcript |
| Answer or JSON cut off mid-way | The output limit or the context window was reached | The stop reason on the last model span | Raise the output limit, or treat the response as truncated and continue |
| Works in testing, fails for one customer | Different data, or a credential without the right scope | The failing tool span's status (401, 403, 404) and its input | Reproduce with that customer's inputs; fix the permission or the data path |
| Did the same action twice | A retry without an idempotency key | Two tool spans with the same arguments | Give every side effect an idempotency key and check it in the tool |
| Slow, then 429 errors | Too many concurrent requests for your rate limits | Request timestamps and response headers | Back off on `Retry-After`, cap concurrency, ramp up gradually |

The provider docs back the specific fixes. Anthropic says to return a `tool_result` with `is_error: true` and a brief explanation for a call you did not run, and recommends namespacing tool names and writing at least 3 to 4 sentences per tool description ([parallel tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use), [define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools), checked December 2026). Its stop reasons separate `max_tokens` (your output limit) from `model_context_window_exceeded` (the model's window filled first), and it says to treat the latter as truncated ([handling stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons), checked December 2026).

## How to Read an Agent Trace

A trace is long. Read it in this order and you will usually find the fault within a few minutes.

1. **Find the last step that was still right.** Walk forward from the start. The first wrong decision is where the bug is, not where the run finally failed.
2. **Read what the model saw at the next step.** Open the full input of that model span: instructions, tool list and every message, not only the last one. The cause is often a tool result three steps earlier.
3. **Decide whose fault it is.** A good input with a bad decision is a prompt or tool-design problem. A bad tool result is a tool bug. A missing or wrong input is a harness bug: truncation, a stale tool list, a lost message.
4. **Check the numbers.** Stop reason, input and output tokens, latency and status code on each span. A run that jumps from 20,000 to 120,000 input tokens in two steps has a tool returning far too much.
5. **Write the failure down as a test** before you change anything, so you can prove the fix later.

## Common Failure Modes in Detail

### Loops: the agent never finishes

A loop is a run that keeps calling tools without making progress. Two causes cover most cases: a tool keeps failing and the model keeps retrying, or the model cannot tell whether it is done. Every framework has a backstop. The OpenAI Agents SDK raises `MaxTurnsExceeded` when a run passes `max_turns`, and lets you register a `"max_turns"` error handler that returns a controlled final output instead ([running agents](https://openai.github.io/openai-agents-python/running_agents/), checked December 2026). LangGraph raises `GraphRecursionError` when a run passes its recursion limit, which defaults to 10,007 super-steps from version 1.1.4, set as a top-level `recursion_limit` config key ([graph API](https://docs.langchain.com/oss/python/langgraph/graph-api), checked December 2026). A limit that high will not stop a loop early, so set your own.

The limit stops the bill, not the bug. Fix the cause: make the failing tool say what went wrong and what to try instead, and give the agent an explicit way to finish with a partial answer.

### Tool errors: the call fails or returns nonsense

Treat a tool error as data for the model. "Error 500" gives it nothing to work with. "No order 1042 for this customer. Ask for the order number again" gives it a next step. Validate arguments before the tool runs and return the validation message. Log the raw request and response on the tool span, with secrets redacted.

### Context overflow: the agent loses the plot

Long runs fill the context with tool output. The model then misses instructions it followed at step 2. Watch input tokens per step. Cap the size of each tool result, return summaries with a way to fetch detail, and move facts the agent must keep (the goal, the customer, decisions made) into a short block that is always sent. More on budgeting the window in [AI agent context window management](/learn/ai-agent-context-window).

### Wrong tool: a valid call to the wrong function

When the agent picks `search_orders` instead of `get_order`, the trace shows a well-formed call that should not have happened. The fix is almost always in the tool definitions: clearer descriptions that say when not to use the tool, fewer tools with an `action` parameter, and names prefixed by service. See [AI agent tool use](/learn/ai-agent-tool-use) for how to design tools the model chooses correctly.

## Turning On Agent Tracing

| Tool | How you turn it on | Worth knowing (checked December 2026) |
|---|---|---|
| OpenAI Agents SDK | On by default | Spans for runs, model turns, agents, generations, function tools, guardrails and handoffs. Inputs and outputs are captured by default (`trace_include_sensitive_data` is `True`). Disable with `OPENAI_AGENTS_DISABLE_TRACING=1`. Organisations under Zero Data Retention cannot use it. `add_trace_processor()` sends spans to another backend as well ([tracing](https://openai.github.io/openai-agents-python/tracing/)) |
| LangSmith | `LANGSMITH_TRACING=true` and `LANGSMITH_API_KEY` | One variable for LangChain and LangGraph. For other code, the `@traceable` decorator and the `wrap_openai`, `wrap_anthropic` and `wrap_gemini` wrappers ([quickstart](https://docs.langchain.com/langsmith/observability-quickstart)) |
| Langfuse | SDK or any OpenTelemetry exporter | Built on OpenTelemetry. MIT-licensed except its `ee` folders, self-hostable with Docker Compose or Helm, 38.2k GitHub stars on 2026-12-04. Lists integrations for the OpenAI Agents SDK, LangGraph and Pydantic AI ([GitHub](https://github.com/langfuse/langfuse)) |
| OpenTelemetry GenAI | Your framework's OTel instrumentation | The conventions moved to their own repository and are at Development status. `gen_ai.operation.name` is required; `gen_ai.conversation.id` ties spans to a conversation ([agent spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md)) |

Whatever you use, record on every model span: model ID, the full input, the output, the stop reason and token counts. Record on every tool span: tool name, arguments, result, status and duration. Leave any of these out and you will be guessing during the next incident.

Traces often hold customer data. Decide what you capture before you need it, redact secrets in tool arguments, and set a retention period.

## Reproduce and Replay a Failed Run

A trace tells you what happened. A replay tells you whether your fix works.

1. **Save everything the run depended on:** model ID, instructions version, tool definitions, the full message list and each tool result as returned.
2. **Replay with recorded tool results.** Stub the tools so they return what they returned in production. Now only the model's decisions vary, and you can see whether the failure is in the model's choice or in your tools.
3. **Run it several times.** Model output varies between runs. "Fails 6 of 10 times" is a useful baseline; "failed once" is not.
4. **Change one thing,** then replay the same number of times. A fix that takes failures from 6 in 10 to 0 in 10 is real. One that takes it to 4 is not done.
5. **Keep the case.** Add the recorded run to your regression set so the bug cannot come back silently. [AI agent testing](/learn/ai-agent-testing) covers building that set.

```python
# Replay one recorded run with stubbed tools, N times, and count failures.
import json

def replay(run_record, call_model, is_failure, attempts=10):
    recorded = {(c["name"], json.dumps(c["args"], sort_keys=True)): c["result"]
                for c in run_record["tool_calls"]}
    failures = 0
    for _ in range(attempts):
        messages = list(run_record["initial_messages"])
        for _step in range(run_record["max_steps"]):
            reply = call_model(run_record["model"], run_record["instructions"],
                               run_record["tools"], messages)
            messages.append(reply.as_message())
            if not reply.tool_calls:
                break
            for call in reply.tool_calls:
                key = (call.name, json.dumps(call.args, sort_keys=True))
                result = recorded.get(key, {"error": "not in recording: the run diverged here"})
                messages.append(call.result_message(result))
        failures += is_failure(messages)
    return failures, attempts
```

A call the recording does not contain means the replay has diverged from production. That line is often the most useful output: it shows the exact step where the model chose differently.

## Debugging an Agent on OpenLegion Platform

OpenLegion Platform runs the agent loop for you, so you debug from the records it keeps rather than from spans you emit. Here is what the API gives you, per the [API reference](https://platform.openlegion.ai/docs/api) and [how it works](https://platform.openlegion.ai/docs/how-it-works):

- **Runs.** `GET /runs` lists runs for an agent or thread. `GET /runs/{id}` gives the status (`queued`, `running`, `completed`, `failed`, `cancelled`, `settling`), what started it (`trigger`), the model it ended on, its cost in micro-dollars, and an `error` with a stable code, a sentence for your user and a `partner_message` for you. A `cap_reached` error names the limit that refused it and when it resets.
- **Actions.** Every side effect the agent asks for is saved before it runs. `GET /actions?run=` lists them with the tool, the exact input, the policy decision and its reason, whether the run had read untrusted content, the outcome (`succeeded`, `failed`, `refused` or `unknown`), an error code such as `tool_arguments_invalid` or `app_timed_out`, and a receipt once it is done.
- **Calls to your tools.** `GET /connectors/{id}/calls` lists the last 7 days of calls to your app with status, refusal code and latency. Arguments and results are never returned there.
- **Local reproduction.** `npx openlegion dev` keeps your agent live in test mode and forwards each verified tool call to your running app, so you can put a breakpoint inside your own tool. It prints a refusal's code.
- **Retries.** `ctx.action` stays the same when OpenLegion retries the same action, so use it as your idempotency key ([tools guide](https://platform.openlegion.ai/docs/guides/tools)).

What it does not give you, as of December 2026: the API does not return the prompts the model received or a step-by-step model transcript. If you need to inspect every model input, a framework you run yourself with a tracer is the better fit for that work.

## OpenLegion's Take

Tracing tells you what happened. It rarely tells you why on its own, and the why is often in the tools. Read the model span before a bad decision and you will usually find that the choice was reasonable given what it saw: a vague description, an unhelpful error, or a result too large to read. So fix the tool before the prompt: a clear error message beats a paragraph of instructions about errors.

Two habits make agent bugs much cheaper. First, record every side effect as its own object, with its input, the decision that allowed it and its outcome, keyed so a retry cannot run it twice. Second, debug from the last correct step, not the last step. The crash at step 15 is where you noticed. The bug is wherever the run first went wrong.

## CTA

**See every action your agent asked for, with its decision and receipt, in a test workspace.**
[Read the Platform quickstart](https://platform.openlegion.ai/docs/quickstart) | [How the Platform runs an agent](https://docs.openlegion.ai/platform/how-it-works)

---

<!-- SCHEMA: FAQPage -->

## Frequently Asked Questions

### What is agent tracing?

Agent tracing records one agent run as nested spans: the run, each model call with its input and output, each tool call with its arguments and result, and hand-offs between agents. It is the main tool for debugging, because agent failures rarely raise errors. You read the trace to find the first step where the agent went wrong.

### How do I debug an AI agent stuck in a loop?

Open the last few tool spans. If the same call repeats with the same error, the tool's error message is not telling the model what to do next: rewrite it, and add a rule to stop after two identical failures. If two tools alternate, one is missing data the other needs. Keep a turn limit as a backstop, but fix the cause.

### What is the difference between agent tracing and observability?

Tracing records individual runs in detail so you can debug one of them. Observability watches all runs over time: success rate, latency, cost, error rate, alerts. Observability tells you that something is failing; a trace tells you why this run failed. See [AI agent observability](/learn/ai-agent-observability) for the monitoring side.

### How do I reproduce an AI agent failure?

Save the model ID, instructions, tool definitions, messages and tool results from the failed run. Replay it with tools stubbed to return the recorded results, several times, and count failures. Then change one thing and replay again. A fix counts when the failure rate drops to zero over the same number of attempts.

### Do agent traces store sensitive data?

Often, yes. The OpenAI Agents SDK captures model and tool inputs and outputs by default, and most tracers record tool arguments and results. Decide what to capture, redact secrets and personal data in tool arguments, and set a retention period. Setting the SDK's `trace_include_sensitive_data` to `False` leaves model inputs and outputs out of its spans.

### Which agent tracing tool should I use?

Use the one that matches your framework first: the OpenAI Agents SDK traces by default, LangSmith fits LangChain and LangGraph, and Langfuse is open source and accepts OpenTelemetry from many frameworks. If you want to switch backends later, prefer tools that emit OpenTelemetry spans.

### Can I see the model's prompts on OpenLegion Platform?

Not through the API as of December 2026. You can read each run's status, model, cost and error, and each action's input, policy decision, outcome and receipt. For step-level model inputs, a framework you run yourself with a tracer is the better choice.

## Related Pages

- [AI agent observability: metrics, monitoring and alerts](/learn/ai-agent-observability)
- [AI agent testing: regression sets and evals](/learn/ai-agent-testing)
- [AI agent error handling: retries, fallbacks and timeouts](/learn/ai-agent-error-handling)
- [AI agent tool use: function calling, MCP and approvals](/learn/ai-agent-tool-use)
- [AI agent context window management](/learn/ai-agent-context-window)
- [Parallel AI agents: tool calls, fan-out and rate limits](/learn/ai-agent-parallelization)
