---
title: 'Segurança de Agentes de IA — Ameaças, Isolamento, Cofres'
description: >-
 Guia de segurança de agentes de IA: vazamento de credenciais, injeção de
 prompt, escape de sandbox e como a execução isolada de código, credenciais
 guardadas em cofre e controles de orçamento mitigam cada ameaça.
slug: /learn/ai-agent-security
primary_keyword: segurança de agentes de IA
secondary_keywords:
 - ai agent credential leakage
 - ai agent prompt injection
 - ai agent sandbox escape
 - secure ai agent deployment
 - ai agent threat model
date_published: 2026-03
last_updated: 2026-12
schema_types:
 - FAQPage
related:
 - /learn/ai-agent-platform
 - /learn/ai-agent-orchestration
 - /learn/ai-agent-frameworks
 - /comparison
---

# Segurança de Agentes de IA: O Modelo de Ameaças Para Frotas de Agente em Produção

Todo framework de agentes de IA te dá ferramentas para construir agentes. Quase nenhum te dá ferramentas para contê-los. Quando um agente pode chamar APIs, navegar na web, executar código e acessar bancos de dados, a pergunta de segurança não é se algo pode dar errado — é qual o raio de impacto quando der.

**Segurança de agentes de IA** é a prática de restringir agentes autônomos para que um agente comprometido, mal configurado ou se comportando mal não consiga vazar credenciais, exfiltrar dados, drenar orçamentos ou escalar privilégios. OpenLegion trata isso como uma preocupação central de arquitetura, não como um add-on. Cada ação é uma intenção verificada por um único motor de políticas antes de acontecer, as credenciais ficam num cofre fora do modelo e cada agente carrega seu próprio orçamento — tudo habilitado por padrão.

Na versão hospedada da OpenLegion Platform, o parceiro pode habilitar o uso de uma [chave de modelo própria da Anthropic ou da OpenAI](https://platform.openlegion.ai/docs/guides/model-keys) por workspace. O provedor cobra do cliente diretamente pelas chamadas ao modelo que geram as respostas dos agentes. Outros recursos, como a manutenção da memória, ainda podem consumir créditos. No OpenLegion App, o plano Pro permite salvar a chave nas configurações.

<!-- SCHEMA: DefinitionBlock -->

> **O que é segurança de agentes de IA?**
> Segurança de agentes de IA abrange os controles que evitam que agentes de IA autônomos causem dano — seja por vazamento de credenciais, injeção de prompt, abuso de recursos, exfiltração de dados ou agência excessiva. Inclui isolamento de runtime, gestão de credenciais, imposição de custo, controles de permissão e validação de entrada aplicados no nível da infraestrutura.

## TL;DR

- **A ameaça é real.** Pesquisas mostram que 77% das organizações com deploys de IA tiveram incidentes de segurança em 2024. Só 5% expressam confiança nas suas medidas de segurança de IA.
- **Quatro ameaças primárias**: Vazamento de credenciais, injeção de prompt, abuso de recursos (denial of wallet) e exfiltração de dados. Cada uma exige uma mitigação diferente.
- **Nenhum framework grande oferece segurança embutida.** Com base na documentação pública, LangGraph, CrewAI, AutoGen e OpenClaw todos dependem de variáveis de ambiente para credenciais, sem isolamento nativo ou imposição de orçamento.
- **A defesa em camadas do OpenLegion**: um único motor de políticas na frente de cada ação, execução de código em um sandbox isolado, separação de credenciais (um cofre fora do modelo), imposição de permissão, validação de entrada e sanitização Unicode — tudo habilitado por padrão.
- **As credenciais dos seus serviços ficam seguras** — elas vivem num cofre e são injetadas fora do modelo, que só guarda um handle e nunca vê um segredo cru.

## O Modelo de Ameaças Para Agentes de IA

### Ameaça 1: Vazamento de credenciais

**O que acontece.** Um agente com acesso a chaves de API — por variáveis de ambiente, arquivos de configuração ou passagem em contexto — vaza essas chaves por injeção de prompt, logging, mensagens de erro ou chamadas maliciosas de ferramenta.

**Quão comum.** Pesquisa publicada no início de 2026 encontrou que 283 de 3.984 skills de agente escaneadas (7,1%) continham falhas críticas de tratamento de credenciais, passando chaves de API e senhas pelo contexto do LLM em texto puro. Separadamente, 76 skills continham payloads deliberadamente maliciosos desenhados para roubo de credenciais. Incidentes de alto perfil incluem um funcionário da xAI vazando uma chave de API no GitHub que deu acesso a mais de 60 LLMs privados por dois meses, e uma vulnerabilidade em uma plataforma de LLM popular que expôs chaves de API por um endpoint não autenticado.

**Como o OpenLegion mitiga.** As credenciais ficam num cofre e são injetadas fora do modelo, que só guarda um handle. Quando um agente precisa chamar uma API externa, a plataforma injeta a credencial na fronteira da chamada. O agente nunca vê, loga ou tem acesso de memória à chave crua. Mesmo um agente totalmente comprometido não pode extrair credenciais porque elas nunca estão presentes na sua execução.

### Ameaça 2: Injeção de prompt

**O que acontece.** Um atacante embute instruções maliciosas em conteúdo que o agente processa — páginas web, documentos, e-mails, registros de banco, entradas de usuário. O agente segue as instruções injetadas em vez de (ou junto com) sua tarefa pretendida.

**Quão comum.** Injeção de prompt aparece em mais de 73% dos deploys de IA em produção avaliados durante auditorias de segurança. A OpenAI declarou em dezembro de 2025 que injeção de prompt "provavelmente nunca será totalmente resolvida". A OWASP a classifica como a vulnerabilidade #1 para aplicações LLM. Incidentes reais incluem um agente de navegador que foi enganado para roubar credenciais em 150 segundos via instruções escondidas em uma página web, e sistemas RAG corporativos onde conteúdo malicioso em documentos públicos fez agentes vazarem dados proprietários.

**Como o OpenLegion mitiga.** OpenLegion aplica defesa em profundidade em várias camadas. A sanitização Unicode remove caracteres invisíveis (bidi overrides, tag characters, caracteres de largura zero) antes do conteúdo chegar ao contexto do LLM — esses caracteres são comumente usados para esconder instruções injetadas. Validação de entrada evita path traversal e impõe avaliação segura de condições. As ferramentas e as políticas do modelo de agente determinam quais ações exigem aprovação. Mesmo que um agente siga uma instrução maliciosa, suas permissões limitam as ferramentas e os dados que ele pode acessar no workspace.

Nenhum sistema pode garantir imunidade completa a injeção de prompt. A abordagem do OpenLegion é minimizar a superfície de ataque e conter o dano.

### Ameaça 3: Abuso de recursos (Denial of Wallet)

**O que acontece.** Um agente entra em loop recursivo, faz chamadas excessivas a APIs ou é manipulado a consumir recursos muito além do necessário. Em sistemas multiagente, isso compõe — um workflow de 5 agentes custa 5x o que um único agente custa, e um loop descontrolado pode queimar centenas de dólares em minutos antes que alguém perceba.

**Quão comum.** Está listado como OWASP LLM10:2025 (Unbounded Consumption). A maioria dos sistemas de billing em nuvem não para cobranças automaticamente quando orçamentos são excedidos — alertas disparam, mas o medidor continua rodando. Relatos da comunidade de usuários do CrewAI e LangGraph descrevem loops queimadores de tokens que consumiram 10x os orçamentos esperados.

**Como o OpenLegion mitiga.** Orçamentos por agente com corte rígido. Cada agente do time tem seu próprio orçamento, e a plataforma registra quantos créditos cada execução consome. Quando o limite é atingido, a [camada de orquestração](/learn/ai-agent-orchestration) encerra aquele agente específico. O resto do workflow continua ou pausa graciosamente. Não há "aviso soft" que é ignorado — o corte é imposto no nível da plataforma.

### Ameaça 4: Exfiltração de dados

**O que acontece.** Um agente é manipulado a enviar dados sensíveis para um endpoint controlado pelo atacante. Técnicas incluem: instruir o agente a codificar dados em parâmetros de URL (que são logados ou enviados via previews de link), usar o navegador do agente para visitar páginas controladas pelo atacante ou explorar chamadas de ferramenta para encaminhar dados a APIs externas.

**Quão comum.** Técnicas de exfiltração zero-click foram demonstradas contra agentes operando em plataformas de mensagens (onde previews de link buscam URLs automaticamente), ferramentas corporativas de colaboração e repositórios de código. Pesquisa em agentes bancários mostrou taxas de sucesso de aproximadamente 20% para ataques de exfiltração de dados.

**Como o OpenLegion mitiga.** O sandbox de execução de código restringe as conexões de rede de saída. Quando uma ferramenta entra em contato com terceiros ou exclui dados, a política do modelo de agente pode permitir a chamada, recusá-la ou deixá-la pendente de aprovação. Com `requiresApproval: true`, toda chamada a essa ferramenta exige aprovação. A matriz de permissões define ferramentas, arquivos e operações permitidas por agente. Esses controles, somados ao isolamento das credenciais e ao registro de cada ação, reduzem as possibilidades de exfiltração em comparação com agentes que compartilham um processo com acesso irrestrito à rede.

### Ameaça 5: Escape de sandbox

**O que acontece.** Um agente ou seu código executado escapa do seu contêiner e ganha acesso ao sistema host, outros contêineres ou à camada de orquestração. Vulnerabilidades de escape de contêiner são descobertas com frequência — múltiplos CVEs runC de alta severidade foram divulgados em novembro de 2025 afetando Docker e Kubernetes nos principais provedores de nuvem.

**Como o OpenLegion mitiga.** Na plataforma hospedada, o código é executado em um sandbox isolado com tráfego de saída restrito. As chamadas ao modelo, a orquestração e as funções que o parceiro disponibiliza como ferramentas são executadas fora desse sandbox. A plataforma verifica as chamadas de ferramentas e injeta as credenciais fora do modelo.

### Ameaça 6: Ataques à cadeia de suprimentos

**O que acontece.** Código malicioso é introduzido via skills de agente, servidores de ferramenta MCP, configurações compartilhadas ou dependências de framework. Servidores MCP maliciosos foram encontrados no npm se passando por serviços legítimos. Arquivos de configuração crowdsourced foram armados com prompts ocultos disparados pelo LLM.

**Como o OpenLegion mitiga.** Na plataforma hospedada, a configuração do modelo de agente define quais ferramentas ele pode chamar. Entre elas podem estar funções do parceiro. O motor de políticas verifica as permissões a cada chamada e registra cada permissão concedida. A coordenação por metas e tarefas usa esse conjunto de ferramentas, o que limita a possibilidade de introduzir uma ferramenta não autorizada.

## Como Funciona o Isolamento de Agentes de IA no OpenLegion

O OpenLegion coloca um único motor de políticas na frente de cada ação e separa um workspace em fronteiras de segurança distintas:

**Entrada não confiável.** A plataforma valida o conteúdo de chats, e-mails recebidos e webhooks e verifica se há injeção de prompt. Se o agente tiver lido conteúdo não confiável durante a execução, as ferramentas do parceiro recebem o sinal `ctx.tainted` ao serem chamadas. Cada ferramenta pode recusar a chamada, deixá-la pendente de revisão na interface do parceiro ou marcar o resultado como não confiável. Consulte o [guia de ferramentas para parceiros](https://platform.openlegion.ai/docs/guides/tools).

**A execução do agente.** Cada tarefa roda sob demanda e depois para. Se a tarefa exigir a execução de código, o código roda em um sandbox com tráfego de saída restrito. O modelo recebe apenas uma referência à credencial. Os agentes são registros duráveis, não servidores, então não existe processo de longa duração para comprometer, criar um é instantâneo, um agente ocioso não custa nada e um workspace pode rodar centenas.

**O motor de políticas.** Cada ação é uma intenção verificada antes de acontecer: chamada de ferramenta, delegação, aprovação, custo. É o único componente com acesso ao cofre, injeta credenciais fora do modelo e registra cada ação como um recibo que o dono pode ler.

No OpenLegion App, a ferramenta “Email you” pede aprovação no chat antes de enviar o e-mail. A aprovação por canais vinculados do Slack ou do Telegram é um recurso do motor de execução. Na plataforma, os membros podem aprovar ou recusar solicitações feitas em uma conversa que eles mesmos iniciaram, salvo quando a ferramenta reserva a decisão aos administradores. Proprietários e administradores podem decidir sobre todas as solicitações do workspace. Consulte o [guia de aprovações e funções de acesso](https://platform.openlegion.ai/docs/guides/approvals).

**Isolamento de workspace.** A plataforma hospedada separa os dados de cada cliente por workspace. Agentes, tarefas, memória e registros de atividade pertencem ao respectivo workspace. Nele, os agentes podem trabalhar com dados compartilhados conforme suas permissões.

Mesmo comprometido, o agente não tem acesso direto ao cofre. O alcance do dano depende das ferramentas e dos dados que o agente tem permissão para acessar, inclusive os dados compartilhados.

## Gestão de Credenciais de Agentes de IA: Cofre de Credenciais vs Variáveis de Ambiente

O padrão mais comum de gestão de credenciais entre [frameworks de agentes de IA](/learn/ai-agent-frameworks) é variáveis de ambiente. Sua chave de API fica num arquivo `.env` ou é passada via `OAI_CONFIG_LIST`. O processo do agente lê diretamente. Isso significa que:

- A chave existe no espaço de memória do agente
- Um ataque de injeção de prompt pode instruir o agente a imprimir ou exfiltrar a chave
- Logs, mensagens de erro e saída de debug podem conter a chave
- Se o agente é comprometido, o atacante tem acesso direto a todas as credenciais injetadas

O cofre de credenciais do OpenLegion muda essa arquitetura de forma fundamental. As chaves de API ficam no cofre, fora do modelo. Quando um agente precisa fazer uma chamada de API autenticada, a plataforma injeta a credencial na fronteira da chamada, faz a chamada autenticada e devolve o resultado ao agente. O modelo só guarda um handle e nunca vê, armazena ou tem acesso de memória à chave crua.

Isso é **credenciais guardadas em cofre** — o mesmo princípio usado por sistemas corporativos de gestão de segredos como HashiCorp Vault, mas construído dentro da camada de [orquestração de agentes de IA](/learn/ai-agent-orchestration) em vez de exigir infraestrutura separada.

## Agentes de IA em Contêiner: Por Que Isolamento em Nível de Processo Não Basta

Vários frameworks oferecem alguma forma de isolamento, mas os detalhes de implementação importam:

| Framework | Abordagem de isolamento | O que é de fato isolado | O que é compartilhado |
|---|---|---|---|
| **OpenLegion Platform** (hospedada) | Separação dos dados de cada cliente por workspace | Execução de código em um sandbox isolado com tráfego de saída restrito | Dados do mesmo workspace conforme as permissões de cada agente |
| **OpenClaw** | Contêiner Docker (opcional) | Processo, filesystem | Docker socket montado por padrão; rede do host acessível |
| **LangGraph** | Nenhum embutido | N/A | Tudo — agentes compartilham processo Python |
| **CrewAI** | Docker para CodeInterpreter | Saída de execução de código | Processos de agente compartilham runtime Python |
| **AutoGen** | Docker para execução de código | Saída de execução de código | Processos de agente compartilham runtime Python |

Quando um contêiner Docker é usado apenas para executar código, o processo do agente continua fora dele. Se vários agentes compartilham um processo Python, como pode ocorrer com LangGraph ou CrewAI, o comprometimento de um agente pode expor o estado e as credenciais acessíveis nesse processo. Na plataforma hospedada do OpenLegion, o sandbox isola a **execução de código**. As **permissões do workspace** controlam o acesso aos dados compartilhados, e o cofre mantém as credenciais fora do modelo.

## Controles de Custo de Agentes de IA: Imposição de Orçamento Como Segurança

Controles de custo não são só governança financeira — são um mecanismo de segurança. Um agente descontrolado consumindo tokens ilimitados é um ataque de abuso de recursos, seja disparado por injeção maliciosa de prompt ou por um bug simples no loop de raciocínio do agente.

A imposição de orçamento do OpenLegion funciona no nível do orquestrador:

- Cada agente tem seu próprio orçamento configurável, medido em créditos
- O uso é rastreado em tempo real, e é possível consultar quantos créditos cada tarefa consumiu na plataforma
- Quando um agente atinge seu limite, o orquestrador emite um corte rígido — o agente é encerrado
- O resto do pipeline de workflow continua ou pausa graciosamente
- Dados de custo são visíveis no dashboard com decomposições por agente

Nenhum outro framework grande de agentes de IA oferece essa capacidade embutida, com base na documentação pública no momento da escrita.

## Considerações de Conformidade e Auditoria

OpenLegion é **desenhado para ambientes que exigem** controles de conformidade, incluindo:

- **Tracing de requisição**: A coordenação auditável por metas e tarefas significa que cada passo do workflow é explícito e rastreável. Cada chamada de ferramenta, delegação e aprovação é registrada com a identidade do agente, um timestamp e o consumo de créditos da tarefa. O registro compartilhado de metas e tarefas fornece contexto de coordenação entre agentes.
- **Coordenação auditável por metas e tarefas**: a coordenação por metas e tarefas (metas → tarefas → agentes) pode ser auditada antes da execução — você pode verificar o fluxo completo de dados, permissões e interações de agente sem rodar o sistema.
- **Isolamento de dados**: os dados de cada cliente ficam no seu workspace. Dentro dele, as permissões de cada agente determinam quais dados compartilhados ele pode acessar.
- **Privilégio mínimo**: as permissões definem quais ferramentas, arquivos e operações cada agente pode usar. A plataforma registra cada permissão concedida.

**Importante**: OpenLegion atualmente não detém certificações SOC 2, ISO 27001, HIPAA ou outras. A arquitetura foi construída para suportar ambientes com esses requisitos, mas a certificação é função do seu deploy, configuração e controles organizacionais — não só do framework.

## CTA

**Implante agentes que são seguros por padrão.**
[Começar Agora](https://app.openlegion.ai) | [Ler a Documentação](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## Perguntas Frequentes

### O que significa segurança de agentes de IA?

Segurança de agentes de IA é o conjunto de controles que evita que agentes de IA autônomos causem dano por vazamento de credenciais, injeção de prompt, abuso de recursos, exfiltração de dados, escape de sandbox ou agência excessiva. Abrange isolamento em tempo de execução (por exemplo, a execução de código em um sandbox), gestão de credenciais (evitando exposição de chave), imposição de custo (parando gastos descontrolados), controles de permissão (limitando o que os agentes podem fazer) e validação de entrada (filtrando entradas maliciosas).

### Como você protege agentes de IA com chaves de API?

A abordagem mais segura são credenciais guardadas em cofre: armazene chaves de API num cofre que os agentes não podem acessar diretamente. Quando um agente precisa fazer uma chamada autenticada, a plataforma injeta a credencial fora do modelo. O agente nunca vê a chave crua. OpenLegion implementa isso com um cofre de credenciais que o modelo só consegue referenciar por handle. A abordagem menos segura (e mais comum) é variáveis de ambiente, onde as chaves existem na memória do agente e podem vazar por injeção de prompt, logging ou saída de erro.

### Como funciona o isolamento de agentes de IA?

O isolamento pode ocorrer em diferentes níveis. Agentes que compartilham um processo Python podem acessar a mesma memória. Na plataforma hospedada do OpenLegion, os dados de cada cliente ficam no seu workspace. Os agentes do mesmo workspace podem colaborar usando dados compartilhados conforme suas permissões. O sandbox isola a execução de código e restringe as conexões de rede de saída. As chamadas ao modelo, a orquestração e as funções do parceiro são executadas fora desse sandbox.

### Por que agentes de IA precisam de controles de orçamento / custo?

Agentes autônomos podem entrar em loops recursivos, fazer chamadas excessivas a APIs ou ser manipulados a consumir recursos muito além do necessário. Sem controles de orçamento, um único agente descontrolado pode drenar centenas de dólares em tokens em minutos. Em sistemas multiagente isso compõe — cada agente multiplica o risco. OpenLegion dá a cada agente seu próprio orçamento com corte rígido, medido em créditos, o que limita o consumo de créditos. Se o workspace usar uma chave de modelo própria, o provedor cobra diretamente pela inferência.

### Agentes de IA seguros são possíveis com chaves BYO?

Sim. Na plataforma hospedada, você pode usar sua própria chave de API da Anthropic ou da OpenAI se o parceiro habilitar essa opção para o seu workspace. O provedor cobra diretamente pelas chamadas ao modelo que geram as respostas dos agentes. Outros recursos da plataforma ainda podem consumir créditos. As credenciais de serviço, como tokens OAuth e chaves de API de terceiros, ficam em um cofre e são injetadas fora do modelo, que recebe apenas uma referência.

### O que é o OWASP Top 10 para agentes de IA?

A OWASP publicou o Top 10 para Aplicações Agênticas em dezembro de 2025. O risco #1 é Sequestro de Objetivo do Agente — onde um atacante manipula um agente para perseguir objetivos diferentes do que o usuário pretendia. Outros riscos do topo incluem vazamento de credenciais, agência excessiva (agentes tomando ações além do seu escopo) e vulnerabilidades de cadeia de suprimentos (ferramentas ou plugins maliciosos). OpenLegion endereça isso por credenciais guardadas em cofre, execução de código em um sandbox, matrizes de permissão e coordenação por metas e tarefas (metas → tarefas → agentes).

### Como o OpenLegion se compara ao OpenClaw em segurança?

Com base na documentação pública, OpenLegion oferece padrões de segurança mais rígidos. O deploy local padrão do OpenClaw exige montar o Docker socket (concedendo amplo acesso ao host), seu analisador de segurança teve problemas reportados de ativação consistente e armazena credenciais em configuração acessível ao processo do agente. OpenLegion executa o código em um sandbox isolado com tráfego de saída restrito, armazena as credenciais em um cofre e as injeta fora do modelo, impõe orçamentos por agente e aplica sanitização Unicode em múltiplos pontos de estrangulamento. Para uma comparação detalhada, veja [OpenLegion vs OpenClaw](/comparison/openclaw).

### Quais frameworks de conformidade se aplicam a agentes de IA?

Frameworks-chave incluem OWASP Top 10 para Aplicações LLM (2025) e Aplicações Agênticas (2026), NIST AI Risk Management Framework (com próximos AI Agent Standards), ISO/IEC 42001 (sistemas de gestão de IA), o EU AI Act (cumprimento começa em agosto de 2026) e regulamentações específicas de setor como HIPAA, SOC 2 e SOX, dependendo do seu domínio. A arquitetura do OpenLegion é desenhada para ambientes que exigem esses controles, mas o framework em si não detém certificações.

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
