---
title: Plataforma de Agentes de IA — Implante Agentes Seguros
description: >-
  O OpenLegion executa o código em um ambiente isolado temporário. Mantenha as credenciais fora do modelo, exija aprovação para determinadas ferramentas e defina um limite de gastos por cliente.
slug: /learn/ai-agent-platform
primary_keyword: plataforma de agentes de IA
secondary_keywords:
 - managed ai agent platform
 - self-hosted agent deployment
 - ai agent cost control
 - ai agent credential security
 - production ai agent infrastructure
date_published: 2026-03
last_updated: 2026-12
schema_types:
 - FAQPage
related:
 - /learn/ai-agent-orchestration
 - /learn/ai-agent-security
 - /learn/ai-agent-frameworks
 - /comparison
---

# A Plataforma de Agentes de IA Feita Para Produção

A maioria dos times começa com um framework. Encadeiam nós LangGraph ou crews CrewAI, conseguem uma demo funcionando e aí batem na parede: quem gerencia os contêineres? Onde ficam as chaves de API? O que impede um agente descontrolado de queimar US$ 500 em tokens durante a noite?

Seus clientes continuam no seu app. O agente chama suas funções. O OpenLegion executa o agente, isola o espaço de trabalho de cada cliente e devolve um recibo quando a tarefa termina. O OpenLegion executa o código em um ambiente isolado temporário.

<!-- SCHEMA: DefinitionBlock -->

> **O que é uma plataforma de agentes de IA?**
> Uma plataforma de agentes de IA é infraestrutura gerenciada para implantar, orquestrar e governar agentes de IA autônomos em produção. Diferente de frameworks puros, uma plataforma cuida de isolamento, gestão de credenciais, controles de custo e observabilidade para que os times entreguem agentes sem construir DevOps do zero.

## TL;DR

- **Plataforma, não framework** — OpenLegion gerencia execuções, credenciais, orçamentos e aprovações. Você gerencia a lógica do agente.
- **Credenciais guardadas em cofre** — As credenciais são injetadas fora do modelo, que só guarda um handle. Os agentes nunca veem chaves cruas.
- **Execução de código** O OpenLegion executa o código em um ambiente isolado temporário. A pesquisa na web e a busca de páginas são executadas nos servidores do OpenLegion, fora desse ambiente.
- **Um limite por cliente que espelha os seus planos** Dê a cada espaço de trabalho um limite mensal e um diário, rígidos ou flexíveis, renovados no dia em que o plano do seu cliente renova. Novos espaços de trabalho recebem o limite padrão do seu template.
- **Presets de modelo** O App oferece os modos Fast e Thorough.
- Quando o trabalho exige, você pode adicionar um agente especializado e definir a função dele.
- **Conjunto de ferramentas embutido** O modelo do espaço de trabalho determina quais ferramentas o agente pode usar.
- **Memória persistente de agente** — Os agentes lembram entre sessões com busca vetorial, arquivos de workspace e aprendizados de erro. Contexto gerenciado automaticamente.

## Gerenciado vs Auto-Hospedado: Quando Cada Um Faz Sentido

A distinção entre frameworks e plataformas de agentes de IA importa mais na hora do deploy. Um framework te dá blocos de construção — definições de agente, integrações de ferramenta, padrões de conversa. Uma plataforma te dá a camada de produção: onde os agentes rodam, como acessam credenciais, o que os impede de sair dos trilhos.

**Frameworks auto-hospedados** (LangGraph, CrewAI, AutoGen) te dão controle máximo. Você é dono da infraestrutura. Você configura os contêineres. Você constrói o pipeline de credenciais. Isso funciona quando seu time tem capacidade dedicada de DevOps e infraestrutura existente com a qual os agentes precisam se integrar profundamente.

**Plataformas gerenciadas de agentes de IA** cuidam da camada operacional para que seu time foque na lógica do agente. O motor V1 está arquivado e seu código está disponível sob a licença PolyForm Perimeter License 1.0.1. A OpenLegion hospeda o App e a Platform atuais.

A pergunta não é qual é "melhor". É se seu time deve gastar horas de engenharia em infraestrutura de segurança de agente ou nos próprios agentes.

### Quando auto-hospedado faz sentido

- Você tem requisitos rígidos de residência de dados que excluem qualquer serviço gerenciado
- Seus agentes precisam de integração profunda com infraestrutura on-prem existente
- Seu time já opera clusters Kubernetes e tem práticas maduras de DevOps
- Você precisa customizar o ambiente de runtime em um nível que plataformas gerenciadas não expõem

### Quando uma plataforma gerenciada de agentes de IA faz sentido

- Você precisa de agentes em produção em dias, não em meses
- Seu time tem de 1 a 5 engenheiros e não pode dedicar headcount a infraestrutura
- Você precisa de garantias de [segurança de agentes de IA](/learn/ai-agent-security) sem construí-las sozinho
- Você quer controles de custo e tracing de requisição sem instrumentar tudo manualmente

## O Sistema de Presets de Modelo — Por Que Importa

A maioria das plataformas de IA gerenciadas faz da escolha de modelo o seu problema: escolher um provedor, configurar uma chave, rotacioná-la, reajustar quando ela muda. Isso cria dois problemas: opacidade de custo e lock-in de provedor.

O App oferece os modos Fast e Thorough.

Isso importa por três motivos:

**Transparência de custo.** Cada espaço de trabalho informa os créditos usados, reservados e restantes direto do razão, então o “créditos restantes” na sua interface está sempre certo.

**Flexibilidade de modelo.** No plano Pro do App, você pode usar sua própria chave de modelo da Anthropic ou da OpenAI.

**Sem lock-in.** Se você sair do OpenLegion, pode exportar o workspace — agentes, tarefas, recibos e entregáveis — e apagar o que ficar. Não há camada de modelo proprietária para migrar.

## Para Quem É

### Desenvolvedores solo construindo produtos com agentes

Vincule o login no app a um espaço de trabalho isolado para cada cliente. Disponibilize uma função como ferramenta. Pela requisição assinada, seu código identifica a qual cliente a chamada pertence.

### Times de startup entregando rápido

A OpenLegion informa os preços da Platform diretamente aos parceiros interessados. [Guia de início rápido da Platform](https://platform.openlegion.ai/docs/quickstart).

### Times de segurança corporativa

Os dados de cada espaço de trabalho são isolados no próprio banco de dados, e testes entre inquilinos rodam contra ele. Antes de executar uma ação, a plataforma registra os parâmetros e verifica se seguem a política do modelo de agente. As ações concluídas têm um comprovante. [segurança de agentes de IA](/learn/ai-agent-security)

## Prontidão Para Produção: O Que o OpenLegion Cuida vs DIY

| Capacidade | DIY (Só Framework) | OpenLegion |
|---|---|---|
| **Runtime de agente** | Você configura Docker, gerencia imagens, lida com rede | O OpenLegion executa o código em um ambiente isolado temporário. |
| **Gestão de credenciais** | Variáveis de ambiente ou integração de cofre customizada | Credenciais em cofre injetadas fora do modelo — agentes nunca veem chaves cruas |
| **Controles de custo** | Rastreio manual, sem limites rígidos | Um limite por cliente que espelha os seus planos |
| **Orquestração** | Codifica sua própria lógica de roteamento ou usa roteamento via LLM | Antes de executar uma ação, a plataforma registra os parâmetros e verifica se seguem a política do modelo de agente. As ações concluídas têm um comprovante. |
| **Observabilidade** | Integra LangSmith, Datadog ou logging customizado | Dashboard embutido com streaming ao vivo, gráficos de custo, traces de requisição |
| **Deploy multicanal** | Constrói integrações por canal | Chat na web no App |
| **Automação de navegador** | Configura Playwright/Puppeteer, gerencia instâncias do Chrome | As ferramentas de navegador interativo exigem um ambiente de implantação compatível e permissão para o site. |
| **Extensibilidade de ferramenta** | Constrói integrações customizadas ou usa LangChain tools | O modelo do espaço de trabalho determina quais ferramentas o agente pode usar. |
| **Memória do agente** | Constrói RAG customizado ou gestão de estado | Memória vetorial persistente por agente com gestão automática de contexto |
| **Failover de modelo** | Lógica de retry customizada por provedor | O App oferece os modos Fast e Thorough. |

O resumo: se você está avaliando [frameworks de agentes de IA](/learn/ai-agent-frameworks) e se pega construindo mais infraestrutura do que lógica de agente, está resolvendo um problema de plataforma com ferramentas de framework. OpenLegion cuida da camada de plataforma para você focar no que seus agentes de fato fazem.

## Extensibilidade de Ferramenta Embutida

O modelo do espaço de trabalho determina quais ferramentas o agente pode usar. Disponibilize uma função como ferramenta. Pela requisição assinada, seu código identifica a qual cliente a chamada pertence.

Antes de executar uma ação, a plataforma registra os parâmetros e verifica se seguem a política do modelo de agente. As ações concluídas têm um comprovante.

## Memória Persistente de Agente

Agentes no OpenLegion mantêm memória entre sessões usando busca vetorial, arquivos de workspace e aprendizados de erro. Quando um agente encontra um problema e o resolve, a solução é armazenada e recordada em sessões futuras — reduzindo falhas repetidas e melhorando a qualidade de execução ao longo do tempo.

A memória é escopada por agente e isolada de qualquer outro agente e de qualquer outro workspace. A gestão automática de contexto mantém o uso de tokens eficiente trazendo só as memórias relevantes para a tarefa atual, em vez de carregar históricos inteiros de conversa.

## Arquitetura: Um Único Motor de Políticas na Frente de Cada Ação

OpenLegion separa cada workspace em quatro fronteiras de confiança, mais uma camada de decisão do dono:

**Entrada externa não confiável.** Quando uma execução lê conteúdo não confiável, a Platform sinaliza as chamadas seguintes com ctx.tainted. Sua ferramenta pode usar esse sinal para restringir as ações.

**A execução do agente (não confiável).** O OpenLegion executa o código em um ambiente isolado temporário. A pesquisa na web e a busca de páginas são executadas nos servidores do OpenLegion, fora desse ambiente.

**O motor de políticas (confiável).** Antes de executar uma ação, a plataforma registra os parâmetros e verifica se seguem a política do modelo de agente. As ações concluídas têm um comprovante. Os segredos são criptografados em repouso, intermediados e injetados fora do modelo, que só guarda uma referência. Uma varredura de vazamentos checa a saída das ferramentas na volta.

As ferramentas e as políticas do modelo de agente determinam quais ações exigem aprovação. Um usuário autorizado revisa a ação pendente no espaço de trabalho.

**Control plane apenas interno.** O nível mais restrito: operações administrativas como criar agentes, conceder permissões de ferramenta e mudar planos, acessadas por uma única API de administração com escopo de um único workspace.

Essa arquitetura significa que [orquestração de agentes de IA](/learn/ai-agent-orchestration) e segurança não são preocupações separadas — são o mesmo sistema.

## Começando

```text
1. Um convite para o OpenLegion App abre um espaço de trabalho com um assistente.
2. É necessário ter um plano ativo do App para enviar uma tarefa ao assistente.
3. Quando o trabalho exige, você pode adicionar um agente especializado e definir a função dele.
```

O acesso ao [OpenLegion App](/app) é por convite. A OpenLegion informa os preços da [Platform](/pricing) diretamente aos parceiros interessados.

## CTA

**Pronto para implantar agentes seguros?**
[Guia de início rápido da Platform](https://platform.openlegion.ai/docs/quickstart) | [Documentação do motor V1 (arquivada)](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## Perguntas Frequentes

### O que é uma plataforma de agentes de IA?

Uma plataforma de agentes de IA é infraestrutura gerenciada que cuida das preocupações operacionais de rodar agentes de IA autônomos: isolamento por contêiner, gestão de credenciais, controles de custo, orquestração e observabilidade. Fica acima de frameworks como LangGraph ou CrewAI e oferece a camada de produção que os frameworks deixam por sua conta.

### Qual é a melhor plataforma de agentes de IA para produção?

A melhor plataforma de agentes de IA para produção depende dos seus requisitos de segurança e operacionais. Mantenha as credenciais fora do modelo, exija aprovação para determinadas ferramentas e defina um limite de gastos por cliente. Para times profundamente investidos no ecossistema Microsoft, vale a pena avaliar o Azure AI Agent Service. Para máxima flexibilidade com mais esforço DIY, auto-hospedar LangGraph com LangSmith dá observabilidade forte.

### O que é uma plataforma corporativa de agentes de IA?

Uma plataforma corporativa de agentes de IA adiciona controles de governança, conformidade e segurança em cima de orquestração básica de agentes. Requisitos-chave incluem: isolamento de credenciais (agentes nunca devem ver chaves de API cruas), rastreabilidade de workflow, imposição de orçamento para evitar custos descontrolados, controle de acesso baseado em papel e opções de deploy que suportam requisitos de residência de dados. A arquitetura do OpenLegion foi desenhada para ambientes que exigem esses controles.

### Posso hospedar agentes de IA com minhas próprias chaves de API?

No plano Pro do App, você pode usar sua própria chave de modelo da Anthropic ou da OpenAI. O App oferece os modos Fast e Thorough.

### Agentes de IA gerenciados vs auto-hospedados: qual a diferença?

Plataformas gerenciadas de agentes de IA cuidam de provisionamento, cofre de credenciais, controles de custo e observabilidade para você. Auto-hospedado significa que você implanta um framework (LangGraph, CrewAI, AutoGen) na sua própria infraestrutura e constrói essas camadas operacionais sozinho. Gerenciado é mais rápido para chegar à produção e exige menos investimento em DevOps. Auto-hospedado dá controle máximo de infraestrutura. O motor V1 está arquivado e seu código está disponível sob a licença PolyForm Perimeter License 1.0.1. A OpenLegion hospeda o App e a Platform atuais.

### Como o OpenLegion se compara a outras plataformas de agentes de IA?

O OpenLegion executa o código em um ambiente isolado temporário. Mantenha as credenciais fora do modelo, exija aprovação para determinadas ferramentas e defina um limite de gastos por cliente. [framework de agentes de IA](/learn/ai-agent-frameworks) · [comparação de frameworks](/learn/ai-agent-frameworks)

### Qual licença o OpenLegion usa?

O código do motor V1 arquivado está no [GitHub](https://github.com/openlegion-ai/openlegion) sob a licença PolyForm Perimeter License 1.0.1. A OpenLegion hospeda o App e a Platform atuais.

### Quão rápido posso implantar meu primeiro agente?

Um convite para o OpenLegion App abre um espaço de trabalho com um assistente. É necessário ter um plano ativo do App para enviar uma tarefa ao assistente. [OpenLegion App](/app)

---

## Links Internos Para Incluir

| Texto Âncora | Destino |
|---|---|
| Plataforma de agentes de IA | /learn/ai-agent-platform |
| Orquestração de agentes de IA | /learn/ai-agent-orchestration |
| Comparação de frameworks de agentes de IA | /learn/ai-agent-frameworks |
| Segurança de agentes de IA | /learn/ai-agent-security |
| Alternativa ao OpenClaw | /openclaw-alternative |
| OpenLegion vs OpenClaw | /comparison/openclaw |
| Documentação | /docs |
| GitHub | https://github.com/openlegion-ai/openlegion |
