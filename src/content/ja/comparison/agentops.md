---
title: "AgentOps: 機能・料金・代替ツール（2026年）"
description: "AgentOps の機能、SDK、料金、リリース状況、AIエージェント可観測性における位置づけ、主な AgentOps 代替ツールを解説。2026年12月確認。"
slug: /comparison/agentops
primary_keyword: agentops
secondary_keywords:
  - agentops 代替ツール
  - agentops 代替
  - agentops 料金
  - aiエージェント 可観測性
  - agentops vs langfuse
  - agentops 競合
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

# AgentOps: 機能・料金と AgentOps の代替ツール

AgentOps は AI エージェント向けの可観測性ツールです。エージェントの動作を記録する Python SDK と、各実行を LLM 呼び出し、ツール呼び出し、コストとともにリプレイするダッシュボードで構成されています。このページでは、その仕組み、料金、メンテナンスの活発さ、そして AI エージェントの可観測性のために検討すべき AgentOps の代替ツールを説明します。AgentOps と他のツールに関する事実は、すべて 2026-12-04 にそれぞれの公式サイトで確認しました。

<!-- SCHEMA: DefinitionBlock -->

> **AgentOps とは？**
> AgentOps は、AgentOps-AI が提供する AI エージェント向けの可観測性・デバッグプラットフォームです。オープンソースの SDK（MIT、Python）がエージェントフレームワークと LLM クライアントを計装し、トレースを AgentOps ダッシュボードに送信します。ダッシュボードではセッションリプレイ、実行グラフ、トークン数、コストを確認できます。README では、開発者が "build, evaluate, and monitor AI agents"（AI エージェントを構築・評価・監視する）のを支援するツールと説明されています。SDK は OpenTelemetry をベースに作られています。

## AgentOps の概要

| | AgentOps（2026-12-04 確認） |
|---|---|
| **概要** | 可観測性 SDK と、エージェントの実行を確認するホスト型ダッシュボード |
| **主な機能** | セッションとトレースのリプレイ（"time travel debugging"、タイムトラベルデバッグ）、実行グラフ、トークンとコストの追跡、保存済みの補完結果を使ったファインチューニング |
| **SDK** | Python パッケージ `agentops`。TypeScript SDK もあり（npm の `agentops`、v0.1.0） |
| **計装** | OpenTelemetry ベース。`@agent`、`@tool`、`@trace` などのデコレーター |
| **連携** | OpenAI、Anthropic、OpenAI Agents SDK、CrewAI、AutoGen/AG2、LangChain、LangGraph、LlamaIndex、Google ADK、Agno、Haystack、LiteLLM、Smolagents など |
| **ライセンス** | SDK: MIT。セルフホスト可能なアプリの `app/LICENSE` ファイルは Elastic License 2.0（README には MIT と記載） |
| **最新の Python リリース** | 0.4.21、2025-08-29 |
| **GitHub** | スター 5,985、フォーク 665 |
| **料金** | Basic は 5,000 イベントまで無料、Pro は月額 $40 から、Enterprise は個別見積もり |

出典: [AgentOps GitHub](https://github.com/AgentOps-AI/agentops)、[PyPI](https://pypi.org/project/agentops/)、[AgentOps ドキュメント](https://docs.agentops.ai/)、[agentops.ai](https://www.agentops.ai/)。

## AgentOps の仕組み

SDK をインストールし、API キーを指定して `agentops.init()` を呼び出します。キーは直接渡すか、環境変数 `AGENTOPS_API_KEY` から読み込ませます（[クイックスタート](https://docs.agentops.ai/v2/quickstart)）。それ以降、対応する LLM クライアントとフレームワークは自動的に計装され、その呼び出しがトレース内のスパンとして表示されます。

自分のコードに対しては、SDK がデコレーターを提供しています。`@agent`、`@task`、`@workflow`、`@tool`、`@trace` を関数に付けると、その関数が入力、出力、所要時間とともにトレースツリーに表示されます。以前の `@session` デコレーターは非推奨となり、`@trace` に置き換えられました。自動セッションをオフにした場合（`auto_start_session=False`）、自分でトレースを開始するまで何も記録されません。

SDK は OpenTelemetry をベースにしているため（[コアコンセプト](https://docs.agentops.ai/v2/concepts/core-concepts)）、記録されるのは標準的なスパンです。ダッシュボードはそれをセッションビューに変換します。各 LLM 呼び出しとツール呼び出しのタイムライン、プロンプトと補完結果、トークン数、レイテンシ、推定コスト、そして各ステップの関係を示すグラフです。

AgentOps は観測するだけで、エージェントを実行はしません。ループを実行し、認証情報を保持し、各ツールに何を許可するかを決めるのは、引き続きお使いのフレームワークです。そのため既存のシステムに簡単に追加でき、すでに使っているフレームワークをそのままカバーできます。

## AgentOps の料金

[agentops.ai](https://www.agentops.ai/) の料金セクションより、2026年12月に確認（以前の `/pricing` URL は現在 404 を返します）:

- **Basic、月額 $0:** 最大 5,000 イベント、SDK、コスト追跡、リプレイ分析。
- **Pro、月額 $40 から:** 従量課金、イベント数とログ保持期間は無制限、セッションとイベントのエクスポート、ロールベースの権限、Slack とメールによるサポート。
- **Enterprise、個別見積もり:** SLA、SSO、オンプレミス導入と AWS・GCP・Azure 上でのセルフホスト、カスタム保持期間、ページに記載されたコンプライアンスプログラム（SOC 2、HIPAA、NIST AI RMF）。

Basic プランの保持期間はページに記載されていません。Enterprise 以外でも、リポジトリの `app/` フォルダ（API、ダッシュボード、ClickHouse、Supabase、OpenTelemetry コレクター）からセルフホストできます。ライセンスは Elastic License 2.0 で、セルフホストは認められていますが、ソフトウェアをホスト型サービスとして他者に提供することは認められていません。

## AgentOps は今もメンテナンスされているか？

導入前に確認してください。2026-12-04 時点の状況は次のとおりです。

- Python SDK の最新リリースは 0.4.21 で、2025-08-29 に公開されました。
- リポジトリの直近 3 件のコミットの日付は 2025-10-23、2026-03-19、2026-06-25 です。
- TypeScript SDK は v0.1.0（2025年6月）です。

ホスト型サービスは稼働しており、SDK も記載されている連携先では引き続き動作します。ただし、エージェントフレームワークは毎月のように変わります。1 年以上リリースのない計装ライブラリは、フレームワークの新バージョンへの対応が遅れる可能性があります。AgentOps を選ぶなら、バージョンを固定し、依存している連携をテストしてください。新規に始めるなら、リリースが活発なツールか、素の OpenTelemetry を使うことでこのリスクを下げられます。

## AI エージェントの可観測性: 確認すべきポイント

AI エージェントの可観測性とは、各実行について、後から 3 つの問いに答えられるだけの情報を記録することです。エージェントは何をしたのか、なぜそうしたのか、いくらかかったのか。エージェントの場合、単位はリクエストではなく軌跡（トラジェクトリ）です。1 回の実行で多数のモデル呼び出しを行い、副作用のあるツールを呼び出し、ループすることもあります。シグナルの詳細は [AI エージェントの可観測性](/learn/ai-agent-observability) ガイドで解説しています。ツールを比較する際は、次の点を確認してください。

- **トレースの構造。** エージェント、各モデル呼び出し、各ツール呼び出しのネストしたスパンが入力と出力つきで記録され、実行をリプレイできること。
- **コストとトークン**を呼び出しごと、実行ごと、ユーザーまたは顧客ごとに把握できること。
- **評価。** 実行をスコアリングし、本番のトレースからデータセットを作り、バージョン間で比較できるか。AgentOps はリプレイとコストに重点を置いていますが、代替ツールのいくつかは評価を中心に作られています。
- **OpenTelemetry。** OpenTelemetry GenAI セマンティック規約は、`invoke_agent` や `execute_tool` といったエージェントのスパンを定義しています。この規約は独立したリポジトリに移り、最初の単独リリースである v0.1.0 が 2026-11-21 に公開されましたが、ステータスはまだ "Development" です（[semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai)）。属性名は変わる前提で考えてください。
- **データの扱い。** トレースにはプロンプト、検索で取得したドキュメント、ツールの出力が含まれ、個人データが入っていることもよくあります。保持期間、マスキング、データの保存場所を確認するか、セルフホストしてください。
- **ホスティングとライセンス。** セルフホスト可能なオープンソースか、ソース公開（source-available）か、SaaS のみか。

## AgentOps の代替ツール

各項目は 2026-12-04 にベンダーのサイトまたはリポジトリで確認しました。料金はエントリー価格であり、料金表のすべてではありません。

- **Langfuse.** トレース、プロンプト管理、評価を備えたオープンソースの LLM・エージェント可観測性ツール。`ee/` フォルダ以外は MIT で、Docker でセルフホストでき、GitHub スターは 38,183。Cloud Hobby は月 50,000 ユニットまで無料、Core は月額 $29（[料金](https://langfuse.com/pricing)）。OpenTelemetry のトレースを受け付けます。AgentOps に最も近いオープンソースの乗り換え先です。
- **LangSmith.** LangChain Inc. のホスト型トレース・評価・デプロイプラットフォームで、LangChain なしでも、OpenTelemetry とも使えます。Developer は 1 シート無料で月 5,000 ベーストレース、Plus は 1 シートあたり月額 $39（[料金](https://www.langchain.com/pricing)）。セルフホストは Enterprise のオプションです。
- **Arize Phoenix.** OpenTelemetry と OpenInference をベースにしたオープンソースのトレース・評価ツールで、機能制限なしで無料でセルフホストでき、ライセンスは Elastic License 2.0（スター 12,533）。ホスト型製品の Arize AX には月 25,000 スパンの無料枠があり、Pro は月額 $50（[料金](https://arize.com/pricing/)）。
- **Opik（Comet）.** Apache 2.0 のオープンソースのトレース・評価ツールで、全機能を無料でセルフホストできます（スター 23,563）。Cloud Free は月 25,000 スパン、Pro は月額 $19（[料金](https://www.comet.com/site/pricing/)）。
- **Braintrust.** 評価、データセット、プロンプト実験に重点を置いたホスト型の評価・可観測性プラットフォーム。Starter は処理データ 1 GB まで無料、Pro は月額 $249（[料金](https://www.braintrust.dev/pricing)）。OpenTelemetry を受け付けます。評価が主な目的ならこれを選びます。
- **Pydantic Logfire.** OpenTelemetry のラッパーとして作られた可観測性プラットフォームで、SDK は MIT、サーバーはクローズドソースです（セルフホストにはエンタープライズライセンスが必要）。Personal は月 1,000 万レコードまで無料、Team は月額 $49（[料金](https://pydantic.dev/pricing)）。エージェントのトレースをアプリケーションのトレースと並べて見たい場合に適しています。
- **Laminar.** Apache 2.0 のオープンソースの AI エージェント向け可観測性ツールで、セルフホスト可能（スター 3,546）。無料のクラウド枠はデータ 1 GB、Pro は月額 $30（[料金](https://www.lmnr.ai/pricing)）。
- **Datadog LLM Observability.** すでに Datadog を使っているチーム向け。無料枠は月 40,000 LLM スパンまで、Pro は 100,000 LLM スパン込みで月額 $160（年払い）、課金対象は LLM スパンのみです（[料金](https://www.datadoghq.com/pricing/?product=llm-observability)）。OpenTelemetry GenAI のトレースを受け付けます。

以前の定番 2 つは運営元が変わりました。Helicone のサイトには "is now part of Experiential Labs"（現在は Experiential Labs の一部）とあり、OpenLLMetry を開発する Traceloop は ServiceNow に加わると発表しています。どちらのプロジェクトも引き続きオープンソースです。

## OpenLegion の見解

AgentOps を置き換えるほとんどのチームにとって、判断はシンプルです。セルフホストできるオープンソースが欲しいなら、Langfuse、Phoenix、Opik から始めてください。評価が主な目的なら、Braintrust か LangSmith を検討してください。すでに Datadog に費用を払っている、または Logfire を使っているなら、エージェントのトレースもそこに置いてください。いずれの場合も、可能な限り OpenTelemetry で計装しておけば、後でベンダーを変えるときに変更するのはエクスポーターだけで、コードは変えずに済みます。

このページの以前のバージョンでは、API キーがエージェントの環境に置かれることを理由に AgentOps は安全でないと主張していました。これは公平ではありませんでした。可観測性のキーはテレメトリを書き込むためのキーであり、この種のツールにはすべて必要です。本当に判断すべきなのは、どのツールが必要なものを記録できるか、誰がトレースを保存するか、そしてツールがどれだけ活発にメンテナンスされているかです。

## OpenLegion の位置づけ

OpenLegion は可観測性ツールではなく、他の場所で実行しているエージェントをトレースすることはできません。OpenLegion Platform は、顧客ごとに 1 つのワークスペースを用意して、自社プロダクトにエージェントを組み込むためのホスト型ランタイムです。エージェントを実行するのは Platform なので、追加の計装なしで各実行の内容を記録します。

- **実行（run）。** 各実行のきっかけ（メッセージ、スケジュール、API 呼び出し、承認）、ステータス、コスト。Platform コンソールでは、各実行をモデル呼び出しやアクションとともにステップごとに確認できます。
- **アクションとレシート。** エージェントが要求するすべての副作用は、実行前に、ツール、入力、ポリシーの判断とともに保存され、完了後にはレシートが付きます（[仕組み](https://platform.openlegion.ai/docs/how-it-works)）。
- **イベント。** `run.completed`、`run.failed`、`action.requires_approval` などがあり、`GET /events` で読み取れるほか、署名付きで Webhook に配信されます（[イベントとリカバリー](https://docs.openlegion.ai/platform/events-and-recovery)）。
- **顧客ごとのコスト。** 実行、レシート、使用量の行はいずれも `cost_micro` を返し、各ワークスペースには日次と期間ごとの上限があります。

提供していないもの: OpenTelemetry へのエクスポート、他のサービス向けの汎用トレースビューアー、評価スイート。Platform 上で構築していて評価やサービス横断のトレースが必要な場合は、スタックの残りの部分に上記のツールのいずれかを使うことになります。

**AgentOps または上記の代替ツールを選ぶ**のは、フレームワーク上で自社のエージェントを動かしていて、その内部を見る必要がある場合です。**OpenLegion Platform を検討する**のは、SaaS プロダクトにエージェントを追加しようとしていて、顧客ごとのワークスペース、予算、承認を自前で作りたくない場合です。実行記録も含まれています。

## CTA

**テスト用ワークスペースで、実行とそのアクション、レシートを確認できます。**
[Platform クイックスタートを読む](https://platform.openlegion.ai/docs/quickstart) | [AI エージェント可観測性ガイド](/learn/ai-agent-observability) | [すべての比較を見る](/comparison)

---

<!-- SCHEMA: FAQPage -->

## よくある質問

### AgentOps は何に使われますか？

AgentOps は AI エージェントの監視とデバッグに使われます。Python SDK が CrewAI、OpenAI Agents SDK、LangChain、AutoGen などのフレームワークから LLM 呼び出し、ツール呼び出し、コストを記録し、ダッシュボードが各セッションをステップごとにリプレイします。開発者は、実行が失敗した理由、どのステップが遅かったか、実行にいくらかかったかを調べるために使います。

### AgentOps は無料ですか？

無料プランがあります。Basic は 5,000 イベントまで月額 $0 です。Pro は月額 $40 からの従量課金で、イベント数と保持期間は無制限です。Enterprise は個別見積もりで、SSO、セルフホスト、オンプレミス導入が加わります。SDK は MIT ライセンスで、アプリは Elastic License 2.0 のもとでセルフホストできます（2026年12月確認）。

### AgentOps はオープンソースですか？

一部はそうです。Python SDK は MIT ライセンスです。リポジトリの `app/` フォルダにはダッシュボードと API バックエンドも含まれており、そのライセンスファイルは Elastic License 2.0 です。これはソース公開型のライセンスで、セルフホストは認められていますが、ホスト型サービスとして再販することは認められていません。README ではアプリを MIT と記載しているため、デプロイするバージョンのライセンスファイルを確認してください。

### AgentOps は OpenTelemetry を使っていますか？

はい。AgentOps のドキュメントによると SDK は OpenTelemetry をベースにしており、OpenTelemetry SDK と OTLP エクスポーターに依存しています。トレースは標準的なスパンです。`invoke_agent` や `execute_tool` などのエージェントのスパンに関する OpenTelemetry GenAI セマンティック規約はまだ Development ステータスのため、ツール間で属性名が変わる可能性があります。

### おすすめの AgentOps 代替ツールは？

オープンソースとセルフホストなら Langfuse、Arize Phoenix、Opik、Laminar。評価中心の作業なら Braintrust と LangSmith。すでに特定のプラットフォームを使っているチームなら Datadog LLM Observability か Pydantic Logfire。セルフホストが必要か、評価がどれだけ中心的か、どのフレームワークを使っているかで選んでください。

### AI エージェントの可観測性とは？

AI エージェントの可観測性とは、各エージェントの実行を、リプレイできるだけの詳細さで記録することです。すべてのモデル呼び出し、ツール呼び出し、入力、出力、判断、トークン数、コストを、1 つの軌跡として関連づけて記録します。エージェントの経路は実行時に決まり、多数のステップや副作用を含むことがあるため、LLM の監視とは異なります。何を追跡すべきかは [AI エージェント可観測性ガイド](/learn/ai-agent-observability) で解説しています。

### AgentOps を OpenLegion と一緒に使えますか？

OpenLegion Platform 上で動くエージェントには使えません。AgentOps は自分のプロセス内の Python コードを計装するものですが、Platform のエージェントは OpenLegion のサーバー上で実行されるためです。Platform は実行、アクション、レシート、イベント、コストを自ら記録します。自社のサービスで動かしているエージェントや LLM 呼び出しには、引き続き AgentOps や代替ツールを使えます。

## Related Pages

- [AI エージェントの可観測性: 本番環境で何を追跡すべきか](/learn/ai-agent-observability)
- [LLM の可観測性](/learn/llm-observability)
- [AI エージェントの監視](/learn/ai-agent-monitoring)
- [AI エージェントのデバッグ](/learn/ai-agent-debugging)
- [LangChain の代替: フレームワークとプラットフォーム](/comparison/langchain-vs-openlegion)
- [AI エージェントの監査ログ](/learn/ai-agent-audit-log)
