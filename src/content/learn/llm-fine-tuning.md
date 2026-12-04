---
title: "Fine-Tuning vs RAG for AI Agents: What to Use in 2026"
description: "Fine-tuning vs RAG for AI agents: when to prompt, retrieve or fine-tune, and which OpenAI, Gemini, Claude and open-weight fine-tuning is left in 2026."
slug: /learn/llm-fine-tuning
primary_keyword: fine-tuning vs rag
secondary_keywords:
  - rag vs fine tuning
  - llm fine tuning
  - fine tuning vs rag vs prompt engineering
  - openai fine tuning
  - gemini fine tuning
  - can you fine tune claude
  - lora fine-tuning
last_updated: "2026-12-04"
schema_types: ["FAQPage"]
related:
  - /learn/agentic-rag
  - /learn/ai-agent-memory
  - /learn/llm-prompt-caching
  - /learn/ai-agent-evaluation
  - /learn/ai-agent-versioning
  - /learn/llm-cost-optimization
---

# Fine-Tuning vs RAG for AI Agents: When to Prompt, Retrieve or Fine-Tune

Fine-tuning vs RAG comes down to one question: is your agent missing knowledge, or missing behavior? Retrieval (RAG) hands the model facts at the moment it answers. Fine-tuning changes how the model behaves by training its weights on examples. For agents, work in this order: prompt, then retrieve, then fine-tune. And check what is still on offer: in December 2026 OpenAI is winding down self-serve fine-tuning, and no current Claude model can be fine-tuned.

<!-- SCHEMA: DefinitionBlock -->

> **What is the difference between fine-tuning and RAG?**
> Retrieval-augmented generation (RAG) finds relevant text at request time and puts it in the prompt, so the model answers from current, citable sources without changing. Fine-tuning continues training a model on your examples, so a new version of the model behaves differently: a format, a style or a narrow skill. RAG changes what the model sees. Fine-tuning changes the model.

## The Short Answer: Prompt First, Retrieve for Facts, Fine-Tune for Behavior

Most agent problems that look like "the model needs training" are missing context or a vague prompt. Start from the symptom.

| What goes wrong | Try first | Fine-tune only if |
|---|---|---|
| The agent doesn't know your product, prices or a customer's data | Retrieval: a tool that reads your API, documents or memory | Never for facts that change |
| It ignores the output format | Clearer instructions and structured outputs | It still fails at high volume on a narrow task |
| It picks the wrong tool | Fewer tools, better tool names and descriptions | You have thousands of labelled tool calls and a stable tool set |
| The prompt is long and every call costs too much | Prompt caching, a smaller model for simple steps | A small fine-tuned model can replace a long prompt on one high-volume step |
| The tone or style is off | A few examples in the prompt | You have hundreds of approved examples and the style must hold exactly |
| Answers need sources a person can check | Retrieval with citations | Not a fine-tuning problem |

The ordering matters because each step is cheaper to change than the next. You can edit a prompt in a minute, re-index documents in an hour, and a fine-tune needs a dataset, a training job, an eval run and a plan for retraining.

## Why Agents Change the Fine-Tuning vs RAG Question

Most fine-tuning vs RAG advice was written for chatbots that answer one question from one document set. Agents differ in four ways.

**Retrieval is a tool call.** An agent decides when to search, what to search for and whether the result was enough. The retrieval can be a vector index, but it is often your own API: the order the customer is asking about, read live, under that customer's permissions. The techniques for agent-driven retrieval are on the [agentic RAG](/learn/agentic-rag) page; here the point is that the agent's "knowledge" is mostly whatever its tools return.

**Tool use is the behavior you would most want to train, and it changes fastest.** Fine-tuning can make a model better at choosing and calling tools. But your tools change with your product. A model fine-tuned on last quarter's tool schemas has learned last quarter's product.

**Agents serve many customers.** Customer data belongs in retrieval, where it can be scoped to one customer and deleted. Once it is in a model's weights, it is shared with every caller of that model.

**Agents outlive models.** Frontier models are retired on a schedule, and a fine-tuned model is retired with its base model. That makes every fine-tune a dependency with an end date (see below).

## When Prompting Is Enough

Start every agent with a prompt and an eval set. OpenAI's own optimization guide says prompt engineering "may be all you need" and recommends building evals to set a baseline before changing anything ([OpenAI model optimization guide](https://developers.openai.com/api/docs/guides/model-optimization), checked December 2026).

What a prompt can do well:

- **Instructions and boundaries.** What the agent is for, what it must never do, when to ask a person.
- **Examples.** Three to ten examples of good outputs, including one that shows a refusal or a question back to the user.
- **Output shape.** Structured outputs or JSON schemas enforce a format without training ([LLM structured output](/learn/llm-structured-output)).
- **Cost.** A long, stable system prompt is what prompt caching discounts, which removes much of the cost argument for fine-tuning ([LLM prompt caching](/learn/llm-prompt-caching)).

If the eval set passes, stop. Every later step adds something to maintain.

## When to Use RAG in an Agent

Use retrieval when the answer depends on facts the model can't have learned or shouldn't hold:

- the facts change (prices, inventory, policies, tickets);
- a person must be able to check the source;
- the data belongs to one customer and must stay with that customer;
- the material is larger than any context window.

In an agent, give retrieval the same treatment as any other tool: a clear name, a description of when to use it, results labelled as untrusted when other people wrote them, and a scope that comes from the signed-in customer, never from the model's arguments. For memory across conversations, see [AI agent memory](/learn/ai-agent-memory).

## When Fine-Tuning Is Worth It

OpenAI lists four reasons to fine-tune: you have more examples than fit in one context window, you want shorter prompts to cut cost and latency, you need to train on sensitive data without sending it in every request, or you want a smaller, cheaper model for a specific task ([OpenAI model optimization guide](https://developers.openai.com/api/docs/guides/model-optimization), checked December 2026). For agents, the cases that hold up are narrow, high-volume steps inside a larger flow:

- classifying or routing incoming requests;
- extracting fields from a known document type;
- rewriting text into a fixed house style;
- a domain format the base model keeps getting wrong despite examples.

You need hundreds to thousands of good examples, a held-out eval set that measures the step, and the original data kept so you can retrain on the next base model.

### LoRA, QLoRA and the main training methods

- **Supervised fine-tuning (SFT)** trains on input/output pairs. It is the default.
- **Preference tuning (DPO)** trains on pairs of a better and a worse answer.
- **Reinforcement fine-tuning** scores the model's own attempts with a grader. It suits tasks with a checkable answer.
- **LoRA** freezes the base weights and trains small low-rank matrices beside them. The LoRA paper reports 10,000 times fewer trainable parameters than full fine-tuning of GPT-3 175B ([Hu et al., 2021](https://arxiv.org/abs/2106.09685)).
- **QLoRA** adds a 4-bit quantized base model, which let the authors fine-tune a 65B model on one 48GB GPU ([Dettmers et al., 2023](https://arxiv.org/abs/2305.14314)).

Hosted services offer some of these as options. Self-hosted, the common open-source stack is Hugging Face PEFT, Axolotl or Unsloth (all Apache-2.0 on GitHub, checked 2026-12-04).

## LLM Fine-Tuning Options and Prices, Checked December 2026

The offers changed a lot in 2026. Fine-tuning closed models is shrinking; fine-tuning open-weight models is where the options are.

| Provider | What you can fine-tune | Training price | Serving the result | Status |
|---|---|---|---|---|
| **OpenAI** | `gpt-4.1` and `gpt-4.1-mini` (SFT, DPO); `gpt-4o` (vision) | $25 and $5 per 1M training tokens | Fine-tuned `gpt-4.1`: $3 in / $12 out per 1M tokens, against $2 / $8 for the base model | Closed to new users. No organization can create a new job from 2026-12-15. `gpt-4.1` and `gpt-4.1-mini` fine-tunes shut down 2027-01-14 |
| **Google** (Gemini Enterprise Agent Platform, formerly Vertex AI) | Gemini 3.8 Flash, 3.5 Flash, 3.5 Flash-Lite, 3.1 Flash-Lite, 2.5 Pro, 2.5 Flash, 2.5 Flash-Lite (SFT); RL on 3.5 Flash and 3.1 Flash-Lite; preference tuning on 2.5 Flash and Flash-Lite | $10 per 1M training tokens on 3.8 Flash and 3.5 Flash, $3 on 3.5 Flash-Lite, $25 on 2.5 Pro | Same price as the base model in the global region; 1.5 times the base price outside it for 3.1 Flash-Lite, 3.5 Flash and 3.5 Flash-Lite | Available. Not available in the Gemini API or AI Studio |
| **Anthropic (Claude)** | No current model | Not applicable | Not applicable | No fine-tuning on the Claude API. The one route, Claude 3 Haiku on Amazon Bedrock, ended when that model reached end of life on 2026-09-10 |
| **Amazon Bedrock** | Amazon Nova models | Per Bedrock pricing | Custom model deployment | The Meta Llama 3.x models on its fine-tuning list are Legacy or past end of life, and Bedrock allows no new fine-tuning job on a Legacy model |
| **Together AI** | Open-weight models: Llama, Qwen, Gemma, gpt-oss, DeepSeek, Kimi, GLM | LoRA SFT from $0.34 per 1M tokens (Llama 3.1 8B) to $2.03 (Llama 3.3 70B); $4 minimum per job | Per Together's inference pricing | Available |
| **Fireworks AI** | Open-weight models through its Serverless Training API, LoRA including RL | Billed per 1M tokens prefilled, sampled and trained, e.g. $2.14 per 1M trained tokens on Qwen 3.6 35B A3B | Serverless or a dedicated deployment | Available |
| **Self-hosted** | Any open-weight model | Your GPU time | Your inference server | Available |

Sources, all checked 2026-12-04: [OpenAI pricing](https://developers.openai.com/api/docs/pricing), [OpenAI supervised fine-tuning](https://developers.openai.com/api/docs/guides/supervised-fine-tuning), [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations), [Google supervised tuning](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini-use-supervised-tuning), [Google pricing](https://cloud.google.com/vertex-ai/generative-ai/pricing), [AI Studio model tuning](https://aistudio.google.com/docs/model-tuning), [Bedrock fine-tuning models](https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-supported.html), [Bedrock model lifecycle](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle-legacy.html), [Claude model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [Together AI pricing](https://www.together.ai/pricing), [Fireworks pricing](https://fireworks.ai/pricing).

**A worked example.** 2,000 examples of 1,500 tokens, trained for 3 epochs, is 9 million training tokens; Google and Together both bill dataset tokens times epochs. On Gemini 3.5 Flash that is $90. A LoRA run on Llama 3.1 8B at Together is $3.06, so the $4 minimum applies; on Llama 3.3 70B it is $18.27. The training run is rarely the large cost. Building the dataset, running evals and retraining when the base model retires are.

## The Hidden Cost for Agents: A Fine-Tune Expires With Its Base Model

A prompt moves to a new model with an edit and an eval run. A fine-tune has to be trained again, and the providers' schedules decide when:

- OpenAI: "Fine-tuned versions of the models listed above follow the same shutdown schedule as their underlying base models." Its reinforcement fine-tuned `o4-mini` models shut down on 2026-10-23 ([OpenAI deprecations](https://developers.openai.com/api/docs/deprecations), checked December 2026).
- Amazon Bedrock: once a base model is Legacy, "you cannot create new fine-tuning jobs on that model" ([Bedrock model lifecycle](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html), checked December 2026).
- Anthropic retired Claude 3 Haiku on the Claude API on 2026-04-20 and gives at least 60 days' notice before retiring a public model ([Claude model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), checked December 2026).

So budget for a retraining every time you move models, and keep the training set and eval set under version control next to the agent's prompt. [AI agent versioning](/learn/ai-agent-versioning) covers how to version them together.

## Personal Data in Training Sets

Data in a fine-tuning set ends up spread across the model's weights. You can't remove one person's data from a trained model; you retrain without it. Under the GDPR's right to erasure (Article 17), that turns each erasure request into a retraining question. Retrieval avoids it: delete the record and the agent can no longer find it. Keep personal data out of fine-tuning sets, use synthetic or de-identified examples, and record which dataset trained which model.

## OpenLegion's Take

For an agent that serves many customers, retrieval through your own tools beats fine-tuning almost every time. The facts stay current, each customer's data stays in their scope, and moving to a better model costs an eval run instead of a training project. Fine-tune one narrow, high-volume step when the evals show prompting can't get there, and only on a base model whose retirement date you know.

On OpenLegion Platform, that is how agents are built. An agent's knowledge comes from your functions, which OpenLegion calls signed, with the customer's ID in `ctx.external_ref`, so a lookup can't reach another customer's records. Built-in tools add `memory.search`, `web.search`, `web.fetch` and `files.read_attachment` ([Identity and tools](https://docs.openlegion.ai/platform/identity-and-tools)).

The Platform does not run fine-tuned models. A template picks a model preset (`background`, `fast`, `reasoning` or `frontier`), not a custom model ([Template spec](https://platform.openlegion.ai/docs/template-spec)). If one step needs your fine-tuned model, call it from inside one of your own tools, where your server holds the key. If a fine-tuned model has to be the agent's main model, a framework you host yourself is the better fit.

## CTA

**See an agent answer from your own API, scoped to one customer, in a test workspace.**
[Read the Platform quickstart](https://platform.openlegion.ai/docs/quickstart) | [How the Platform runs an agent](https://docs.openlegion.ai/platform/how-it-works) | [Agentic RAG](/learn/agentic-rag)

---

<!-- SCHEMA: FAQPage -->

## Frequently Asked Questions

### Is RAG better than fine-tuning?

For facts, yes. Retrieval keeps answers current and citable, and you can delete or scope the data. Fine-tuning is better for behavior the prompt can't hold: a fixed format at high volume, a house style, or a narrow task handed to a smaller, cheaper model. Most production agents use retrieval and no fine-tuning.

### Can you fine-tune Claude?

Not in December 2026. The Claude API has no fine-tuning. The only route was Claude 3 Haiku on Amazon Bedrock, and that model reached end of life on Bedrock on 2026-09-10. No newer Claude model appears on Bedrock's fine-tuning list. With Claude, use prompting, retrieval and prompt caching.

### Can you still fine-tune OpenAI models?

Only if your organization has used it recently, and only until 2026-12-15. OpenAI closed fine-tuning to organizations that had never run a job on 2026-05-07, and to those without fine-tuned-model inference in the past 60 days on 2026-07-02. From 2026-12-15 no organization can create a new self-serve fine-tuning job. Existing fine-tuned models keep running until their base model retires; for `gpt-4.1` and `gpt-4.1-mini` that is 2027-01-14.

### How much does LLM fine-tuning cost?

Training is usually the small part. Checked December 2026: Gemini 3.5 Flash costs $10 per million training tokens on Google Cloud; a LoRA run at Together AI costs $0.34 per million tokens on Llama 3.1 8B and $2.03 on Llama 3.3 70B, with a $4 minimum. A 9-million-token run is $4 to $90. The larger costs are the dataset, evals and retraining on each new base model.

### Can I combine fine-tuning and RAG?

Yes, and it's the usual pattern when you fine-tune at all: a fine-tuned model learns the format and the task, and retrieval supplies the facts for each request. Train on examples that include retrieved context, so the model learns to use what it is given rather than recite what it memorized.

### Does fine-tuning reduce hallucinations?

Not for facts. Training a model on facts doesn't make it reliably cite them, and the facts go stale. Retrieval with sources, plus instructions to say when nothing relevant was found, does more. Fine-tuning can reduce format errors and off-task answers on a narrow task.

### What is LoRA fine-tuning?

LoRA (low-rank adaptation) freezes a model's weights and trains small added matrices instead. It needs far less memory than full fine-tuning, and the result is a small adapter file. QLoRA does the same on a 4-bit quantized base model. Hosted services such as Together AI and Fireworks AI offer LoRA training on open-weight models.

## Related Pages

- [Agentic RAG: how agents decide what to retrieve](/learn/agentic-rag)
- [AI agent memory: what an agent keeps between conversations](/learn/ai-agent-memory)
- [LLM prompt caching: cut the cost of long prompts](/learn/llm-prompt-caching)
- [AI agent evaluation: measure before you change anything](/learn/ai-agent-evaluation)
- [Prompt versioning for AI agents: prompts, tools and models together](/learn/ai-agent-versioning)
- [LLM cost optimization](/learn/llm-cost-optimization)
