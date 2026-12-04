---
title: "AgentOps：功能、價格與替代方案（2026）"
description: "AgentOps 的功能、SDK、價格與發布活躍度，它在 AI 代理可觀測性中的定位，以及主要的 AgentOps 替代方案。2026 年 12 月查核。"
slug: /comparison/agentops
primary_keyword: agentops
secondary_keywords:
  - agentops 替代方案
  - agentops 替代工具
  - agentops 價格
  - ai 代理可觀測性
  - agentops vs langfuse
  - agentops 競品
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

# AgentOps：功能、價格與 AgentOps 替代方案

AgentOps 是一款 AI 代理的可觀測性工具：一個記錄代理行為的 Python SDK，加上一個儀表板，用來重播每次執行及其中的 LLM 呼叫、工具呼叫與成本。本頁說明它的運作方式、費用、維護活躍度，以及在 AI 代理可觀測性方面值得考慮的 AgentOps 替代方案。關於 AgentOps 與其他工具的每一項事實，都已於 2026-12-04 在各自的官方網站上查核。

<!-- SCHEMA: DefinitionBlock -->

> **什麼是 AgentOps？**
> AgentOps 是 AgentOps-AI 推出的 AI 代理可觀測性與除錯平台。其開源 SDK（MIT，Python）會檢測（instrument）代理框架與 LLM 用戶端，並將追蹤資料送到 AgentOps 儀表板，儀表板會顯示工作階段重播、執行圖、token 數量與成本。其 README 形容它協助開發者 "build, evaluate, and monitor AI agents"（建構、評估與監控 AI 代理）。這個 SDK 建立在 OpenTelemetry 之上。

## AgentOps 概覽

| | AgentOps（2026-12-04 查核） |
|---|---|
| **是什麼** | 可觀測性 SDK，加上用來檢視代理執行的託管儀表板 |
| **主要功能** | 工作階段與追蹤重播（"time travel debugging"，時間旅行除錯）、執行圖、token 與成本追蹤、以已儲存的補全結果進行微調 |
| **SDK** | Python 套件 `agentops`；一個 TypeScript SDK（npm 上的 `agentops`，v0.1.0） |
| **檢測方式** | 以 OpenTelemetry 為基礎；提供 `@agent`、`@tool`、`@trace` 等裝飾器 |
| **整合** | OpenAI、Anthropic、OpenAI Agents SDK、CrewAI、AutoGen/AG2、LangChain、LangGraph、LlamaIndex、Google ADK、Agno、Haystack、LiteLLM、Smolagents 等 |
| **授權** | SDK：MIT。可自架應用程式的 `app/LICENSE` 檔案是 Elastic License 2.0（README 寫的是 MIT） |
| **最新 Python 版本** | 0.4.21，2025-08-29 |
| **GitHub** | 5,985 顆星，665 個 fork |
| **價格** | Basic 免費，最多 5,000 個事件；Pro 每月 $40 起；Enterprise 客製報價 |

來源：[AgentOps GitHub](https://github.com/AgentOps-AI/agentops)、[PyPI](https://pypi.org/project/agentops/)、[AgentOps 文件](https://docs.agentops.ai/)、[agentops.ai](https://www.agentops.ai/)。

## AgentOps 的運作方式

安裝 SDK 後，用 API 金鑰呼叫 `agentops.init()`，金鑰可以直接傳入，也可以從 `AGENTOPS_API_KEY` 環境變數讀取（[快速入門](https://docs.agentops.ai/v2/quickstart)）。之後，支援的 LLM 用戶端與框架會自動被檢測，它們的呼叫會以 span 的形式出現在追蹤中。

針對你自己的程式碼，SDK 提供了裝飾器。`@agent`、`@task`、`@workflow`、`@tool` 與 `@trace` 用來標記函式，讓它們連同輸入、輸出與耗時一起出現在追蹤樹中。較舊的 `@session` 裝飾器已被棄用，改用 `@trace`。如果關閉自動工作階段（`auto_start_session=False`），在你自行啟動追蹤之前，不會記錄任何內容。

由於 SDK 建立在 OpenTelemetry 之上（[核心概念](https://docs.agentops.ai/v2/concepts/core-concepts)），它記錄的是標準 span。儀表板會把這些 span 轉成工作階段檢視：每次 LLM 呼叫與工具呼叫的時間軸、提示詞與補全內容、token 數量、延遲與估算成本，以及一張呈現各步驟關係的圖。

AgentOps 只負責觀測，不負責執行你的代理。迴圈仍由你的框架執行，憑證仍由框架持有，每個工具能做什麼也仍由框架決定。這讓它很容易加進現有系統，也代表它能涵蓋你已經在用的任何框架。

## AgentOps 價格

以下內容取自 [agentops.ai](https://www.agentops.ai/) 的價格區塊，2026 年 12 月查核（舊的 `/pricing` 網址現在會回傳 404）：

- **Basic，每月 $0：** 最多 5,000 個事件，包含 SDK、成本追蹤與重播分析。
- **Pro，每月 $40 起：** 用多少付多少，事件數與日誌保留不限，工作階段與事件匯出，角色型權限，Slack 與電子郵件支援。
- **Enterprise，客製報價：** SLA、SSO、地端部署以及在 AWS、GCP 或 Azure 上自架、自訂保留期，以及頁面列出的合規計畫（SOC 2、HIPAA、NIST AI RMF）。

頁面沒有說明 Basic 方案的保留期。在 Enterprise 之外，也可以透過儲存庫的 `app/` 資料夾自架（API、儀表板、ClickHouse、Supabase 與一個 OpenTelemetry collector），適用 Elastic License 2.0：這個授權允許自架，但不允許把軟體當成託管服務提供給他人。

## AgentOps 還有在維護嗎？

採用之前請先確認這一點。截至 2026-12-04：

- 最新的 Python SDK 版本是 0.4.21，發布於 2025-08-29。
- 儲存庫最近三次 commit 的日期是 2025-10-23、2026-03-19 與 2026-06-25。
- TypeScript SDK 版本為 v0.1.0（2025 年 6 月）。

託管服務仍在運作，SDK 也仍可搭配它列出的整合使用。但代理框架每個月都在變，一個超過一年沒有發布新版本的檢測函式庫，可能跟不上框架的新版本。如果選擇 AgentOps，請鎖定版本，並測試你所依賴的整合。如果是從頭開始，選擇仍在積極發布的工具，或直接使用 OpenTelemetry，可以降低這個風險。

## AI 代理可觀測性：該注意什麼

AI 代理可觀測性是指為每次執行記錄足夠的資訊，好在事後回答三個問題：代理做了什麼、為什麼這樣做、花了多少錢。對代理來說，基本單位是一條軌跡，而不是一次請求：一次執行可能發出多次模型呼叫、呼叫具有副作用的工具，還可能形成迴圈。我們的 [AI 代理可觀測性](/learn/ai-agent-observability) 指南深入介紹了這些訊號。比較工具時，請檢查以下幾點：

- **追蹤結構。** 為代理、每次模型呼叫與每次工具呼叫產生巢狀 span，並附上輸入與輸出，這樣才能重播一次執行。
- **成本與 token**：依呼叫、依執行、依使用者或客戶統計。
- **評估。** 能否為執行評分、從正式環境的追蹤建立資料集、比較不同版本？AgentOps 著重於重播與成本；有幾個替代方案則是以評估為核心打造的。
- **OpenTelemetry。** OpenTelemetry GenAI 語意慣例定義了 `invoke_agent`、`execute_tool` 等代理 span。這些慣例已搬到獨立的儲存庫，其第一個獨立版本 v0.1.0 於 2026-11-21 發布，目前仍處於 "Development" 狀態（[semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai)）。屬性名稱預期還會變動。
- **資料處理。** 追蹤中包含提示詞、檢索到的文件與工具輸出，其中常常含有個人資料。請確認保留期、遮罩方式與資料存放位置，或者選擇自架。
- **託管方式與授權。** 可自架的開源、原始碼可用（source-available），還是只有 SaaS。

## AgentOps 替代方案

以下每一項都已於 2026-12-04 在廠商網站或儲存庫上查核。價格為入門價，不是完整價目表。

- **Langfuse。** 開源的 LLM 與代理可觀測性工具，提供追蹤、提示詞管理與評估。除了 `ee/` 資料夾以外採用 MIT 授權，可用 Docker 自架，GitHub 38,183 顆星。Cloud Hobby 免費，每月 50,000 個單位；Core 每月 $29（[價格](https://langfuse.com/pricing)）。接受 OpenTelemetry 追蹤。是取代 AgentOps 最接近的開源選擇。
- **LangSmith。** LangChain Inc. 的託管追蹤、評估與部署平台，不用 LangChain 也能使用，並支援 OpenTelemetry。Developer 免費，1 個席次，每月 5,000 筆基礎追蹤；Plus 每席次每月 $39（[價格](https://www.langchain.com/pricing)）。自架是 Enterprise 選項。
- **Arize Phoenix。** 建立在 OpenTelemetry 與 OpenInference 之上的開源追蹤與評估工具，可免費自架且沒有功能限制，採用 Elastic License 2.0（12,533 顆星）。託管產品 Arize AX 有免費方案，每月 25,000 個 span，Pro 每月 $50（[價格](https://arize.com/pricing/)）。
- **Opik（Comet）。** 採用 Apache 2.0 的開源追蹤與評估工具，可免費完整自架（23,563 顆星）。Cloud Free 每月 25,000 個 span；Pro 每月 $19（[價格](https://www.comet.com/site/pricing/)）。
- **Braintrust。** 託管的評估與可觀測性平台，著重於評估、資料集與提示詞實驗。Starter 免費，含 1 GB 處理資料；Pro 每月 $249（[價格](https://www.braintrust.dev/pricing)）。接受 OpenTelemetry。如果評估是主要工作，就選它。
- **Pydantic Logfire。** 以 OpenTelemetry 包裝層形式打造的可觀測性平台，SDK 採用 MIT，伺服器端為閉源（自架需要企業授權）。Personal 免費，每月 1,000 萬筆記錄；Team 每月 $49（[價格](https://pydantic.dev/pricing)）。如果想把代理追蹤和應用程式追蹤放在一起，它是不錯的選擇。
- **Laminar。** 開源的 AI 代理可觀測性工具，採用 Apache 2.0，可自架（3,546 顆星）。免費雲端方案含 1 GB 資料；Pro 每月 $30（[價格](https://www.lmnr.ai/pricing)）。
- **Datadog LLM Observability。** 適合已經在用 Datadog 的團隊。免費方案每月最多 40,000 個 LLM span；Pro 每月 $160，含 100,000 個 LLM span，按年計費，而且只對 LLM span 計費（[價格](https://www.datadoghq.com/pricing/?product=llm-observability)）。接受 OpenTelemetry GenAI 追蹤。

兩個過去的熱門選擇已經易主：Helicone 的網站表示它 "is now part of Experiential Labs"（現已成為 Experiential Labs 的一部分），OpenLLMetry 的開發商 Traceloop 則表示將加入 ServiceNow。兩個專案都仍然是開源的。

## OpenLegion 的看法

對大多數要取代 AgentOps 的團隊來說，決定很簡單。如果想要可以自架的開源工具，從 Langfuse、Phoenix 或 Opik 開始。如果評估是主要工作，看看 Braintrust 或 LangSmith。如果已經在付費使用 Datadog 或在用 Logfire，就把代理追蹤留在那裡。無論哪種情況，都盡可能用 OpenTelemetry 做檢測，這樣日後更換廠商時只需要換 exporter，而不必改程式碼。

本頁較早的版本主張 AgentOps 不安全，理由是它的 API 金鑰放在代理的執行環境中。這個說法並不公平。可觀測性金鑰是用來寫入遙測資料的金鑰，這類工具都需要一把。真正要決定的是：哪個工具能記錄你需要的內容、誰來儲存你的追蹤資料，以及工具的維護有多積極。

## OpenLegion 的定位

OpenLegion 不是可觀測性工具，也無法追蹤你在其他地方執行的代理。OpenLegion Platform 是一個託管執行環境，用來把代理放進你自己的產品中，每位客戶一個工作區。由於代理是由 Platform 執行，它不需要額外檢測就能記錄每次執行做了什麼：

- **執行。** 每次執行是由什麼觸發（一則訊息、一個排程、一次 API 呼叫、一次核准）、執行狀態與成本。Platform 主控台會逐步顯示每次執行，包括其中的模型呼叫與動作。
- **動作與收據。** 代理要求的每一個副作用都會在執行前儲存，包括工具、輸入、政策的決定，以及完成後的收據（[運作方式](https://platform.openlegion.ai/docs/how-it-works)）。
- **事件。** `run.completed`、`run.failed`、`action.requires_approval` 等，可以用 `GET /events` 讀取，並經簽章後傳送到你的 webhook（[事件與復原](https://docs.openlegion.ai/platform/events-and-recovery)）。
- **每位客戶的成本。** 執行、收據與用量資料列都會回報 `cost_micro`，每個工作區都有自己的每日上限與週期上限。

它不提供的：OpenTelemetry 匯出、用於你其他服務的通用追蹤檢視器，或評估套件。如果你在 Platform 上開發，又需要評估或跨服務追蹤，技術堆疊的其餘部分仍需要使用上面其中一個工具。

**選擇 AgentOps 或上面的某個替代方案**：當你在某個框架上執行自己的代理，並需要看清楚它內部的狀況時。**考慮 OpenLegion Platform**：當你要在 SaaS 產品中加入代理，又不想自己打造每位客戶的工作區、預算與核准流程時；執行記錄也一併內建。

## CTA

**在測試工作區中查看一次執行、它的動作與對應的收據。**
[閱讀 Platform 快速入門](https://platform.openlegion.ai/docs/quickstart) | [AI 代理可觀測性指南](/learn/ai-agent-observability) | [查看所有比較](/comparison)

---

<!-- SCHEMA: FAQPage -->

## 常見問題

### AgentOps 是用來做什麼的？

AgentOps 用來監控與除錯 AI 代理。它的 Python SDK 會記錄來自 CrewAI、OpenAI Agents SDK、LangChain、AutoGen 等框架的 LLM 呼叫、工具呼叫與成本，儀表板則會逐步重播每個工作階段。開發者用它找出執行失敗的原因、哪個步驟較慢，以及一次執行花了多少錢。

### AgentOps 是免費的嗎？

它有免費方案。Basic 每月 $0，最多 5,000 個事件。Pro 每月 $40 起，用多少付多少，事件數與保留期不限。Enterprise 為客製報價，增加 SSO、自架與地端部署。SDK 採用 MIT 授權，應用程式可在 Elastic License 2.0 下自架（2026 年 12 月查核）。

### AgentOps 是開源的嗎？

部分是。Python SDK 採用 MIT 授權。儲存庫的 `app/` 資料夾中還包含儀表板與 API 後端，其授權檔案是 Elastic License 2.0，這是一種原始碼可用授權，允許自架，但不允許將它當成託管服務轉售。README 寫的是該應用程式採用 MIT，因此請檢查你所部署版本的授權檔案。

### AgentOps 有使用 OpenTelemetry 嗎？

有。AgentOps 的文件表示 SDK 建立在 OpenTelemetry 之上，它依賴 OpenTelemetry SDK 與 OTLP exporter。它的追蹤是標準 span。針對代理 span（例如 `invoke_agent` 與 `execute_tool`）的 OpenTelemetry GenAI 語意慣例仍處於 Development 狀態，因此各工具中的屬性名稱可能會變動。

### 最好的 AgentOps 替代方案有哪些？

開源與自架：Langfuse、Arize Phoenix、Opik 與 Laminar。以評估為主的工作：Braintrust 與 LangSmith。已經在使用某個平台的團隊：Datadog LLM Observability 或 Pydantic Logfire。依照是否需要自架、評估有多核心，以及你使用哪些框架來選擇。

### 什麼是 AI 代理可觀測性？

AI 代理可觀測性是指以足以重播的細節記錄每次代理執行：每次模型呼叫、工具呼叫、輸入、輸出、決策、token 數量與成本，並將它們串成一條軌跡。它與 LLM 監控不同，因為代理的路徑是在執行時才決定的，可能包含許多步驟與副作用。我們的 [AI 代理可觀測性指南](/learn/ai-agent-observability) 說明了需要追蹤哪些內容。

### 可以把 AgentOps 和 OpenLegion 搭配使用嗎？

對於在 OpenLegion Platform 上執行的代理不行：AgentOps 檢測的是你行程中的 Python 程式碼，而 Platform 代理是在 OpenLegion 的伺服器上執行。Platform 會自行記錄執行、動作、收據、事件與成本。對於你在自己的服務中執行的代理與 LLM 呼叫，仍然可以使用 AgentOps 或其替代方案。

## Related Pages

- [AI 代理可觀測性：正式環境中該追蹤什麼](/learn/ai-agent-observability)
- [LLM 可觀測性](/learn/llm-observability)
- [AI 代理監控](/learn/ai-agent-monitoring)
- [AI 代理除錯](/learn/ai-agent-debugging)
- [LangChain 替代方案：框架與平台](/comparison/langchain-vs-openlegion)
- [AI 代理稽核日誌](/learn/ai-agent-audit-log)
