---
title: "免自架主機的 OpenClaw 替代方案 | OpenLegion"
description: >-
  OpenClaw 免費又開源,但執行、更新和安全防護都得你自己來。OpenLegion App 是在瀏覽器中使用的託管 AI 團隊,採邀請制。一份誠實的比較,於 2026 年 12 月查核。
slug: /comparison/openclaw
primary_keyword: openclaw alternative
secondary_keywords:
  - openclaw alternatives
  - openlegion vs openclaw
  - openclaw vs openlegion
  - is openclaw safe
  - openclaw hosted
  - openclaw pricing
  - openclaw cost
  - openclaw security
  - openclaw cve
date_published: 2026-03
last_updated: 2026-12
schema_types:
  - FAQPage
related:
  - /openclaw-alternative
  - /comparison/manus-ai
  - /learn/human-in-the-loop-ai-agents
  - /learn/managed-ai-agent-hosting
---

# OpenLegion vs OpenClaw:免自架主機的 OpenClaw 替代方案

OpenClaw 是一款免費、開源的 AI 助理,你把它裝在自己的電腦或伺服器上執行,再透過 WhatsApp、Telegram、Slack 或 iMessage 與它對話。OpenLegion App 是一個不必安裝、託管或修補任何東西的 OpenClaw 替代方案:它是在你的網頁瀏覽器中運作的一支 AI 代理團隊,會在以你的名義行動之前先詢問你。它目前需要付費,且僅限受邀使用;而在價格、開放程度、觸及管道和社群方面,OpenClaw 都領先。

<!-- SCHEMA: DefinitionBlock -->

> **OpenLegion App 和 OpenClaw 有什麼不同?**
> OpenClaw 是開源軟體(MIT 授權),由你自己安裝和執行,可搭配任何你想用的模型,包括本機模型。你可以透過超過 30 個管道使用它,包括 WhatsApp 和 Telegram,另外還有它的桌面版和手機版 App。OpenLegion App 則是託管服務:你的代理在 OpenLegion 的伺服器上執行,你在網頁瀏覽器中使用它們,而且須受邀並訂閱付費方案才能使用。

## 重點摘要

- **費用:** OpenClaw 免費。你要付的是執行它的電腦,以及你所連接的 AI 模型。OpenLegion App 只有付費方案,模型用量已包含在方案的點數中,沒有免費方案,也沒有試用。
- **由誰執行:** OpenClaw 由你自己執行,或付費請第三方託管業者代勞。App 由 OpenLegion 執行,因此沒有需要你對外開放、更新或鎖緊防護的伺服器。
- **什麼會先詢問:** 在預設設定下,OpenClaw 的執行核准(exec approvals)會讓 shell 指令在它所在的機器上直接執行、不跳出提示,而且它的沙盒是關閉的。這兩項都可以更改。OpenLegion App 不提供 shell 給代理,並且會在以你的名義傳送、付款、刪除、在你連接的應用程式中進行大多數變更,或首次開啟某個網站之前先詢問你。
- **OpenClaw 領先之處:** 免費且開源、可用任何模型(包括本機模型)、資料留在你自己的硬體上、30 多個聊天管道外加桌面版和手機版 App,以及擁有約 396,000 顆 GitHub 星的社群。
- **OpenLegion App 領先之處:** 沒有東西需要安裝或做安全防護、核准功能預設開啟、託管瀏覽器只在你允許的網站上運作,以及每月點數額度加上你自訂的每日上限。

## 並列比較

於 2026 年 12 月 4 日查核。兩款產品都經常變動;若有任何一列已經過時,請告訴我們。

| | OpenClaw | OpenLegion App |
|---|---|---|
| **開發者** | 開源社群,由美國非營利組織 OpenClaw Foundation 負責管理 | OpenLegion |
| **授權** | MIT,開源 | 託管服務;非開源 |
| **價格** | 軟體免費;你需支付託管與模型費用 | 僅有付費方案;模型用量包含在點數中(價格見下方常見問題) |
| **取得方式** | 自行安裝;對所有人開放 | 採邀請制;需申請存取 |
| **由誰執行伺服器** | 你自己,或第三方託管業者 | OpenLegion |
| **更新與安全修補** | 由你或你的託管業者安裝 | 由 OpenLegion 套用;你不需要更新任何東西 |
| **在哪裡與它對話** | 30 多個聊天管道(WhatsApp、Telegram、Slack、Discord、Signal、iMessage、Teams 等)、網頁聊天、桌面版 App、iOS 和 Android App | 任何瀏覽器中的網頁 App;可加入手機主畫面;有電子郵件通知,沒有推播通知 |
| **模型** | 數十家供應商,或本機模型(Ollama、LM Studio、vLLM) | 每個代理可選 Fast 或 Thorough;Pro 方案可使用你自己的 Anthropic 或 OpenAI 金鑰 |
| **Shell 指令** | 有;在主機上預設不經提示即執行 | 無;代理沒有 shell 或終端機 |
| **沙盒** | 預設關閉;你可以自行開啟 | 代理及其瀏覽器在 OpenLegion 的伺服器上執行,不在你的電腦上 |
| **會先詢問的情況** | 取決於你的設定;shell 提示需自行啟用 | 以你的名義傳送、付款、刪除或取代、在已連接的應用程式中進行大多數變更、使用新網站、在網站中輸入不是你提供給它的文字 |
| **瀏覽器** | 瀏覽器工具,在執行 OpenClaw 的機器上運作 | 在你允許的網站上運作的託管瀏覽器(自 2026 年 12 月起) |
| **排程** | 有(自動化) | 有,最多每小時一次 |
| **應用程式與擴充功能** | ClawHub 技能與外掛 | 83 個應用程式,外加你自己的 MCP 伺服器 |
| **花費上限** | 取決於你的模型供應商的帳單設定 | 每月點數加上每日上限(預設 1,000,可設 250 到 5,000);達到上限即停止工作 |
| **關閉後是否繼續工作** | 會,只要執行它的機器保持開機 | 會;App 關閉時排程仍會執行 |
| **社群** | 約 396,000 顆 GitHub 星和 83,000 個 fork | 新產品,小團隊 |

OpenClaw 欄位的資料來源:[openclaw.ai](https://openclaw.ai/)、[GitHub 儲存庫](https://github.com/openclaw/openclaw),以及關於[管道](https://docs.openclaw.ai/channels)、[模型供應商](https://docs.openclaw.ai/providers)、[工具](https://docs.openclaw.ai/tools)、[執行核准](https://docs.openclaw.ai/tools/exec-approvals)和[沙盒](https://docs.openclaw.ai/gateway/sandboxing)的說明文件,皆於 2026 年 12 月 4 日查閱。

<!-- FIRST-HAND (J5): run the same 3 tasks in both, same day, and add a section "We gave both the same three jobs" with screenshots, setup time from zero, the approval prompts each showed, and model/credit spend:
  1. "Research the top 5 competitors of <a real public company>, link sources, deliver a Markdown file." (OpenClaw: fresh install on a clean VPS with the documented installer and default settings; record the time from zero to first answer.)
  2. "Every Monday at 9, email me the week's news about <topic>." (schedule + what each asks before sending)
  3. "Check the opening hours on <a real venue's booking site> and fill in its contact form with my question, but don't send it." (browser + what each does before submitting)
Record dates, versions (OpenClaw release tag) and the App plan. Never claim a winner beyond what the screenshots show. -->

## OpenClaw 較適合的情況

**你想要免費又開放的工具。** OpenClaw 採用 MIT 授權,它的網站寫道:「There is no enterprise edition and no paid version.」(沒有企業版,也沒有付費版本。)你可以閱讀每一行程式碼、修改它,並在任何地方執行。OpenLegion App 則是付費的封閉式服務。

**你想用自己的硬體和自己的模型。** OpenClaw 可以在你的筆電、Raspberry Pi 或租用的伺服器上執行,支援數十家模型供應商,也能透過 Ollama、LM Studio 或 vLLM 使用本機模型。預設情況下,它的記憶和設定都留在執行它的那台電腦上。OpenLegion App 在 OpenLegion 的伺服器上執行,使用自家的模型,或在 Pro 方案中使用你的 Anthropic 或 OpenAI 金鑰。

**你整天都待在聊天 App 裡。** OpenClaw 會在 WhatsApp、Telegram、Slack、Discord、Signal、iMessage 以及另外超過 20 個管道中回覆,也有桌面版 App,以及 iOS 和 Android App。OpenLegion App 是網頁 App,透過電子郵件通知你。

**你想要一台完整的電腦。** OpenClaw 可以在它所在的機器上執行 shell 指令、管理檔案並操作瀏覽器。OpenLegion 的代理沒有 shell。

**你想要最大的社群。** 約 396,000 顆 GitHub 星、83,000 個 fork、每隔幾天就推出一次新版本,還有由技能、教學和託管業者組成的生態系。OpenLegion 是小團隊推出的新產品,目前還沒有公開評價。

**你想今天就開始用。** 任何人現在都能安裝 OpenClaw。OpenLegion App 採邀請制。

## OpenLegion App 較適合的情況

**你想要 OpenClaw 的概念,但不想自己執行伺服器。** 沒有東西需要安裝、對網際網路開放、更新,或在更新出錯後修復。你在 app.openlegion.ai 登入,無論用哪台電腦,同樣的代理和檔案都在那裡。

**你希望高風險動作先詢問你,而且不必做任何設定。** 預設情況下,當你的代理要以你的名義傳送內容、付款、刪除或取代某樣東西,或在已連接的應用程式中變更某些內容時,App 會先詢問你。建立沒有邀請對象的 Google 日曆活動,或建立新的 Drive 檔案,是它會自行完成的例外。你自行新增的 MCP 伺服器上,每一項工具都會先詢問,即使是只讀取資料的工具也一樣。

**你希望瀏覽器受到嚴格約束。** App 的瀏覽器在 OpenLegion 的伺服器上執行,不在你的電腦上。它只在你允許的網站上運作,使用新網站之前會先詢問,在網站中輸入並非來自你的文字之前也會先詢問。登入要由你自己來:代理會停下來,讓你接手操作。

**你想要一個明確的上限。** 每個方案都有每月點數額度,你也可以在「設定」中自訂每日上限。額度用完時,工作就會停止,直到額度重置。沒有加購點數可買,所以方案本身就是上限。

## OpenClaw 安全嗎?從脈絡看它的安全紀錄

OpenClaw 讓 AI 模型取得 shell 存取權和你的帳號,因此它的安全性取決於設定方式。以下是根據第一手資料和資安研究來源整理的目前紀錄:

- **CVE-2026-25253(CVSS 8.8)。** 2026.1.29 之前的版本會從連結中取得 gateway 位址並自動連線,同時送出登入權杖,因此只要點一下特製的連結,就可能把控制權交給他人([GitHub 安全公告](https://github.com/openclaw/openclaw/security/advisories/GHSA-g8p2-7wf7-98mq),2026 年 1 月 31 日;[NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-25253))。此問題已在 2026.1.29 修正。
- **曝露在網路上的執行個體。** 2026 年 2 月,SecurityScorecard 的 STRIKE 團隊發現超過 40,000 個可從網際網路連線的 OpenClaw 執行個體,並將所觀察到的部署中 35.4% 標記為有漏洞([SecurityScorecard,2026 年 2 月 11 日](https://securityscorecard.com/blog/how-exposed-openclaw-deployments-turn-agentic-ai-into-an-attack-surface/))。
- **惡意技能。** Koi Security 在 2026 年初於 OpenClaw 的社群目錄 ClawHub 上發現 341 個惡意技能。加入審查機制後,Palo Alto Networks 的 Unit 42 仍發現 2026 年 2 月到 5 月間有五個惡意技能通過審查([Unit 42,2026 年 6 月 23 日](https://unit42.paloaltonetworks.com/openclaw-ai-supply-chain-risk/))。

這個專案已有所回應。一般安裝現在只在本機上監聽,不過容器映像檔預設仍使用對外開放的位址。它提供 `openclaw security audit` 指令,有一個「cautious」預設組合,會在執行不在允許清單上的指令之前先詢問,並提供沙盒([安全性文件](https://docs.openclaw.ai/gateway/security),2026 年 12 月 4 日查閱)。但預設值仍以強大功能為優先:主機上的 shell 指令不經提示即執行,而沙盒在你開啟之前都是關閉的。

所以,只要使用者持續更新 OpenClaw、不讓它曝露在公開網際網路上、開啟核准功能和沙盒,並且只安裝自己讀過的技能,OpenClaw 就能安全地執行。這是實實在在的工作,也正是 OpenLegion App 替你接手的工作。但這並不會讓代理毫無風險:OpenLegion 的代理會不經詢問就讀取網頁和檔案,而且在你允許的網站上,瀏覽器會不經詢問就點擊送出或確認。只連接任務需要的帳號,也只允許你信任它使用的網站。

## 託管版 OpenClaw:誰替你執行

OpenClaw 沒有官方的託管版本。它的安裝指南列出了一些你可以自行執行它的地方,例如 DigitalOcean、Hetzner、Hostinger、Fly.io 和 Railway,但沒有點名任何付費託管業者([docs.openclaw.ai/install](https://docs.openclaw.ai/install),2026 年 12 月 4 日查閱)。有第三方在販售代管的 OpenClaw:

- **Hostinger** 提供一鍵式代管方案,採 24 個月預付時每月 US$4.99 起(須先付 US$119.76),續約時為每月 US$9.99([hostinger.com/openclaw](https://www.hostinger.com/openclaw),2026 年 12 月 4 日查閱)。
- **Agent 37** 以用量計費的方式執行 OpenClaw 和其他代理:先提供 US$5 的起始點數,之後一個整月持續運作的小型沙盒每月約 US$4.76([agent37.com](https://www.agent37.com/),2026 年 12 月 4 日查閱)。

在大多數託管業者那裡,模型費用都要另外計算,由業者收取,或透過你自己的供應商金鑰計費。託管的 OpenClaw 仍然是 OpenClaw:業者替你更新和保護哪些部分、改了哪些預設值,都因業者而異,所以請詳讀其條款。如果你要的是便宜,託管的 OpenClaw 比 OpenLegion App 便宜。如果你想要一個完全不必設定的代理,這正是選擇 App 的理由。

## 我們的看法

OpenClaw 讓「一個替你做事的個人 AI」成真,而它的社群正是這個概念得以傳開的原因。如果你喜歡自己架設伺服器、想用本機模型或完全掌控自己的資料,或希望代理就在 WhatsApp 裡,請使用 OpenClaw,並開啟它的核准功能和沙盒。OpenLegion App 適合想要同類型協助、卻不想當系統管理員的人:沒有東西需要託管、高風險動作預設會先詢問,還有你自訂的花費上限。它要付費、僅限受邀使用,能觸及你的管道也比較少,所以它並不是對每個人都更好的選擇。如果你想看更廣泛的選項清單(包括自行託管的方案),請參考我們的 [OpenClaw 替代方案指南](/openclaw-alternative)。

## 常見問題

<!-- SCHEMA: FAQPage -->

### OpenClaw 安全嗎?

只要謹慎設定,它可以是安全的。一個一鍵式遠端程式碼執行漏洞(CVE-2026-25253,CVSS 8.8)已於 2026 年 1 月在 2026.1.29 版中修正。2026 年 2 月,SecurityScorecard 發現超過 40,000 個曝露在網際網路上的執行個體,研究人員也在 ClawHub 上發現了惡意技能。在預設設定下,主機上的 shell 指令會不經詢問就執行,沙盒也是關閉的。請保持更新、不要讓它曝露在公開網際網路上、執行 `openclaw security audit`、開啟「cautious」執行預設組合和沙盒,並在安裝任何技能之前先讀過它。

### OpenClaw 免費嗎?執行它要花多少錢?

軟體本身以 MIT 授權免費提供,openclaw.ai 也寫明「no paid version」(沒有付費版本)。你要付費的有兩項:執行它的電腦,以及 AI 模型。模型用量由你的供應商計費,取決於代理的工作量,因此每天大量使用的花費可能遠高於託管費用。若在你已經擁有的電腦上搭配本機模型執行,除了電費之外可能幾乎不用花錢。

### 有託管版的 OpenClaw 嗎?

沒有官方的。OpenClaw 專案本身不經營任何託管服務。第三方則有:Hostinger 販售代管的 OpenClaw,採 24 個月預付時每月 US$4.99 起(續約為 US$9.99);Agent 37 則依用量計費,一個全天候運作的小型沙盒每月約 US$4.76(兩者皆於 2026 年 12 月 4 日查核)。模型通常需要另外付費。OpenLegion App 不是 OpenClaw,但它是一個不需任何設定的託管代理。

### OpenLegion App 要多少錢?

共有兩種方案,沒有免費方案或試用。Plus 每月 US$20,含 10,000 點。Pro 每月 US$50,含 30,000 點,並可選擇使用你自己的 Anthropic 或 OpenAI 金鑰。兩種方案都包含 Fast 和 Thorough 模型。你也可以設定每日上限,範圍為 250 到 5,000 點。額度用完時,工作會停止直到重置,而且無法加購點數。存取採邀請制。

### OpenClaw 是什麼?

OpenClaw 是 Peter Steinberger 開發的開源個人 AI 助理,2025 年 11 月首次以 Warelay 之名發布,之後曾改名為 Clawdbot 和 Moltbot,並於 2026 年 1 月改用 OpenClaw 這個名稱。Steinberger 於 2026 年 2 月加入 OpenAI,專案現在由 OpenClaw Foundation 負責管理,該基金會表示 OpenClaw「is not an OpenAI product」(不是 OpenAI 的產品)。它在你自己的電腦或伺服器上執行,你可以透過聊天 App、它的桌面版 App 或手機版 App 與它對話。

### OpenLegion 是 OpenClaw 替代方案嗎?

是的,但適合的是某一類使用者:想要一個會做研究、會使用瀏覽器、能搭配自己的應用程式運作並按排程執行的 AI 代理,卻不想自己託管或負責其安全的人。OpenLegion App 並沒有複製 OpenClaw 的聊天 App 管道、本機模型、shell 存取或開源程式碼,而且它要付費。

### 我能像 OpenClaw 那樣自行託管 OpenLegion 嗎?

不行。OpenLegion App 只有託管版本,沒有可自行託管的版本。如果自行託管才是重點,OpenClaw 或其他開源代理會更合適。

### 最好的 OpenClaw 替代方案有哪些?

這取決於你離開的原因。如果你想要另一個由自己執行的開源代理,Nous Research 的 Hermes Agent 採 MIT 授權,另外還有幾個規模較小、類似 OpenClaw 的專案。如果你想繼續用 OpenClaw、但不想自己執行伺服器,代管的 OpenClaw 服務能讓你沿用同一套軟體。如果你想要核准功能預設開啟的託管代理,那就是 OpenLegion App。我們的 [OpenClaw 替代方案指南](/openclaw-alternative)涵蓋了更完整的清單。

### 我可以從 OpenClaw 轉移到 OpenLegion App 嗎?

沒有匯入功能。用一句話向你的助理描述每項工作,例如「每週一早上 9 點,查看我的行事曆並撰寫會議簡報」,它就會設定好排程。當助理詢問時,連接該工作所需的應用程式。任何依賴 shell 指令、本機檔案或 WhatsApp 等聊天管道的功能,目前在 App 中都沒有對應的做法。

## CTA

**想要一支不必自架任何東西的 AI 團隊嗎?**
[查看 App 導覽](/app) | [申請邀請](https://app.openlegion.ai/sign-in) | [OpenClaw 替代方案](/openclaw-alternative)
