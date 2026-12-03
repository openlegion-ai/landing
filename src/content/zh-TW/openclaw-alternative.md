---
title: "OpenClaw 替代方案（2026）：自架與託管"
description: >-
  OpenClaw 替代方案分為三類：自己執行的開源代理（Hermes Agent、nanobot、NanoClaw、ZeroClaw、PicoClaw）、託管業者和託管型代理。
slug: /openclaw-alternative
primary_keyword: openclaw 替代方案
secondary_keywords:
  - openclaw 替代品
  - 開源 openclaw 替代方案
  - 自架 openclaw 替代方案
  - 託管版 openclaw
  - openclaw vs hermes agent
  - openclaw vs nanobot
  - openclaw vs nanoclaw
  - openclaw 代管服務
date_published: 2026-03
last_updated: 2026-12
schema_types:
  - FAQPage
related:
  - /comparison/openclaw
  - /comparison/nanobot
  - /comparison/nanoclaw
  - /comparison/zeroclaw
  - /comparison/picoclaw
  - /comparison/manus-ai
---

# OpenClaw 替代方案：開源代理、託管業者與託管型代理

OpenClaw 替代方案分為三類：你自己執行的開源代理，例如 Hermes Agent 和 nanobot；替你託管原版 OpenClaw 的公司；以及只要登入就能使用的託管型代理。本頁列出八個選項，每一個都在 2026 年 12 月 4 日查核過，並用一句老實話說明它適合誰。若要看與 OpenLegion App 的逐列比較，請參閱我們的[比較頁面](/comparison/openclaw)。

<!-- SCHEMA: DefinitionBlock -->

> **什麼算是 OpenClaw 替代方案？**
> OpenClaw 是一款免費、採 MIT 授權的個人 AI 助理，你在自己的電腦或伺服器上執行它，再透過 WhatsApp、Telegram 等聊天 App 與它對話。它在 GitHub 上約有 396,000 顆星。凡是能做同樣工作的都算替代方案：一個記得你、會使用工具、按排程執行並代你行動的代理。有些是規模較小的開源專案，有些是託管服務，還有一些是登入就能用的產品。

## 為什麼有人另尋他法

**要信任的軟體太龐大。** OpenClaw 會執行 shell 指令，也握有你的各種帳號。NanoClaw 作者另起一個較小專案的理由，是 OpenClaw「有將近 50 萬行程式碼、53 個設定檔和 70 多個相依套件」（[NanoClaw README](https://github.com/nanocoai/nanoclaw)）。

**它的安全紀錄。** 一個一鍵遠端程式碼執行漏洞已在 2026.1.29 版修正（[安全公告 GHSA-g8p2-7wf7-98mq](https://github.com/openclaw/openclaw/security/advisories/GHSA-g8p2-7wf7-98mq)，2026 年 1 月 31 日），研究人員也回報過暴露在網路上的執行個體和惡意技能。我們的 [OpenClaw 比較頁面](/comparison/openclaw)整理了這些紀錄及其來源。

**硬體。** 有些人想要一個能裝進小型開發板或舊筆電的代理。

**根本不想執行伺服器。** 對任何自架代理來說，更新、維持運作、備份，以及不讓它暴露在公開網路上，都是你自己的工作。

## 八個選項一覽

GitHub 星數與授權於 2026 年 12 月 4 日讀取。

| 選項 | 類別 | 授權 | 執行環境 | 費用 |
|---|---|---|---|---|
| **Hermes Agent** | 開源，自架（或使用 Nous 的雲端） | MIT | 你的電腦、VPS 或無伺服器平台；Nous Portal 上的 Hermes Cloud | 免費；Nous Portal Plus 每月 US$20，含一個雲端代理 |
| **nanobot** | 開源，自架 | MIT | 你的筆電或小型 VPS | 免費，另付模型費用 |
| **NanoClaw** | 開源，自架 | MIT | 你的機器，每個代理一個容器 | 免費，另付模型費用 |
| **ZeroClaw** | 開源，自架 | Apache 2.0 | 單一 Rust 執行檔，任何作業系統 | 免費，另付模型費用 |
| **PicoClaw** | 開源，自架 | MIT | 小型開發板與舊硬體 | 免費，另付模型費用 |
| **託管版 OpenClaw** | 由託管業者執行的 OpenClaw | MIT（OpenClaw） | 託管業者的伺服器 | Hostinger 以 24 個月方案計每月 US$4.99 起；Agent 37 按分鐘計費 |
| **Manus** | 託管型代理 | 專有 | Manus 的伺服器 | 免費方案含有限點數；另有付費的 Pro 和 Team 方案 |
| **OpenLegion App** | 託管型 AI 團隊 | 專有 | OpenLegion 的伺服器 | Plus 每月 US$20，Pro US$50；採邀請制 |

## 自架：Hermes Agent、nanobot、NanoClaw、ZeroClaw 和 PicoClaw

### Hermes Agent：OpenClaw 之外規模最大的同類專案

出自 Nous Research，採 MIT 授權，約 268,000 顆星。它會從自己過去的工作中寫出可重複使用的技能（「技能會在使用中自我改進」），可在 Linux、macOS、Windows 或一台 US$5 的 VPS 上執行，透過 Telegram、Discord、Slack、WhatsApp、Signal 或電子郵件溝通，並可搭配「任何你想用的模型」（[GitHub](https://github.com/NousResearch/hermes-agent)）。如果你不想要伺服器，Nous Portal 每月 US$20 的 Plus 方案包含每日、每週和每月限額內的 Hermes 用量，以及「一個最多 4 GB 記憶體和 25 GB 磁碟的雲端代理」（[portal.nousresearch.com](https://portal.nousresearch.com/)）。如果你想要 OpenClaw 那樣廣的觸及範圍，又想要一個會學習的代理，就選它。

### nanobot：附網頁介面的小型 Python 代理

出自 HKUDS，採 MIT 授權，約 50,500 顆星。它是一個「以 Python 撰寫的輕量、開源、自架個人 AI 代理」，附有瀏覽器工作台和終端機介面，支援 15 個以上的聊天 App、MCP、排程任務，以及雲端模型或透過 Ollama、vLLM、LM Studio 執行的本機模型（[GitHub](https://github.com/HKUDS/nanobot)）。如果你想要一個能從頭讀到尾的專案，就選它。請參閱 [nanobot vs OpenLegion](/comparison/nanobot)。

### NanoClaw：每個代理都在自己的容器裡

採 MIT 授權，約 31,200 顆星。只有一個主機程序，每個代理都在自己的 Linux 容器中執行，「具備檔案系統隔離，而不只是擋在權限檢查後面」。它在你挑選的程式設計代理框架上執行（預設為 Claude Code，也可選 Codex、Cursor 或 OpenCode），並透過 Slack、WhatsApp、Telegram 和 Discord 溝通（[GitHub](https://github.com/nanocoai/nanoclaw)）。如果你最重視在自己機器上的隔離，就選它。請參閱 [NanoClaw vs OpenLegion](/comparison/nanoclaw)。

### ZeroClaw：單一 Rust 執行檔

採 Apache 2.0 授權，約 33,700 顆星。「一個由你設定並執行的單一 Rust 執行檔」，支援約 20 家模型供應商（包括 Ollama）、30 多個管道，以及用於 shell、瀏覽器和 HTTP 的工具（[GitHub](https://github.com/zeroclaw-labs/zeroclaw)）。如果你想在任何作業系統上做小巧、快速的安裝，就選它。請參閱 [ZeroClaw vs OpenLegion](/comparison/zeroclaw)。

### PicoClaw：為 US$10 硬體而生

出自 Sipeed，採 MIT 授權，約 30,200 顆星。它以 Go 撰寫，目標是記憶體極少的「US$10 硬體」。它的 README 警告它「正處於早期快速開發階段」，並表示在 v1.0 之前不要部署到正式環境（[GitHub](https://github.com/sipeed/picoclaw)）。適合拿來玩業餘開發板，暫時還不適合接上你的工作帳號。請參閱 [PicoClaw vs OpenLegion](/comparison/picoclaw)。

NEAR AI 的 IronClaw（Apache 2.0，約 12,700 顆星）是另一個自架選項，以隱私和安全為核心打造（[GitHub](https://github.com/nearai/ironclaw)）。

## 代管服務：Hostinger 和 Agent 37

OpenClaw 沒有官方託管版，而是由第三方販售：

- **Hostinger** 提供一鍵式代管 OpenClaw 方案，以 24 個月方案計每月 US$4.99 起，須預先付清（US$119.76），續約為每月 US$9.99（[hostinger.com/openclaw](https://www.hostinger.com/openclaw)）。
- **Agent 37** 在按分鐘計費的沙盒中執行 OpenClaw、Hermes 和其他代理。新帳號可獲得 US$5 的點數，一個 2 vCPU、4 GB 的沙盒執行一整個月的費用是 US$4.76（[agent37.com](https://www.agent37.com/)）。

你仍然要自己挑選模型，通常也要自己付模型費用，而且仍要設定 OpenClaw 的核准和沙盒。託管業者會替你修補哪些東西，因業者而異。這是不必擁有伺服器、又能繼續使用 OpenClaw 本身最便宜的方式。

## 託管型代理：Manus 和 OpenLegion App

### Manus：在瀏覽器中使用的通用代理

Manus 在自己的伺服器上執行任務。它有含「有限每月點數」的免費方案，以及付費的 Pro 和 Team 方案（[Manus 方案](https://manus.im/docs/introduction/plans)）。如果你想要一個有免費方案可以先試用的通用託管代理，就選它。請參閱 [Manus vs OpenLegion](/comparison/manus-ai)。

### OpenLegion App：行動前先詢問的託管型 AI 團隊

你在 app.openlegion.ai 登入，把任務交給助理，以及你另外加入的專業代理。它們會在網路上做研究、閱讀附件、交付檔案、在 83 個可連接的應用程式或你自己的 MCP 伺服器中工作、在你允許的網站上使用託管瀏覽器，並在 App 關閉時依排程執行。預設情況下，代理在以你的名義傳送內容、付款、刪除或取代某樣東西、在已連接的應用程式中進行大多數變更，或使用新網站之前，都會先詢問你（[連接與核准](https://docs.openlegion.ai/app/connections-and-approvals)）。沒有 shell。Plus 每月 US$20，含 10,000 點；Pro 每月 US$50，含 30,000 點，並可使用你自己的 Anthropic 或 OpenAI 金鑰；你也可以設定每日上限（[方案與限制](https://docs.openlegion.ai/app/plans-and-limits)）。沒有免費方案、沒有自架版本，也沒有 WhatsApp 這類聊天 App 管道，而且採邀請制。

## 如何選擇

- **你想要免費、開放，而且跑在自己的硬體上：** 重視功能選 Hermes Agent；想要看得懂的程式碼選 nanobot 或 NanoClaw；小型機器選 ZeroClaw 或 PicoClaw。
- **你想用 OpenClaw 本身，但不想執行伺服器：** 選擇 Hostinger 或 Agent 37 這類代管業者。
- **你想在聊天 App 裡使用代理：** 維持自架；大多數託管型代理（包括 OpenLegion App）不會在 WhatsApp 或 Telegram 中回覆。
- **你想要完全不必設定、核准預設開啟：** 選擇託管型代理。OpenLegion App 正是為此打造，但要付出相應的費用。

## 我們的看法

大多數搜尋 OpenClaw 替代方案的人想要的是兩者之一：同樣的概念，但要信任的程式碼更少；或是同樣的概念，但不必執行伺服器。上面的開源專案很好地回應了第一種需求，而且 Hermes Agent 和 nanobot 背後都有真正的社群。代管業者以低廉的價格回應了第二種需求，但你執行的仍是 OpenClaw 的預設設定。OpenLegion App 則以不同方式回應第二種需求：它是一項託管服務，高風險動作會先詢問，花費到你設定的上限就會停止。它比 US$5 的託管業者貴，採邀請制，能觸及你的管道也比較少，所以只有在「不必當管理員」正是你的目的時，它才是正確的選擇。

## CTA

**想要一支沒有任何東西需要託管的 AI 團隊嗎？**
[查看 App 導覽](/app) | [申請邀請](https://app.openlegion.ai/sign-in) | [OpenLegion vs OpenClaw](/comparison/openclaw)

---

<!-- SCHEMA: FAQPage -->

## 常見問題

### 最好的 OpenClaw 替代方案是什麼？

這取決於你離開的原因。Hermes Agent 是最接近的開源選擇，社群規模僅次於 OpenClaw。nanobot 和 NanoClaw 的程式碼庫較小，NanoClaw 還會把每個代理放進各自的容器。ZeroClaw 和 PicoClaw 適合小型機器。代管業者讓你不必有伺服器也能繼續用 OpenClaw。Manus 或 OpenLegion App 這類託管型代理則完全省去設定。

### 有免費的 OpenClaw 替代方案嗎？

有。Hermes Agent、nanobot、NanoClaw、ZeroClaw 和 PicoClaw 都是免費開源，採 MIT 或 Apache 2.0 授權。你要付的是電腦和 AI 模型的費用，除非你執行本機模型。Nous Portal 也有一個僅限免費模型的免費方案。

### OpenClaw 和 Hermes Agent 有什麼不同？

兩者都是由你自己執行、透過聊天 App 使用的開源個人代理。Nous Research 的 Hermes Agent 會從自己的工作中建立並改進可重複使用的技能，Nous 也在每月 US$20 的 Plus 方案中提供託管的雲端代理。OpenClaw 的社群較大（2026 年 12 月 4 日約 396,000 顆星，Hermes Agent 為 268,000 顆），技能和託管業者的生態系也較大。

### 能找人替我託管 OpenClaw 嗎？

OpenClaw 專案本身不提供。Hostinger 販售代管 OpenClaw，以 24 個月方案計每月 US$4.99 起，續約為 US$9.99；Agent 37 按分鐘為沙盒計費，一個執行一整個月的沙盒每月約 US$4.76（2026 年 12 月 4 日查核）。模型通常要另外付費，OpenClaw 的設定也仍要由你自己設對。

### OpenLegion App 算是 OpenClaw 替代方案嗎？

對想要個人 AI 代理、但不想自己託管或做安全防護的人來說，算是。它是一個託管型網頁 App，核准預設開啟，支援 83 個應用程式、在你允許的網站上使用瀏覽器，以及排程。它不是開源的，沒有 shell 或聊天 App 管道，每月 US$20 或 US$50，而且採邀請制。我們的 [OpenClaw 比較頁面](/comparison/openclaw)逐列說明了其中的取捨。

### 哪個 OpenClaw 替代方案最安全？

沒有任何一個在所有設定下都預設安全，答案取決於你信任什麼。NanoClaw 在你的機器上把每個代理隔離在容器中，IronClaw 則以隱私和安全為核心打造。OpenLegion App 這類託管型代理省去了你原本得修補並對外開放的伺服器，但它仍會讀取網頁和檔案，所以只連接任務需要的帳號就好。

## Related Pages

- [OpenLegion vs OpenClaw：免自架主機的 OpenClaw 替代方案](/comparison/openclaw)
- [nanobot vs OpenLegion](/comparison/nanobot)
- [NanoClaw vs OpenLegion](/comparison/nanoclaw)
- [ZeroClaw vs OpenLegion](/comparison/zeroclaw)
- [PicoClaw vs OpenLegion](/comparison/picoclaw)
- [Manus vs OpenLegion](/comparison/manus-ai)
