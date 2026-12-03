---
title: Mastra 替代方案—安全優先 AI 智能體平台比較
description: Mastra 是双重許可證、RBAC 魁于專有 ee/ 目錄、CVE-2025-61685 暴露凭据的 TypeScript 岂框架。比较 Mastra 替代方案。
slug: /comparison/mastra
primary_keyword: mastra 替代
secondary_keywords:
  - openlegion vs mastra
  - mastra 安全
  - mastra typescript 智能体
  - mastra 企業版
last_updated: "2026-05-26"
schema_types:
  - FAQPage
page_type: comparison
related:
  - /comparison/langgraph-vs-openlegion
  - /comparison/crewai
  - /comparison/autogen
  - /learn/ai-agent-security
  - /learn/ai-agent-frameworks
  - /learn/ai-agent-platform
---

# Mastra 替代方案：安全優先平台 vs TypeScript 优先框架

Mastra 是由 Gatsby 团队打造、拥有24,329 个 GitHub star 的 TypeScript 智能体框架。CVE-2025-61685（CVSS 6.5）通过 Cursor IDE 提示注入暴露凭据檔案，RBAC 和 Auth 锁在 Apache 2.0 下不可用的專有 ee/ 目錄中，两个安全 PR 截至 2026 年 5 月仍未合併。

<!-- SCHEMA: DefinitionBlock -->

> **什么是 Mastra？**
> Mastra 是 Kepler Software（Gatsby 团队）開發的开源 TypeScript 智能体框架，拥有24,329 个 GitHub star，2024 年 8 月發佈。基于双重許可證，为 JavaScript/TypeScript 開發者提供工作流編排、工具呼叫和 RAG 原语。

## 開發者寇找 Mastra 替代方案的原因

### CVE-2025-61685：通过 MCP Docs 服务器暴露凭据檔案

CVE-2025-61685（CVSS 6.5，CWE-548，2025 年 9 月 24 日）是 @mastra/mcp-docs-server 版本 ≤0.13.8 的目錄遍历漏洞。由 Liran Tal 发现，Cursor IDE 提示注入可绕过 readMdxContent 的验证，访问 ~/.aws/credentials、~/.config/、~/.cursor/ 檔案。Mastra 在 0.17.0 修復了该漏洞。

### 双重許可證：ee/ 付费壁后的安全功能

Mastra 的 Apache 2.0 許可證仅涵盖核心框架。ee/ 目錄包含 Auth 集成、RBAC 和适配器權限，属于專有财产。

**RBAC 是企業級功能。** 控制特定智能体的權限需要 ee/ 升级。

**Auth 集成属于專有。** ee/ 目錄包含 WorkOS AuthKit（@workos/authkit-session）和 better-auth OAuth 流程。

### 企业 Auth 堆栈中未合併的安全 PR

**CVE-2026-42565（CVSS 4.3）**：@workos/authkit-session 中的开放重定向。允许通过可信域名重定向链进行钓鱼攻击。

**GHSA-wxw3-q3m9-c3jr（CVSS 5.3）**：better-auth 中的 OAuth CSRF。OAuth 回调处理中存在未修復的 CSRF 漏洞。
## OpenLegion 的观点：三个结构性安全缺口

**设计导致凭据暴露。** Mastra 智能体通过环境变量接收凭据。CVE-2025-61685 表明，即使智能体代码本身干净，周边工具鏈也可到达凭据。OpenLegion 将凭据存放在金库中，並在模型之外注入：任何一次智能体执行都不会收到明文 API 密鑰。

**安全功能需付费升级。** RBAC、适配器访问控制和 Auth 集成需要專有 ee/ 層。OpenLegion 的凭据金库、沙箱任务执行和每个智能体的工具授權是所有用戶的核心功能。

**付费層存在未修復的 Auth 漏洞。** CVE-2026-42565 和 GHSA-wxw3-q3m9-c3jr 在企业 ee/ 目錄的 Auth 依赖项中。OpenLegion 从根本上移除了这一类暴露：智能体从不持有凭据，金库在模型之外注入凭据。

## Mastra vs OpenLegion: 對比表

| **維度** | **Mastra** | **OpenLegion** |
|---|---|---|
| **語言支援** | 仅 TypeScript | TypeScript SDK, HTTP API |
| **許可證** | Apache 2.0（核心）+ 專有 ee/ | 已封存的 V1 引擎 (PolyForm Perimeter 1.0.1) |
| **GitHub star** | 24,329（2026 年 5 月） | 預發佈 |
| **憑證模型** | 环境变量 — 智能体持有密鑰 | 金库保管 — 智能体不持有密鑰 |
| **智能体隢離** | 進程级别 | 每项任务一次沙箱执行 |
| **RBAC** | 仅專有 ee/ 層 | 每个智能体的工具与金库授權（所有用戶） |
| **CVE 记录** | CVE-2025-61685（CVSS 6.5）+ 2 个未关闭 PR | 預發佈 |
| **Auth** | WorkOS AuthKit / better-auth（仅 ee/） | 獲邀的 Google 帳戶 登入；凭据留在金库中 |
| **預算控制** | 无 | 每个智能体的点数預算 |
| **多智能体** | 工作流編排 | 目标，接著任务，接著智能体，并可委派 |
| **未關閉 Issue** | 433（2026 年 5 月 26 日） | 預發佈 |

## 仅支持 TypeScript：实务影响

Mastra 是 TypeScript-first 设计，目前仅支持 TypeScript。需要 Python 的团队不适合使用。LangGraph、CrewAI 和 AutoGen 均原生支持 Python；OpenLegion 则完全不需要 SDK。

TypeScript 全栈团队的開發体验非常好。工具模式類型推断、Node.js 生态笼紧密集成、熟悉的 async/await 模式提供了公蒸的開發体验。

## 安全架构：金库代理 vs 环境变量

Mastra 智能体通过 process.env 接收 LLM API 密鑰和服务凭据。CVE-2025-61685 表明 @mastra/mcp-docs-server 的目錄遍历可到达 ~/.aws/credentials。

OpenLegion 的凭据金库位于模型之外、智能体与其呼叫的服务之间。智能体的工具呼叫只携带一个代号，平台解析代号後将凭据注入对外请求。模型永远不会收到凭据字符串。详细分析请参阅 [AI 智能体安全：凭据隢離与容器加固](/learn/ai-agent-security)。

## 作为 Mastra 替代方案的 OpenLegion

通过目标、任务与智能体进行多智能体协同，并具备事件唤醒与委派。金库在模型之外注入凭据。每项任务一次沙箱执行。每个智能体的点数預算。模型以預設組合挑选 — Smartest、Smart 或 Normal。

OpenLegion Platform 提供 TypeScript SDK `@openlegion/platform` 和供其他後端使用的 HTTP API。工具函式在您自己的服務中執行。社群規模小於 Mastra 的 24,329 顆星。

[了解 AI 智能体平台超越框架的价值](/learn/ai-agent-platform)。另请参阅 [OpenLegion vs LangGraph](/comparison/langgraph-vs-openlegion)、[OpenLegion vs CrewAI](/comparison/crewai)、[OpenLegion vs AutoGen](/comparison/autogen)。[2026 年 AI 智能体框架对比](/learn/ai-agent-frameworks)提供全景视图。
<!-- SCHEMA: FAQPage -->

## 常见问题

### Mastra 是什么？谁開發的？

Mastra 是 Kepler Software（Gatsby 团队）自 2024 年 8 月起開發的 TypeScript 智能体框架，拥有24,329 个 GitHub star。基于双重許可證，为 TypeScript 開發者提供工作流編排、工具呼叫和 RAG 原语。

### Mastra 的 CVE-2025-61685 是什么？

CVE-2025-61685（CVSS 6.5，2025 年 9 月 24 日）是由 Liran Tal 发现的 @mastra/mcp-docs-server ≤0.13.8 目錄遍历漏洞。Cursor IDE 提示注入绕过 readMdxContent 的路径验证，暴露 ~/.aws/credentials、~/.config/、~/.cursor/ 檔案。Mastra 在 0.17.0 修復了该漏洞。

### Mastra 免费層有 RBAC 吗？

没有。RBAC、适配器權限和 Auth 集成均在 Mastra 專有 ee/ 目錄中， Apache 2.0 开源許可證下不可用。OpenLegion 将每个智能体的工具授權和金库保管的凭据作为核心平台功能向所有用戶提供。

### 2026 年 5 月，Mastra 有哪些未修復的安全问题？

Mastra 企业 Auth 堆栈中有两个安全 PR 仍未合併：CVE-2026-42565（CVSS 4.3，@workos/authkit-session 开放重定向）和 GHSA-wxw3-q3m9-c3jr（CVSS 5.3，better-auth OAuth CSRF）。截至 2026 年 5 月 26 日，均未合併。

### TypeScript 開發者能使用 OpenLegion 吗？

OpenLegion Platform 提供 TypeScript SDK `@openlegion/platform` 和供其他後端使用的 HTTP API。工具函式在您自己的服務中執行。

### Mastra 生产环境够稳定吗？

Mastra 拥有24,329 个 GitHub star 和自 2024 年 8 月以来活跃的開發，2026 年 5 月 26 日有 433 个未關閉 Issue。生产环境采用 Mastra 的团队应固定到稳定版本、将 @mastra/mcp-docs-server 升级到 0.17.0+，并在依赖企业 Auth 功能前计划修復 CVE-2026-42565 和 GHSA-wxw3-q3m9-c3jr。

## 開始使用

[OpenLegion App](/app) | [閱讀 Platform 快速入門指南](https://platform.openlegion.ai/docs/quickstart) | [OpenLegion vs LangGraph — 安全架构与 CVE 历史对比](/comparison/langgraph-vs-openlegion)
