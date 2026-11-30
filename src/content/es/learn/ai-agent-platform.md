---
title: "Plataforma de Agentes de IA — Despliegue Agentes Seguros"
description: >-
  OpenLegion ejecuta el código en un entorno aislado temporal. Mantén las credenciales fuera del modelo, exige aprobación para determinadas herramientas y fija un límite de gasto por cliente.
slug: /learn/ai-agent-platform
primary_keyword: plataforma de agentes de ia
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

# La Plataforma de Agentes de IA Construida para Producción

La mayoría de equipos empiezan con un framework. Ensamblan nodos de LangGraph o crews de CrewAI, ponen una demo a funcionar y luego chocan con un muro: ¿quién gestiona los contenedores? ¿Dónde van las claves API? ¿Qué impide que un agente descontrolado queme 500$ en tokens de la noche a la mañana?

Tus clientes siguen en tu app. Tu agente llama a tus funciones. OpenLegion ejecuta el agente, aísla el espacio de trabajo de cada cliente y devuelve un recibo cuando termina la tarea. OpenLegion ejecuta el código en un entorno aislado temporal.

<!-- SCHEMA: DefinitionBlock -->

> **¿Qué es una plataforma de agentes de IA?**
> Una plataforma de agentes de IA es infraestructura gestionada para desplegar, orquestar y gobernar agentes de IA autónomos en producción. A diferencia de los frameworks crudos, una plataforma maneja aislamiento, gestión de credenciales, controles de coste y observabilidad de modo que los equipos despliegan agentes sin construir DevOps desde cero.

## TL;DR

- **Plataforma, no framework** — OpenLegion gestiona ejecuciones, credenciales, presupuestos y aprobaciones. Usted gestiona la lógica del agente.
- **Credenciales guardadas en bóveda** — Las credenciales se inyectan fuera del modelo, que solo llega a retener un identificador. Los agentes nunca ven las claves en bruto.
- **Ejecución de código** OpenLegion ejecuta el código en un entorno aislado temporal. Las búsquedas web y la recuperación de páginas se ejecutan en los servidores de OpenLegion fuera de ese entorno.
- **Un límite por cliente que refleja tus planes** Dale a cada espacio de trabajo un límite mensual y uno diario, estrictos o flexibles, que se renuevan el día en que se renueva el plan de tu cliente. Los espacios nuevos toman el límite predeterminado de tu plantilla.
- **Presets de modelo** La aplicación ofrece los modos Fast y Thorough.
- Puede añadir un agente especializado y definir su función cuando el trabajo lo requiera.
- **Conjunto de herramientas integrado** La plantilla del espacio de trabajo determina qué herramientas puede usar el agente.
- **Memoria persistente del agente** — Los agentes recuerdan entre sesiones con búsqueda vectorial, archivos de workspace y aprendizajes de errores. Contexto gestionado automáticamente.

## Gestionado vs Autoalojado: Cuándo Tiene Sentido Cada Uno

La distinción entre frameworks de agentes de IA y plataformas de agentes de IA importa más en el momento del despliegue. Un framework le da los bloques de construcción — definiciones de agentes, integraciones de herramientas, patrones de conversación. Una plataforma le da la capa de producción: dónde corren los agentes, cómo acceden a credenciales, qué les impide salirse de los rieles.

**Frameworks autoalojados** (LangGraph, CrewAI, AutoGen) le dan el máximo control. Usted posee la infraestructura. Configura los contenedores. Construye el pipeline de credenciales. Esto funciona cuando su equipo tiene capacidad dedicada de DevOps e infraestructura existente con la que los agentes necesitan integrarse profundamente.

**Las plataformas gestionadas de agentes de IA** manejan la capa operativa para que su equipo se centre en la lógica del agente. El motor V1 está archivado y su código está disponible bajo la licencia PolyForm Perimeter License 1.0.1. OpenLegion aloja la App y la Platform actuales.

La cuestión no es cuál es "mejor". Es si su equipo debería gastar horas de ingeniería en infraestructura de seguridad de agentes o en los agentes mismos.

### Cuándo tiene sentido autoalojarse

- Tiene requisitos estrictos de residencia de datos que excluyen cualquier servicio gestionado
- Sus agentes necesitan integración profunda con infraestructura on-prem existente
- Su equipo ya opera clústeres de Kubernetes y tiene prácticas maduras de DevOps
- Necesita personalizar el entorno de runtime a un nivel que las plataformas gestionadas no exponen

### Cuándo tiene sentido una plataforma gestionada de agentes de IA

- Necesita agentes en producción en días, no en meses
- Su equipo tiene de 1 a 5 ingenieros y no puede dedicar headcount a infraestructura
- Necesita garantías de [seguridad de agentes de IA](/learn/ai-agent-security) sin construirlas usted mismo
- Quiere controles de coste y trazas de petición sin instrumentar todo manualmente

## El Sistema de Presets de Modelo — Por Qué Importa

La mayoría de las plataformas de IA gestionadas hacen de la elección de modelo su problema: elija un proveedor, conecte una clave, rótela, reajuste cuando cambie. Esto crea dos problemas: opacidad de coste y lock-in con proveedor.

La aplicación ofrece los modos Fast y Thorough.

Esto importa por tres razones:

**Transparencia de coste.** Cada espacio de trabajo informa de los créditos usados, reservados y restantes directamente desde el libro mayor, así que los “créditos restantes” de tu interfaz siempre son correctos.

**Flexibilidad de modelo.** Con el plan Pro de la aplicación puede utilizar su propia clave de modelo de Anthropic u OpenAI.

**Sin lock-in.** Si deja OpenLegion, puede exportar el espacio de trabajo — agentes, tareas, recibos y entregables — y borrar lo que quede. No hay una capa de modelo propietaria de la que migrar.

## Para Quién Es

### Desarrolladores en solitario construyendo productos con agentes

Vincula el inicio de sesión de tu app con un espacio de trabajo aislado para cada cliente. Expón una función como herramienta. La solicitud firmada indica a tu código a qué cliente corresponde la llamada.

### Equipos de startup enviando rápido

OpenLegion comunica las tarifas de la Platform a los socios interesados. [Guía de inicio rápido de la Platform](https://platform.openlegion.ai/docs/quickstart).

### Equipos de seguridad empresariales

Los datos de cada espacio de trabajo están aislados en la propia base de datos, y se ejecutan pruebas entre inquilinos contra ella. Antes de ejecutar una acción, la plataforma registra los parámetros y los comprueba según la política de la plantilla. Las acciones completadas tienen un comprobante. [seguridad de agentes de IA](/learn/ai-agent-security)

## Preparación para Producción: Qué Maneja OpenLegion vs DIY

| Capacidad | DIY (Solo Framework) | OpenLegion |
|---|---|---|
| **Runtime de agente** | Usted configura Docker, gestiona imágenes, maneja la red | OpenLegion ejecuta el código en un entorno aislado temporal. |
| **Gestión de credenciales** | Variables de entorno o integración de bóveda personalizada | Credenciales en bóveda inyectadas fuera del modelo — los agentes nunca ven las claves en bruto |
| **Controles de coste** | Seguimiento manual, sin límites estrictos | Un límite por cliente que refleja tus planes |
| **Orquestación** | Codifique su propia lógica de enrutamiento o use enrutamiento basado en LLM | Antes de ejecutar una acción, la plataforma registra los parámetros y los comprueba según la política de la plantilla. Las acciones completadas tienen un comprobante. |
| **Observabilidad** | Integrar LangSmith, Datadog o logging personalizado | Panel integrado con streaming en vivo, gráficos de coste, trazas de petición |
| **Despliegue multi-canal** | Construir integraciones por canal | Chat web en la App |
| **Automatización de navegador** | Configurar Playwright/Puppeteer, gestionar instancias Chrome | Las herramientas de navegador interactivo requieren un despliegue compatible y permiso para el sitio. |
| **Extensibilidad de herramientas** | Construir integraciones personalizadas o usar herramientas LangChain | La plantilla del espacio de trabajo determina qué herramientas puede usar el agente. |
| **Memoria del agente** | Construir RAG o gestión de estado personalizada | Memoria vectorial persistente por agente con gestión automática de contexto |
| **Failover de modelos** | Lógica de reintento personalizada por proveedor | La aplicación ofrece los modos Fast y Thorough. |

El resumen: si está evaluando [frameworks de agentes de IA](/learn/ai-agent-frameworks) y se encuentra construyendo más infraestructura que lógica de agente, está resolviendo un problema de plataforma con herramientas de framework. OpenLegion maneja la capa de plataforma para que pueda centrarse en lo que sus agentes hacen realmente.

## Extensibilidad de Herramientas Integrada

La plantilla del espacio de trabajo determina qué herramientas puede usar el agente. Expón una función como herramienta. La solicitud firmada indica a tu código a qué cliente corresponde la llamada.

Antes de ejecutar una acción, la plataforma registra los parámetros y los comprueba según la política de la plantilla. Las acciones completadas tienen un comprobante.

## Memoria Persistente del Agente

Los agentes en OpenLegion mantienen memoria entre sesiones usando búsqueda vectorial, archivos de workspace y aprendizajes de errores. Cuando un agente encuentra un problema y lo resuelve, la solución se almacena y se recupera en sesiones futuras — reduciendo fallos repetidos y mejorando la calidad de ejecución a lo largo del tiempo.

La memoria está limitada por agente y aislada de cualquier otro agente y de cualquier otro espacio de trabajo. La gestión automática de contexto mantiene el uso de tokens eficiente exponiendo solo memorias relevantes para la tarea actual, en lugar de cargar historiales completos de conversación.

## Arquitectura: Un Único Motor de Políticas Delante de Cada Acción

OpenLegion separa cada espacio de trabajo en cuatro límites de confianza más un nivel de decisión del propietario:

**Entrada externa no confiable.** Cuando una ejecución lee contenido no fiable, la Platform marca las siguientes llamadas a herramientas con ctx.tainted. Tu herramienta puede usar esa señal para limitar sus acciones.

**La ejecución del agente (no confiable).** OpenLegion ejecuta el código en un entorno aislado temporal. Las búsquedas web y la recuperación de páginas se ejecutan en los servidores de OpenLegion fuera de ese entorno.

**El motor de políticas (confiable).** Antes de ejecutar una acción, la plataforma registra los parámetros y los comprueba según la política de la plantilla. Las acciones completadas tienen un comprobante. Los secretos se cifran en reposo, se intermedian y se inyectan fuera del modelo, que solo conserva un identificador. Un análisis de fugas revisa la salida de las herramientas al volver.

Las herramientas y las políticas de la plantilla determinan qué acciones requieren aprobación. Un usuario autorizado revisa la acción pendiente en el espacio de trabajo.

**Plano de control solo interno.** El nivel más restringido: operaciones administrativas como crear agentes, conceder permisos de herramienta y cambiar de plan, alcanzadas a través de una única API de administración delimitada a un solo espacio de trabajo.

Esta arquitectura significa que la [orquestación de agentes de IA](/learn/ai-agent-orchestration) y la seguridad no son preocupaciones separadas — son el mismo sistema.

## Empezar

```text
1. Una invitación a OpenLegion App abre un espacio de trabajo con un asistente.
2. Para enviar una tarea al asistente se necesita un plan activo de la aplicación.
3. Puede añadir un agente especializado y definir su función cuando el trabajo lo requiera.
```

El acceso a [OpenLegion App](/app) es por invitación. OpenLegion comunica las tarifas de la [Platform](/pricing) a los socios interesados.

## CTA

**¿Listo para desplegar agentes seguros?**
[Guía de inicio rápido de la Platform](https://platform.openlegion.ai/docs/quickstart) | [Documentación del motor V1 (archivada)](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## Preguntas Frecuentes

### ¿Qué es una plataforma de agentes de IA?

Una plataforma de agentes de IA es infraestructura gestionada que maneja las preocupaciones operativas de ejecutar agentes de IA autónomos: aislamiento por contenedor, gestión de credenciales, controles de coste, orquestación y observabilidad. Se sitúa por encima de frameworks como LangGraph o CrewAI y proporciona la capa de producción que los frameworks le dejan a usted.

### ¿Cuál es la mejor plataforma de agentes de IA para producción?

La mejor plataforma de agentes de IA para producción depende de sus requisitos de seguridad y operativos. Mantén las credenciales fuera del modelo, exige aprobación para determinadas herramientas y fija un límite de gasto por cliente. Para equipos profundamente invertidos en el ecosistema Microsoft, Azure AI Agent Service vale la pena evaluar. Para máxima flexibilidad con más esfuerzo DIY, autoalojar LangGraph con LangSmith ofrece observabilidad fuerte.

### ¿Qué es una plataforma empresarial de agentes de IA?

Una plataforma empresarial de agentes de IA añade gobernanza, cumplimiento y controles de seguridad encima de la orquestación básica de agentes. Los requisitos clave incluyen: aislamiento de credenciales (los agentes nunca deberían ver claves API en bruto), trazabilidad de flujo, aplicación de presupuesto para prevenir costes descontrolados, control de acceso basado en roles y opciones de despliegue que soporten requisitos de residencia de datos. La arquitectura de OpenLegion está diseñada para entornos que requieren estos controles.

### ¿Puedo alojar agentes de IA con mis propias claves API?

Con el plan Pro de la aplicación puede utilizar su propia clave de modelo de Anthropic u OpenAI. La aplicación ofrece los modos Fast y Thorough.

### Agentes de IA gestionados vs autoalojados: ¿cuál es la diferencia?

Las plataformas gestionadas de agentes de IA manejan el aprovisionamiento, la bóveda de credenciales, los controles de coste y la observabilidad por usted. Autoalojado significa que despliega un framework (LangGraph, CrewAI, AutoGen) en su propia infraestructura y construye estas capas operativas usted mismo. Gestionado es más rápido a producción y requiere menos inversión en DevOps. Autoalojado da máximo control de infraestructura. El motor V1 está archivado y su código está disponible bajo la licencia PolyForm Perimeter License 1.0.1. OpenLegion aloja la App y la Platform actuales.

### ¿Cómo se compara OpenLegion con otras plataformas de agentes de IA?

OpenLegion ejecuta el código en un entorno aislado temporal. Mantén las credenciales fuera del modelo, exige aprobación para determinadas herramientas y fija un límite de gasto por cliente. [framework de agentes de IA](/learn/ai-agent-frameworks) · [comparativa de frameworks](/learn/ai-agent-frameworks)

### ¿Qué licencia usa OpenLegion?

El código del motor V1 archivado está en [GitHub](https://github.com/openlegion-ai/openlegion) bajo la licencia PolyForm Perimeter License 1.0.1. OpenLegion aloja la App y la Platform actuales.

### ¿Qué tan rápido puedo desplegar mi primer agente?

Una invitación a OpenLegion App abre un espacio de trabajo con un asistente. Para enviar una tarea al asistente se necesita un plan activo de la aplicación. [OpenLegion App](/app)

---

## Enlaces Internos a Incluir

| Texto de Anclaje | Destino |
|---|---|
| Plataforma de agentes de IA | /learn/ai-agent-platform |
| Orquestación de agentes de IA | /learn/ai-agent-orchestration |
| Comparativa de frameworks de agentes de IA | /learn/ai-agent-frameworks |
| Seguridad de agentes de IA | /learn/ai-agent-security |
| Alternativa a OpenClaw | /openclaw-alternative |
| OpenLegion vs OpenClaw | /comparison/openclaw |
| Documentación | /docs |
| GitHub | https://github.com/openlegion-ai/openlegion |
