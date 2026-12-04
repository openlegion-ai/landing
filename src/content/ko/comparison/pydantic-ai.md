---
title: "Pydantic AI 대안 (2026): 프레임워크 vs 호스팅형 플랫폼"
description: "Pydantic AI 대안 비교: OpenAI Agents SDK, LangGraph, Mastra, CrewAI, Google ADK, OpenLegion. Pydantic AI v2 관련 사실은 2026년 12월에 확인했습니다."
slug: /comparison/pydantic-ai
primary_keyword: pydantic ai alternative
secondary_keywords:
  - pydantic ai 대안
  - pydantic 대안
  - pydantic ai vs openlegion
  - pydantic ai 프로덕션
  - pydantic ai 보안
  - pydanticai 대안 python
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

# Pydantic AI 대안: 타입 안전 라이브러리에서 프로덕션 플랫폼으로

Pydantic AI는 타입이 지정된 출력, 의존성 주입, 도구 승인, 내구성 있는 실행(durable execution)을 갖춘 Python 에이전트 프레임워크입니다. Pydantic AI 대안을 찾아야 할 때는 문제가 더 이상 에이전트 루프가 아니라 그 주변의 서비스일 때입니다. 고객마다 하나의 워크스페이스, 고객별 지출 한도, 사용자가 직접 결정할 수 있는 승인, 그리고 호출이 어느 고객을 위한 것인지 항상 아는 도구가 그것입니다. 이 페이지는 주요 프레임워크와 호스팅형 OpenLegion Platform을 비교합니다.

<!-- SCHEMA: DefinitionBlock -->

> **Pydantic AI란 무엇입니까?**
> Pydantic AI(PydanticAI로도 표기)는 Pydantic을 만든 팀의 오픈소스 Python 에이전트 프레임워크로, MIT 라이선스로 공개되어 있습니다. 모델 출력을 Pydantic 타입으로 검증하고, `RunContext`를 통해 의존성을 주입하며, 대부분의 모델 프로바이더를 지원하고, Pydantic Evals와 Pydantic Graph를 함께 제공합니다. 버전 2.0은 2026-06-23에 안정 버전이 되었고, 2026-12-04 기준 최신 릴리스는 v2.78.0입니다.

## 개발자들이 Pydantic AI 대안을 찾는 이유

Pydantic AI는 에이전트의 핵심 부분을 매우 잘 처리합니다. 출력 타입을 선언하면 검증된 객체를 돌려받습니다. 도구와 instructions는 `RunContext`를 통해 타입이 지정된 의존성을 받습니다. 하나의 API로 OpenAI, Anthropic, Google, Bedrock, Azure AI Foundry, Groq, Mistral, xAI, Ollama를 비롯한 많은 프로바이더를 다룹니다([Pydantic AI docs](https://pydantic.dev/docs/ai/overview/), 2026-12-04 확인). 버전 2에서는 *capabilities*가 추가되었습니다. 에이전트의 도구, 훅, instructions, 모델 설정을 하나로 묶는 단위입니다([v2.0.0 릴리스 노트](https://github.com/pydantic/pydantic-ai/releases/tag/v2.0.0)).

다른 선택지를 찾는 이유는 세 가지입니다. 어떤 사람은 다른 언어나 프로그래밍 모델, 즉 TypeScript나 명시적 그래프를 원합니다. 어떤 사람은 자신이 쓰는 모델 벤더의 프레임워크를 원합니다. 그리고 어떤 사람은 많은 고객을 위한 제품을 만들고 있으며, 이때 어려운 부분은 테넌시, 고객별 예산, 연결된 계정, 승인이 대기할 장소입니다. Pydantic AI는 마지막 그룹에게 프리미티브를 제공하지만, 서비스를 구축하고 운영하는 일은 여전히 직접 해야 합니다.

데이터 검증 라이브러리인 Pydantic 자체를 찾으신 것이라면, 일반적인 대안은 msgspec, attrs와 cattrs 조합, marshmallow입니다. 이 페이지의 나머지 내용은 에이전트 프레임워크에 관한 것입니다.

## 요약

| 항목 | OpenLegion Platform | Pydantic AI |
|---|---|---|
| **유형** | TypeScript SDK, CLI, Next.js 키트를 갖춘 호스팅형 에이전트 런타임 | Python 라이브러리(MIT) |
| **에이전트 실행 위치** | OpenLegion 서버. 도구는 여러분의 앱이 제공 | 여러분의 Python 프로세스 내부 |
| **고객 분리** | 고객마다 하나의 워크스페이스. 키는 여러분의 고객 ID(`external_ref`) | 애플리케이션이 처리할 일 |
| **자체 도구** | 여러분의 앱으로 가는 서명된 호출. `ctx.external_ref`가 고객을 지정 | Python 함수. `RunContext`가 의존성을 전달 |
| **시크릿** | 워크스페이스 볼트 항목을 핸들로 사용. 연결된 계정 토큰은 Platform이 저장 | `deps`나 환경 변수로 전달한 것 |
| **승인** | `requiresApproval`. 액션이 저장되고 실행이 종료되며, 이후 실행이 승인된 입력을 실행 | `requires_approval=True`. 실행이 `DeferredToolRequests`로 종료되고, `DeferredToolResults`로 재개 |
| **내구성 있는 실행** | 에이전트 상태는 Postgres에 저장. 승인은 배포 후에도 유지 | Temporal, DBOS, Prefect, Restate를 포함한 10개 엔진에서 내구성 있는 실행 |
| **지출 한도** | 실행별 예산을 미리 예약. 워크스페이스별 일일 한도와 기간 한도 | 실행별 `UsageLimits`: 요청 수, 도구 호출 수, 토큰, 비용 |
| **타입 지정 출력** | 도구 입력을 zod 스키마로 검증 | Pydantic 출력 타입. 핵심 강점 |
| **Evals** | 내장되지 않음 | Pydantic Evals |
| **GitHub 스타** | 해당 없음(호스팅형) | 21,525개(2026-12-04 기준) |

## Pydantic AI 대안 한눈에 보기

각각 서로 다른 이유로 합리적인 선택지입니다. 각 항목은 2026-12-04에 해당 프로젝트의 저장소에서 확인했습니다. 더 자세한 비교는 링크를 참고하세요.

- **[OpenAI Agents SDK](/comparison/openai-agents-sdk).** Python과 TypeScript. OpenAI가 제공하는 에이전트, 핸드오프, 가드레일, 세션, 트레이싱이며, 다른 모델 프로바이더도 지원합니다. OpenAI 도구로 표준화하려면 이것을 선택하세요.
- **[LangGraph](/comparison/langgraph-vs-openlegion).** Python과 TypeScript. 명시적 그래프, 내구성 있는 실행, 영속 상태. 제어 흐름을 직접 그리고 싶을 때 선택하세요.
- **[Mastra](/comparison/mastra).** 에이전트, 그래프 기반 워크플로우, 승인을 위한 일시 중지 및 재개(suspend-and-resume), 메모리를 갖춘 TypeScript 프레임워크. 스택을 TypeScript로 옮긴 팀에게 가장 가까운 대안입니다.
- **[CrewAI](/comparison/crewai).** Python. 역할 기반 에이전트 크루를 중심으로 구성됩니다. 역할과 작업으로 기술하는 멀티 에이전트 파이프라인에 적합합니다.
- **[Google ADK](/comparison/google-adk).** Google의 오픈소스 Agent Development Kit(Apache 2.0). 이미 Google Cloud와 Gemini 위에서 개발하고 있다면 자연스러운 선택입니다.
- **OpenLegion Platform.** 프레임워크가 아닙니다. SaaS 제품 안에 에이전트를 넣기 위한 호스팅형 런타임으로, 여러분의 고객마다 워크스페이스, 예산, 승인 인박스를 둡니다. 아래에서 자세히 다룹니다.

Python에 만족하고 에이전트가 하나의 조직을 위해 동작한다면, 보통은 Pydantic AI를 계속 쓰는 것이 맞습니다.

## OpenLegion의 관점

Pydantic AI는 잘 만들어진 라이브러리입니다. 검증 오류 시 자동으로 재시도하는 타입 지정 출력은 모델에서 구조화된 데이터를 얻는 올바른 방법입니다. 의존성 주입은 도구를 테스트하기 쉽게 유지합니다. 그리고 이 페이지의 이전 버전을 포함해 예전 비교들이 지적했던 격차를 메워 왔습니다. 도구 승인이 내장되어 있습니다. 내구성 있는 실행은 10개 엔진에서 동작합니다. `UsageLimits`는 토큰과 요청뿐 아니라 비용 기준으로도 실행을 멈출 수 있습니다. 5월에 지적했던 그래프 빌더 재작성도 출시되었습니다. 문서 변경은 2026-05-15에 병합되었고 V2는 2026-06-23에 안정 버전이 되었습니다.

남아 있는 차이는 누가 무엇을 운영하느냐입니다. Pydantic AI에서는 프로세스를 실행하고, 대화를 저장하고, 승인이 어디서 대기하며 누가 결정할 수 있는지 정하고, 고객 예산을 집행하기 위해 실행 간 사용량을 합산하고, 한 고객의 데이터를 다른 고객과 분리하는 일을 여러분이 합니다. OpenLegion Platform에서는 이것들이 호스팅되며, 여러분의 일은 도구와 템플릿입니다. 많은 고객에게 에이전트를 제공하는 SaaS 팀에게는 이 트레이드오프가 가치 있습니다. 사내 도구나 추출 파이프라인을 만드는 Python 팀에게는 그렇지 않습니다.

## PydanticAI vs OpenLegion: 나란히 비교

### 자격증명 관리

**Pydantic AI**에는 자체 시크릿 저장소가 없습니다. API 키나 인증된 클라이언트를 의존성에 넣고, 도구는 `ctx.deps`를 통해 이를 사용합니다. 도구가 반환하지 않는 한 모델은 `deps`를 보지 않지만, 키는 여러분의 프로세스 안에 있으므로 로그와 도구 결과에 노출되지 않게 하는 것은 여러분의 몫입니다.

**OpenLegion**은 서버 키(`OPENLEGION_API_KEY`)를 여러분의 서버에 둡니다. 워크스페이스 볼트 항목은 사용 가능한 오리진 또는 호스트와 함께 봉인되며, 에이전트는 값을 보지 않고 `vault://name` 같은 핸들로 참조합니다([API 레퍼런스](https://platform.openlegion.ai/docs/api)). 고객이 연결하는 앱의 경우 Platform이 계정 토큰을 저장하고, 에이전트에게는 해당 연결의 도구만 제공합니다([Identity and tools](https://docs.openlegion.ai/platform/identity-and-tools)).

### 에이전트 격리

**Pydantic AI**는 에이전트를 여러분의 프로세스 안에서 Python 객체로 실행합니다. 에이전트 위임은 함수 호출입니다. 고객 격리나 코드 샌드박싱은 배포 쪽에서 해결해야 합니다.

**OpenLegion**은 고객마다 워크스페이스를 두며, 여기에 그 고객의 에이전트, 대화, 연결, 메모리, 한도가 담깁니다. 워크스페이스는 여러분의 서버가 고객 ID를 `external_ref`로 하여 한 번 생성합니다([How it works](https://docs.openlegion.ai/platform/how-it-works)). `sandbox.run`은 임시 샌드박스에서 명령을 실행하며, 그 네트워크 목적지는 템플릿이 제어합니다.

### 예산 제어

**Pydantic AI**는 실행을 시작할 때 `UsageLimits`를 받습니다. 요청 수 한도, 도구 호출 수 한도, 토큰 한도, 그리고 미국 달러 단위의 `cost_limit`입니다. 이 중 하나에 도달한 실행은 `UsageLimitExceeded`를 발생시킵니다([usage limits](https://pydantic.dev/docs/ai/core-concepts/agent/#usage-limits)). 고객의 한 달처럼 여러 실행이 공유하는 예산은 여러분이 추적해야 합니다.

**OpenLegion**은 실행이 시작되기 전에 해당 실행의 예산을 예약하고, 쓰지 않은 부분은 이후에 반환합니다. 각 워크스페이스에는 일일 한도와 기간 한도가 있으며, 거부된 실행은 어떤 한도에 걸렸는지(`cap_reached`, `credits_exhausted`, `run_budget_exhausted`) 알려줍니다([Usage and launch](https://docs.openlegion.ai/platform/usage-and-launch)).

### 승인과 장시간 작업

**Pydantic AI**에서는 도구에 `requires_approval=True`를 표시합니다. 실행은 `DeferredToolRequests` 출력으로 종료되고, 누군가 결정하면 `DeferredToolResults`로 새 실행을 시작합니다([deferred tools](https://pydantic.dev/docs/ai/tools-toolsets/deferred-tools/)). 대기 중인 요청을 어디에 저장하고 누가 승인할 수 있는지는 직접 만들어야 합니다. 공식 문서도 승인이 신뢰할 수 없는 클라이언트로부터 보호해 주지 않는다고 밝히고 있으므로, 도구 안에서도 권한 검사를 해야 합니다.

**OpenLegion**은 보류된 액션을 저장하고 실행을 종료합니다. 사용자는 채팅에서 승인 카드를 봅니다. 워크스페이스 소유자와 관리자는 모든 액션을 결정할 수 있고, 멤버는 자신이 시작한 스레드에서 나온 액션을 결정합니다. 이후 실행이 승인된 입력을 그대로 실행합니다([Identity and tools](https://docs.openlegion.ai/platform/identity-and-tools)).

### 멀티 에이전트 조정

**Pydantic AI**는 위임(한 에이전트가 도구에서 다른 에이전트를 호출), 프로그래밍 방식의 핸드오프, 명시적 상태 머신을 위한 Pydantic Graph를 지원합니다.

**OpenLegion** 템플릿은 여러 에이전트를 정의할 수 있습니다. 내장 도구로 한 에이전트가 다른 에이전트에게 작업을 넘기거나 질문할 수 있으며, 도구를 이름으로 지정한 에이전트로만 제한할 수도 있습니다.

## PydanticAI가 잘하는 것

### Pydantic v2 유효성 검사: 타입이 지정된 응답 모델로 구조화된 출력

출력 타입을 선언하면 Pydantic AI가 모델의 답변을 그 타입으로 검증하고, 검증에 실패하면 모델에게 다시 시도하도록 요청합니다. 추출, 분류, 문서 처리에서 Python 에이전트 프레임워크 가운데 가장 강력한 구조화 출력 방식입니다.

### 의존성 주입: 시크릿과 상태를 깔끔하게 전달하는 RunContext

에이전트는 의존성 타입과 출력 타입에 대해 제네릭이므로, 잘못된 의존성 타입은 타입 체커 오류가 됩니다. 실제 HTTP 클라이언트를 테스트 더블로 바꾸는 것은 평범한 Python 작업입니다. 테스트에서는 실제 모델 대신 `TestModel`과 `FunctionModel`을 사용할 수 있습니다.

### Pydantic Evals: 오프라인 에이전트 벤치마킹과 회귀 테스트

Pydantic Evals는 여러분이 정의한 데이터셋에 대해 최종 출력과 도구 호출 궤적을 채점합니다. 프롬프트나 모델을 바꿀 때 회귀를 잡아내는 데 사용합니다. OpenLegion에는 이에 해당하는 기능이 없습니다.

### 내구성 있는 실행과 관측성

내구성 있는 실행 통합은 Temporal, DBOS, Prefect, Restate, Hatchet, AWS Lambda, Absurd, pgtask, Azure Durable Task, Apache Airflow를 지원합니다([durable execution](https://pydantic.dev/docs/ai/integrations/durable_execution/overview/)). 계측은 OpenTelemetry 네이티브이며 어떤 OTel 백엔드와도 동작합니다. Pydantic의 자체 서비스인 Logfire에는 월 1,000만 레코드의 무료 Personal 플랜, $49 Team 플랜, $249 Growth 플랜이 있으며, 추가 레코드는 100만 건당 $2입니다([Logfire pricing](https://pydantic.dev/pricing), 2026-12-04 확인).

## 프로덕션 격차: 직접 구축해야 하는 것

### 테넌시: 고객별 에이전트, 데이터, 한도

Pydantic AI에는 고객이라는 개념이 없습니다. 제품이 여러 회사에 제공된다면, 각 회사의 대화, 메모리, 연결된 계정을 어디에 둘지 정하고 모든 도구가 쿼리를 올바른 고객으로 한정하도록 하는 것은 여러분의 몫입니다.

### 승인은 어디서 대기하고 누가 결정하는가

보류된 도구 호출은 여러분이 보관하는 데이터입니다. 이를 저장하고, 누군가에게 보여 주고, 그 사람이 승인할 권한이 있는지 확인하고, 실행을 재개합니다. 재개는 며칠 뒤, 배포를 거친 후가 될 수도 있습니다.

### 실행과 에이전트 전반의 예산 집행

`UsageLimits`가 제한하는 것은 한 번의 실행입니다. 스케줄과 여러 에이전트가 공유하는 고객별 월간 한도에는 각 실행이 시작되기 전에 자체적인 집계가 필요합니다.

### 호스팅과 복구

프로세스, 큐 또는 내구성 있는 실행 엔진, 채팅 전송 계층을 운영하는 것은 여러분입니다. 아직 작성 중인 응답에 브라우저를 다시 연결하는 일도 포함됩니다.

## Pydantic AI 대안으로서의 OpenLegion

### OpenLegion이 처리하는 것

여러분의 서버가 로그인한 사용자를 워크스페이스에 매핑하고 그곳에서 에이전트를 시작합니다. 에이전트가 여러분의 함수 중 하나를 호출하면, OpenLegion은 `ctx.external_ref`에 고객 ID를, `ctx.subject`에 해당 사용자를 담은 서명된 요청을 여러분의 앱으로 보냅니다. 각 도구는 `trust`와 `effect`(`read`, `draft`, `write`, `egress`)를 선언합니다. `requiresApproval`로 표시된 도구는 사람의 결정을 기다립니다. `ctx.action`은 재시도를 위한 멱등성 키입니다. `run.completed`와 `action.requires_approval` 같은 웹훅이 탭이 닫힌 뒤 무슨 일이 일어났는지 백엔드에 알려줍니다([Your functions as tools](https://platform.openlegion.ai/docs/guides/tools), [Events and recovery](https://docs.openlegion.ai/platform/events-and-recovery)).

조직은 테스트 모드로 시작합니다. 라이브 접근은 심사를 거치며, 확인 항목에는 기본 지출 한도가 설정된 승격된 템플릿이 포함됩니다.

### 솔직한 트레이드오프: 포기하는 것

SDK와 키트는 TypeScript이며, 퀵스타트는 Next.js 앱을 대상으로 합니다. Python 팀은 그 라우트를 통해 도구를 제공하거나 자체 통합을 계획해야 합니다. 또한 에이전트 답변에 대한 Pydantic 출력 타입(OpenLegion은 도구 입력을 검증하며, 타입이 지정된 최종 결과를 검증하지는 않습니다), Pydantic Evals, 그리고 루프를 원하는 곳에서 실행할 자유도 포기하게 됩니다. OpenLegion은 호스팅형 서비스이고, Pydantic AI는 여러분이 소유하는 코드입니다.

### PydanticAI에 남아야 할 팀 vs 전환을 고려해야 할 팀

**Pydantic AI에 남으세요.** Python으로 개발하고, 에이전트가 자체 조직이나 단일 테넌트를 위해 동작하며, 타입 지정 출력과 evals가 가장 중요하거나, 이미 Temporal이나 DBOS를 운영하고 있어 에이전트를 그 위에서 돌리고 싶은 경우입니다.

**OpenLegion Platform을 고려하세요.** 고객이 많은 SaaS 제품에 에이전트를 추가하고 있고, 워크스페이스, 고객별 한도, 역할 기반 승인 인박스, 도구를 위한 서명된 고객 컨텍스트를 직접 구축하고 싶지 않은 경우입니다.

더 넓은 전체 그림은 [AI 에이전트 프레임워크 비교](/learn/ai-agent-frameworks)를 참고하세요. 도구 호출이 어떻게 선언되고, 서명되고, 보류되는지는 [AI 에이전트 도구 사용](/learn/ai-agent-tool-use)을 참고하세요.

## CTA

**테스트 워크스페이스에서 서명된 도구 호출이 여러분의 앱에 도달하는 것을 확인하세요.**
[Platform 퀵스타트 읽기](https://platform.openlegion.ai/docs/quickstart) | [Platform이 에이전트를 실행하는 방식](https://docs.openlegion.ai/platform/how-it-works) | [모든 비교 보기](/comparison)

---

<!-- SCHEMA: FAQPage -->

## 자주 묻는 질문

### 2026년 최고의 PydanticAI 대안은 무엇입니까?

떠나려는 이유에 따라 다릅니다. TypeScript라면 Mastra나 OpenAI Agents SDK를 보세요. 명시적 그래프라면 LangGraph, 역할 기반 크루라면 CrewAI입니다. 고객마다 워크스페이스, 지출 한도, 승인 인박스를 두고 SaaS 제품 안에 에이전트를 넣으려면 OpenLegion Platform을 검토하세요. 이 중 어떤 이유에도 해당하지 않는다면 Pydantic AI가 여전히 올바른 선택일 가능성이 큽니다.

### PydanticAI에 자격증명 볼트가 있습니까?

아니요. 키나 인증된 클라이언트는 의존성을 통해 전달하며, 이들은 여러분의 프로세스 안에 존재합니다. 도구가 반환하지 않는 한 모델은 이를 보지 않습니다. OpenLegion Platform은 볼트 항목을 워크스페이스별로 보관하고, 사용할 수 있는 호스트 또는 오리진과 함께 봉인합니다. 에이전트는 값을 보지 않고 핸들로 이를 사용합니다.

### PydanticAI는 2026년에 프로덕션 준비가 되어 있습니까?

네. 버전 2.0은 2026-06-23에 안정 버전이 되었고, 릴리스가 매주 여러 차례 나옵니다(2026-12-02에 v2.78.0). 도구 승인, 10개 엔진에서의 내구성 있는 실행, OpenTelemetry 계측을 갖추고 있습니다. 제공하지 않는 것은 에이전트를 둘러싼 호스팅형 서비스, 즉 테넌시, 고객 단위로 공유되는 예산, 승인 인박스입니다.

### PydanticAI는 멀티 에이전트 조정을 어떻게 처리합니까?

문서에서는 에이전트 위임(에이전트가 도구에서 다른 에이전트를 호출), 코드에서의 프로그래밍 방식 핸드오프, Pydantic Graph를 이용한 그래프 기반 제어 흐름을 설명합니다. 이 모두는 Pydantic AI를 실행하는 곳에서 실행됩니다. OpenLegion 템플릿은 호스팅형 런타임에서 서로 작업을 넘기거나 질문하는 여러 에이전트를 정의할 수 있습니다.

### pydantic_evals란 무엇이며 프로덕션 모니터링과 어떻게 비교됩니까?

Pydantic Evals는 여러분이 정의한 데이터셋에 대해 에이전트를 실행하고 최종 출력과 도구 호출 궤적을 채점합니다. 출시 전 테스트를 위한 것입니다. 프로덕션 모니터링을 위해 Pydantic AI는 Logfire나 어떤 OTel 백엔드에도 저장할 수 있는 OpenTelemetry 트레이스를 내보냅니다. OpenLegion에는 평가 하네스가 없습니다. 대신 에이전트가 요청한 각 액션을 정책 결정과 함께, 그리고 실행된 후에는 영수증과 함께 저장합니다.

### PydanticAI는 에이전트별 예산 한도를 집행할 수 있습니까?

실행 단위로는 가능합니다. `UsageLimits`로 요청 수, 도구 호출 수, 토큰, 미국 달러 기준 비용에 상한을 둘 수 있으며, 이를 넘은 실행은 `UsageLimitExceeded`를 발생시킵니다. 고객의 월간 한도처럼 여러 실행, 에이전트, 스케줄에 걸친 예산은 여러분이 추적해야 합니다. OpenLegion은 실행마다 예산을 예약하고, 고객 워크스페이스마다 일일 한도와 기간 한도를 집행합니다.

### pydantic_graph v2 재작성이 PydanticAI 사용자에게 무엇을 의미합니까?

5월에 지적했던 재작성은 완료되었습니다. 그래프 문서를 빌더 API로 옮긴 변경(PR #5465)은 2026-05-15에 병합되었고, Pydantic AI V2는 2026-06-23에 안정 버전이 되었습니다. V1을 사용하는 팀은 changelog의 업그레이드 가이드를 따르세요. 새 프로젝트는 처음부터 V2로 구축할 수 있습니다.

## Related Pages

- [OpenLegion vs LangGraph: 그래프 기반 워크플로우 비교](/comparison/langgraph-vs-openlegion)
- [OpenLegion vs OpenAI Agents SDK](/comparison/openai-agents-sdk)
- [Mastra 대안: TypeScript 에이전트 프레임워크 비교](/comparison/mastra)
- [AI 에이전트 도구 사용: 함수 호출, MCP, 승인](/learn/ai-agent-tool-use)
- [AI 에이전트 프레임워크 비교: 라이브러리 vs 플랫폼 트레이드오프](/learn/ai-agent-frameworks)
- [AI 에이전트 멀티 테넌시: 하나의 에이전트, 많은 고객](/learn/ai-agent-multi-tenancy)
