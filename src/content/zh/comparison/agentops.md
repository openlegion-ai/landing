---
title: "AgentOps：功能、定价与替代方案（2026）"
description: "AgentOps 的功能、SDK、定价与发布活跃度，它在 AI 智能体可观测性中的位置，以及主要的 AgentOps 替代方案。2026 年 12 月核实。"
slug: /comparison/agentops
primary_keyword: agentops
secondary_keywords:
  - agentops 替代方案
  - agentops 替代品
  - agentops 定价
  - ai 智能体可观测性
  - agentops vs langfuse
  - agentops 竞品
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

# AgentOps：功能、定价与 AgentOps 替代方案

AgentOps 是一款面向 AI 智能体的可观测性工具：一个记录智能体行为的 Python SDK，加上一个仪表板，用于回放每次运行及其中的 LLM 调用、工具调用和成本。本页介绍它的工作方式、费用、维护活跃度，以及在 AI 智能体可观测性方面值得考虑的 AgentOps 替代方案。关于 AgentOps 和其他工具的每一项事实，都已于 2026-12-04 在各自的官方网站上核实。

<!-- SCHEMA: DefinitionBlock -->

> **什么是 AgentOps？**
> AgentOps 是 AgentOps-AI 推出的 AI 智能体可观测性与调试平台。其开源 SDK（MIT，Python）对智能体框架和 LLM 客户端进行插桩，并将追踪数据发送到 AgentOps 仪表板，仪表板展示会话回放、执行图、token 数量和成本。其 README 称它帮助开发者 "build, evaluate, and monitor AI agents"（构建、评估和监控 AI 智能体）。该 SDK 基于 OpenTelemetry 构建。

## AgentOps 概览

| | AgentOps（2026-12-04 核实） |
|---|---|
| **是什么** | 可观测性 SDK，加上用于查看智能体运行的托管仪表板 |
| **主要功能** | 会话与追踪回放（"time travel debugging"，时间旅行调试）、执行图、token 与成本追踪、基于已保存补全结果的微调 |
| **SDK** | Python 包 `agentops`；一个 TypeScript SDK（npm 上的 `agentops`，v0.1.0） |
| **插桩方式** | 基于 OpenTelemetry；提供 `@agent`、`@tool`、`@trace` 等装饰器 |
| **集成** | OpenAI、Anthropic、OpenAI Agents SDK、CrewAI、AutoGen/AG2、LangChain、LangGraph、LlamaIndex、Google ADK、Agno、Haystack、LiteLLM、Smolagents 等 |
| **许可证** | SDK：MIT。可自托管应用的 `app/LICENSE` 文件是 Elastic License 2.0（README 写的是 MIT） |
| **最新 Python 版本** | 0.4.21，2025-08-29 |
| **GitHub** | 5,985 星，665 个 fork |
| **价格** | Basic 免费，最多 5,000 个事件；Pro 每月 $40 起；Enterprise 定制 |

来源：[AgentOps GitHub](https://github.com/AgentOps-AI/agentops)、[PyPI](https://pypi.org/project/agentops/)、[AgentOps 文档](https://docs.agentops.ai/)、[agentops.ai](https://www.agentops.ai/)。

## AgentOps 的工作原理

安装 SDK 后，使用 API 密钥调用 `agentops.init()`，密钥可以直接传入，也可以从 `AGENTOPS_API_KEY` 环境变量读取（[快速入门](https://docs.agentops.ai/v2/quickstart)）。此后，受支持的 LLM 客户端和框架会被自动插桩，它们的调用会以 span 的形式出现在追踪中。

对于你自己的代码，SDK 提供了装饰器。`@agent`、`@task`、`@workflow`、`@tool` 和 `@trace` 用于标记函数，使它们连同输入、输出和耗时一起出现在追踪树中。较早的 `@session` 装饰器已弃用，改用 `@trace`。如果关闭自动会话（`auto_start_session=False`），在你自己启动追踪之前不会记录任何内容。

由于 SDK 基于 OpenTelemetry 构建（[核心概念](https://docs.agentops.ai/v2/concepts/core-concepts)），它记录的是标准 span。仪表板将这些 span 转换为会话视图：每次 LLM 调用和工具调用的时间线、提示词与补全内容、token 数量、延迟和估算成本，以及一张展示各步骤之间关系的图。

AgentOps 只负责观测，不负责运行你的智能体。循环仍由你的框架执行，凭证仍由框架持有，每个工具能做什么也仍由框架决定。这让它很容易加入现有系统，也意味着它能覆盖你已经在用的任何框架。

## AgentOps 定价

以下内容来自 [agentops.ai](https://www.agentops.ai/) 的定价部分，2026 年 12 月核实（旧的 `/pricing` URL 现在返回 404）：

- **Basic，每月 $0：** 最多 5,000 个事件，包含 SDK、成本追踪和回放分析。
- **Pro，每月 $40 起：** 按量付费，事件数和日志保留不限，会话与事件导出，基于角色的权限，Slack 和电子邮件支持。
- **Enterprise，定制：** SLA、SSO、本地部署以及在 AWS、GCP 或 Azure 上自托管、自定义保留期，以及页面列出的合规项目（SOC 2、HIPAA、NIST AI RMF）。

页面没有说明 Basic 套餐的保留期。在 Enterprise 之外，也可以通过仓库的 `app/` 文件夹自托管（API、仪表板、ClickHouse、Supabase 和一个 OpenTelemetry collector），适用 Elastic License 2.0：该许可证允许自托管，但不允许把软件作为托管服务提供给他人。

## AgentOps 还在维护吗？

采用之前请先确认这一点。截至 2026-12-04：

- 最新的 Python SDK 版本是 0.4.21，发布于 2025-08-29。
- 仓库最近三次提交的日期是 2025-10-23、2026-03-19 和 2026-06-25。
- TypeScript SDK 版本为 v0.1.0（2025 年 6 月）。

托管服务仍在运行，SDK 也仍然支持其列出的集成。但智能体框架每个月都在变化，一个一年多没有发布新版本的插桩库，可能跟不上框架的新版本。如果选择 AgentOps，请锁定版本，并测试你所依赖的集成。如果是从零开始，选择一个仍在活跃发布的工具，或者直接使用 OpenTelemetry，可以降低这种风险。

## AI 智能体可观测性：需要关注什么

AI 智能体可观测性是指为每次运行记录足够多的信息，以便事后回答三个问题：智能体做了什么、为什么这样做、花了多少钱。对智能体来说，基本单位是一条轨迹，而不是一次请求：一次运行可能发起多次模型调用、调用有副作用的工具，还可能循环。我们的 [AI 智能体可观测性](/learn/ai-agent-observability) 指南深入介绍了这些信号。比较工具时，请检查以下几点：

- **追踪结构。** 为智能体、每次模型调用和每次工具调用生成嵌套 span，并带有输入和输出，这样才能回放一次运行。
- **成本与 token**：按调用、按运行、按用户或客户统计。
- **评估。** 能否给运行打分、从生产追踪构建数据集、比较不同版本？AgentOps 侧重回放和成本；有几个替代方案则是围绕评估构建的。
- **OpenTelemetry。** OpenTelemetry GenAI 语义约定定义了 `invoke_agent`、`execute_tool` 等智能体 span。这些约定已迁移到独立仓库，其首个独立版本 v0.1.0 于 2026-11-21 发布，目前仍处于 "Development" 状态（[semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai)）。属性名预计还会变化。
- **数据处理。** 追踪中包含提示词、检索到的文档和工具输出，其中常常含有个人数据。请检查保留期、脱敏方式和数据存储位置，或者选择自托管。
- **托管方式与许可证。** 可自托管的开源、源码可用（source-available），还是仅提供 SaaS。

## AgentOps 替代方案

以下每一项都已于 2026-12-04 在厂商网站或仓库中核实。价格为起步价，并非完整价目表。

- **Langfuse。** 开源的 LLM 与智能体可观测性工具，提供追踪、提示词管理和评估。除 `ee/` 文件夹外采用 MIT 许可，可用 Docker 自托管，GitHub 38,183 星。Cloud Hobby 免费，每月 50,000 个单位；Core 每月 $29（[定价](https://langfuse.com/pricing)）。接受 OpenTelemetry 追踪。是替换 AgentOps 最接近的开源选择。
- **LangSmith。** LangChain Inc. 的托管追踪、评估和部署平台，不使用 LangChain 也能用，并支持 OpenTelemetry。Developer 免费，1 个席位，每月 5,000 条基础追踪；Plus 每席位每月 $39（[定价](https://www.langchain.com/pricing)）。自托管是 Enterprise 选项。
- **Arize Phoenix。** 基于 OpenTelemetry 和 OpenInference 的开源追踪与评估工具，可免费自托管且无功能限制，采用 Elastic License 2.0（12,533 星）。托管产品 Arize AX 有免费层，每月 25,000 个 span，Pro 每月 $50（[定价](https://arize.com/pricing/)）。
- **Opik（Comet）。** 采用 Apache 2.0 的开源追踪与评估工具，可免费完整自托管（23,563 星）。Cloud Free 每月 25,000 个 span；Pro 每月 $19（[定价](https://www.comet.com/site/pricing/)）。
- **Braintrust。** 托管的评估与可观测性平台，侧重评估、数据集和提示词实验。Starter 免费，含 1 GB 处理数据；Pro 每月 $249（[定价](https://www.braintrust.dev/pricing)）。接受 OpenTelemetry。如果评估是主要任务，可以选它。
- **Pydantic Logfire。** 以 OpenTelemetry 封装形式构建的可观测性平台，SDK 采用 MIT，服务端闭源（自托管需要企业许可）。Personal 免费，每月 1,000 万条记录；Team 每月 $49（[定价](https://pydantic.dev/pricing)）。如果希望智能体追踪与应用追踪放在一起，它是不错的选择。
- **Laminar。** 面向 AI 智能体的开源可观测性工具，采用 Apache 2.0，可自托管（3,546 星）。免费云层含 1 GB 数据；Pro 每月 $30（[定价](https://www.lmnr.ai/pricing)）。
- **Datadog LLM Observability。** 适合已经在用 Datadog 的团队。免费层每月最多 40,000 个 LLM span；Pro 每月 $160，含 100,000 个 LLM span，按年计费，且只对 LLM span 计费（[定价](https://www.datadoghq.com/pricing/?product=llm-observability)）。接受 OpenTelemetry GenAI 追踪。

两个曾经的热门选择已经易主：Helicone 的网站称它 "is now part of Experiential Labs"（现已成为 Experiential Labs 的一部分），OpenLLMetry 的开发方 Traceloop 则表示将加入 ServiceNow。两个项目都仍然开源。

## OpenLegion 的看法

对大多数要替换 AgentOps 的团队来说，决定很简单。如果想要能自托管的开源工具，从 Langfuse、Phoenix 或 Opik 开始。如果评估是主要任务，看看 Braintrust 或 LangSmith。如果已经在为 Datadog 付费或在用 Logfire，就把智能体追踪留在那里。无论哪种情况，都尽量用 OpenTelemetry 做插桩，这样以后更换厂商只需要更换 exporter，而不用改代码。

本页的早期版本认为 AgentOps 不安全，理由是它的 API 密钥位于智能体的运行环境中。这个说法并不公平。可观测性密钥是用于写入遥测数据的密钥，这类工具都需要一个。真正需要决定的是：哪个工具能记录你需要的内容，谁来存储你的追踪数据，以及工具的维护有多活跃。

## OpenLegion 的定位

OpenLegion 不是可观测性工具，也无法追踪你在其他地方运行的智能体。OpenLegion Platform 是一个托管运行时，用于把智能体放进你自己的产品中，每个客户一个工作区。由于智能体由 Platform 运行，它无需额外插桩就能记录每次运行做了什么：

- **运行。** 每次运行由什么触发（一条消息、一个计划任务、一次 API 调用、一次审批）、运行状态和成本。Platform 控制台会逐步展示每次运行，包括其中的模型调用和操作。
- **操作与回执。** 智能体请求的每个副作用都会在执行前保存，包括工具、输入、策略的决定，以及完成后的回执（[工作原理](https://platform.openlegion.ai/docs/how-it-works)）。
- **事件。** `run.completed`、`run.failed`、`action.requires_approval` 等，可通过 `GET /events` 读取，并经签名后投递到你的 webhook（[事件与恢复](https://docs.openlegion.ai/platform/events-and-recovery)）。
- **每个客户的成本。** 运行、回执和用量记录都会报告 `cost_micro`，每个工作区都有自己的每日上限和周期上限。

它不提供的：OpenTelemetry 导出、面向你其他服务的通用追踪查看器，或评估套件。如果你在 Platform 上构建，同时需要评估或跨服务追踪，技术栈的其余部分仍需要使用上面的某个工具。

**选择 AgentOps 或上面的某个替代方案**：当你在某个框架上运行自己的智能体，并需要看清其内部时。**考虑 OpenLegion Platform**：当你要为 SaaS 产品加入智能体，又不想自己构建按客户划分的工作区、预算和审批时；运行记录也一并包含在内。

## CTA

**在测试工作区中查看一次运行、它的操作及其回执。**
[阅读 Platform 快速入门](https://platform.openlegion.ai/docs/quickstart) | [AI 智能体可观测性指南](/learn/ai-agent-observability) | [查看所有对比](/comparison)

---

<!-- SCHEMA: FAQPage -->

## 常见问题

### AgentOps 是用来做什么的？

AgentOps 用于监控和调试 AI 智能体。它的 Python SDK 记录来自 CrewAI、OpenAI Agents SDK、LangChain、AutoGen 等框架的 LLM 调用、工具调用和成本，仪表板则逐步回放每个会话。开发者用它找出运行失败的原因、哪一步慢，以及一次运行花了多少钱。

### AgentOps 免费吗？

它有免费套餐。Basic 每月 $0，最多 5,000 个事件。Pro 每月 $40 起，按量付费，事件数和保留期不限。Enterprise 为定制价格，增加 SSO、自托管和本地部署。SDK 采用 MIT 许可，应用可在 Elastic License 2.0 下自托管（2026 年 12 月核实）。

### AgentOps 是开源的吗？

部分开源。Python SDK 采用 MIT 许可。仓库的 `app/` 文件夹中还包含仪表板和 API 后端，其许可证文件是 Elastic License 2.0，这是一种源码可用许可证，允许自托管，但不允许将其作为托管服务转售。README 称该应用采用 MIT，因此请检查你所部署版本的许可证文件。

### AgentOps 使用 OpenTelemetry 吗？

是的。AgentOps 的文档称 SDK 基于 OpenTelemetry 构建，它依赖 OpenTelemetry SDK 和 OTLP exporter。它的追踪是标准 span。针对智能体 span（如 `invoke_agent` 和 `execute_tool`）的 OpenTelemetry GenAI 语义约定仍处于 Development 状态，因此各工具中的属性名可能会变化。

### 最好的 AgentOps 替代方案有哪些？

开源与自托管：Langfuse、Arize Phoenix、Opik 和 Laminar。以评估为主的工作：Braintrust 和 LangSmith。已经在使用某个平台的团队：Datadog LLM Observability 或 Pydantic Logfire。根据是否需要自托管、评估有多核心，以及你使用哪些框架来选择。

### 什么是 AI 智能体可观测性？

AI 智能体可观测性是指以足以回放的细节记录每次智能体运行：每次模型调用、工具调用、输入、输出、决策、token 数量和成本，并将它们链接成一条轨迹。它不同于 LLM 监控，因为智能体的路径在运行时才确定，可能包含许多步骤和副作用。我们的 [AI 智能体可观测性指南](/learn/ai-agent-observability) 介绍了需要追踪哪些内容。

### 可以把 AgentOps 和 OpenLegion 一起使用吗？

对运行在 OpenLegion Platform 上的智能体不行：AgentOps 对你进程中的 Python 代码进行插桩，而 Platform 智能体运行在 OpenLegion 的服务器上。Platform 自己会记录运行、操作、回执、事件和成本。对于你在自己的服务中运行的智能体和 LLM 调用，仍然可以使用 AgentOps 或其替代方案。

## Related Pages

- [AI 智能体可观测性：生产环境中需要追踪什么](/learn/ai-agent-observability)
- [LLM 可观测性](/learn/llm-observability)
- [AI 智能体监控](/learn/ai-agent-monitoring)
- [AI 智能体调试](/learn/ai-agent-debugging)
- [LangChain 替代方案：框架与平台](/comparison/langchain-vs-openlegion)
- [AI 智能体审计日志](/learn/ai-agent-audit-log)
