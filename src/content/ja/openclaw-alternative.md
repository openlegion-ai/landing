---
title: "OpenClaw代替（2026年）：セルフホスト型とホスト型"
description: >-
  OpenClaw代替を3つのグループで紹介。自分で動かすオープンソースのエージェント（Hermes Agent、nanobot、NanoClaw、ZeroClaw、PicoClaw）、マネージドホスティング、ホスト型エージェント。
slug: /openclaw-alternative
primary_keyword: OpenClaw代替
secondary_keywords:
  - OpenClaw 代わり
  - OpenClaw 代替 オープンソース
  - OpenClaw 代替 セルフホスト
  - OpenClaw ホスティング
  - openclaw vs hermes agent
  - openclaw vs nanobot
  - openclaw vs nanoclaw
  - OpenClaw マネージドホスティング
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

# OpenClaw代替：オープンソースのエージェント、マネージドホスティング、ホスト型エージェント

OpenClaw代替は3つのグループに分かれます。Hermes Agentやnanobotのように自分で動かすオープンソースのエージェント、本家のOpenClawを代わりにホストしてくれる企業、そしてサインインするだけで使えるホスト型エージェントです。このページでは8つの選択肢を取り上げ、それぞれ2026年12月4日に確認したうえで、どんな人に向いているかを一言で率直に書いています。OpenLegion Appとの項目ごとの比較は、[比較ページ](/comparison/openclaw)をご覧ください。

<!-- SCHEMA: DefinitionBlock -->

> **OpenClaw代替に当てはまるものは？**
> OpenClawは、MITライセンスの無料のパーソナルAIアシスタントで、自分のパソコンやサーバーで動かし、WhatsAppやTelegramなどのチャットアプリから話しかけて使います。GitHubスターは約396,000です。同じ役割を果たすものなら、何でも代替になります。つまり、あなたのことを覚え、ツールを使い、スケジュールに沿って動き、あなたの代わりに行動するエージェントです。小規模なオープンソースプロジェクトもあれば、ホスティングサービスもあり、サインインするだけで使える製品もあります。

## ほかの選択肢を探す理由

**信頼しなければならないソフトウェアが大きすぎる。** OpenClawはシェルコマンドを実行し、あなたのアカウントを預かります。NanoClawの作者が小さなプロジェクトを始めた理由は、OpenClawに「50万行近いコード、53の設定ファイル、70以上の依存関係がある」ことでした（[NanoClaw README](https://github.com/nanocoai/nanoclaw)）。

**セキュリティの記録。** ワンクリックでリモートコード実行が可能になる脆弱性がバージョン2026.1.29で修正されました（[セキュリティアドバイザリ GHSA-g8p2-7wf7-98mq](https://github.com/openclaw/openclaw/security/advisories/GHSA-g8p2-7wf7-98mq)、2026年1月31日）。研究者からは、外部に公開されたままのインスタンスや悪意のあるスキルも報告されています。記録とその出典は、[OpenClawとの比較ページ](/comparison/openclaw)にまとめています。

**ハードウェア。** 小さなボードや古いノートパソコンに収まるエージェントを求める人もいます。

**そもそもサーバーを運用したくない。** セルフホスト型のエージェントでは、どれを選んでも、アップデート、稼働の維持、バックアップ、公開インターネットから隔離しておくことは自分の仕事です。

## 8つの選択肢の概要

GitHubスターとライセンスは2026年12月4日時点のものです。

| 選択肢 | グループ | ライセンス | 動作環境 | 費用 |
|---|---|---|---|---|
| **Hermes Agent** | オープンソース、セルフホスト（またはNousのクラウド） | MIT | 自分のパソコン、VPS、サーバーレス。Nous Portal上のHermes Cloud | 無料。Nous Portal Plus（月額$20）にクラウドエージェントが含まれる |
| **nanobot** | オープンソース、セルフホスト | MIT | 自分のノートパソコンや小さなVPS | 無料、モデル代は別途 |
| **NanoClaw** | オープンソース、セルフホスト | MIT | 自分のマシン。エージェントごとに1つのコンテナ | 無料、モデル代は別途 |
| **ZeroClaw** | オープンソース、セルフホスト | Apache 2.0 | 単一のRustバイナリ。OSを問わない | 無料、モデル代は別途 |
| **PicoClaw** | オープンソース、セルフホスト | MIT | 小さなボードや古いハードウェア | 無料、モデル代は別途 |
| **マネージドOpenClaw** | ホスティング事業者が運用するOpenClaw | MIT（OpenClaw） | 事業者のサーバー | Hostingerは24か月契約で月額$4.99から。Agent 37は分単位の課金 |
| **Manus** | ホスト型エージェント | プロプライエタリ | Manusのサーバー | クレジットが限られた無料プラン。有料のProプランとTeamプラン |
| **OpenLegion App** | ホスト型AIチーム | プロプライエタリ | OpenLegionのサーバー | Plusは月額$20、Proは$50。招待制 |

## セルフホスト型：Hermes Agent、nanobot、NanoClaw、ZeroClaw、PicoClaw

### Hermes Agent：OpenClawに次ぐ最大のOpenClaw系プロジェクト

Nous Research製、MITライセンス、スターは約268,000です。自分の過去の作業から再利用できるスキルを書き出し（「スキルは使ううちに自ら改善される」）、Linux、macOS、Windows、または$5のVPSで動き、Telegram、Discord、Slack、WhatsApp、Signal、メールでやり取りでき、「好きなモデルを何でも」使えます（[GitHub](https://github.com/NousResearch/hermes-agent)）。サーバーを持ちたくない場合は、Nous Portalの$20のPlusプランに、1日・1週間・1か月の上限内でのHermesの利用と、「最大4 GBのRAMと25 GBのディスクを備えたクラウドエージェント」が含まれます（[portal.nousresearch.com](https://portal.nousresearch.com/)）。OpenClawと同じくらい幅広く使え、しかも学習するエージェントがほしいなら、これを選びましょう。

### nanobot：ウェブUI付きの小さなPythonエージェント

HKUDS製、MITライセンス、スターは約50,500です。「Pythonで書かれた軽量なオープンソースのセルフホスト型パーソナルAIエージェント」で、ブラウザのワークベンチとターミナルUIを備え、15以上のチャットアプリ、MCP、スケジュールされたタスクに対応し、クラウドのモデルのほか、Ollama、vLLM、LM Studio経由のローカルモデルも使えます（[GitHub](https://github.com/HKUDS/nanobot)）。最初から最後まで読み通せるものがほしいなら、これを選びましょう。[nanobot vs OpenLegion](/comparison/nanobot)もご覧ください。

### NanoClaw：エージェントごとに専用のコンテナ

MITライセンス、スターは約31,200です。ホストプロセスは1つで、各エージェントはそれぞれ専用のLinuxコンテナで動き、「権限チェックの背後に置かれているだけでなく、ファイルシステムが分離されている」状態です。選んだコーディングエージェントのハーネス（デフォルトはClaude Code、ほかにCodex、Cursor、OpenCode）の上で動き、Slack、WhatsApp、Telegram、Discordでやり取りします（[GitHub](https://github.com/nanocoai/nanoclaw)）。自分のマシン上での分離を最優先するなら、これを選びましょう。[NanoClaw vs OpenLegion](/comparison/nanoclaw)もご覧ください。

### ZeroClaw：単一のRustバイナリ

Apache 2.0、スターは約33,700です。「設定して実行するだけの単一のRustバイナリ」で、Ollamaを含む約20のモデルプロバイダー、30以上のチャネル、シェル・ブラウザ・HTTP用のツールを備えています（[GitHub](https://github.com/zeroclaw-labs/zeroclaw)）。どのOSにも小さく速くインストールしたいなら、これを選びましょう。[ZeroClaw vs OpenLegion](/comparison/zeroclaw)もご覧ください。

### PicoClaw：$10のハードウェア向け

Sipeed製、MITライセンス、スターは約30,200です。Goで書かれ、メモリがごくわずかな「$10のハードウェア」を対象にしています。READMEでは「初期の急速な開発段階にある」と注意を促し、v1.0より前に本番環境へデプロイしないよう求めています（[GitHub](https://github.com/sipeed/picoclaw)）。趣味のボード向けで、仕事用のアカウントにはまだ使わないほうがよいでしょう。[PicoClaw vs OpenLegion](/comparison/picoclaw)もご覧ください。

NEAR AIのIronClaw（Apache 2.0、スターは約12,700）も、プライバシーとセキュリティを軸に作られたセルフホスト型の選択肢です（[GitHub](https://github.com/nearai/ironclaw)）。

## マネージドホスティング：HostingerとAgent 37

公式のホスト型OpenClawはありません。第三者が販売しています。

- **Hostinger**は、ワンクリックで使えるマネージドOpenClawプランを、24か月契約の前払い（$119.76）で月額$4.99から提供しており、更新後は月額$9.99です（[hostinger.com/openclaw](https://www.hostinger.com/openclaw)）。
- **Agent 37**は、OpenClaw、Hermesなどのエージェントを、分単位で課金されるサンドボックスで動かします。新規アカウントには$5分のクレジットが付き、2 vCPU・4 GBのサンドボックスを1か月動かし続けると$4.76です（[agent37.com](https://www.agent37.com/)）。

モデルを選ぶのは引き続き自分で、通常はその費用も自分で払います。OpenClawの承認とサンドボックスの設定も自分で行います。事業者がどこまでパッチを当ててくれるかは、事業者によって異なります。サーバーを持たずにOpenClawそのものを使い続けるなら、これが最も安い方法です。

## ホスト型エージェント：ManusとOpenLegion App

### Manus：ブラウザで使う汎用エージェント

Manusは自社のサーバーでタスクを実行します。「月間クレジットが限られた」無料プランと、有料のProプラン・Teamプランがあります（[Manusのプラン](https://manus.im/docs/introduction/plans)）。まず無料プランで試せる汎用のホスト型エージェントがほしいなら、これを選びましょう。[Manus vs OpenLegion](/comparison/manus-ai)もご覧ください。

### OpenLegion App：行動する前に確認するホスト型AIチーム

app.openlegion.aiにサインインし、アシスタントと、自分で追加した専門エージェントにタスクを任せます。エージェントはウェブで調べものをし、添付ファイルを読み、ファイルを納品し、接続できる83のアプリや自分のMCPサーバーで作業し、許可したサイトではホスト型ブラウザを使い、Appを閉じている間もスケジュールに沿って動きます。初期設定では、あなたとして何かを送信する、支払う、何かを削除または置き換える、接続したアプリでほとんどの変更を行う、新しいウェブサイトを使う、といった操作の前に、エージェントが確認を求めます（[接続と承認](https://docs.openlegion.ai/app/connections-and-approvals)）。シェルはありません。Plusは月額$20で10,000クレジット、Proは$50で30,000クレジットに加えて自分のAnthropicまたはOpenAIのキーが使え、1日の上限も自分で設定できます（[プランと上限](https://docs.openlegion.ai/app/plans-and-limits)）。無料プラン、セルフホスト版、WhatsAppのようなチャットアプリのチャネルはなく、利用は招待制です。

## 選び方

- **無料でオープンなものを自分のハードウェアで使いたい：** 機能ならHermes Agent、読み通せるコードベースならnanobotかNanoClaw、小さなマシンならZeroClawかPicoClaw。
- **サーバーなしでOpenClawそのものを使いたい：** HostingerやAgent 37などのマネージドホスティング。
- **チャットアプリでエージェントを使いたい：** セルフホストを続けましょう。OpenLegion Appを含め、ほとんどのホスト型エージェントはWhatsAppやTelegramでは応答しません。
- **何も設定せず、承認がデフォルトでオンになっていてほしい：** ホスト型エージェント。OpenLegion Appはそのために作られていますが、費用はかかります。

## 私たちの見解

OpenClaw代替を探している人の多くが求めているのは、次のどちらかです。同じアイデアで、信頼しなければならないコードが少ないもの。あるいは同じアイデアで、サーバーを運用しなくて済むもの。前者には上のオープンソースプロジェクトがよく応えており、Hermes Agentとnanobotには実際に活発なコミュニティがあります。後者にはマネージドホスティングが安く応えていますが、動いているのはOpenClawの初期設定のままです。OpenLegion Appは後者に別の形で応えます。リスクのある操作は先に確認を求め、支出は自分で決めた上限で止まるホスト型サービスです。$5のホスティングより高く、招待制で、使える場所も少ないため、「管理者にならずに済むこと」こそが目的である場合にだけ、正しい選択になります。

## CTA

**ホストするものが何もないAIチームをお探しですか？**
[Appの紹介を見る](/app) | [招待をリクエスト](https://app.openlegion.ai/sign-in) | [OpenLegion vs OpenClaw](/comparison/openclaw)

---

<!-- SCHEMA: FAQPage -->

## よくある質問

### いちばんのOpenClaw代替は何ですか？

OpenClawを離れる理由によります。Hermes Agentは最も近いオープンソースの選択肢で、OpenClawに次ぐ大きなコミュニティがあります。nanobotとNanoClawはコードベースが小さく、NanoClawは各エージェントを専用のコンテナに入れます。ZeroClawとPicoClawは小さなマシンに向いています。マネージドホスティングなら、サーバーなしでOpenClawを使い続けられます。ManusやOpenLegion Appのようなホスト型エージェントなら、セットアップそのものが不要になります。

### 無料のOpenClaw代替はありますか？

あります。Hermes Agent、nanobot、NanoClaw、ZeroClaw、PicoClawはいずれも無料のオープンソースで、ライセンスはMITまたはApache 2.0です。ローカルモデルを動かす場合を除き、コンピューターとAIモデルの費用はかかります。Nous Portalにも、無料モデルに限定した無料プランがあります。

### OpenClawとHermes Agentの違いは何ですか？

どちらも自分で動かし、チャットアプリから使うオープンソースのパーソナルエージェントです。Nous ResearchのHermes Agentは、自分の作業から再利用できるスキルを作成・改善し、Nousは$20のPlusプランでホスト型のクラウドエージェントを販売しています。OpenClawのほうがコミュニティは大きく（2026年12月4日時点でスター約396,000、Hermes Agentは268,000）、スキルやホスティング事業者のエコシステムも大きくなっています。

### OpenClawを代わりにホストしてもらえますか？

OpenClawプロジェクト自体はホスティングを提供していません。Hostingerは24か月契約で月額$4.99から（更新後は$9.99）マネージドOpenClawを販売しており、Agent 37はサンドボックスを分単位で課金し、1か月動かし続けると月額約$4.76です（2026年12月4日に確認）。通常、モデルの費用は別途かかり、OpenClawの設定を正しく行うのも引き続き自分の役目です。

### OpenLegion AppはOpenClaw代替ですか？

パーソナルAIエージェントがほしいけれど、自分でホストしたりセキュリティを固めたりはしたくない人にとっては、そうです。承認がデフォルトでオンのホスト型ウェブアプリで、83のアプリ、許可したサイトで使えるブラウザ、スケジュール機能を備えています。オープンソースではなく、シェルやチャットアプリのチャネルはなく、料金は月額$20または$50で、招待制です。トレードオフは[OpenClawとの比較ページ](/comparison/openclaw)で項目ごとに説明しています。

### 最も安全なOpenClaw代替はどれですか？

どんな構成でもデフォルトで安全と言えるものはなく、答えは何を信頼するかによります。NanoClawは自分のマシン上で各エージェントをコンテナに分離し、IronClawはプライバシーとセキュリティを軸に作られています。OpenLegion Appのようなホスト型エージェントなら、本来自分でパッチを当て、外部に公開することになるサーバーがなくなります。ただしウェブページやファイルは読むので、接続するのはタスクに必要なアカウントだけにしてください。

## Related Pages

- [OpenLegion vs OpenClaw：自分でホストするものが何もないOpenClaw代替](/comparison/openclaw)
- [nanobot vs OpenLegion](/comparison/nanobot)
- [NanoClaw vs OpenLegion](/comparison/nanoclaw)
- [ZeroClaw vs OpenLegion](/comparison/zeroclaw)
- [PicoClaw vs OpenLegion](/comparison/picoclaw)
- [Manus vs OpenLegion](/comparison/manus-ai)
