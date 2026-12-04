---
title: "AgentOps: 기능, 요금, 대안 (2026)"
description: "AgentOps의 기능, SDK, 요금, 릴리스 현황, AI 에이전트 관측 가능성에서의 위치, 주요 AgentOps 대안을 정리했습니다. 2026년 12월 확인."
slug: /comparison/agentops
primary_keyword: agentops
secondary_keywords:
  - agentops 대안
  - agentops 대체
  - agentops 요금
  - ai 에이전트 관측 가능성
  - agentops vs langfuse
  - agentops 경쟁 제품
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

# AgentOps: 기능, 요금, AgentOps 대안

AgentOps는 AI 에이전트용 관측 가능성 도구입니다. 에이전트가 하는 일을 기록하는 Python SDK와, 각 실행을 LLM 호출, 도구 호출, 비용과 함께 재생해 보여 주는 대시보드로 이루어져 있습니다. 이 페이지에서는 AgentOps의 작동 방식, 비용, 유지 관리가 얼마나 활발한지, 그리고 AI 에이전트 관측 가능성을 위해 검토할 만한 AgentOps 대안을 설명합니다. AgentOps와 다른 도구에 관한 모든 사실은 2026-12-04에 각 도구의 공식 사이트에서 확인했습니다.

<!-- SCHEMA: DefinitionBlock -->

> **AgentOps란 무엇인가요?**
> AgentOps는 AgentOps-AI가 만든 AI 에이전트용 관측 가능성 및 디버깅 플랫폼입니다. 오픈소스 SDK(MIT, Python)가 에이전트 프레임워크와 LLM 클라이언트를 계측해 트레이스를 AgentOps 대시보드로 보내고, 대시보드는 세션 리플레이, 실행 그래프, 토큰 수, 비용을 보여 줍니다. README에서는 개발자가 "build, evaluate, and monitor AI agents"(AI 에이전트를 구축하고, 평가하고, 모니터링)하도록 돕는 도구라고 설명합니다. SDK는 OpenTelemetry를 기반으로 만들어졌습니다.

## AgentOps 한눈에 보기

| | AgentOps (2026-12-04 확인) |
|---|---|
| **정체** | 관측 가능성 SDK와 에이전트 실행을 보는 호스팅 대시보드 |
| **주요 기능** | 세션 및 트레이스 리플레이("time travel debugging", 시간 여행 디버깅), 실행 그래프, 토큰 및 비용 추적, 저장된 완성 결과를 이용한 파인튜닝 |
| **SDK** | Python 패키지 `agentops`, TypeScript SDK(npm의 `agentops`, v0.1.0) |
| **계측** | OpenTelemetry 기반, `@agent`, `@tool`, `@trace` 같은 데코레이터 |
| **통합** | OpenAI, Anthropic, OpenAI Agents SDK, CrewAI, AutoGen/AG2, LangChain, LangGraph, LlamaIndex, Google ADK, Agno, Haystack, LiteLLM, Smolagents 등 |
| **라이선스** | SDK: MIT. 셀프 호스팅 가능한 앱의 `app/LICENSE` 파일은 Elastic License 2.0(README에는 MIT로 표기) |
| **최신 Python 릴리스** | 0.4.21, 2025-08-29 |
| **GitHub** | 스타 5,985개, 포크 665개 |
| **가격** | Basic은 이벤트 5,000개까지 무료, Pro는 월 $40부터, Enterprise는 별도 협의 |

출처: [AgentOps GitHub](https://github.com/AgentOps-AI/agentops), [PyPI](https://pypi.org/project/agentops/), [AgentOps 문서](https://docs.agentops.ai/), [agentops.ai](https://www.agentops.ai/).

## AgentOps의 작동 방식

SDK를 설치하고 API 키로 `agentops.init()`을 호출합니다. 키는 직접 전달하거나 `AGENTOPS_API_KEY` 환경 변수에서 읽게 할 수 있습니다([빠른 시작](https://docs.agentops.ai/v2/quickstart)). 그 뒤로는 지원되는 LLM 클라이언트와 프레임워크가 자동으로 계측되고, 그 호출이 트레이스 안에 스팬으로 나타납니다.

직접 작성한 코드를 위해 SDK는 데코레이터를 제공합니다. `@agent`, `@task`, `@workflow`, `@tool`, `@trace`로 함수를 표시하면 해당 함수가 입력, 출력, 소요 시간과 함께 트레이스 트리에 나타납니다. 이전의 `@session` 데코레이터는 지원 중단되었고 `@trace`로 대체되었습니다. 자동 세션을 끄면(`auto_start_session=False`) 직접 트레이스를 시작하기 전까지는 아무것도 기록되지 않습니다.

SDK가 OpenTelemetry 기반이기 때문에([핵심 개념](https://docs.agentops.ai/v2/concepts/core-concepts)) 기록되는 것은 표준 스팬입니다. 대시보드는 이를 세션 뷰로 바꿔 보여 줍니다. 각 LLM 호출과 도구 호출의 타임라인, 프롬프트와 완성 결과, 토큰 수, 지연 시간, 예상 비용, 그리고 단계 간의 관계를 나타내는 그래프입니다.

AgentOps는 관찰만 할 뿐 에이전트를 실행하지는 않습니다. 루프를 실행하고, 자격 증명을 보관하고, 각 도구가 무엇을 할 수 있는지 결정하는 것은 여전히 사용 중인 프레임워크입니다. 그래서 기존 시스템에 쉽게 추가할 수 있고, 이미 쓰고 있는 프레임워크가 무엇이든 그대로 다룰 수 있습니다.

## AgentOps 요금

[agentops.ai](https://www.agentops.ai/)의 요금 섹션 기준이며 2026년 12월에 확인했습니다(이전 `/pricing` URL은 현재 404를 반환합니다).

- **Basic, 월 $0:** 이벤트 최대 5,000개, SDK, 비용 추적, 리플레이 분석.
- **Pro, 월 $40부터:** 종량제, 이벤트 수와 로그 보존 기간 무제한, 세션 및 이벤트 내보내기, 역할 기반 권한, Slack 및 이메일 지원.
- **Enterprise, 별도 협의:** SLA, SSO, 온프레미스 배포와 AWS, GCP 또는 Azure에서의 셀프 호스팅, 맞춤 보존 기간, 그리고 페이지에 나열된 규정 준수 프로그램(SOC 2, HIPAA, NIST AI RMF).

페이지에는 Basic 플랜의 보존 기간이 나와 있지 않습니다. Enterprise가 아니어도 저장소의 `app/` 폴더(API, 대시보드, ClickHouse, Supabase, OpenTelemetry 컬렉터)로 셀프 호스팅할 수 있으며, 라이선스는 Elastic License 2.0입니다. 이 라이선스는 셀프 호스팅은 허용하지만 소프트웨어를 다른 사람에게 호스팅 서비스로 제공하는 것은 허용하지 않습니다.

## AgentOps는 아직 유지 관리되고 있나요?

도입하기 전에 확인하세요. 2026-12-04 기준:

- 최신 Python SDK 릴리스는 0.4.21이며 2025-08-29에 게시되었습니다.
- 저장소의 최근 커밋 세 개의 날짜는 2025-10-23, 2026-03-19, 2026-06-25입니다.
- TypeScript SDK는 v0.1.0(2025년 6월)입니다.

호스팅 서비스는 운영 중이고, SDK도 목록에 있는 통합과는 여전히 동작합니다. 하지만 에이전트 프레임워크는 매달 바뀌고, 1년 넘게 릴리스가 없는 계측 라이브러리는 새 프레임워크 버전을 따라가지 못할 수 있습니다. AgentOps를 선택한다면 버전을 고정하고 의존하는 통합을 테스트하세요. 새로 시작한다면 릴리스가 활발한 도구나 순수 OpenTelemetry를 쓰는 편이 이 위험을 줄여 줍니다.

## AI 에이전트 관측 가능성: 확인할 점

AI 에이전트 관측 가능성은 각 실행에 대해 나중에 세 가지 질문에 답할 수 있을 만큼 기록을 남기는 것입니다. 에이전트가 무엇을 했는지, 왜 했는지, 비용이 얼마였는지. 에이전트에서 단위는 요청이 아니라 궤적(trajectory)입니다. 한 번의 실행에서 모델을 여러 번 호출하고, 부작용이 있는 도구를 호출하고, 루프를 돌 수 있습니다. 이런 신호는 [AI 에이전트 관측 가능성](/learn/ai-agent-observability) 가이드에서 자세히 다룹니다. 도구를 비교할 때는 다음을 확인하세요.

- **트레이스 구조.** 에이전트, 각 모델 호출, 각 도구 호출에 대한 중첩 스팬이 입력과 출력을 포함해 기록되어 실행을 재생할 수 있어야 합니다.
- **비용과 토큰**을 호출별, 실행별, 사용자 또는 고객별로 볼 수 있어야 합니다.
- **평가.** 실행에 점수를 매기고, 프로덕션 트레이스로 데이터셋을 만들고, 버전을 비교할 수 있나요? AgentOps는 리플레이와 비용에 초점을 맞추고, 여러 대안은 평가를 중심으로 만들어졌습니다.
- **OpenTelemetry.** OpenTelemetry GenAI 시맨틱 컨벤션은 `invoke_agent`, `execute_tool` 같은 에이전트 스팬을 정의합니다. 이 컨벤션은 별도 저장소로 옮겨졌고, 첫 단독 릴리스인 v0.1.0이 2026-11-21에 나왔지만 아직 "Development" 상태입니다([semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai)). 속성 이름은 바뀔 것으로 예상하세요.
- **데이터 처리.** 트레이스에는 프롬프트, 검색된 문서, 도구 출력이 들어 있고, 여기에는 개인 데이터가 포함되는 경우가 많습니다. 보존 기간, 마스킹, 데이터 저장 위치를 확인하거나 셀프 호스팅하세요.
- **호스팅과 라이선스.** 셀프 호스팅 가능한 오픈소스인지, 소스 공개(source-available)인지, SaaS 전용인지.

## AgentOps 대안

각 항목은 2026-12-04에 벤더 사이트나 저장소에서 확인했습니다. 가격은 시작 가격이며 전체 요금표가 아닙니다.

- **Langfuse.** 트레이싱, 프롬프트 관리, 평가를 갖춘 오픈소스 LLM 및 에이전트 관측 가능성 도구입니다. `ee/` 폴더를 제외하면 MIT이고, Docker로 셀프 호스팅할 수 있으며, GitHub 스타는 38,183개입니다. Cloud Hobby는 월 50,000 유닛까지 무료이고, Core는 월 $29입니다([요금](https://langfuse.com/pricing)). OpenTelemetry 트레이스를 받습니다. AgentOps를 대신할 가장 가까운 오픈소스 선택지입니다.
- **LangSmith.** LangChain Inc.의 호스팅 트레이싱, 평가, 배포 플랫폼으로, LangChain 없이도 쓸 수 있고 OpenTelemetry와도 함께 쓸 수 있습니다. Developer는 1석 무료에 월 5,000개 기본 트레이스, Plus는 석당 월 $39입니다([요금](https://www.langchain.com/pricing)). 셀프 호스팅은 Enterprise 옵션입니다.
- **Arize Phoenix.** OpenTelemetry와 OpenInference 기반의 오픈소스 트레이싱 및 평가 도구로, 기능 제한 없이 무료로 셀프 호스팅할 수 있으며 라이선스는 Elastic License 2.0입니다(스타 12,533개). 호스팅 제품인 Arize AX는 월 25,000 스팬의 무료 티어가 있고, Pro는 월 $50입니다([요금](https://arize.com/pricing/)).
- **Opik (Comet).** Apache 2.0 라이선스의 오픈소스 트레이싱 및 평가 도구로, 전체 기능을 무료로 셀프 호스팅할 수 있습니다(스타 23,563개). Cloud Free는 월 25,000 스팬, Pro는 월 $19입니다([요금](https://www.comet.com/site/pricing/)).
- **Braintrust.** 평가, 데이터셋, 프롬프트 실험에 초점을 맞춘 호스팅 평가 및 관측 가능성 플랫폼입니다. Starter는 처리 데이터 1 GB까지 무료이고, Pro는 월 $249입니다([요금](https://www.braintrust.dev/pricing)). OpenTelemetry를 받습니다. 평가가 주된 목적이라면 이것을 고르세요.
- **Pydantic Logfire.** OpenTelemetry 래퍼로 만들어진 관측 가능성 플랫폼으로, SDK는 MIT이고 서버는 비공개 소스입니다(셀프 호스팅에는 엔터프라이즈 라이선스 필요). Personal은 월 1,000만 레코드까지 무료이고, Team은 월 $49입니다([요금](https://pydantic.dev/pricing)). 에이전트 트레이스를 애플리케이션 트레이스와 나란히 보고 싶을 때 좋습니다.
- **Laminar.** Apache 2.0 라이선스의 AI 에이전트용 오픈소스 관측 가능성 도구로, 셀프 호스팅할 수 있습니다(스타 3,546개). 무료 클라우드 티어는 데이터 1 GB, Pro는 월 $30입니다([요금](https://www.lmnr.ai/pricing)).
- **Datadog LLM Observability.** 이미 Datadog을 쓰는 팀을 위한 선택지입니다. 무료 티어는 월 최대 40,000 LLM 스팬, Pro는 LLM 스팬 100,000개 포함 월 $160(연간 청구)이며, LLM 스팬에만 요금이 부과됩니다([요금](https://www.datadoghq.com/pricing/?product=llm-observability)). OpenTelemetry GenAI 트레이스를 받습니다.

예전에 인기 있던 두 도구는 주인이 바뀌었습니다. Helicone의 사이트에는 "is now part of Experiential Labs"(이제 Experiential Labs의 일부)라고 나와 있고, OpenLLMetry를 만든 Traceloop는 ServiceNow에 합류한다고 밝혔습니다. 두 프로젝트 모두 여전히 오픈소스입니다.

## OpenLegion의 견해

AgentOps를 교체하려는 대부분의 팀에게 결정은 간단합니다. 셀프 호스팅할 수 있는 오픈소스를 원한다면 Langfuse, Phoenix, Opik부터 시작하세요. 평가가 주된 목적이라면 Braintrust나 LangSmith를 살펴보세요. 이미 Datadog에 비용을 내고 있거나 Logfire를 쓰고 있다면 에이전트 트레이스도 그곳에 두세요. 어떤 경우든 가능한 한 OpenTelemetry로 계측해 두면, 나중에 벤더를 바꿀 때 코드가 아니라 익스포터만 바꾸면 됩니다.

이 페이지의 이전 버전은 API 키가 에이전트의 환경에 있다는 이유로 AgentOps가 안전하지 않다고 주장했습니다. 이는 공정하지 않았습니다. 관측 가능성 키는 텔레메트리를 쓰기 위한 키이고, 이런 종류의 도구는 모두 이런 키가 필요합니다. 실제로 결정해야 할 것은 어떤 도구가 필요한 것을 기록하는지, 누가 트레이스를 저장하는지, 그리고 도구가 얼마나 활발하게 유지 관리되는지입니다.

## OpenLegion의 위치

OpenLegion은 관측 가능성 도구가 아니며, 다른 곳에서 실행하는 에이전트를 트레이스할 수 없습니다. OpenLegion Platform은 고객마다 워크스페이스를 하나씩 두고 에이전트를 여러분의 제품 안에 넣기 위한 호스팅 런타임입니다. 에이전트를 실행하는 것이 Platform이기 때문에, 추가 계측 없이 각 실행이 한 일을 기록합니다.

- **실행.** 각 실행을 시작한 계기(메시지, 스케줄, API 호출, 승인), 상태, 비용. Platform 콘솔은 각 실행을 모델 호출 및 액션과 함께 단계별로 보여 줍니다.
- **액션과 영수증.** 에이전트가 요청하는 모든 부작용은 실행 전에 도구, 입력, 정책의 결정과 함께 저장되고, 완료되면 영수증이 남습니다([작동 방식](https://platform.openlegion.ai/docs/how-it-works)).
- **이벤트.** `run.completed`, `run.failed`, `action.requires_approval` 등이 있으며, `GET /events`로 읽을 수 있고 서명된 상태로 웹훅에 전달됩니다([이벤트와 복구](https://docs.openlegion.ai/platform/events-and-recovery)).
- **고객별 비용.** 실행, 영수증, 사용량 행은 모두 `cost_micro`를 보고하며, 각 워크스페이스에는 자체 일일 한도와 기간 한도가 있습니다.

제공하지 않는 것: OpenTelemetry 내보내기, 다른 서비스를 위한 범용 트레이스 뷰어, 평가 도구 모음. Platform 위에서 개발하면서 평가나 서비스 간 트레이스가 필요하다면, 스택의 나머지 부분에는 여전히 위 도구 중 하나를 사용하게 됩니다.

**AgentOps나 위의 대안을 선택하세요**: 프레임워크 위에서 자체 에이전트를 실행하고 그 내부를 들여다봐야 할 때. **OpenLegion Platform을 고려하세요**: SaaS 제품에 에이전트를 추가하면서 고객별 워크스페이스, 예산, 승인을 직접 만들고 싶지 않을 때. 실행 기록도 함께 제공됩니다.

## CTA

**테스트 워크스페이스에서 실행과 그 액션, 영수증을 확인해 보세요.**
[Platform 빠른 시작 읽기](https://platform.openlegion.ai/docs/quickstart) | [AI 에이전트 관측 가능성 가이드](/learn/ai-agent-observability) | [모든 비교 보기](/comparison)

---

<!-- SCHEMA: FAQPage -->

## 자주 묻는 질문

### AgentOps는 어디에 쓰이나요?

AgentOps는 AI 에이전트를 모니터링하고 디버깅하는 데 쓰입니다. Python SDK가 CrewAI, OpenAI Agents SDK, LangChain, AutoGen 같은 프레임워크에서 LLM 호출, 도구 호출, 비용을 기록하고, 대시보드가 각 세션을 단계별로 재생합니다. 개발자는 실행이 왜 실패했는지, 어느 단계가 느렸는지, 실행 비용이 얼마였는지 찾는 데 사용합니다.

### AgentOps는 무료인가요?

무료 플랜이 있습니다. Basic은 이벤트 5,000개까지 월 $0입니다. Pro는 월 $40부터 시작하는 종량제이며, 이벤트 수와 보존 기간이 무제한입니다. Enterprise는 별도 협의이며 SSO, 셀프 호스팅, 온프레미스 배포가 추가됩니다. SDK는 MIT 라이선스이고, 앱은 Elastic License 2.0에 따라 셀프 호스팅할 수 있습니다(2026년 12월 확인).

### AgentOps는 오픈소스인가요?

일부만 그렇습니다. Python SDK는 MIT 라이선스입니다. 저장소의 `app/` 폴더에는 대시보드와 API 백엔드도 들어 있는데, 이 폴더의 라이선스 파일은 Elastic License 2.0입니다. 이는 셀프 호스팅은 허용하지만 호스팅 서비스로 재판매하는 것은 허용하지 않는 소스 공개 라이선스입니다. README에는 앱이 MIT라고 되어 있으므로, 배포하는 버전의 라이선스 파일을 확인하세요.

### AgentOps는 OpenTelemetry를 사용하나요?

네. AgentOps 문서에 따르면 SDK는 OpenTelemetry를 기반으로 만들어졌고, OpenTelemetry SDK와 OTLP 익스포터에 의존합니다. 트레이스는 표준 스팬입니다. `invoke_agent`, `execute_tool` 같은 에이전트 스팬에 대한 OpenTelemetry GenAI 시맨틱 컨벤션은 아직 Development 상태이므로, 도구 전반의 속성 이름이 바뀔 수 있습니다.

### 가장 좋은 AgentOps 대안은 무엇인가요?

오픈소스와 셀프 호스팅이 필요하다면 Langfuse, Arize Phoenix, Opik, Laminar. 평가 비중이 큰 작업이라면 Braintrust와 LangSmith. 이미 특정 플랫폼을 쓰는 팀이라면 Datadog LLM Observability나 Pydantic Logfire. 셀프 호스팅이 필요한지, 평가가 얼마나 중심적인지, 어떤 프레임워크를 쓰는지에 따라 고르세요.

### AI 에이전트 관측 가능성이란 무엇인가요?

AI 에이전트 관측 가능성은 각 에이전트 실행을 재생할 수 있을 만큼 자세히 기록하는 것입니다. 모든 모델 호출, 도구 호출, 입력, 출력, 결정, 토큰 수, 비용을 하나의 궤적으로 연결해 기록합니다. 에이전트의 경로는 실행 시점에 정해지고 많은 단계와 부작용을 포함할 수 있다는 점에서 LLM 모니터링과 다릅니다. 무엇을 추적해야 하는지는 [AI 에이전트 관측 가능성 가이드](/learn/ai-agent-observability)에서 다룹니다.

### AgentOps를 OpenLegion과 함께 쓸 수 있나요?

OpenLegion Platform에서 실행되는 에이전트에는 쓸 수 없습니다. AgentOps는 여러분의 프로세스 안에 있는 Python 코드를 계측하는데, Platform 에이전트는 OpenLegion의 서버에서 실행되기 때문입니다. Platform은 실행, 액션, 영수증, 이벤트, 비용을 자체적으로 기록합니다. 여러분의 서비스에서 직접 실행하는 에이전트와 LLM 호출에는 여전히 AgentOps나 대안 도구를 쓸 수 있습니다.

## Related Pages

- [AI 에이전트 관측 가능성: 프로덕션에서 추적할 것](/learn/ai-agent-observability)
- [LLM 관측 가능성](/learn/llm-observability)
- [AI 에이전트 모니터링](/learn/ai-agent-monitoring)
- [AI 에이전트 디버깅](/learn/ai-agent-debugging)
- [LangChain 대안: 프레임워크와 플랫폼](/comparison/langchain-vs-openlegion)
- [AI 에이전트 감사 로그](/learn/ai-agent-audit-log)
