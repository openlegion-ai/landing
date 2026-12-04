---
title: "AI Agent Benchmarks in 2026: SWE-bench, GAIA, OSWorld and τ-bench"
description: "AI agent benchmarks checked December 2026: SWE-bench Pro, GAIA, WebArena, OSWorld, τ-bench, Terminal-Bench and AgentHLE, and how to run your own private eval."
slug: /learn/ai-agent-benchmarks
primary_keyword: ai agent benchmarks
secondary_keywords:
  - swe-bench verified
  - swe-bench pro
  - gaia benchmark
  - webarena benchmark
  - osworld verified
  - tau-bench
  - agenthle
last_updated: "2026-12-04"
schema_types: ["FAQPage"]
related:
  - /learn/ai-agent-evaluation
  - /learn/ai-agent-observability
  - /learn/ai-agent-testing
  - /learn/browser-use-agents
  - /learn/ai-coding-agents
  - /learn/ai-agent-tool-use
---

# AI Agent Benchmarks: SWE-bench, GAIA, WebArena, and Private Evals

AI agent benchmarks are task suites with a fixed scoring method: SWE-bench for code fixes, GAIA for research questions, WebArena and OSWorld for web and desktop tasks, τ-bench for tool use under business rules. By late 2026, several of the best known have been saturated or contaminated, and the newer ones are harder and longer. Use public scores to shortlist models. Decide with a private eval on your own tasks.

<!-- SCHEMA: DefinitionBlock -->

> **AI agent benchmarks** are standardized task suites with defined evaluation protocols and public leaderboards that measure agent and model performance on specific categories of tasks, including software engineering (SWE-bench), multi-step reasoning (GAIA), multi-environment interaction (AgentBench), tool-use policy compliance (tau-bench), and web automation (WebArena), enabling comparison across models and agent scaffolds under controlled conditions.

## Why Public Benchmark Scores Don't Predict Production Performance

### The Benchmark-to-Production Gap

A score is a pass rate on one task distribution, run with one harness. SWE-bench Verified is 500 Python issues from 12 repositories. If your tickets are TypeScript, span services or lack tests, the score says little about your pass rate, and no public source measures that gap for you.

Three things widen the gap:

**Scaffold dependency.** The agent around the model (prompt, tools, retries, context management) changes the result. On SWE-bench Verified, Claude 4.5 Opus (high effort) scores 76.8% in the shared bash-only harness, and Claude 4.5 Opus inside a vendor's agent scores 79.2% ([swebench.com](https://www.swebench.com/), checked 2026-12-04). Compare entries only when you know the harness.

**Contamination.** Benchmarks built from public data leak into training data. In February 2026 OpenAI stopped reporting SWE-bench Verified after finding that frontier models could reproduce the original human-written fixes ([OpenAI](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/), 2026-02-23).

**Flawed tasks.** The same audit found that at least 59.4% of 138 hard Verified problems it examined had material flaws in their tests or problem descriptions, including tests that reject correct solutions. Other maintainers have repaired their suites in place: τ-bench fixed its airline and retail tasks in February 2026, and Terminal-Bench 2.1 fixed 28 tasks in May 2026.

### Benchmark Gaming and Leaderboard Saturation

Many 2026 leaderboards top out above their human baselines: GAIA (94.35% against 92%), OSWorld-Verified (90.19% against 72.36%) and WebArena (86.1% against 78.24%). Once a benchmark saturates, the remaining differences are mostly harness, noise and task errors.

Gaming is a separate problem: tuning a harness to one benchmark's format, or exploiting its checker. Terminal-Bench published a leaderboard integrity policy in April 2026 and hardened its verifiers against reward hacking in November. Most leaderboards accept self-run submissions, so prefer results the maintainers verified.

### What Benchmark Scores Are Actually Useful For

1. **Coarse model filtering**, so your private eval compares three candidates instead of ten.
2. **Regression detection** on a fixed slice when a new model version appears.
3. **Cross-model comparison under one harness**, such as SWE-bench's bash-only setup.
4. **Tracking the field**: which benchmarks are saturating and which still separate models.

They are not a deployment decision, a cost-per-task prediction, or a way to compare agent products running different models.

## Where the Leaderboards Stand (December 2026)

Top scores on each benchmark's official leaderboard, checked on 2026-12-04. "Self-reported" means the maintainers did not re-run the submission.

| Benchmark | Top score | Entry and date | Human baseline |
|---|---|---|---|
| SWE-bench Verified | 79.2% (self-reported) | Sonar Foundation Agent + Claude 4.5 Opus, 2025-12-05 ([swebench.com](https://www.swebench.com/)) | Not stated |
| SWE-Bench Pro (public set) | 61.5% ± 3.1 | Muse Spark 1.1 ([Scale](https://labs.scale.com/leaderboard/swe_bench_pro)) | Not stated |
| GAIA (test set) | 94.35% (self-reported) | Keen AgenticOS V1.1, 2026-11-03 ([results](https://huggingface.co/datasets/gaia-benchmark/results_public)) | 92% |
| WebArena | 86.1% (self-reported) | Narada AI Code, 09/2026 ([leaderboard sheet](https://docs.google.com/spreadsheets/d/1M801lEpBbKSNwP-vDBkC_pF7LdyGU1f_ufZb_NWNBZQ)) | 78.24% |
| OSWorld-Verified | 90.19% | Intelligence-Indeed Agent, 2026-07-25 ([OSWorld](https://os-world.github.io/)) | 72.36% |
| τ²-bench (3 domains, Pass^1) | 87.9% | Qwen3.5-397B-A17B ([taubench.com](https://taubench.com)) | Not stated |
| τ³-Banking (Pass^1) | 55.2% | Qwen 3.8 Max ([taubench.com](https://taubench.com)) | Not stated |

The newest SWE-bench Verified entry is dated 2026-02-26. The board has effectively stopped moving since OpenAI stopped reporting it.

## SWE-bench: Software Engineering Agent Benchmarks

### SWE-bench Verified: Methodology and What the Score Means

The full SWE-bench test set has 2,294 task instances from 12 Python repositories. Each instance is a real GitHub issue, the repository at the commit before the fix, and the tests the fix made pass. The agent must produce a patch. It scores if the failing tests now pass and the previously passing tests still do. SWE-bench Lite is a 300-instance subset.

SWE-bench Verified is 500 instances that OpenAI had human developers screen in August 2024, removing underspecified issues and unfair tests ([OpenAI](https://openai.com/index/introducing-swe-bench-verified/)). It became the standard coding score, then saturated; in February 2026 OpenAI stopped reporting it. Quote a Verified score only with its harness and date.

### SWE-Bench Pro: The Successor

Scale AI's SWE-Bench Pro (September 2025) has 1,865 tasks from 41 repositories, split into a public set of 731 tasks from copyleft repositories, a private set of 276 from 18 proprietary codebases, and 858 held-out tasks ([leaderboard](https://labs.scale.com/leaderboard/swe_bench_pro)). Tasks need larger, multi-file changes, and the copyleft and proprietary sources make training exposure less likely. The top public-set score on 2026-12-04 is 61.5%, so it still separates models. It has flaws of its own: in July 2026 OpenAI estimated that about 30% of its tasks are broken (27.4% of the public set flagged by an automated check, 34.1% by human annotators) and retracted its earlier recommendation to adopt it ([OpenAI, July 8, 2026](https://openai.com/index/separating-signal-from-noise-coding-evaluations/)). Read a Pro score as a ranking between models run the same way, not as a share of real tasks solved.

### When to Use SWE-bench for Agent Selection

SWE-bench is useful signal if:
- Your workload is fixing issues in existing code, with tests that define "done"
- You compare models in the same harness, such as the bash-only view
- You read Pro rather than Verified for frontier models

It is a poor predictor if:
- Your main language isn't Python (Pro includes more; SWE-bench Multilingual covers nine languages)
- The work is design, new features or review rather than bug fixing
- Your codebase lacks tests, so you couldn't check an agent's patch anyway

For [AI coding agents](/learn/ai-coding-agents) that also run commands, Terminal-Bench (below) is the closer match.

## GAIA: General AI Assistant Benchmark

### GAIA Methodology: Three Difficulty Levels

GAIA (Meta FAIR, Hugging Face and AutoGPT, November 2023; [arXiv:2311.12983](https://arxiv.org/abs/2311.12983)) has 466 questions that are simple for people but need browsing, file reading, multimodal understanding and several reasoning steps. Answers are short and checked by exact match; the test set's answers are withheld.

Questions are graded by difficulty. **Level 1** needs few steps and little or no tool use. **Level 2** needs several steps and a combination of tools. **Level 3** needs long sequences of actions and broad tool use. In the paper, human respondents scored 92% and GPT-4 with plugins scored 15%.

That gap has closed. The top test-set submission, Keen AgenticOS V1.1 (2026-11-03), scores 94.35% overall: 97.8% on Level 1, 93.7% on Level 2 and 89.8% on Level 3. Submissions are run by the submitters.

### GAIA vs. SWE-bench: What Each Measures

SWE-bench rewards a tight edit-and-test loop in one repository. GAIA rewards finding and combining facts across the web and files. A model can lead one and not the other.

- Code fixes in a repository → SWE-Bench Pro
- Research and multi-source synthesis → GAIA Level 2 and 3, or BrowseComp for hard-to-find facts
- Both → run both and expect different rankings

The [AI agent evaluation guide](/learn/ai-agent-evaluation) covers how to combine benchmark signal with your own eval design.

## AgentBench: Multi-Environment Agent Evaluation

### AgentBench: Eight Environments

AgentBench (Tsinghua University and others, ICLR 2024; [arXiv:2308.03688](https://arxiv.org/abs/2308.03688)) tested 29 models across eight environments: operating system, database, knowledge graph, digital card game, lateral thinking puzzles, house-holding (ALFWorld), web shopping (WebShop) and web browsing (Mind2Web).

### Reading AgentBench Results: Environment-Level Analysis

Its 2023 rankings are history, but the lesson holds: an aggregate hides that one model can be strong in structured environments (a shell, SQL) and weak in open ones (shopping, browsing). Read the environment that matches your workload, not the average.

## tau-bench and WebArena: Tool-Use and Web Automation

### tau-bench: Policy-Compliant Tool Use

τ-bench (Sierra, June 2024; [arXiv:2406.12045](https://arxiv.org/abs/2406.12045)) puts an agent in a customer-service conversation with a simulated user, a set of API tools and a policy document, in retail and airline domains. A task passes only if the final database state is correct, so a refund the policy forbids fails even if the user is happy. It introduced **pass^k**: the chance that the agent succeeds on all of k attempts at the same task. In the paper, GPT-4o passed under 50% of retail tasks and under 25% at pass^8.

τ²-bench (June 2025) added a telecom domain where the user also acts on the system. In 2026 the maintainers fixed retail and airline tasks and added τ³ domains for banking and voice. On 2026-12-04 the τ²-bench top is 87.9% Pass^1, while the newer τ³-Banking top is 55.2%. For an agent acting for customers under business rules, this is the closest public analogue.

### WebArena: Real Web Automation at Scale

WebArena (Carnegie Mellon, 2023; [arXiv:2307.13854](https://arxiv.org/abs/2307.13854)) has 812 tasks on self-hosted sites: a shopping site and its admin panel, a Reddit-like forum, GitLab, a map, and Wikipedia. Agents work in rendered pages, and tasks are checked by the resulting state or answer. In the paper, humans completed 78.24% and the best GPT-4 agent 14.41%.

Results have since passed the human figure: the community leaderboard's top row reports 86.1% (September 2026), submitted by the vendor itself. ServiceNow's WebArena-Verified re-audits the tasks and adds a harder subset. For [browser-use agents](/learn/browser-use-agents), the hard part is now less clicking through a known site and more long tasks, sign-ins and deciding what to submit.

### Benchmark Selection Guide

| **Agent task type** | **Primary benchmark** | **Secondary signal** |
|---|---|---|
| Fixing code in a repository | SWE-Bench Pro | SWE-bench Verified in a fixed harness |
| Terminal and DevOps work | Terminal-Bench | SWE-Bench Pro |
| Research, multi-source answers | GAIA Level 2/3 | BrowseComp |
| Customer service under policy | τ²/τ³-bench (pass^k) | Private eval on your policies |
| Web tasks in a browser | WebArena-Verified | OSWorld for desktop apps |
| Long professional tasks in real software | Agents' Last Exam | GDPval |
| None match your task type | Private eval | Any benchmark for coarse filtering |

## Computer Use, Terminal and Browsing Benchmarks

### OSWorld: desktop computer use

OSWorld (April 2024; [arXiv:2404.07972](https://arxiv.org/abs/2404.07972)) has 369 tasks in real desktop applications such as LibreOffice, GIMP, Chrome, Thunderbird and VS Code, each checked by a script. Humans completed 72.36%; the best model in the paper, 12.24%. On OSWorld-Verified (July 2025) the top entry is now 90.19% (2026-07-25).

### Terminal-Bench: agents in a shell

Terminal-Bench scores agents on tasks completed in a real terminal, such as building software, configuring services or analysing data, checked by tests in a container. Version 2.0 (November 2025) is the one most model cards quote; versions 2.1 through 4.1 (May to November 2026) fixed tasks, added harder ones, removed saturated ones and hardened verifiers ([tbench.ai news](https://www.tbench.ai/news)). Always say which version a score is for.

### BrowseComp: finding hard-to-find facts

BrowseComp (OpenAI, April 2025; [arXiv:2504.12516](https://arxiv.org/abs/2504.12516)) has 1,266 questions whose answers are short and easy to check but hard to find. Human trainers solved 29.2% of the problems they attempted and gave up on most of the rest after two hours. In the paper, OpenAI's Deep Research scored 51.5%. There is no maintained official leaderboard, so later scores are vendor-reported.

### Agents' Last Exam (AgentHLE) and GDPval

**Agents' Last Exam**, from Berkeley RDI, was first published at agenthle.org, which now redirects to [agents-last-exam.org](https://agents-last-exam.org/). It measures long-horizon, economically valuable tasks with verifiable outcomes in professional software such as Adobe After Effects, Siemens NX and Unreal Engine. On 2026-12-04 its site reports 1,500+ tasks across 55 sub-industries, collected toward a 5,000-task target ([GitHub](https://github.com/rdi-berkeley/agents-last-exam)).

**GDPval** (OpenAI, September 2025; [announcement](https://openai.com/index/gdpval/)) has experts compare model deliverables with professionals' work on tasks from 44 occupations: the quality of a finished product rather than a pass/fail check.

## Private Benchmarks: Evaluating on Your Own Task Distribution

### Why Private Evals Are Required for Production Decisions

Public benchmarks measure their task distribution. The only way to measure yours is to evaluate on a sample of your real tasks.

Size it with arithmetic, not folklore. For a pass rate near 50%, the 95% margin of error is about ±14 points with 50 tasks, ±10 with 100, ±7 with 200 and ±5 with 400. When you compare two configurations, run both on the same tasks and compare them task by task (for example with McNemar's test). Paired comparison detects smaller differences than two separate pass rates.

Design principles:
1. **Sample at random from real work.** Hand-picked tasks miss the edge cases that fail in production.
2. **Hold the set out.** Never tune prompts or tools on it.
3. **Fix the rubric first**, before you see results.
4. **Keep the harness equal**, or you are measuring the harness.
5. **Run each task more than once** and report pass^k when reliability matters.

### Running Private Benchmarks Without Third-Party Data Exposure

De-identify customer data and proprietary code where you can, and keep the eval set and scoring in your own infrastructure. Whatever you send to a hosted model provider leaves your network; if the data must stay inside, so must inference.

On [OpenLegion Platform](/platform), test mode runs real models on a free monthly allowance, separate from live workspaces. A workspace created on a pinned template version, such as `support@3`, stays on that version, so one test workspace per version lets you compare them side by side. Send each the same tasks, score the outputs with your rubric, and read each action's receipt to see which tools ran with what input ([How the Platform runs an agent](https://docs.openlegion.ai/platform/how-it-works)).

### Tracking Private Eval Results Over Time

A one-time eval is a snapshot. Run the full eval before each change to the model, prompt or tools; run a fixed slice on a schedule to catch silent provider changes; and resample tasks from recent work now and then, so the set still looks like your workload.

The [AI agent observability guide](/learn/ai-agent-observability) covers collecting the traces and outcomes that feed this.

## OpenLegion's Take

Public benchmarks are a good shortlist tool and a poor decision tool, and 2026 made that plainer. The scores most quoted a year ago now top out at or above their human baselines, and SWE-bench Verified was dropped by a major lab for flawed tests and contamination. The benchmarks that still separate models (SWE-Bench Pro, τ³, Terminal-Bench's current versions, Agents' Last Exam) are newer, harder and longer.

Read every score with three questions: which version, which harness, and who ran it. Then spend your effort on a private eval: a hundred of your own tasks, scored with a fixed rubric and compared task by task, say more about your deployment than any leaderboard. The [AI agent evaluation guide](/learn/ai-agent-evaluation) covers the method.

## Get Started

**Compare two template versions on the same private tasks in test mode.**
[Read the Platform quickstart](https://platform.openlegion.ai/docs/quickstart) | [Explore AI Agent Evaluation](/learn/ai-agent-evaluation)

---

<!-- SCHEMA: FAQPage -->

## Frequently Asked Questions

### What are AI agent benchmarks and what are they used for?

Task suites with fixed scoring and public leaderboards: SWE-Bench Pro for code fixes, GAIA and BrowseComp for research, WebArena and OSWorld for web and desktop tasks, τ-bench for tool use under business rules, Terminal-Bench for shell work. Use them to shortlist models and catch regressions. They do not predict your pass rate on your own tasks.

### What is the benchmark-to-production gap?

The difference between a public score and your pass rate on your own work. It comes from a different task distribution, a different harness, and contamination of public benchmarks in training data. No public figure tells you its size for your workload; a private eval does.

### What does a SWE-bench Verified score mean?

The share of 500 human-screened Python GitHub issues for which the agent's patch makes the issue's tests pass without breaking others. The official board's top entry is 79.2% (December 2025). OpenAI stopped reporting it in February 2026, citing flawed tests and contamination. It first pointed to SWE-Bench Pro instead, then in July 2026 estimated that about 30% of Pro's tasks are broken too.

### What are GAIA's three difficulty levels?

GAIA's 466 questions are graded by how many steps and tools they need. Level 1 needs few steps and little tool use, Level 2 several steps and tools, Level 3 long sequences of actions. Humans scored 92% in the 2023 paper. On 2026-12-04 the top test-set submission scores 94.35% overall, including 89.8% on Level 3.

### When should I use private benchmarks instead of public ones?

For any deployment decision. Sample your own tasks at random, fix the rubric first, and keep the harness equal across candidates. Use public scores only to choose which models enter your eval.

### What makes tau-bench different from other agent benchmarks?

τ-bench grades a customer-service agent on the final database state after a conversation with a simulated user, under a written policy, so a policy violation fails even if the user is satisfied. It reports pass^k, the chance of succeeding on every one of k tries. τ²-bench added a telecom domain where the user also acts, and τ³ added banking and voice in 2026.

### What is WebArena and why are scores so low?

WebArena has 812 tasks on self-hosted copies of a shop, its admin panel, a forum, GitLab, a map and Wikipedia. At launch the best GPT-4 agent scored 14.41% against 78.24% for humans. Scores are no longer low: the top self-reported entry is 86.1% (September 2026), and WebArena-Verified offers re-audited tasks and a harder subset.

### What is AgentHLE (Agents' Last Exam)?

AgentHLE is the earlier name and web address of Agents' Last Exam, a Berkeley RDI benchmark of long-horizon professional tasks in real software such as After Effects, Siemens NX and Unreal Engine. Its site reports more than 1,500 tasks across 55 sub-industries, with a 5,000-task target.

### How many tasks do I need for a statistically reliable private benchmark?

For a pass rate near 50%, the 95% margin of error is about ±10 points with 100 tasks, ±7 with 200 and ±5 with 400. Run every candidate on the same tasks and compare them task by task, which detects smaller differences than two separate rates. Below about 50 tasks the margin is around ±14 points, too wide to choose between similar models.
