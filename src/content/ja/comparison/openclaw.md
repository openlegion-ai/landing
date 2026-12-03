---
title: "ホストする必要のないOpenClaw代替 | OpenLegion"
description: >-
  OpenClawは無料のオープンソースですが、実行、更新、セキュリティ対策はすべて自分で行います。OpenLegion
  Appはブラウザで使えるホスト型のAIチームで、招待制です。2026年12月時点で確認した、率直な比較です。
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

# OpenLegion vs OpenClaw：自分でホストするものが何もないOpenClaw代替

OpenClawは、自分のパソコンやサーバーで動かし、WhatsApp、Telegram、Slack、iMessageから話しかけて使う、無料のオープンソースAIアシスタントです。OpenLegion Appは、インストールもホスティングもパッチ適用も不要なOpenClaw代替です。ウェブブラウザの中で働くAIエージェントのチームで、あなたの名前で行動する前に確認を求めます。現時点では有料かつ招待制で、価格、オープンさ、使える場所の広さ、コミュニティではOpenClawが先行しています。

<!-- SCHEMA: DefinitionBlock -->

> **OpenLegion AppとOpenClawの違いは何ですか？**
> OpenClawは、自分でインストールして実行するオープンソースソフトウェア（MIT）で、ローカルモデルを含め好きなモデルを使えます。WhatsAppやTelegramを含む30以上のチャネルに加え、デスクトップアプリやスマートフォンアプリからも利用できます。OpenLegion Appはホスト型サービスです。エージェントはOpenLegionのサーバー上で動き、あなたはウェブブラウザから使います。利用は招待制で、有料プランが必要です。

## TL;DR

- **費用：** OpenClawは無料です。費用がかかるのは、動かすコンピューターと、接続するAIモデルです。OpenLegion Appは有料プランのみで、モデルの利用はプランのクレジットに含まれます。無料プランやトライアルはありません。
- **運用するのは誰か：** OpenClawは自分で運用するか、第三者のホスティング事業者にお金を払って任せます。OpenLegion AppはOpenLegionが運用するため、インターネットに公開したり、更新したり、守りを固めたりするサーバーはありません。
- **事前に確認するもの：** 初期設定のままでは、OpenClawのexec approvals（実行承認）は、OpenClawが動いているマシン上でシェルコマンドを確認なしに実行させ、サンドボックスもオフになっています。どちらも変更できます。OpenLegion Appにはエージェント用のシェルがなく、あなたとして送信する、支払う、削除する、接続したアプリでほとんどの変更を行う、初めてのウェブサイトを開く、といった操作の前に確認を求めます。
- **OpenClawが優れている点：** 無料かつオープンソース、ローカルモデルを含むあらゆるモデル、自分のハードウェア上に置けるデータ、30以上のチャットチャネルとデスクトップ・スマートフォンアプリ、そして約396,000のGitHubスターを持つコミュニティ。
- **OpenLegion Appが優れている点：** インストールもセキュリティ対策も不要、承認がデフォルトでオン、許可したサイトでのみ動くホスト型ブラウザ、そして自分で決める1日の上限付きの月間クレジット枠。

## 横並び比較

2026年12月4日時点で確認しました。どちらの製品も頻繁に変わります。内容が古くなっている行があればお知らせください。

| | OpenClaw | OpenLegion App |
|---|---|---|
| **開発元** | オープンソースコミュニティ。米国の非営利団体OpenClaw Foundationが運営を担う | OpenLegion |
| **ライセンス** | MIT、オープンソース | ホスト型サービス。オープンソースではない |
| **価格** | ソフトウェアは無料。ホスティングとモデルの費用は自己負担 | 有料プランのみ。モデルの利用はクレジットに含まれる（価格は下のFAQを参照） |
| **入手方法** | インストールする。誰でも利用可能 | 招待制。アクセスをリクエスト |
| **サーバーを運用するのは** | 自分、または第三者のホスティング事業者 | OpenLegion |
| **アップデートとセキュリティ修正** | 自分で適用するか、ホスティング事業者が適用 | OpenLegionが適用。自分で更新するものはない |
| **やり取りする場所** | 30以上のチャットチャネル（WhatsApp、Telegram、Slack、Discord、Signal、iMessage、Teamsなど）、ウェブチャット、デスクトップアプリ、iOS・Androidアプリ | どのブラウザでも使えるウェブアプリ。スマートフォンのホーム画面に追加可能。メール通知あり、プッシュ通知なし |
| **モデル** | 数十のプロバイダー、またはローカルモデル（Ollama、LM Studio、vLLM） | エージェントごとにFastまたはThorough。Proでは自分のAnthropicまたはOpenAIのキーも利用可能 |
| **シェルコマンド** | あり。ホスト上ではデフォルトで確認なしに実行される | なし。エージェントにはシェルもターミナルもない |
| **サンドボックス** | デフォルトでオフ。オンにできる | エージェントとそのブラウザは、あなたのコンピューターではなくOpenLegionのサーバー上で動く |
| **事前に確認する操作** | 設定した内容による。シェルの確認はオプトイン | あなたとしての送信、支払い、削除や置き換え、接続したアプリでのほとんどの変更、新しいウェブサイト、あなたが渡したものではないテキストのサイトへの入力 |
| **ブラウザ** | ブラウザツール。OpenClawが動いているマシン上で動作 | 許可したサイトで使えるホスト型ブラウザ（2026年12月から） |
| **スケジュール** | あり（自動化） | あり。実行は最大で1時間に1回 |
| **アプリと拡張機能** | ClawHubのスキルとプラグイン | 83のアプリと、自分で用意したMCPサーバー |
| **支出の上限** | 利用するモデルプロバイダーの請求設定による | 月間クレジットと1日の上限（デフォルトは1,000、250〜5,000で設定可能）。上限に達すると作業が止まる |
| **閉じても動き続けるか** | はい。動いているマシンの電源が入ったままなら | はい。Appを閉じていてもスケジュールは実行される |
| **コミュニティ** | 約396,000のGitHubスターと83,000のフォーク | 新しい製品、小規模なチーム |

OpenClaw列の出典：[openclaw.ai](https://openclaw.ai/)、[GitHubリポジトリ](https://github.com/openclaw/openclaw)、および[チャネル](https://docs.openclaw.ai/channels)、[モデルプロバイダー](https://docs.openclaw.ai/providers)、[ツール](https://docs.openclaw.ai/tools)、[exec approvals](https://docs.openclaw.ai/tools/exec-approvals)、[サンドボックス](https://docs.openclaw.ai/gateway/sandboxing)に関するドキュメント。いずれも2026年12月4日に閲覧しました。

<!-- FIRST-HAND (J5): run the same 3 tasks in both, same day, and add a section "We gave both the same three jobs" with screenshots, setup time from zero, the approval prompts each showed, and model/credit spend:
  1. "Research the top 5 competitors of <a real public company>, link sources, deliver a Markdown file." (OpenClaw: fresh install on a clean VPS with the documented installer and default settings; record the time from zero to first answer.)
  2. "Every Monday at 9, email me the week's news about <topic>." (schedule + what each asks before sending)
  3. "Check the opening hours on <a real venue's booking site> and fill in its contact form with my question, but don't send it." (browser + what each does before submitting)
Record dates, versions (OpenClaw release tag) and the App plan. Never claim a winner beyond what the screenshots show. -->

## OpenClawのほうが適しているケース

**無料でオープンなものを使いたい。** OpenClawはMITライセンスで、公式サイトには "There is no enterprise edition and no paid version."（エンタープライズ版も有料版もありません）と書かれています。コードを1行残らず読み、変更し、どこででも動かせます。OpenLegion Appは有料のクローズドなサービスです。

**自分のハードウェアと自分のモデルを使いたい。** OpenClawはノートパソコン、Raspberry Pi、レンタルしたサーバーで動き、数十のモデルプロバイダーのほか、Ollama、LM Studio、vLLMを通じたローカルモデルでも使えます。デフォルトでは、メモリと設定はOpenClawを動かしているコンピューター上にとどまります。OpenLegion AppはOpenLegionのサーバー上で動き、App独自のモデルか、Proでは自分のAnthropicまたはOpenAIのキーを使います。

**チャットアプリが生活の中心にある。** OpenClawはWhatsApp、Telegram、Slack、Discord、Signal、iMessageのほか20以上のチャネルで応答し、デスクトップアプリとiOS・Androidアプリもあります。OpenLegion Appはメール通知付きのウェブアプリです。

**コンピューターを丸ごと使わせたい。** OpenClawは、自分が動いているマシン上でシェルコマンドを実行し、ファイルを管理し、ブラウザを操作できます。OpenLegionのエージェントにはシェルがありません。

**いちばん大きなコミュニティがほしい。** 約396,000のGitHubスター、83,000のフォーク、数日おきのリリース、そしてスキル、ガイド、ホスティング事業者からなるエコシステムがあります。OpenLegionは小さなチームによる新しい製品で、公開されたレビューはまだありません。

**今日から始めたい。** OpenClawは今すぐ誰でもインストールできます。OpenLegion Appは招待制です。

## OpenLegion Appのほうが適しているケース

**OpenClawのアイデアを、サーバーを運用せずに実現したい。** インストールも、インターネットへの公開も、更新も、更新に失敗したあとの復旧も必要ありません。app.openlegion.aiにサインインすれば、どのコンピューターからでも同じエージェントとファイルが使えます。

**何も設定しなくても、リスクのある操作の前には確認してほしい。** デフォルトでは、エージェントがあなたとして何かを送信する、支払う、何かを削除または置き換える、接続したアプリで何かを変更する、といった操作の前に、Appが確認を求めます。例外として、ゲストのいないGoogleカレンダーの予定の作成と、新しいDriveファイルの作成は確認なしで行います。自分で追加したMCPサーバーのツールは、読み取りしかしないツールも含めて、すべて事前に確認を求めます。

**ブラウザの手綱をしっかり握っておきたい。** Appのブラウザはあなたのコンピューターではなく、OpenLegionのサーバー上で動きます。許可したサイトでのみ動作し、新しいサイトを使う前に確認を求め、あなたから渡されたものではないテキストをサイトに入力する前にも確認を求めます。サインインはあなた自身が行います。エージェントは手を止め、あなたに操作を引き継ぎます。

**上限をはっきりさせておきたい。** 各プランには月間のクレジット枠があり、設定画面で1日の上限を決められます。上限を使い切ると、リセットされるまで作業は止まります。追加購入できるクレジットはないため、プランがそのまま上限になります。

## OpenClawは安全か？セキュリティの記録を文脈とともに

OpenClawはAIモデルにシェルへのアクセスとあなたのアカウントを与えるため、安全性は設定の仕方次第です。一次情報とセキュリティ研究の情報源に基づく、これまでの記録は次のとおりです。

- **CVE-2026-25253（CVSS 8.8）。** 2026.1.29より前のバージョンは、リンクからゲートウェイのアドレスを受け取って自動的に接続し、ログイントークンを送信していました。そのため、細工されたリンクを1回クリックするだけで制御を明け渡してしまうおそれがありました（[GitHubアドバイザリ](https://github.com/openclaw/openclaw/security/advisories/GHSA-g8p2-7wf7-98mq)、2026年1月31日、[NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-25253)）。2026.1.29で修正されています。
- **公開状態のインスタンス。** 2026年2月、SecurityScorecardのSTRIKEチームは、インターネットから到達可能なOpenClawインスタンスを40,000以上発見し、観測したデプロイの35.4%を脆弱と判定しました（[SecurityScorecard、2026年2月11日](https://securityscorecard.com/blog/how-exposed-openclaw-deployments-turn-agentic-ai-into-an-attack-surface/)）。
- **悪意のあるスキル。** Koi Securityは2026年初め、OpenClawのコミュニティカタログであるClawHub上で341件の悪意のあるスキルを発見しました。審査が導入されたあとも、Palo Alto NetworksのUnit 42は、2026年2月から5月の間に審査をすり抜けた5件を見つけています（[Unit 42、2026年6月23日](https://unit42.paloaltonetworks.com/openclaw-ai-supply-chain-risk/)）。

プロジェクトは対策を進めてきました。通常のインストールでは現在、そのマシン自身からの接続だけを待ち受けますが、コンテナイメージは今もデフォルトで外部に公開されたアドレスを使います。`openclaw security audit`コマンドを備え、許可リストにないコマンドの前に確認を求める"cautious"プリセットがあり、サンドボックスも用意されています（[セキュリティドキュメント](https://docs.openclaw.ai/gateway/security)、2026年12月4日に閲覧）。それでも、デフォルト設定は今もできることの多さを優先しています。ホスト上のシェルコマンドは確認なしに実行され、サンドボックスは自分でオンにするまでオフのままです。

つまりOpenClawは、常に最新版に更新し、公開インターネットから切り離し、承認とサンドボックスをオンにし、自分で読んだスキルだけをインストールする人であれば、安全に運用できます。それは実際に手間のかかる作業であり、OpenLegion Appが代わりに引き受ける作業です。ただし、それでエージェントのリスクがなくなるわけではありません。OpenLegionのエージェントは確認なしにウェブページやファイルを読み、許可済みのサイトでは、ブラウザが確認なしに送信や確定のボタンをクリックします。タスクに必要なアカウントだけを接続し、エージェントに使わせてもよいと信頼できるサイトだけを許可してください。

## ホスト型OpenClaw：誰が代わりに運用するのか

公式のホスト型OpenClawはありません。インストールガイドには、DigitalOcean、Hetzner、Hostinger、Fly.io、Railwayなど自分で動かすための場所が挙げられていますが、有料のホスティング事業者は1つも挙げられていません（[docs.openclaw.ai/install](https://docs.openclaw.ai/install)、2026年12月4日に閲覧）。マネージドのOpenClawは第三者が販売しています。

- **Hostinger**は、ワンクリックで使えるマネージドプランを24か月の前払い契約（初回に$119.76）で月額$4.99から提供しており、更新後は月額$9.99です（[hostinger.com/openclaw](https://www.hostinger.com/openclaw)、2026年12月4日に閲覧）。
- **Agent 37**は、ほかのエージェントとともにOpenClawを従量課金で運用しています。最初に$5のスタートクレジットがあり、その後は1か月間動き続ける小さなサンドボックスで月額約$4.76です（[agent37.com](https://www.agent37.com/)、2026年12月4日に閲覧）。

ほとんどのホスティング事業者では、モデルの費用は別途、事業者から、または自分のプロバイダーキーを通じて請求されます。ホスト型であっても、OpenClawはOpenClawです。事業者が何を更新・保護してくれるか、どのデフォルト設定を変えるかは事業者によって異なるため、利用規約を確認してください。安さを求めるなら、ホスト型OpenClawのほうがOpenLegion Appより安く済みます。まったく設定のいらないエージェントを求めるなら、それがAppを選ぶ理由です。

## 私たちの見解

OpenClawは「あなたの代わりに物事をこなしてくれるパーソナルAI」を現実のものにしました。このアイデアが広まったのは、そのコミュニティのおかげです。自分でサーバーを運用するのが好きな人、ローカルモデルを使いたい人やデータを完全に自分で管理したい人、WhatsAppの中でエージェントを使いたい人は、OpenClawを使い、承認とサンドボックスをオンにしてください。OpenLegion Appは、システム管理者にならずに同じ種類の手助けがほしい人のためのものです。ホストするものは何もなく、リスクのある操作はデフォルトで事前に確認を求め、支出の上限は自分で決められます。費用がかかり、招待制で、使える場所も少ないため、誰にとってもより良い選択というわけではありません。セルフホスト型を含めて、より幅広い選択肢を知りたい場合は、[OpenClaw代替ガイド](/openclaw-alternative)をご覧ください。

## よくある質問

<!-- SCHEMA: FAQPage -->

### OpenClawは安全ですか？

慎重に設定すれば、安全に使えます。ワンクリックでリモートコード実行につながる脆弱性（CVE-2026-25253、CVSS 8.8）は、2026年1月にバージョン2026.1.29で修正されました。2026年2月には、SecurityScorecardがインターネットに公開された40,000以上のインスタンスを発見しており、研究者はClawHub上で悪意のあるスキルも見つけています。初期設定のままでは、ホスト上のシェルコマンドは確認なしに実行され、サンドボックスはオフです。常に最新版に更新し、公開インターネットから切り離し、`openclaw security audit`を実行し、execの"cautious"プリセットとサンドボックスをオンにし、スキルはインストールする前に必ず中身を読んでください。

### OpenClawは無料ですか？運用にはいくらかかりますか？

ソフトウェアはMITライセンスのもとで無料で、openclaw.aiには "no paid version"（有料版はない）と書かれています。費用がかかるのは、動かすためのコンピューターとAIモデルの2つです。モデルの利用料はプロバイダーから請求され、エージェントがどれだけ働くかによって変わるため、毎日たくさん使うとホスティング費用をはるかに上回ることがあります。すでに持っているコンピューターでローカルモデルを使って動かせば、電気代のほかはほとんど費用がかからないこともあります。

### ホスト型のOpenClawはありますか？

公式のものはありません。OpenClawプロジェクトはホスティングサービスを運営していません。提供しているのは第三者です。Hostingerは24か月の前払い契約で月額$4.99から（更新後は$9.99）マネージドOpenClawを販売しており、Agent 37は従量課金で、常時稼働の小さなサンドボックスなら月額約$4.76です（いずれも2026年12月4日に確認）。モデルの費用は通常、別途かかります。OpenLegion AppはOpenClawではありませんが、何も設定する必要のないホスト型エージェントです。

### OpenLegion Appの料金はいくらですか？

プランは2つで、無料プランやトライアルはありません。Plusは月額$20で10,000クレジットです。Proは月額$50で30,000クレジットが付き、自分のAnthropicまたはOpenAIのキーを使うこともできます。どちらのプランにもFastとThoroughの両モデルが含まれます。さらに、1日の上限を250〜5,000クレジットの範囲で設定できます。上限を使い切ると、リセットされるまで作業は止まり、クレジットの追加購入はできません。利用は招待制です。

### OpenClawとは何ですか？

OpenClawは、Peter SteinbergerによるオープンソースのパーソナルAIアシスタントです。2025年11月にWarelayとして最初に公開され、その後ClawdbotやMoltbotと呼ばれ、2026年1月にOpenClawという名前になりました。Steinbergerは2026年2月にOpenAIに入社し、現在プロジェクトはOpenClaw Foundationが運営しています。同財団は、OpenClawについて "is not an OpenAI product"（OpenAIの製品ではない）と述べています。自分のコンピューターやサーバー上で動き、チャットアプリ、デスクトップアプリ、スマートフォンアプリから話しかけて使います。

### OpenLegionはOpenClaw代替ですか？

はい、ある種のユーザーにとっては代替になります。調べものをし、ブラウザを使い、手持ちのアプリと連携し、スケジュールに沿って動くAIエージェントがほしいものの、自分でホストしたりセキュリティ対策をしたりはしたくない人です。OpenLegion Appは、OpenClawのチャットアプリのチャネル、ローカルモデル、シェルアクセス、オープンソースのコードをそのまま再現するものではなく、費用もかかります。

### OpenClawのようにOpenLegionをセルフホストできますか？

いいえ。OpenLegion Appはホスト型のみで、セルフホスト版はありません。セルフホストが目的なら、OpenClawや他のオープンソースのエージェントのほうが適しています。

### おすすめのOpenClaw代替は何ですか？

乗り換える理由によって変わります。自分で動かす別のオープンソースのエージェントがほしいなら、Nous ResearchのHermes AgentがMITライセンスで提供されており、ほかにもOpenClawに似た小規模なプロジェクトがいくつかあります。サーバーを運用せずにOpenClawを使いたいなら、マネージドOpenClawのホスティング事業者を選べば、同じソフトウェアをそのまま使えます。承認がデフォルトでオンになっているホスト型のエージェントがほしいなら、それがOpenLegion Appです。より幅広い選択肢は[OpenClaw代替ガイド](/openclaw-alternative)で紹介しています。

### OpenClawからOpenLegion Appに移行できますか？

インポート機能はありません。それぞれの作業を、たとえば「毎週月曜の午前9時にカレンダーを確認して、会議用のブリーフを書いて」のように1文でアシスタントに伝えれば、アシスタントがスケジュールを設定します。作業に必要なアプリは、アシスタントに求められたときに接続してください。シェルコマンド、ローカルファイル、WhatsAppなどのチャットチャネルに頼っていたものは、現時点ではAppに相当する機能がありません。

## CTA

**ホストするものが何もないAIチームを使ってみませんか？**
[Appの紹介を見る](/app) | [招待をリクエスト](https://app.openlegion.ai/sign-in) | [OpenClaw代替](/openclaw-alternative)
