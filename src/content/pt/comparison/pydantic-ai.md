---
title: "Alternativas ao Pydantic AI (2026): frameworks vs plataforma hospedada"
description: "Alternativas ao Pydantic AI: OpenAI Agents SDK, LangGraph, Mastra, CrewAI, Google ADK e OpenLegion, com dados do Pydantic AI v2 verificados em dezembro de 2026."
slug: /comparison/pydantic-ai
primary_keyword: pydantic ai alternative
secondary_keywords:
  - "alternativas ao pydantic ai"
  - "pydantic ai alternatives"
  - "alternativas ao pydantic"
  - "pydantic ai vs openlegion"
  - "pydantic ai em produção"
  - "pydantic ai segurança"
  - "alternativa ao pydanticai em python"
date_published: 2026-05
last_updated: "2026-12"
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

# Alternativa ao Pydantic AI: da biblioteca com tipos seguros à plataforma de produção

Pydantic AI é um framework de agentes em Python com saídas tipadas, injeção de dependências, aprovação de ferramentas e execução durável. Procure uma alternativa ao Pydantic AI quando o seu problema não for mais o loop do agente, e sim o serviço em volta dele: um workspace por cliente, um limite de gastos por cliente, aprovações que os seus usuários possam decidir e ferramentas que sempre saibam para qual cliente é cada chamada. Esta página compara os principais frameworks e a plataforma hospedada OpenLegion Platform.

<!-- SCHEMA: DefinitionBlock -->

> **O que é Pydantic AI?**
> Pydantic AI (também escrito PydanticAI) é um framework de agentes de código aberto em Python, criado pela equipe do Pydantic e lançado sob a licença MIT. Ele valida a saída do modelo contra tipos do Pydantic, injeta dependências via `RunContext`, suporta a maioria dos provedores de modelos e inclui Pydantic Evals e Pydantic Graph. A versão 2.0 ficou estável em 2026-06-23; a versão atual em 2026-12-04 é a v2.78.0.

## Por que desenvolvedores buscam uma alternativa ao Pydantic AI

O Pydantic AI é muito bom no núcleo de um agente. Você declara um tipo de saída e recebe de volta um objeto validado. Ferramentas e instruções recebem dependências tipadas via `RunContext`. Uma única API cobre OpenAI, Anthropic, Google, Bedrock, Azure AI Foundry, Groq, Mistral, xAI, Ollama e muitos outros provedores ([documentação do Pydantic AI](https://pydantic.dev/docs/ai/overview/), consultada em 2026-12-04). A versão 2 adicionou as *capabilities*, uma unidade que agrupa as ferramentas, os hooks, as instruções e as configurações de modelo de um agente ([notas da versão v2.0.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.0.0)).

Há três motivos para procurar outra opção. Alguns querem outra linguagem ou outro modelo de programação: TypeScript, ou um grafo explícito. Outros querem um framework do seu fornecedor de modelos. E outros estão construindo um produto para muitos clientes, em que as partes difíceis são multi-tenancy, orçamentos por cliente, contas conectadas e um lugar onde as aprovações possam esperar. O Pydantic AI dá as primitivas para esse último grupo; o serviço você ainda constrói e opera.

Se você quis dizer o próprio Pydantic, a biblioteca de validação de dados, as alternativas mais comuns são msgspec, attrs com cattrs e marshmallow. O restante desta página trata do framework de agentes.

## Resumo

| Dimensão | OpenLegion Platform | Pydantic AI |
|---|---|---|
| **Tipo** | Runtime de agentes hospedado, com SDK em TypeScript, CLI e kit para Next.js | Biblioteca Python (MIT) |
| **Onde os agentes rodam** | Nos servidores da OpenLegion; o seu app serve as ferramentas | No seu processo Python |
| **Separação entre clientes** | Um workspace por cliente, identificado pelo seu ID de cliente (`external_ref`) | Responsabilidade da sua aplicação |
| **Suas ferramentas** | Chamadas assinadas ao seu app; `ctx.external_ref` indica o cliente | Funções Python; `RunContext` carrega as suas dependências |
| **Segredos** | Itens do cofre do workspace, usados por handle; tokens de contas conectadas guardados pela Platform | O que você passar em `deps` ou no ambiente |
| **Aprovações** | `requiresApproval`; a ação é salva, a execução termina e uma execução posterior executa a entrada aprovada | `requires_approval=True`; a execução termina com `DeferredToolRequests` e você a retoma com `DeferredToolResults` |
| **Execuções duráveis** | Estado do agente no Postgres; aprovações sobrevivem a deploys | Execução durável em dez engines, entre elas Temporal, DBOS, Prefect e Restate |
| **Limites de gastos** | Orçamento por execução reservado antecipadamente, limites diários e por período em cada workspace | `UsageLimits` por execução: requisições, chamadas de ferramentas, tokens e custo |
| **Saída tipada** | Entradas das ferramentas validadas contra um schema zod | Tipos de saída do Pydantic, um dos pontos fortes |
| **Evals** | Não incluído | Pydantic Evals |
| **Estrelas no GitHub** | Não se aplica (hospedado) | 21.525 em 2026-12-04 |

## Visão geral das alternativas ao Pydantic AI

Cada uma delas é uma escolha razoável por um motivo diferente. Cada linha foi verificada no repositório do próprio projeto em 2026-12-04; siga os links para ver nossos comparativos mais longos.

- **[OpenAI Agents SDK](/comparison/openai-agents-sdk).** Python e TypeScript. Agentes, handoffs, guardrails, sessões e tracing da OpenAI, com suporte a outros provedores de modelos. Escolha-o se você está padronizando nas ferramentas da OpenAI.
- **[LangGraph](/comparison/langgraph-vs-openlegion).** Python e TypeScript. Grafos explícitos, execução durável e estado persistente. Escolha-o quando quiser desenhar você mesmo o fluxo de controle.
- **[Mastra](/comparison/mastra).** Um framework TypeScript com agentes, workflows baseados em grafos, suspensão e retomada para aprovações, e memória. O equivalente mais próximo para uma equipe que migrou a stack para TypeScript.
- **[CrewAI](/comparison/crewai).** Python, organizado em torno de crews de agentes baseados em papéis. Escolha-o para pipelines multiagente descritos como papéis e tarefas.
- **[Google ADK](/comparison/google-adk).** O Agent Development Kit de código aberto do Google (Apache 2.0). Encaixa naturalmente se você já constrói sobre Google Cloud e Gemini.
- **OpenLegion Platform.** Não é um framework. É um runtime hospedado para colocar um agente dentro de um produto SaaS, com um workspace, um orçamento e uma caixa de aprovações para cada um dos seus clientes. Tratado em detalhe mais abaixo.

Se você está satisfeito com Python e o seu agente atende a uma única organização, continuar no Pydantic AI costuma ser a decisão certa.

## A perspectiva da OpenLegion

O Pydantic AI é uma biblioteca bem feita. Saída tipada com novas tentativas automáticas em erros de validação é o jeito certo de obter dados estruturados de um modelo. A injeção de dependências mantém as ferramentas testáveis. E ele fechou lacunas que comparativos anteriores, incluindo uma versão anterior desta página, apontavam contra ele. A aprovação de ferramentas é nativa. A execução durável roda em dez engines. `UsageLimits` pode interromper uma execução por custo, além de por tokens e requisições. A reescrita do graph builder que apontamos em maio foi lançada: a mudança na documentação foi mesclada em 2026-05-15 e a V2 ficou estável em 2026-06-23.

A diferença que resta é sobre quem opera o quê. Com o Pydantic AI, você roda o processo, armazena a conversa, decide onde uma aprovação espera e quem pode decidi-la, soma o uso de todas as execuções para aplicar o orçamento de um cliente e mantém os dados de um cliente longe dos de outro. Com a OpenLegion Platform, isso tudo é hospedado, e o seu trabalho são as ferramentas e o template. Essa troca vale a pena para uma equipe SaaS que entrega um agente a muitos clientes. Não vale para uma equipe Python que constrói uma ferramenta interna ou um pipeline de extração.

## PydanticAI vs OpenLegion: lado a lado

### Gerenciamento de credenciais

**Pydantic AI** não tem um armazenamento de segredos próprio. Você coloca uma chave de API ou um cliente autenticado nas suas dependências, e as suas ferramentas o usam via `ctx.deps`. O modelo não vê `deps` a menos que uma ferramenta o retorne, mas a chave vive no seu processo, então mantê-la fora dos logs e dos resultados das ferramentas é responsabilidade sua.

**OpenLegion** mantém a sua chave de servidor (`OPENLEGION_API_KEY`) no seu servidor. Um item do cofre do workspace é selado com as origens ou hosts em que pode ser usado, e os agentes se referem a ele por um handle como `vault://name` sem ver o valor ([referência da API](https://platform.openlegion.ai/docs/api)). Para os apps que os seus clientes conectam, a Platform guarda o token da conta e dá ao agente apenas as ferramentas daquela conexão ([Identity and tools](https://docs.openlegion.ai/platform/identity-and-tools)).

### Isolamento de agentes

**Pydantic AI** roda os agentes como objetos Python no seu processo. A delegação entre agentes é uma chamada de função. Isolar clientes ou rodar código em sandbox depende do seu deploy.

**OpenLegion** dá a cada cliente um workspace com seus agentes, conversas, conexões, memória e limites. O seu servidor o cria uma vez, com o seu ID de cliente como `external_ref` ([How it works](https://docs.openlegion.ai/platform/how-it-works)). `sandbox.run` executa um comando em uma sandbox temporária cujos destinos de rede são controlados pelo template.

### Controles de orçamento

**Pydantic AI** aceita `UsageLimits` quando uma execução começa: um limite de requisições, um limite de chamadas de ferramentas, limites de tokens e um `cost_limit` em dólares americanos. Uma execução que atinge um deles lança `UsageLimitExceeded` ([usage limits](https://pydantic.dev/docs/ai/core-concepts/agent/#usage-limits)). Um orçamento compartilhado por muitas execuções, como o mês de um cliente, fica por sua conta.

**OpenLegion** reserva o orçamento de uma execução antes de ela começar e devolve depois a parte não usada. Cada workspace tem um limite diário e um limite por período, e uma execução recusada informa qual limite atingiu (`cap_reached`, `credits_exhausted`, `run_budget_exhausted`) ([Usage and launch](https://docs.openlegion.ai/platform/usage-and-launch)).

### Aprovações e trabalho de longa duração

**Pydantic AI** marca uma ferramenta com `requires_approval=True`. A execução termina com uma saída `DeferredToolRequests`, e você inicia uma nova execução com `DeferredToolResults` quando alguém decide ([deferred tools](https://pydantic.dev/docs/ai/tools-toolsets/deferred-tools/)). Onde essa solicitação pendente fica armazenada e quem pode aprová-la, você é quem constrói. A própria documentação observa que a aprovação não protege contra um cliente não confiável, então você também precisa autorizar dentro da ferramenta.

**OpenLegion** salva a ação retida e encerra a execução. A pessoa vê um cartão de aprovação no chat. Proprietários e administradores do workspace podem decidir qualquer ação, e um membro decide as das threads que ele iniciou. Uma execução posterior executa exatamente a entrada aprovada ([Identity and tools](https://docs.openlegion.ai/platform/identity-and-tools)).

### Coordenação multiagente

**Pydantic AI** suporta delegação (um agente chama outro a partir de uma ferramenta), handoff programático e Pydantic Graph para máquinas de estado explícitas.

**OpenLegion** permite que um template defina vários agentes. Ferramentas nativas permitem que um agente passe uma tarefa para outro ou lhe faça uma pergunta, e uma ferramenta pode ser restrita a agentes específicos.

## O que PydanticAI faz bem

### Validação Pydantic v2: saídas estruturadas com modelos de resposta tipados

Você declara um tipo de saída, e o Pydantic AI valida a resposta do modelo contra ele, pedindo ao modelo que tente de novo quando a validação falha. Para extração, classificação e processamento de documentos, é a melhor solução de saída estruturada entre os frameworks de agentes em Python.

### Injeção de dependências: RunContext para passar segredos e estado de forma limpa

Os agentes são genéricos nos seus tipos de dependência e de saída, então um tipo de dependência errado é um erro do type checker. Trocar um cliente HTTP real por um test double é Python comum. Os testes podem usar `TestModel` e `FunctionModel` no lugar de um modelo real.

### Pydantic Evals: benchmarking offline de agentes e testes de regressão

O Pydantic Evals avalia saídas finais e trajetórias de chamadas de ferramentas contra datasets que você define. Use-o para pegar regressões quando você muda um prompt ou um modelo. A OpenLegion não tem nada equivalente.

### Execução durável e observabilidade

As integrações de execução durável cobrem Temporal, DBOS, Prefect, Restate, Hatchet, AWS Lambda, Absurd, pgtask, Azure Durable Task e Apache Airflow ([durable execution](https://pydantic.dev/docs/ai/integrations/durable_execution/overview/)). A instrumentação é nativa de OpenTelemetry e funciona com qualquer backend OTel. O Logfire, da própria Pydantic, tem um plano Personal gratuito com 10 milhões de registros por mês, um plano Team de $49 e um plano Growth de $249, com registros adicionais a $2 por milhão ([preços do Logfire](https://pydantic.dev/pricing), consultados em 2026-12-04).

## A lacuna de produção: o que você mesmo precisa montar

### Multi-tenancy: os agentes, dados e limites de cada cliente

O Pydantic AI não tem a noção de cliente. Se o seu produto atende muitas empresas, você escolhe onde ficam as conversas, a memória e as contas conectadas de cada uma, e garante que cada ferramenta restrinja as suas consultas ao cliente certo.

### Onde as aprovações esperam, e quem decide

Uma chamada de ferramenta adiada é um dado que fica com você. Você o armazena, mostra a alguém, verifica se essa pessoa pode aprovar e retoma a execução, possivelmente dias depois, após um deploy.

### Aplicação de orçamento entre execuções e agentes

`UsageLimits` limita uma execução. Uma cota mensal por cliente, compartilhada por agendamentos e por vários agentes, exige a sua própria contabilização antes de cada execução começar.

### Hospedagem e recuperação

Você roda os processos, a fila ou a engine durável e o transporte do chat, inclusive reconectar um navegador a uma resposta que ainda está sendo escrita.

## OpenLegion como alternativa ao Pydantic AI

### O que a OpenLegion cobre

O seu servidor associa o usuário logado a um workspace e inicia o agente nele. Quando o agente chama uma das suas funções, a OpenLegion envia ao seu app uma requisição assinada com o ID do cliente em `ctx.external_ref` e a pessoa em `ctx.subject`. Cada ferramenta declara seu `trust` e seu `effect` (`read`, `draft`, `write` ou `egress`). Uma ferramenta marcada com `requiresApproval` espera por uma pessoa. `ctx.action` é a chave de idempotência para novas tentativas. Webhooks como `run.completed` e `action.requires_approval` informam ao seu backend o que aconteceu depois que a aba foi fechada ([Your functions as tools](https://platform.openlegion.ai/docs/guides/tools), [Events and recovery](https://docs.openlegion.ai/platform/events-and-recovery)).

As organizações começam em modo de teste. O acesso ao modo live passa por revisão, e as verificações incluem um template promovido com um limite de gastos padrão.

### Troca honesta: do que você abre mão

O SDK e o kit são em TypeScript, e o quickstart é voltado a um app Next.js. Uma equipe Python serviria as suas ferramentas por essa rota ou planejaria a sua própria integração. Você também abre mão dos tipos de saída do Pydantic para as respostas do agente (a OpenLegion valida as entradas das ferramentas, não um resultado final tipado), do Pydantic Evals e da liberdade de rodar o loop onde quiser. A OpenLegion é um serviço hospedado; o Pydantic AI é código que pertence a você.

### Quem deve continuar no PydanticAI e quem deve considerar a troca

**Continue no Pydantic AI** se você trabalha em Python, se o seu agente atende à sua própria organização ou a um único tenant, se saída tipada e evals são o que mais importa, ou se você já roda Temporal ou DBOS e quer o agente sobre eles.

**Considere a OpenLegion Platform** se você está adicionando um agente a um produto SaaS com muitos clientes e prefere não construir workspaces, limites por cliente, uma caixa de aprovações com papéis e um contexto de cliente assinado para as suas ferramentas.

Para o panorama geral, veja o [comparativo de frameworks de agentes IA](/learn/ai-agent-frameworks). Para ver como chamadas de ferramentas são declaradas, assinadas e retidas, veja [uso de ferramentas por agentes IA](/learn/ai-agent-tool-use).

## CTA

**Veja uma chamada de ferramenta assinada chegar ao seu app em um workspace de teste.**
[Leia o quickstart da Platform](https://platform.openlegion.ai/docs/quickstart) | [Como a Platform executa um agente](https://docs.openlegion.ai/platform/how-it-works) | [Ver todos os comparativos](/comparison)

---

<!-- SCHEMA: FAQPage -->

## Perguntas frequentes

### Qual é a melhor alternativa ao PydanticAI em 2026?

Depende do motivo da saída. Para TypeScript, veja o Mastra ou o OpenAI Agents SDK. Para grafos explícitos, o LangGraph. Para crews baseados em papéis, o CrewAI. Para colocar um agente dentro de um produto SaaS com um workspace, um limite de gastos e uma caixa de aprovações para cada cliente, avalie a OpenLegion Platform. Se nenhum desses motivos se aplica, o Pydantic AI provavelmente continua sendo a escolha certa.

### O PydanticAI tem um cofre de credenciais?

Não. Você passa chaves ou clientes autenticados pelas dependências, e eles vivem no seu processo. O modelo não os vê a menos que uma ferramenta os retorne. A OpenLegion Platform mantém itens de cofre por workspace, selados com os hosts ou origens em que podem ser usados, e os agentes os usam por handle sem ver o valor.

### O PydanticAI está pronto para produção em 2026?

Sim. A versão 2.0 ficou estável em 2026-06-23, e novas versões saem várias vezes por semana (v2.78.0 em 2026-12-02). Ele tem aprovação de ferramentas, execução durável em dez engines e instrumentação com OpenTelemetry. O que ele não oferece é o serviço hospedado em volta do agente: multi-tenancy, um orçamento compartilhado por cliente e uma caixa de aprovações.

### Como o PydanticAI lida com a coordenação multiagente?

A documentação descreve delegação entre agentes (um agente chama outro a partir de uma ferramenta), handoff programático no seu código e fluxo de controle baseado em grafos com o Pydantic Graph. Tudo isso roda onde você roda o Pydantic AI. Os templates da OpenLegion podem definir vários agentes que passam tarefas uns aos outros ou fazem perguntas entre si no runtime hospedado.

### O que é pydantic_evals e como se compara ao monitoramento em produção?

O Pydantic Evals executa o seu agente contra datasets que você define e avalia saídas finais e trajetórias de chamadas de ferramentas. Ele serve para testar antes de publicar. Para monitoramento em produção, o Pydantic AI emite traces OpenTelemetry que o Logfire ou qualquer backend OTel pode armazenar. A OpenLegion não tem um harness de evals. Ela salva cada ação que o agente solicita, com a decisão de política e, depois que a ação roda, o seu comprovante.

### O PydanticAI pode aplicar limites de orçamento por agente?

Por execução, sim. `UsageLimits` pode limitar requisições, chamadas de ferramentas, tokens e custo em dólares americanos, e uma execução que ultrapassa um deles lança `UsageLimitExceeded`. Um orçamento que abranja execuções, agentes ou agendamentos, como a cota mensal de um cliente, fica por sua conta. A OpenLegion reserva um orçamento para cada execução e aplica limites diários e por período a cada workspace de cliente.

### O que significa a reescrita v2 de pydantic_graph para os usuários do PydanticAI?

A reescrita que apontamos em maio está concluída. A mudança que levou a documentação de grafos para a API builder (PR #5465) foi mesclada em 2026-05-15, e o Pydantic AI V2 ficou estável em 2026-06-23. Equipes na V1 devem seguir o guia de atualização no changelog. Projetos novos podem construir diretamente sobre a V2.

## Páginas relacionadas

- [OpenLegion vs LangGraph: workflows baseados em grafos comparados](/comparison/langgraph-vs-openlegion)
- [OpenLegion vs OpenAI Agents SDK](/comparison/openai-agents-sdk)
- [Alternativa ao Mastra: frameworks de agentes em TypeScript comparados](/comparison/mastra)
- [Uso de ferramentas por agentes IA: chamadas de função, MCP e aprovações](/learn/ai-agent-tool-use)
- [Comparativo de frameworks de agentes IA: trade-offs entre biblioteca e plataforma](/learn/ai-agent-frameworks)
- [Multi-tenancy em agentes IA: um agente, muitos clientes](/learn/ai-agent-multi-tenancy)
