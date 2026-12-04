---
title: "Pydantic AI の代替案（2026）: フレームワークとホスト型プラットフォーム"
description: "Pydantic AI の代替案を比較: OpenAI Agents SDK、LangGraph、Mastra、CrewAI、Google ADK、OpenLegion。Pydantic AI v2 の事実は 2026 年 12 月に確認済み。"
slug: /comparison/pydantic-ai
primary_keyword: pydantic ai alternative
secondary_keywords:
  - pydantic ai 代替案
  - pydantic 代替
  - pydantic ai vs openlegion
  - pydantic ai 本番運用
  - pydantic ai セキュリティ
  - pydanticai 代替 python
date_published: 2026-05
last_updated: "2026-12-04"
schema_types:
  - FAQPage
related:
  - /comparison/langgraph-vs-openlegion
  - /comparison/openai-agents-sdk
  - /comparison/mastra
  - /learn/ai-agent-tool-use
  - /learn/ai-agent-frameworks
  - /learn/ai-agent-multi-tenancy
---

# Pydantic AI の代替案: 型安全なライブラリから本番プラットフォームへ

Pydantic AI は、型付き出力、依存性注入、ツール承認、永続実行（durable execution）を備えた Python のエージェントフレームワークです。Pydantic AI の代替を探すべきなのは、課題がもはやエージェントループそのものではなく、その周囲のサービスにあるときです。つまり、顧客ごとに 1 つのワークスペース、顧客ごとの支出上限、ユーザー自身が判断できる承認、そしてどの顧客のための呼び出しかを常に把握しているツールです。このページでは主要なフレームワークとホスト型の OpenLegion Platform を比較します。

<!-- SCHEMA: DefinitionBlock -->

> **Pydantic AI とは何ですか？**
> Pydantic AI（PydanticAI とも表記）は、Pydantic を開発したチームによるオープンソースの Python エージェントフレームワークで、MIT ライセンスで公開されています。モデルの出力を Pydantic の型で検証し、`RunContext` を通じて依存関係を注入し、ほとんどのモデルプロバイダーに対応し、Pydantic Evals と Pydantic Graph を同梱しています。バージョン 2.0 は 2026-06-23 に安定版となり、2026-12-04 時点の最新リリースは v2.78.0 です。

## 開発者が Pydantic AI の代替案を探す理由

Pydantic AI はエージェントの中核部分に非常に優れています。出力の型を宣言すれば、検証済みのオブジェクトが返ってきます。ツールと instructions は `RunContext` を通じて型付きの依存関係を受け取ります。1 つの API で OpenAI、Anthropic、Google、Bedrock、Azure AI Foundry、Groq、Mistral、xAI、Ollama をはじめ多数のプロバイダーを扱えます（[Pydantic AI docs](https://pydantic.dev/docs/ai/overview/)、2026-12-04 確認）。バージョン 2 では *capabilities* が追加されました。これはエージェントのツール、フック、instructions、モデル設定をひとまとめにする単位です（[v2.0.0 リリースノート](https://github.com/pydantic/pydantic-ai/releases/tag/v2.0.0)）。

他の選択肢が検討される理由は 3 つあります。別の言語やプログラミングモデル（TypeScript や明示的なグラフ）を求める人がいます。自分が使うモデルベンダーのフレームワークを求める人もいます。そして、多数の顧客向けのプロダクトを構築していて、難しい部分がテナンシー、顧客ごとの予算、接続済みアカウント、承認を待たせておく場所である人もいます。最後のグループに対して Pydantic AI はプリミティブを提供しますが、サービスの構築と運用は引き続き自分で行います。

データ検証ライブラリである Pydantic 本体のことであれば、一般的な代替は msgspec、attrs と cattrs の組み合わせ、marshmallow です。このページの残りはエージェントフレームワークについてです。

## 概要

| 観点 | OpenLegion Platform | Pydantic AI |
|---|---|---|
| **種類** | TypeScript SDK、CLI、Next.js キットを備えたホスト型エージェントランタイム | Python ライブラリ（MIT） |
| **エージェントの実行場所** | OpenLegion のサーバー上。ツールはあなたのアプリが提供 | あなたの Python プロセス内 |
| **顧客の分離** | 顧客ごとに 1 つのワークスペース。キーはあなたの顧客 ID（`external_ref`） | アプリケーション側の責任 |
| **自社のツール** | あなたのアプリへの署名付き呼び出し。`ctx.external_ref` が顧客を示す | Python 関数。`RunContext` が依存関係を運ぶ |
| **シークレット** | ワークスペースのボルト項目をハンドルで使用。接続済みアカウントのトークンは Platform が保管 | `deps` や環境変数で渡したもの |
| **承認** | `requiresApproval`。アクションが保存されて実行が終了し、後続の実行が承認済みの入力を実行 | `requires_approval=True`。実行は `DeferredToolRequests` で終了し、`DeferredToolResults` で再開 |
| **実行の永続性** | エージェントの状態は Postgres に保存。承認はデプロイをまたいで保持 | Temporal、DBOS、Prefect、Restate を含む 10 のエンジンで永続実行 |
| **支出上限** | 実行ごとの予算を事前に確保。ワークスペースごとの日次上限と期間上限 | 実行ごとの `UsageLimits`: リクエスト数、ツール呼び出し数、トークン、コスト |
| **型付き出力** | ツール入力を zod スキーマで検証 | Pydantic の出力型。中核的な強み |
| **Evals** | 組み込みなし | Pydantic Evals |
| **GitHub スター数** | 該当なし（ホスト型） | 21,525（2026-12-04 時点） |

## Pydantic AI の代替案一覧

いずれも、それぞれ異なる理由で妥当な選択肢です。各項目は 2026-12-04 に各プロジェクトのリポジトリで確認しました。詳しい比較はリンク先をご覧ください。

- **[OpenAI Agents SDK](/comparison/openai-agents-sdk).** Python と TypeScript。OpenAI によるエージェント、ハンドオフ、ガードレール、セッション、トレーシングを提供し、他のモデルプロバイダーにも対応しています。OpenAI のツール群に統一するならこれを選びます。
- **[LangGraph](/comparison/langgraph-vs-openlegion).** Python と TypeScript。明示的なグラフ、永続実行、永続化された状態。制御フローを自分で描きたい場合に選びます。
- **[Mastra](/comparison/mastra).** エージェント、グラフベースのワークフロー、承認のための一時停止と再開（suspend-and-resume）、メモリを備えた TypeScript フレームワーク。スタックを TypeScript に移したチームにとって最も近い代替です。
- **[CrewAI](/comparison/crewai).** Python。ロールベースのエージェントのクルーを中心に構成されています。ロールとタスクで記述するマルチエージェントパイプラインに向いています。
- **[Google ADK](/comparison/google-adk).** Google のオープンソース Agent Development Kit（Apache 2.0）。すでに Google Cloud と Gemini で構築しているなら自然な選択です。
- **OpenLegion Platform.** フレームワークではありません。SaaS プロダクトにエージェントを組み込むためのホスト型ランタイムで、あなたの顧客ごとにワークスペース、予算、承認インボックスを持ちます。詳しくは後述します。

Python に満足していて、エージェントが 1 つの組織のために動くのであれば、Pydantic AI を使い続けるのが通常は正解です。

## OpenLegion の見解

Pydantic AI はよくできたライブラリです。検証エラー時に自動で再試行する型付き出力は、モデルから構造化データを得る正しい方法です。依存性注入によってツールはテストしやすく保たれます。そして、このページの以前の版を含む古い比較で指摘されていたギャップを埋めてきました。ツール承認は組み込まれています。永続実行は 10 のエンジンで動作します。`UsageLimits` はトークンやリクエストだけでなくコストでも実行を止められます。5 月に指摘したグラフビルダーの書き直しはリリースされました。ドキュメントの変更は 2026-05-15 にマージされ、V2 は 2026-06-23 に安定版となりました。

残っている違いは、誰が何を運用するかです。Pydantic AI では、プロセスを動かし、会話を保存し、承認をどこで待たせて誰が判断できるかを決め、顧客の予算を強制するために実行をまたいで使用量を集計し、ある顧客のデータを別の顧客から切り離すのはあなたです。OpenLegion Platform ではそれらがホストされており、あなたの仕事はツールとテンプレートです。多数の顧客にエージェントを提供する SaaS チームにとっては、このトレードオフは見合います。社内ツールや抽出パイプラインを作る Python チームにとっては見合いません。

## PydanticAI vs OpenLegion: 並べて比較

### 認証情報の管理

**Pydantic AI** には独自のシークレットストアがありません。API キーや認証済みクライアントを依存関係に入れ、ツールは `ctx.deps` を通じてそれを使います。ツールが返さない限りモデルは `deps` を見ませんが、キーはあなたのプロセス内にあるため、ログやツール結果に出さないようにするのはあなたの仕事です。

**OpenLegion** では、サーバーキー（`OPENLEGION_API_KEY`）はあなたのサーバーに留まります。ワークスペースのボルト項目は、使用してよいオリジンまたはホストとともに封印され、エージェントは値を見ることなく `vault://name` のようなハンドルで参照します（[API リファレンス](https://platform.openlegion.ai/docs/api)）。顧客が接続するアプリについては、Platform がアカウントのトークンを保管し、エージェントにはその接続のツールだけを渡します（[Identity and tools](https://docs.openlegion.ai/platform/identity-and-tools)）。

### エージェントの分離

**Pydantic AI** はエージェントをあなたのプロセス内の Python オブジェクトとして実行します。エージェントの委任は関数呼び出しです。顧客の分離やコードのサンドボックス化はデプロイ側の責任です。

**OpenLegion** は顧客ごとにワークスペースを用意し、その顧客のエージェント、会話、接続、メモリ、上限を保持します。ワークスペースは、あなたのサーバーが顧客 ID を `external_ref` として一度だけ作成します（[How it works](https://docs.openlegion.ai/platform/how-it-works)）。`sandbox.run` は一時的なサンドボックスでコマンドを実行し、そのネットワーク接続先はテンプレートが制御します。

### 予算管理

**Pydantic AI** は実行開始時に `UsageLimits` を受け付けます。リクエスト数の上限、ツール呼び出し数の上限、トークンの上限、そして米ドル建ての `cost_limit` です。いずれかに達した実行は `UsageLimitExceeded` を送出します（[usage limits](https://pydantic.dev/docs/ai/core-concepts/agent/#usage-limits)）。顧客の 1 か月分のように多数の実行で共有する予算は、あなたが追跡します。

**OpenLegion** は実行開始前にその実行の予算を確保し、使わなかった分を後で戻します。各ワークスペースには日次上限と期間上限があり、拒否された実行はどの上限に達したか（`cap_reached`、`credits_exhausted`、`run_budget_exhausted`）を示します（[Usage and launch](https://docs.openlegion.ai/platform/usage-and-launch)）。

### 承認と長時間の作業

**Pydantic AI** ではツールに `requires_approval=True` を付けます。実行は `DeferredToolRequests` の出力で終了し、誰かが判断したら `DeferredToolResults` を渡して新しい実行を開始します（[deferred tools](https://pydantic.dev/docs/ai/tools-toolsets/deferred-tools/)）。保留中のリクエストをどこに保存し、誰が承認できるかは自分で作ります。公式ドキュメント自体が、承認は信頼できないクライアントからは保護しないと注記しているため、ツール内でも認可を行います。

**OpenLegion** は保留されたアクションを保存して実行を終了します。利用者にはチャット内に承認カードが表示されます。ワークスペースのオーナーと管理者はどのアクションでも判断でき、メンバーは自分が開始したスレッドからのアクションを判断します。後続の実行が、承認された入力をそのまま実行します（[Identity and tools](https://docs.openlegion.ai/platform/identity-and-tools)）。

### マルチエージェント連携

**Pydantic AI** は委任（あるエージェントがツールから別のエージェントを呼び出す）、プログラムによるハンドオフ、明示的なステートマシンのための Pydantic Graph をサポートします。

**OpenLegion** のテンプレートは複数のエージェントを定義できます。組み込みツールによって、あるエージェントが別のエージェントにタスクを渡したり質問したりでき、ツールを名前で指定したエージェントだけに限定することもできます。

## PydanticAI が得意なこと

### Pydantic v2 バリデーション: 型付きレスポンスモデルによる構造化出力

出力の型を宣言すると、Pydantic AI はモデルの回答をその型で検証し、検証に失敗したらモデルにやり直しを求めます。抽出、分類、文書処理において、Python のエージェントフレームワークの中で最も強力な構造化出力の仕組みです。

### 依存性注入: シークレットと状態をすっきり渡すための RunContext

エージェントは依存関係の型と出力の型についてジェネリックなので、依存関係の型の誤りは型チェッカーのエラーになります。本物の HTTP クライアントをテストダブルに差し替えるのは普通の Python の作業です。テストでは本物のモデルの代わりに `TestModel` や `FunctionModel` を使えます。

### Pydantic Evals: オフラインのエージェントベンチマークと回帰テスト

Pydantic Evals は、あなたが定義したデータセットに対して最終出力とツール呼び出しの軌跡を採点します。プロンプトやモデルを変えたときの回帰を捕まえるのに使います。OpenLegion に同等のものはありません。

### 永続実行とオブザーバビリティ

永続実行の統合は Temporal、DBOS、Prefect、Restate、Hatchet、AWS Lambda、Absurd、pgtask、Azure Durable Task、Apache Airflow をカバーしています（[durable execution](https://pydantic.dev/docs/ai/integrations/durable_execution/overview/)）。計装は OpenTelemetry ネイティブで、任意の OTel バックエンドで動作します。Pydantic 自身の Logfire には、月 1,000 万レコードの無料 Personal プラン、$49 の Team プラン、$249 の Growth プランがあり、追加レコードは 100 万件あたり $2 です（[Logfire pricing](https://pydantic.dev/pricing)、2026-12-04 確認）。

## 本番運用のギャップ: 自分で組み上げるもの

### テナンシー: 顧客ごとのエージェント、データ、上限

Pydantic AI には顧客という概念がありません。プロダクトが多数の企業に提供されるなら、各社の会話、メモリ、接続済みアカウントをどこに置くかを決め、すべてのツールが正しい顧客にクエリを限定するようにするのはあなたです。

### 承認がどこで待ち、誰が判断するか

保留されたツール呼び出しは、あなたが保持するデータです。それを保存し、誰かに見せ、その人に承認権限があるかを確認し、実行を再開します。再開は数日後、デプロイをまたいだ後になるかもしれません。

### 実行とエージェントをまたぐ予算の強制

`UsageLimits` が制限するのは 1 回の実行です。スケジュールや複数のエージェントで共有する顧客ごとの月次枠には、各実行の開始前に独自の集計が必要です。

### ホスティングと復旧

プロセス、キューまたは永続実行エンジン、チャットのトランスポートを運用するのはあなたです。まだ書き込み中の返信にブラウザを再接続する処理も含まれます。

## Pydantic AI の代替としての OpenLegion

### OpenLegion がカバーするもの

あなたのサーバーがサインイン中のユーザーをワークスペースに対応付け、そこでエージェントを開始します。エージェントがあなたの関数を呼ぶと、OpenLegion は `ctx.external_ref` に顧客 ID、`ctx.subject` に本人を入れた署名付きリクエストをあなたのアプリに送ります。各ツールは `trust` と `effect`（`read`、`draft`、`write`、`egress`）を宣言します。`requiresApproval` が付いたツールは人の判断を待ちます。`ctx.action` は再試行時の冪等性キーです。`run.completed` や `action.requires_approval` などの Webhook が、タブが閉じられた後に何が起きたかをバックエンドに伝えます（[Your functions as tools](https://platform.openlegion.ai/docs/guides/tools)、[Events and recovery](https://docs.openlegion.ai/platform/events-and-recovery)）。

組織はテストモードから始まります。本番アクセスは審査制で、確認項目にはデフォルトの支出上限を持つ昇格済みテンプレートが含まれます。

### 正直なトレードオフ: 失うもの

SDK とキットは TypeScript で、クイックスタートは Next.js アプリを対象としています。Python チームは、そのルート経由でツールを提供するか、独自の統合を計画することになります。さらに、エージェントの回答に対する Pydantic の出力型（OpenLegion が検証するのはツール入力であり、型付きの最終結果ではありません）、Pydantic Evals、そしてループを好きな場所で動かす自由も手放します。OpenLegion はホスト型サービスであり、Pydantic AI は自分で所有するコードです。

### PydanticAI に留まるべき人、乗り換えを検討すべき人

**Pydantic AI に留まる**べきなのは、Python で開発していて、エージェントが自社の組織または単一テナントのために動き、型付き出力と evals が最も重要である場合、あるいはすでに Temporal や DBOS を運用していてエージェントをその上で動かしたい場合です。

**OpenLegion Platform を検討する**べきなのは、多数の顧客を持つ SaaS プロダクトにエージェントを追加していて、ワークスペース、顧客ごとの上限、ロール付きの承認インボックス、ツール向けの署名付き顧客コンテキストを自前で構築したくない場合です。

より広い全体像は [AI エージェントフレームワーク比較](/learn/ai-agent-frameworks) を参照してください。ツール呼び出しがどのように宣言、署名、保留されるかについては [AI エージェントのツール使用](/learn/ai-agent-tool-use) を参照してください。

## CTA

**テストワークスペースで、署名付きツール呼び出しがあなたのアプリに届く様子を確認してください。**
[Platform クイックスタートを読む](https://platform.openlegion.ai/docs/quickstart) | [Platform がエージェントを実行する仕組み](https://docs.openlegion.ai/platform/how-it-works) | [すべての比較を見る](/comparison)

---

<!-- SCHEMA: FAQPage -->

## よくある質問

### 2026 年の PydanticAI の最良の代替案は何ですか？

離れる理由によります。TypeScript なら Mastra か OpenAI Agents SDK。明示的なグラフなら LangGraph。ロールベースのクルーなら CrewAI。顧客ごとにワークスペース、支出上限、承認インボックスを持たせて SaaS プロダクトにエージェントを組み込むなら、OpenLegion Platform を評価してください。どの理由にも当てはまらなければ、おそらく Pydantic AI が今も正しい選択です。

### PydanticAI に認証情報のボルトはありますか？

いいえ。キーや認証済みクライアントは依存関係を通じて渡し、それらはあなたのプロセス内にあります。ツールが返さない限り、モデルはそれらを見ません。OpenLegion Platform はボルト項目をワークスペースごとに保持し、使用してよいホストまたはオリジンとともに封印します。エージェントは値を見ることなくハンドルでそれらを使います。

### PydanticAI は 2026 年に本番環境で使えますか？

はい。バージョン 2.0 は 2026-06-23 に安定版となり、リリースは週に数回出ています（2026-12-02 の v2.78.0）。ツール承認、10 のエンジンでの永続実行、OpenTelemetry 計装を備えています。提供していないのは、エージェントの周囲のホスト型サービス、つまりテナンシー、顧客単位で共有される予算、承認インボックスです。

### PydanticAI はマルチエージェント連携をどのように扱いますか？

ドキュメントでは、エージェントの委任（エージェントがツールから別のエージェントを呼ぶ）、コード内でのプログラムによるハンドオフ、Pydantic Graph によるグラフベースの制御フローが説明されています。いずれも Pydantic AI を動かしている場所で実行されます。OpenLegion のテンプレートでは、ホスト型ランタイム上で互いにタスクを渡したり質問したりする複数のエージェントを定義できます。

### pydantic_evals とは何で、本番監視とどう違いますか？

Pydantic Evals は、あなたが定義したデータセットに対してエージェントを実行し、最終出力とツール呼び出しの軌跡を採点します。出荷前のテストのためのものです。本番監視のために、Pydantic AI は Logfire や任意の OTel バックエンドに保存できる OpenTelemetry トレースを出力します。OpenLegion には評価ハーネスはありません。エージェントが要求した各アクションを、そのポリシー判定と、実行後にはレシートとともに保存します。

### PydanticAI はエージェントごとの予算上限を強制できますか？

実行単位なら可能です。`UsageLimits` でリクエスト数、ツール呼び出し数、トークン、米ドル建てのコストに上限を設けられ、いずれかを超えた実行は `UsageLimitExceeded` を送出します。顧客の月次枠のように、実行、エージェント、スケジュールをまたぐ予算はあなたが追跡します。OpenLegion は実行ごとに予算を確保し、顧客ワークスペースごとに日次上限と期間上限を強制します。

### pydantic_graph v2 の書き直しは PydanticAI ユーザーにとって何を意味しますか？

5 月に指摘した書き直しは完了しています。グラフのドキュメントをビルダー API に移行した変更（PR #5465）は 2026-05-15 にマージされ、Pydantic AI V2 は 2026-06-23 に安定版となりました。V1 を使っているチームは changelog のアップグレードガイドに従ってください。新規プロジェクトは最初から V2 で構築できます。

## Related Pages

- [OpenLegion vs LangGraph: グラフベースのワークフロー比較](/comparison/langgraph-vs-openlegion)
- [OpenLegion vs OpenAI Agents SDK](/comparison/openai-agents-sdk)
- [Mastra の代替案: TypeScript エージェントフレームワーク比較](/comparison/mastra)
- [AI エージェントのツール使用: 関数呼び出し、MCP、承認](/learn/ai-agent-tool-use)
- [AI エージェントフレームワーク比較: ライブラリとプラットフォームのトレードオフ](/learn/ai-agent-frameworks)
- [AI エージェントのマルチテナンシー: 1 つのエージェント、多数の顧客](/learn/ai-agent-multi-tenancy)
