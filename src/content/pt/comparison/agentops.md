---
title: "AgentOps: recursos, preços e alternativas (2026)"
description: "O que o AgentOps faz, seu SDK, preços e ritmo de versões, seu papel na observabilidade de agentes de IA e as alternativas. Verificado em dezembro de 2026."
slug: /comparison/agentops
primary_keyword: agentops
secondary_keywords:
  - alternativas ao agentops
  - alternativa ao agentops
  - preços do agentops
  - observabilidade de agentes de ia
  - agentops vs langfuse
  - concorrentes do agentops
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

# AgentOps: recursos, preços e alternativas ao AgentOps

O AgentOps é uma ferramenta de observabilidade para agentes de IA: um SDK Python que registra o que seus agentes fazem e um painel que reproduz cada execução com suas chamadas ao LLM, chamadas de ferramentas e custo. Esta página explica como ele funciona, quanto custa, com que frequência é mantido e quais alternativas ao AgentOps considerar para observabilidade de agentes de IA. Cada informação sobre o AgentOps e as outras ferramentas foi verificada nos próprios sites delas em 2026-12-04.

<!-- SCHEMA: DefinitionBlock -->

> **O que é o AgentOps?**
> O AgentOps é uma plataforma de observabilidade e depuração para agentes de IA da AgentOps-AI. Seu SDK de código aberto (MIT, Python) instrumenta frameworks de agentes e clientes de LLM e envia traces para o painel do AgentOps, que mostra replays de sessões, grafos de execução, contagem de tokens e custo. O README diz que ele ajuda desenvolvedores a "build, evaluate, and monitor AI agents" (criar, avaliar e monitorar agentes de IA). O SDK é construído sobre OpenTelemetry.

## AgentOps em resumo

| | AgentOps (verificado em 2026-12-04) |
|---|---|
| **O que é** | SDK de observabilidade mais um painel hospedado para execuções de agentes |
| **Principais recursos** | Replay de sessões e traces ("time travel debugging", depuração com viagem no tempo), grafos de execução, acompanhamento de tokens e custos, fine-tuning com completions salvas |
| **SDK** | Pacote Python `agentops`; um SDK TypeScript (`agentops` no npm, v0.1.0) |
| **Instrumentação** | Baseada em OpenTelemetry; decorators como `@agent`, `@tool`, `@trace` |
| **Integrações** | OpenAI, Anthropic, OpenAI Agents SDK, CrewAI, AutoGen/AG2, LangChain, LangGraph, LlamaIndex, Google ADK, Agno, Haystack, LiteLLM, Smolagents e outras |
| **Licença** | SDK: MIT. O arquivo `app/LICENSE` do app auto-hospedável é a Elastic License 2.0 (o README diz MIT) |
| **Última versão Python** | 0.4.21, 2025-08-29 |
| **GitHub** | 5.985 estrelas, 665 forks |
| **Preço** | Basic grátis até 5.000 eventos; Pro a partir de US$ 40 por mês; Enterprise sob consulta |

Fontes: [GitHub do AgentOps](https://github.com/AgentOps-AI/agentops), [PyPI](https://pypi.org/project/agentops/), [documentação do AgentOps](https://docs.agentops.ai/), [agentops.ai](https://www.agentops.ai/).

## Como o AgentOps funciona

Você instala o SDK e chama `agentops.init()` com uma chave de API, passada diretamente ou lida da variável de ambiente `AGENTOPS_API_KEY` ([quickstart](https://docs.agentops.ai/v2/quickstart)). A partir daí, os clientes de LLM e frameworks compatíveis são instrumentados automaticamente, e suas chamadas aparecem como spans em um trace.

Para o seu próprio código, o SDK oferece decorators. `@agent`, `@task`, `@workflow`, `@tool` e `@trace` marcam funções para que apareçam na árvore do trace com suas entradas, saídas e tempos. O decorator antigo `@session` está obsoleto em favor de `@trace`. Se você desativar as sessões automáticas (`auto_start_session=False`), nada é registrado até que você mesmo inicie um trace.

Como o SDK é construído sobre OpenTelemetry ([conceitos principais](https://docs.agentops.ai/v2/concepts/core-concepts)), o que ele registra são spans padrão. O painel os transforma em uma visão de sessão: uma linha do tempo de cada chamada ao LLM e de ferramentas, os prompts e as completions, contagem de tokens, latência e custo estimado, além de um grafo de como as etapas se relacionam.

O AgentOps observa; ele não executa seus agentes. Seu framework continua executando o loop, guardando as credenciais e decidindo o que cada ferramenta pode fazer. Isso facilita adicioná-lo a um sistema existente e significa que ele cobre qualquer framework que você já use.

## Preços do AgentOps

Da seção de preços de [agentops.ai](https://www.agentops.ai/), verificada em dezembro de 2026 (a antiga URL `/pricing` agora retorna 404):

- **Basic, US$ 0 por mês:** até 5.000 eventos, o SDK, acompanhamento de custos e análise de replays.
- **Pro, a partir de US$ 40 por mês:** pagamento conforme o uso, eventos e retenção de logs ilimitados, exportação de sessões e eventos, permissões baseadas em papéis, suporte por Slack e e-mail.
- **Enterprise, sob consulta:** SLA, SSO, implantação on-premise e auto-hospedagem na AWS, GCP ou Azure, retenção personalizada e os programas de conformidade que a página lista (SOC 2, HIPAA, NIST AI RMF).

A página não informa o período de retenção do plano Basic. Fora do Enterprise, a auto-hospedagem é possível a partir da pasta `app/` do repositório (API, painel, ClickHouse, Supabase e um coletor OpenTelemetry), sob a Elastic License 2.0, que permite auto-hospedar, mas não oferecer o software como serviço hospedado a terceiros.

## O AgentOps ainda é mantido?

Verifique isso antes de adotá-lo. Em 2026-12-04:

- A versão mais recente do SDK Python é a 0.4.21, publicada em 2025-08-29.
- Os três últimos commits do repositório são de 2025-10-23, 2026-03-19 e 2026-06-25.
- O SDK TypeScript está na v0.1.0 (junho de 2025).

O serviço hospedado está no ar, e o SDK ainda funciona com as integrações que lista. Mas os frameworks de agentes mudam todo mês, e uma biblioteca de instrumentação que não lança uma versão há mais de um ano pode ficar atrás das novas versões dos frameworks. Se escolher o AgentOps, fixe as versões e teste a integração da qual você depende. Se estiver começando do zero, uma ferramenta com lançamentos ativos, ou OpenTelemetry puro, reduz esse risco.

## Observabilidade de agentes de IA: o que avaliar

Observabilidade de agentes de IA significa registrar o suficiente sobre cada execução para responder depois a três perguntas: o que o agente fez, por quê e quanto custou. Para um agente, a unidade é uma trajetória, não uma requisição: uma execução pode fazer muitas chamadas ao modelo, chamar ferramentas com efeitos colaterais e entrar em loop. Nosso guia de [observabilidade de agentes de IA](/learn/ai-agent-observability) aborda os sinais em profundidade. Ao comparar ferramentas, verifique:

- **Formato do trace.** Spans aninhados para o agente, cada chamada ao modelo e cada chamada de ferramenta, com entradas e saídas, para que você possa reproduzir uma execução.
- **Custo e tokens** por chamada, por execução e por usuário ou cliente.
- **Avaliação.** Dá para pontuar execuções, montar datasets a partir de traces de produção e comparar versões? O AgentOps foca em replay e custo; várias alternativas são construídas em torno de evals.
- **OpenTelemetry.** As convenções semânticas GenAI do OpenTelemetry definem spans de agente como `invoke_agent` e `execute_tool`. Elas foram para um repositório próprio, cuja primeira versão independente, a v0.1.0, saiu em 2026-11-21, e ainda estão no status "Development" ([semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai)). Conte com mudanças nos nomes de atributos.
- **Tratamento de dados.** Traces contêm prompts, documentos recuperados e saídas de ferramentas, que muitas vezes incluem dados pessoais. Verifique retenção, mascaramento e onde os dados ficam armazenados, ou auto-hospede.
- **Hospedagem e licença.** Código aberto auto-hospedável, source-available ou apenas SaaS.

## Alternativas ao AgentOps

Cada item foi verificado no site ou repositório do fornecedor em 2026-12-04. Os preços são valores de entrada, não tabelas de preços completas.

- **Langfuse.** Observabilidade de código aberto para LLMs e agentes, com tracing, gestão de prompts e evals. MIT fora das pastas `ee/`, auto-hospedável com Docker, 38.183 estrelas no GitHub. O Cloud Hobby é grátis com 50.000 unidades por mês; o Core custa US$ 29 por mês ([preços](https://langfuse.com/pricing)). Aceita traces OpenTelemetry. O substituto de código aberto mais próximo do AgentOps.
- **LangSmith.** A plataforma hospedada de tracing, avaliação e implantação da LangChain Inc., utilizável sem LangChain e com OpenTelemetry. O Developer é grátis para um assento com 5.000 traces base por mês; o Plus custa US$ 39 por assento por mês ([preços](https://www.langchain.com/pricing)). Auto-hospedagem é uma opção do Enterprise.
- **Arize Phoenix.** Tracing e avaliação de código aberto construídos sobre OpenTelemetry e OpenInference, grátis para auto-hospedar sem limites de recursos, sob a Elastic License 2.0 (12.533 estrelas). O Arize AX, produto hospedado, tem um plano gratuito com 25.000 spans por mês e o Pro por US$ 50 por mês ([preços](https://arize.com/pricing/)).
- **Opik (Comet).** Tracing e avaliação de código aberto sob Apache 2.0, totalmente grátis para auto-hospedar (23.563 estrelas). O Cloud Free tem 25.000 spans por mês; o Pro custa US$ 19 por mês ([preços](https://www.comet.com/site/pricing/)).
- **Braintrust.** Uma plataforma hospedada de avaliação e observabilidade focada em evals, datasets e experimentos com prompts. O Starter é grátis com 1 GB de dados processados; o Pro custa US$ 249 por mês ([preços](https://www.braintrust.dev/pricing)). Aceita OpenTelemetry. Escolha quando avaliação for o trabalho principal.
- **Pydantic Logfire.** Uma plataforma de observabilidade construída como um wrapper em torno do OpenTelemetry, com SDK MIT e servidor de código fechado (auto-hospedar exige uma licença enterprise). O Personal é grátis com 10 milhões de registros por mês; o Team custa US$ 49 por mês ([preços](https://pydantic.dev/pricing)). Boa opção se você quer os traces de agentes ao lado dos traces da sua aplicação.
- **Laminar.** Observabilidade de código aberto para agentes de IA sob Apache 2.0, auto-hospedável (3.546 estrelas). Plano cloud gratuito com 1 GB de dados; o Pro custa US$ 30 por mês ([preços](https://www.lmnr.ai/pricing)).
- **Datadog LLM Observability.** Para equipes que já usam Datadog. Um plano gratuito com até 40.000 spans de LLM por mês; o Pro custa US$ 160 por mês com 100.000 spans de LLM, cobrado anualmente, e só spans de LLM são cobrados ([preços](https://www.datadoghq.com/pricing/?product=llm-observability)). Aceita traces GenAI do OpenTelemetry.

Duas antigas favoritas mudaram de dono: o site do Helicone diz que ele "is now part of Experiential Labs" (agora faz parte da Experiential Labs), e a Traceloop, criadora do OpenLLMetry, diz que está se juntando à ServiceNow. Os dois projetos continuam de código aberto.

## A visão da OpenLegion

Para a maioria das equipes que estão substituindo o AgentOps, a decisão é simples. Se você quer código aberto que possa auto-hospedar, comece por Langfuse, Phoenix ou Opik. Se avaliação é o trabalho principal, veja Braintrust ou LangSmith. Se você já paga pelo Datadog ou usa o Logfire, mantenha os traces de agentes lá. Em todos os casos, instrumente com OpenTelemetry sempre que puder, para que trocar de fornecedor depois signifique trocar um exporter, não o seu código.

Uma versão anterior desta página argumentava que o AgentOps era inseguro porque sua chave de API fica no ambiente do agente. Isso era injusto. Uma chave de observabilidade é uma chave de escrita para telemetria, e toda ferramenta desse tipo precisa de uma. A decisão real é sobre qual ferramenta registra o que você precisa, quem armazena seus traces e com que frequência a ferramenta é mantida.

## Onde a OpenLegion se encaixa

A OpenLegion não é uma ferramenta de observabilidade e não consegue rastrear agentes que você executa em outro lugar. A OpenLegion Platform é um runtime hospedado para colocar agentes dentro do seu próprio produto, com um workspace por cliente. Como é a Platform que executa o agente, ela registra o que cada execução fez sem instrumentação extra:

- **Execuções.** O que iniciou cada execução (uma mensagem, um agendamento, uma chamada de API, uma aprovação), seu status e seu custo. O console da Platform mostra cada execução passo a passo, com suas chamadas ao modelo e suas ações.
- **Ações e recibos.** Todo efeito colateral que o agente solicita é salvo antes de ser executado, com a ferramenta, sua entrada, a decisão da política e, depois de concluído, um recibo ([How it works](https://platform.openlegion.ai/docs/how-it-works)).
- **Eventos.** `run.completed`, `run.failed`, `action.requires_approval` e outros, legíveis com `GET /events` e entregues assinados aos seus webhooks ([Events and recovery](https://docs.openlegion.ai/platform/events-and-recovery)).
- **Custo por cliente.** Execuções, recibos e linhas de uso informam `cost_micro`, e cada workspace tem seus próprios limites diários e por período.

O que ela não oferece: exportação para OpenTelemetry, um visualizador de traces geral para seus outros serviços ou uma suíte de avaliação. Se você construir sobre a Platform e quiser evals ou traces entre serviços, ainda usaria uma das ferramentas acima para o resto da sua stack.

**Escolha o AgentOps ou uma das alternativas acima** quando você executa seus próprios agentes em um framework e precisa ver o que acontece dentro deles. **Considere a OpenLegion Platform** quando você está adicionando um agente a um produto SaaS e prefere não construir workspaces por cliente, orçamentos e aprovações, com o registro das execuções incluído.

## CTA

**Veja uma execução, suas ações e os recibos delas em um workspace de teste.**
[Leia o quickstart da Platform](https://platform.openlegion.ai/docs/quickstart) | [Guia de observabilidade de agentes de IA](/learn/ai-agent-observability) | [Ver todas as comparações](/comparison)

---

<!-- SCHEMA: FAQPage -->

## Perguntas frequentes

### Para que serve o AgentOps?

O AgentOps é usado para monitorar e depurar agentes de IA. Seu SDK Python registra chamadas ao LLM, chamadas de ferramentas e custos de frameworks como CrewAI, OpenAI Agents SDK, LangChain e AutoGen, e seu painel reproduz cada sessão passo a passo. Desenvolvedores o usam para descobrir por que uma execução falhou, qual etapa foi lenta e quanto uma execução custou.

### O AgentOps é gratuito?

Ele tem um plano gratuito. O Basic custa US$ 0 por mês para até 5.000 eventos. O Pro começa em US$ 40 por mês, com pagamento conforme o uso, eventos e retenção ilimitados. O Enterprise é sob consulta e acrescenta SSO, auto-hospedagem e implantação on-premise. O SDK tem licença MIT, e o app pode ser auto-hospedado sob a Elastic License 2.0 (verificado em dezembro de 2026).

### O AgentOps é de código aberto?

Em parte. O SDK Python tem licença MIT. O repositório também contém o painel e o backend da API na pasta `app/`, cujo arquivo de licença é a Elastic License 2.0, uma licença source-available que permite auto-hospedar, mas não revender como serviço hospedado. O README descreve o app como MIT, então confira o arquivo de licença da versão que você implantar.

### O AgentOps usa OpenTelemetry?

Sim. A documentação do AgentOps diz que o SDK é construído sobre OpenTelemetry, e ele depende do SDK do OpenTelemetry e do exportador OTLP. Seus traces são spans padrão. As convenções semânticas GenAI do OpenTelemetry para spans de agente, como `invoke_agent` e `execute_tool`, ainda estão no status Development, então os nomes de atributos entre ferramentas podem mudar.

### Quais são as melhores alternativas ao AgentOps?

Para código aberto e auto-hospedagem: Langfuse, Arize Phoenix, Opik e Laminar. Para trabalho centrado em avaliação: Braintrust e LangSmith. Para equipes que já usam uma plataforma: Datadog LLM Observability ou Pydantic Logfire. Escolha conforme você precise ou não de auto-hospedagem, o peso da avaliação no seu trabalho e os frameworks que você usa.

### O que é observabilidade de agentes de IA?

Observabilidade de agentes de IA é registrar cada execução de um agente com detalhe suficiente para reproduzi-la: cada chamada ao modelo, chamada de ferramenta, entrada, saída, decisão, contagem de tokens e custo, ligados como uma única trajetória. Ela difere do monitoramento de LLMs porque o caminho de um agente é escolhido em tempo de execução e pode incluir muitas etapas e efeitos colaterais. Nosso [guia de observabilidade de agentes de IA](/learn/ai-agent-observability) explica o que acompanhar.

### Posso usar o AgentOps com a OpenLegion?

Não para agentes que rodam na OpenLegion Platform: o AgentOps instrumenta código Python no seu processo, e os agentes da Platform rodam nos servidores da OpenLegion. A própria Platform registra execuções, ações, recibos, eventos e custos. Você ainda pode usar o AgentOps ou uma alternativa para os agentes e as chamadas de LLM que executa nos seus próprios serviços.

## Related Pages

- [Observabilidade de agentes de IA: o que acompanhar em produção](/learn/ai-agent-observability)
- [Observabilidade de LLMs](/learn/llm-observability)
- [Monitoramento de agentes de IA](/learn/ai-agent-monitoring)
- [Depuração de agentes de IA](/learn/ai-agent-debugging)
- [Alternativas ao LangChain: frameworks e plataformas](/comparison/langchain-vs-openlegion)
- [Log de auditoria de agentes de IA](/learn/ai-agent-audit-log)
