---
title: AI 代理平台 — 部署安全代理
description: >-
  OpenLegion 在暫時的沙箱中執行程式碼。 將憑證保存在模型以外，指定哪些工具須經核准，並為每位客戶設定支出上限。
slug: /learn/ai-agent-platform
primary_keyword: ai 代理平台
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

# 為生產而生的 AI 代理平台

多數團隊從框架開始。他們串起 LangGraph 節點或 CrewAI crews,做出能跑的 Demo,然後撞牆:誰管容器?API 金鑰放哪?要怎麼阻止流氓代理在一夜之間燒掉 $500 token?

客戶可以直接在您的應用程式中使用 AI 代理，代理則能呼叫您自己的函式。OpenLegion 負責執行代理、隔離各客戶的工作區，並在工作完成後回傳執行紀錄。 OpenLegion 在暫時的沙箱中執行程式碼。

<!-- SCHEMA: DefinitionBlock -->

> **什麼是 AI 代理平台?**
> AI 代理平台是用於在生產環境部署、編排與治理自主 AI 代理的代管基礎設施。與原始框架不同,平台處理隔離、憑證管理、成本控制與可觀測性,讓團隊無需從零打造 DevOps 就能交付代理。

## 重點摘要

- **平台,不是框架** — OpenLegion 管理執行、憑證、預算與核可。你管理代理邏輯。
- **金庫保管的憑證** — 憑證在模型之外注入,模型只持有一個代號。代理永不見原始金鑰。
- **程式碼執行** OpenLegion 在暫時的沙箱中執行程式碼。網頁搜尋與頁面擷取會在沙箱外的 OpenLegion 伺服器上執行。
- **每位客戶一個上限，與您的方案相符** 為每個工作區設定每月與每日上限，可設為硬性或彈性，並在您客戶的方案續約當日重置。新的工作區會採用您範本的預設上限。
- **模型預設** App 提供 Fast 和 Thorough 兩種模式。
- 需要專業分工時，你可以自行新增專業代理並指定其角色。
- **內建工具組** 工作區範本決定代理可以使用哪些工具。
- **持久化代理記憶** — 代理跨會話記憶,具向量搜尋、工作區檔案與錯誤學習。脈絡自動管理。

## 代管 vs 自我託管:何時各自合適

AI 代理框架與 AI 代理平台的區別在部署時最重要。框架給你基礎元件 — 代理定義、工具整合、對話模式。平台給你生產層:代理在哪裡執行、如何存取憑證、什麼能阻止它們失控。

**自我託管框架**(LangGraph、CrewAI、AutoGen)給你最大控制。你擁有基礎設施。你配置容器。你打造憑證管線。這在你的團隊有專責 DevOps 量能,以及代理需要深度整合既有基礎設施時可行。

**代管 AI 代理平台** 處理營運層,讓團隊聚焦於代理邏輯。已封存的 V1 引擎原始碼採用 PolyForm Perimeter License 1.0.1 授權。目前的 App 和 Platform 均由 OpenLegion 託管。

問題不在於哪個「比較好」,而在於團隊應該把工程小時花在代理安全基礎設施,還是代理本身。

### 何時自我託管合適

- 你有嚴格的資料居住地需求,排除任何代管服務
- 你的代理需要與既有 on-prem 基礎設施深度整合
- 你的團隊已運作 Kubernetes 叢集,具成熟 DevOps 實務
- 你需要在代管平台未公開的層級客製化執行環境

### 何時代管 AI 代理平台合適

- 你需要在數天內、而非數月,讓代理進生產
- 你的團隊 1-5 人,無法投入專責基礎設施人力
- 你需要 [AI 代理安全](/learn/ai-agent-security) 保證,但不想自己打造
- 你想要成本控制與請求追蹤,且不必手動檢測一切

## 模型預設系統 — 為何重要

多數代管 AI 平台把模型選擇丟給你:挑供應商、接金鑰、輪替金鑰、供應商改版時重新調校。這造成兩個問題:成本不透明與供應商鎖定。

App 提供 Fast 和 Thorough 兩種模式。

這在三方面很重要:

**成本透明。** 每個工作區都直接從帳本回報已用、已預留與剩餘的點數，因此您介面中的「剩餘點數」永遠正確。

**模型彈性。** 使用 App 的 Pro 方案時，你可以使用自己的 Anthropic 或 OpenAI 模型金鑰。

**無鎖定。** 若你離開 OpenLegion,你可以匯出整個工作區 — 代理、任務、收據與交付成果 — 並抹除留下的資料。沒有需要遷移的專有模型層。

## 適合誰

### 打造代理產品的獨立開發者

串接應用程式的登入流程，讓每位客戶登入後進入各自獨立的工作區。將函式開放為工具。處理請求的程式可根據已簽署的請求，辨識這次呼叫對應的客戶。

### 快速交付的新創團隊

OpenLegion 會向有意合作的夥伴個別提供 Platform 報價。[閱讀 Platform 快速入門指南](https://platform.openlegion.ai/docs/quickstart)。

### 企業安全團隊

每個工作區的資料在資料庫本身即已隔離，並針對它執行跨租戶測試。執行動作前，平台會記錄輸入參數，並依範本政策檢查。動作完成後會產生收據。 [AI 代理安全](/learn/ai-agent-security)

## 生產就緒度:OpenLegion 處理 vs DIY

| 能力 | DIY(僅框架) | OpenLegion |
|---|---|---|
| **代理執行時** | 你配置 Docker、管理映像、處理網路 | OpenLegion 在暫時的沙箱中執行程式碼。 |
| **憑證管理** | 環境變數或自訂金庫整合 | 金庫保管的憑證在模型之外注入 — 代理永不見原始金鑰 |
| **成本控制** | 手動追蹤、無硬性上限 | 每位客戶一個上限，與您的方案相符 |
| **編排** | 自寫路由邏輯或使用 LLM 式路由 | 執行動作前，平台會記錄輸入參數，並依範本政策檢查。動作完成後會產生收據。 |
| **可觀測性** | 整合 LangSmith、Datadog 或自訂日誌 | 內建儀表板,具即時串流、成本圖表、請求追蹤 |
| **多通路部署** | 為每個通路打造整合 | App 網頁聊天 |
| **瀏覽器自動化** | 配置 Playwright/Puppeteer、管理 Chrome 實例 | 互動式瀏覽器工具需要部署環境支援，並取得相應網站的存取許可。 |
| **工具可擴展性** | 打造自訂整合或使用 LangChain 工具 | 工作區範本決定代理可以使用哪些工具。 |
| **代理記憶** | 打造自訂 RAG 或狀態管理 | 每代理持久化向量記憶,具自動脈絡管理 |
| **模型容錯切換** | 每供應商自訂重試邏輯 | App 提供 Fast 和 Thorough 兩種模式。 |

總結:若你正在評估 [AI 代理框架](/learn/ai-agent-frameworks) 並發現自己在建構的基礎設施比代理邏輯還多,你正在用框架工具解平台問題。OpenLegion 處理平台層,讓你能聚焦於代理實際做什麼。

## 內建工具可擴展性

工作區範本決定代理可以使用哪些工具。將函式開放為工具。處理請求的程式可根據已簽署的請求，辨識這次呼叫對應的客戶。

執行動作前，平台會記錄輸入參數，並依範本政策檢查。動作完成後會產生收據。

## 持久化代理記憶

OpenLegion 中的代理使用向量搜尋、工作區檔案與錯誤學習,跨會話維持記憶。當代理遇到問題並解決時,解法會被儲存並於未來會話中召回 — 降低重複失敗並隨時間提升執行品質。

記憶以代理為範圍,並與其他每個代理、其他每個工作區隔離。自動脈絡管理藉由僅呈現與當前任務相關的記憶來維持 token 用量效率,而非載入整個對話歷史。

## 架構:每個動作前的單一政策引擎

OpenLegion 將每個工作區分為四個信任邊界,加上一個擁有者決策層:

**不可信外部輸入。** 一次執行讀取不受信任的內容後，Platform 會以 ctx.tainted 標記後續的工具呼叫。工具可依此限制可執行的動作。

**代理的執行(不可信)。** OpenLegion 在暫時的沙箱中執行程式碼。網頁搜尋與頁面擷取會在沙箱外的 OpenLegion 伺服器上執行。

**政策引擎(可信)。** 執行動作前，平台會記錄輸入參數，並依範本政策檢查。動作完成後會產生收據。機密在靜態時加密，由代理層在模型之外注入，模型只持有代號。工具輸出在回傳途中會經過外洩掃描。

工具設定和範本政策決定哪些動作需要核准。有權限的使用者在工作區審核待核准的動作。

**僅限內部的控制平面。** 最受限階層:建立代理、授予工具權限與變更方案等管理操作,透過單一且限定於單一工作區的管理 API 進行。

這個架構意味著 [AI 代理編排](/learn/ai-agent-orchestration) 與安全不是分開的關切 — 它們是同一個系統。

## 開始使用

```text
1. 接受 OpenLegion App 邀請後，開啟的工作區中最初只有一位助理。
2. 向助理傳送任務需要有效的 App 方案。
3. 需要專業分工時，你可以自行新增專業代理並指定其角色。
```

[OpenLegion App](/app) 採邀請制。OpenLegion 會向有意合作的夥伴個別提供 [Platform](/pricing) 報價。

## CTA

**準備部署安全代理?**
[閱讀 Platform 快速入門指南](https://platform.openlegion.ai/docs/quickstart) | [V1 引擎文件（已封存）](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## 常見問題

### 什麼是 AI 代理平台?

AI 代理平台是處理執行自主 AI 代理營運關切的代管基礎設施:沙箱執行隔離、憑證管理、成本控制、編排與可觀測性。它位於 LangGraph 或 CrewAI 等框架之上,提供框架留給你處理的生產層。

### 生產環境最佳 AI 代理平台是什麼?

生產環境最佳 AI 代理平台取決於你的安全與營運需求。將憑證保存在模型以外，指定哪些工具須經核准，並為每位客戶設定支出上限。對於深度投入微軟生態圈的團隊,Azure AI Agent Service 值得評估。若想要最大彈性、願意投入更多 DIY,自我託管 LangGraph 搭配 LangSmith 提供強大可觀測性。

### 什麼是企業 AI 代理平台?

企業 AI 代理平台在基本代理編排之上加上治理、合規與安全控制。關鍵需求包括:憑證隔離(代理永不見原始 API 金鑰)、工作流程可追蹤性、防止成本失控的預算強制執行、角色式存取控制,以及支援資料居住地需求的部署選項。OpenLegion 的架構為要求這些控制的環境而設計。

### 我能用自己的 API 金鑰託管 AI 代理嗎?

使用 App 的 Pro 方案時，你可以使用自己的 Anthropic 或 OpenAI 模型金鑰。 App 提供 Fast 和 Thorough 兩種模式。

### 代管 vs 自我託管 AI 代理:差別是什麼?

代管 AI 代理平台為你處理容器佈建、憑證金庫、成本控制與可觀測性。自我託管意味著你在自有基礎設施上部署框架(LangGraph、CrewAI、AutoGen),並自行打造這些營運層。代管較快達到生產,且需較少 DevOps 投資。自我託管給予最大基礎設施控制。已封存的 V1 引擎原始碼採用 PolyForm Perimeter License 1.0.1 授權。目前的 App 和 Platform 均由 OpenLegion 託管。

### OpenLegion 與其他 AI 代理平台相比如何?

OpenLegion 在暫時的沙箱中執行程式碼。將憑證保存在模型以外，指定哪些工具須經核准，並為每位客戶設定支出上限。 [AI 代理框架](/learn/ai-agent-frameworks) · [框架比較](/learn/ai-agent-frameworks)

### OpenLegion 使用什麼授權?

已封存的 V1 引擎原始碼發布於 [GitHub](https://github.com/openlegion-ai/openlegion)，採用 PolyForm Perimeter License 1.0.1 授權。

### 我能多快部署第一個代理?

接受 OpenLegion App 邀請後，開啟的工作區中最初只有一位助理。向助理傳送任務需要有效的 App 方案。 [OpenLegion App](/app)

---

## 應包含的內部連結

| 錨點文字 | 目的地 |
|---|---|
| AI 代理平台 | /learn/ai-agent-platform |
| AI 代理編排 | /learn/ai-agent-orchestration |
| AI 代理框架比較 | /learn/ai-agent-frameworks |
| AI 代理安全 | /learn/ai-agent-security |
| OpenClaw 替代方案 | /openclaw-alternative |
| OpenLegion vs OpenClaw | /comparison/openclaw |
| 文件 | /docs |
| GitHub | https://github.com/openlegion-ai/openlegion |
