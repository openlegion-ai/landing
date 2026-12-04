---
title: "AgentOps: funciones, precios y alternativas (2026)"
description: "Qué hace AgentOps, su SDK, precios y ritmo de versiones, su papel en la observabilidad de agentes de IA y sus alternativas. Revisado en diciembre de 2026."
slug: /comparison/agentops
primary_keyword: agentops
secondary_keywords:
  - alternativas a agentops
  - alternativa a agentops
  - precios de agentops
  - observabilidad de agentes de ia
  - agentops vs langfuse
  - competidores de agentops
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

# AgentOps: funciones, precios y alternativas a AgentOps

AgentOps es una herramienta de observabilidad para agentes de IA: un SDK de Python que registra lo que hacen tus agentes y un panel que reproduce cada ejecución con sus llamadas al LLM, sus llamadas a herramientas y su coste. Esta página explica cómo funciona, cuánto cuesta, con qué actividad se mantiene y qué alternativas a AgentOps conviene considerar para la observabilidad de agentes de IA. Cada dato sobre AgentOps y las demás herramientas se comprobó en sus propios sitios el 2026-12-04.

<!-- SCHEMA: DefinitionBlock -->

> **¿Qué es AgentOps?**
> AgentOps es una plataforma de observabilidad y depuración para agentes de IA de AgentOps-AI. Su SDK de código abierto (MIT, Python) instrumenta frameworks de agentes y clientes de LLM y envía trazas al panel de AgentOps, que muestra reproducciones de sesiones, grafos de ejecución, recuentos de tokens y coste. Su README dice que ayuda a los desarrolladores a "build, evaluate, and monitor AI agents" (crear, evaluar y monitorizar agentes de IA). El SDK está construido sobre OpenTelemetry.

## AgentOps de un vistazo

| | AgentOps (comprobado el 2026-12-04) |
|---|---|
| **Qué es** | SDK de observabilidad más un panel alojado para las ejecuciones de agentes |
| **Funciones principales** | Reproducción de sesiones y trazas ("time travel debugging", depuración con viaje en el tiempo), grafos de ejecución, seguimiento de tokens y costes, fine-tuning sobre completions guardadas |
| **SDK** | Paquete de Python `agentops`; un SDK de TypeScript (`agentops` en npm, v0.1.0) |
| **Instrumentación** | Basada en OpenTelemetry; decoradores como `@agent`, `@tool`, `@trace` |
| **Integraciones** | OpenAI, Anthropic, OpenAI Agents SDK, CrewAI, AutoGen/AG2, LangChain, LangGraph, LlamaIndex, Google ADK, Agno, Haystack, LiteLLM, Smolagents y otras |
| **Licencia** | SDK: MIT. El archivo `app/LICENSE` de la aplicación autoalojable es la Elastic License 2.0 (el README dice MIT) |
| **Última versión de Python** | 0.4.21, 2025-08-29 |
| **GitHub** | 5.985 estrellas, 665 forks |
| **Precio** | Basic gratis hasta 5.000 eventos; Pro desde 40 $ al mes; Enterprise a medida |

Fuentes: [GitHub de AgentOps](https://github.com/AgentOps-AI/agentops), [PyPI](https://pypi.org/project/agentops/), [documentación de AgentOps](https://docs.agentops.ai/), [agentops.ai](https://www.agentops.ai/).

## Cómo funciona AgentOps

Instalas el SDK y llamas a `agentops.init()` con una clave de API, ya sea pasándola directamente o leyéndola de la variable de entorno `AGENTOPS_API_KEY` ([quickstart](https://docs.agentops.ai/v2/quickstart)). A partir de ahí, los clientes de LLM y frameworks compatibles se instrumentan automáticamente, y sus llamadas aparecen como spans en una traza.

Para tu propio código, el SDK ofrece decoradores. `@agent`, `@task`, `@workflow`, `@tool` y `@trace` marcan funciones para que aparezcan en el árbol de la traza con sus entradas, salidas y tiempos. El decorador antiguo `@session` está obsoleto en favor de `@trace`. Si desactivas las sesiones automáticas (`auto_start_session=False`), no se registra nada hasta que inicias una traza tú mismo.

Como el SDK está construido sobre OpenTelemetry ([conceptos básicos](https://docs.agentops.ai/v2/concepts/core-concepts)), lo que registra son spans estándar. El panel los convierte en una vista de sesión: una línea de tiempo de cada llamada al LLM y a herramientas, los prompts y las completions, los recuentos de tokens, la latencia y el coste estimado, y un grafo de cómo se relacionan los pasos.

AgentOps observa; no ejecuta tus agentes. Tu framework sigue ejecutando el bucle, guarda las credenciales y decide qué puede hacer cada herramienta. Eso hace que sea fácil añadirlo a un sistema existente y significa que cubre el framework que ya uses.

## Precios de AgentOps

Según la sección de precios de [agentops.ai](https://www.agentops.ai/), consultada en diciembre de 2026 (la antigua URL `/pricing` ahora devuelve un 404):

- **Basic, 0 $ al mes:** hasta 5.000 eventos, el SDK, seguimiento de costes y analítica de reproducciones.
- **Pro, desde 40 $ al mes:** pago por uso, eventos y retención de logs ilimitados, exportación de sesiones y eventos, permisos basados en roles, soporte por Slack y correo electrónico.
- **Enterprise, a medida:** SLA, SSO, despliegue on-premise y autoalojamiento en AWS, GCP o Azure, retención personalizada y los programas de cumplimiento que enumera la página (SOC 2, HIPAA, NIST AI RMF).

La página no indica el periodo de retención del plan Basic. Fuera de Enterprise es posible autoalojarlo desde la carpeta `app/` del repositorio (API, panel, ClickHouse, Supabase y un colector de OpenTelemetry), bajo la Elastic License 2.0, que permite el autoalojamiento pero no ofrecer el software como servicio alojado a terceros.

## ¿Se sigue manteniendo AgentOps?

Compruébalo antes de adoptarlo. A 2026-12-04:

- La última versión del SDK de Python es la 0.4.21, publicada el 2025-08-29.
- Los tres últimos commits del repositorio tienen fecha 2025-10-23, 2026-03-19 y 2026-06-25.
- El SDK de TypeScript está en la v0.1.0 (junio de 2025).

El servicio alojado funciona, y el SDK sigue funcionando con las integraciones que enumera. Pero los frameworks de agentes cambian cada mes, y una biblioteca de instrumentación que lleva más de un año sin publicar una versión puede quedarse atrás frente a las nuevas versiones de los frameworks. Si eliges AgentOps, fija las versiones y prueba la integración de la que dependes. Si empiezas de cero, una herramienta con publicaciones activas, o OpenTelemetry a secas, reduce ese riesgo.

## Observabilidad de agentes de IA: qué buscar

La observabilidad de agentes de IA consiste en registrar lo suficiente de cada ejecución para responder después a tres preguntas: qué hizo el agente, por qué y cuánto costó. En un agente, la unidad es una trayectoria, no una petición: una ejecución puede hacer muchas llamadas al modelo, llamar a herramientas con efectos secundarios y entrar en bucle. Nuestra guía de [observabilidad de agentes de IA](/learn/ai-agent-observability) trata las señales en profundidad. Al comparar herramientas, revisa esto:

- **Forma de la traza.** Spans anidados para el agente, cada llamada al modelo y cada llamada a herramientas, con entradas y salidas, para poder reproducir una ejecución.
- **Coste y tokens** por llamada, por ejecución y por usuario o cliente.
- **Evaluación.** ¿Puedes puntuar ejecuciones, crear datasets a partir de trazas de producción y comparar versiones? AgentOps se centra en la reproducción y el coste; varias alternativas están construidas en torno a las evals.
- **OpenTelemetry.** Las convenciones semánticas GenAI de OpenTelemetry definen spans de agente como `invoke_agent` y `execute_tool`. Se trasladaron a su propio repositorio, cuya primera versión independiente, la v0.1.0, salió el 2026-11-21, y siguen en estado "Development" ([semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai)). Cuenta con que los nombres de los atributos cambien.
- **Tratamiento de datos.** Las trazas contienen prompts, documentos recuperados y salidas de herramientas, que a menudo incluyen datos personales. Revisa la retención, el enmascaramiento y dónde se almacenan los datos, o autoaloja.
- **Alojamiento y licencia.** Código abierto autoalojable, source-available o solo SaaS.

## Alternativas a AgentOps

Cada línea se comprobó en el sitio o el repositorio del proveedor el 2026-12-04. Los precios son puntos de entrada, no listas de precios completas.

- **Langfuse.** Observabilidad de código abierto para LLM y agentes con trazas, gestión de prompts y evals. MIT fuera de sus carpetas `ee/`, autoalojable con Docker, 38.183 estrellas en GitHub. Cloud Hobby es gratis con 50.000 unidades al mes; Core cuesta 29 $ al mes ([precios](https://langfuse.com/pricing)). Acepta trazas de OpenTelemetry. El sustituto de código abierto más cercano a AgentOps.
- **LangSmith.** La plataforma alojada de trazas, evaluación y despliegue de LangChain Inc., utilizable sin LangChain y con OpenTelemetry. Developer es gratis para un puesto con 5.000 trazas base al mes; Plus cuesta 39 $ por puesto al mes ([precios](https://www.langchain.com/pricing)). El autoalojamiento es una opción de Enterprise.
- **Arize Phoenix.** Trazas y evaluación de código abierto construidas sobre OpenTelemetry y OpenInference, gratis para autoalojar sin límites de funciones, bajo la Elastic License 2.0 (12.533 estrellas). Arize AX, el producto alojado, tiene un plan gratuito con 25.000 spans al mes y Pro a 50 $ al mes ([precios](https://arize.com/pricing/)).
- **Opik (Comet).** Trazas y evaluación de código abierto bajo Apache 2.0, gratis para autoalojar por completo (23.563 estrellas). Cloud Free incluye 25.000 spans al mes; Pro cuesta 19 $ al mes ([precios](https://www.comet.com/site/pricing/)).
- **Braintrust.** Una plataforma alojada de evaluación y observabilidad centrada en evals, datasets y experimentos con prompts. Starter es gratis con 1 GB de datos procesados; Pro cuesta 249 $ al mes ([precios](https://www.braintrust.dev/pricing)). Acepta OpenTelemetry. Elígela cuando la evaluación sea el trabajo principal.
- **Pydantic Logfire.** Una plataforma de observabilidad construida como envoltorio de OpenTelemetry, con un SDK MIT y un servidor de código cerrado (el autoalojamiento requiere una licencia enterprise). Personal es gratis con 10 millones de registros al mes; Team cuesta 49 $ al mes ([precios](https://pydantic.dev/pricing)). Buena opción si quieres las trazas de agentes junto a las trazas de tu aplicación.
- **Laminar.** Observabilidad de código abierto para agentes de IA bajo Apache 2.0, autoalojable (3.546 estrellas). Plan cloud gratuito con 1 GB de datos; Pro cuesta 30 $ al mes ([precios](https://www.lmnr.ai/pricing)).
- **Datadog LLM Observability.** Para equipos que ya usan Datadog. Un plan gratuito con hasta 40.000 spans de LLM al mes; Pro cuesta 160 $ al mes con 100.000 spans de LLM, con facturación anual, y solo se facturan los spans de LLM ([precios](https://www.datadoghq.com/pricing/?product=llm-observability)). Acepta trazas GenAI de OpenTelemetry.

Dos antiguas favoritas han cambiado de manos: el sitio de Helicone dice que "is now part of Experiential Labs" (ahora forma parte de Experiential Labs), y Traceloop, creadora de OpenLLMetry, dice que se incorpora a ServiceNow. Ambos proyectos siguen siendo de código abierto.

## La opinión de OpenLegion

Para la mayoría de los equipos que sustituyen AgentOps, la decisión es sencilla. Si quieres código abierto que puedas autoalojar, empieza por Langfuse, Phoenix u Opik. Si la evaluación es el trabajo principal, mira Braintrust o LangSmith. Si ya pagas Datadog o usas Logfire, mantén ahí las trazas de agentes. En todos los casos, instrumenta con OpenTelemetry siempre que puedas, para que cambiar de proveedor más adelante signifique cambiar un exporter, no tu código.

Una versión anterior de esta página sostenía que AgentOps era inseguro porque su clave de API está en el entorno del agente. Eso era injusto. Una clave de observabilidad es una clave de escritura para telemetría, y toda herramienta de este tipo necesita una. La decisión real trata de qué herramienta registra lo que necesitas, quién almacena tus trazas y con qué actividad se mantiene la herramienta.

## Dónde encaja OpenLegion

OpenLegion no es una herramienta de observabilidad y no puede trazar agentes que ejecutas en otro sitio. OpenLegion Platform es un runtime alojado para integrar agentes en tu propio producto, con un espacio de trabajo por cliente. Como es la Platform la que ejecuta el agente, registra lo que hizo cada ejecución sin instrumentación adicional:

- **Ejecuciones.** Qué inició cada ejecución (un mensaje, una programación, una llamada a la API, una aprobación), su estado y su coste. La consola de la Platform muestra cada ejecución paso a paso, con sus llamadas al modelo y sus acciones.
- **Acciones y recibos.** Cada efecto secundario que pide el agente se guarda antes de ejecutarse, con la herramienta, su entrada, la decisión de la política y, una vez hecho, un recibo ([How it works](https://platform.openlegion.ai/docs/how-it-works)).
- **Eventos.** `run.completed`, `run.failed`, `action.requires_approval` y otros, legibles con `GET /events` y entregados firmados a tus webhooks ([Events and recovery](https://docs.openlegion.ai/platform/events-and-recovery)).
- **Coste por cliente.** Las ejecuciones, los recibos y las filas de uso informan `cost_micro`, y cada espacio de trabajo tiene sus propios límites diarios y por periodo.

Lo que no ofrece: exportación a OpenTelemetry, un visor de trazas general para tus otros servicios ni una suite de evaluación. Si construyes sobre la Platform y quieres evals o trazas entre servicios, seguirías usando una de las herramientas anteriores para el resto de tu stack.

**Elige AgentOps o una de las alternativas anteriores** cuando ejecutas tus propios agentes sobre un framework y necesitas ver lo que pasa dentro. **Considera OpenLegion Platform** cuando añades un agente a un producto SaaS y prefieres no construir espacios de trabajo por cliente, presupuestos y aprobaciones, con el registro de ejecuciones incluido.

## CTA

**Ve una ejecución, sus acciones y sus recibos en un espacio de trabajo de prueba.**
[Lee el quickstart de la Platform](https://platform.openlegion.ai/docs/quickstart) | [Guía de observabilidad de agentes de IA](/learn/ai-agent-observability) | [Ver todas las comparativas](/comparison)

---

<!-- SCHEMA: FAQPage -->

## Preguntas frecuentes

### ¿Para qué se usa AgentOps?

AgentOps se usa para monitorizar y depurar agentes de IA. Su SDK de Python registra llamadas al LLM, llamadas a herramientas y costes de frameworks como CrewAI, el OpenAI Agents SDK, LangChain y AutoGen, y su panel reproduce cada sesión paso a paso. Los desarrolladores lo usan para averiguar por qué falló una ejecución, qué paso fue lento y cuánto costó una ejecución.

### ¿AgentOps es gratis?

Tiene un plan gratuito. Basic cuesta 0 $ al mes para hasta 5.000 eventos. Pro empieza en 40 $ al mes, con pago por uso, eventos y retención ilimitados. Enterprise es a medida y añade SSO, autoalojamiento y despliegue on-premise. El SDK tiene licencia MIT, y la aplicación se puede autoalojar bajo la Elastic License 2.0 (comprobado en diciembre de 2026).

### ¿AgentOps es de código abierto?

En parte. El SDK de Python tiene licencia MIT. El repositorio también contiene el panel y el backend de la API en su carpeta `app/`, cuyo archivo de licencia es la Elastic License 2.0, una licencia source-available que permite el autoalojamiento pero no revenderlo como servicio alojado. El README describe la aplicación como MIT, así que revisa el archivo de licencia de la versión que despliegues.

### ¿AgentOps usa OpenTelemetry?

Sí. La documentación de AgentOps dice que el SDK está construido sobre OpenTelemetry, y depende del SDK de OpenTelemetry y del exportador OTLP. Sus trazas son spans estándar. Las convenciones semánticas GenAI de OpenTelemetry para spans de agente, como `invoke_agent` y `execute_tool`, siguen en estado Development, así que los nombres de atributos entre herramientas pueden cambiar.

### ¿Cuáles son las mejores alternativas a AgentOps?

Para código abierto y autoalojamiento: Langfuse, Arize Phoenix, Opik y Laminar. Para trabajo centrado en la evaluación: Braintrust y LangSmith. Para equipos que ya usan una plataforma: Datadog LLM Observability o Pydantic Logfire. Elige según si necesitas autoalojamiento, el peso que tiene la evaluación y qué frameworks usas.

### ¿Qué es la observabilidad de agentes de IA?

La observabilidad de agentes de IA consiste en registrar cada ejecución de un agente con suficiente detalle para reproducirla: cada llamada al modelo, llamada a herramientas, entrada, salida, decisión, recuento de tokens y coste, enlazados como una sola trayectoria. Se diferencia de la monitorización de LLM en que el camino de un agente se elige en tiempo de ejecución y puede incluir muchos pasos y efectos secundarios. Nuestra [guía de observabilidad de agentes de IA](/learn/ai-agent-observability) explica qué conviene seguir.

### ¿Puedo usar AgentOps con OpenLegion?

No para agentes que se ejecutan en OpenLegion Platform: AgentOps instrumenta código Python en tu proceso, y los agentes de la Platform se ejecutan en los servidores de OpenLegion. La Platform registra por sí misma ejecuciones, acciones, recibos, eventos y costes. Puedes seguir usando AgentOps o una alternativa para los agentes y las llamadas al LLM que ejecutas en tus propios servicios.

## Related Pages

- [Observabilidad de agentes de IA: qué seguir en producción](/learn/ai-agent-observability)
- [Observabilidad de LLM](/learn/llm-observability)
- [Monitorización de agentes de IA](/learn/ai-agent-monitoring)
- [Depuración de agentes de IA](/learn/ai-agent-debugging)
- [Alternativas a LangChain: frameworks y plataformas](/comparison/langchain-vs-openlegion)
- [Registro de auditoría de agentes de IA](/learn/ai-agent-audit-log)
