---
title: "Seguridad de Agentes de IA — Amenazas, Aislamiento, Bóvedas"
description: >-
 Guía de seguridad de agentes de IA: fuga de credenciales, inyección de prompt,
 escape de sandbox y cómo la ejecución aislada de código, las credenciales
 guardadas en bóveda y los controles de presupuesto mitigan cada amenaza.
slug: /learn/ai-agent-security
primary_keyword: seguridad de agentes de ia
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

# Seguridad de Agentes de IA: El Modelo de Amenazas para Flotas de Agentes en Producción

Cada framework de agentes de IA le da herramientas para construir agentes. Casi ninguno le da herramientas para contenerlos. Cuando un agente puede llamar APIs, navegar la web, ejecutar código y acceder a bases de datos, la pregunta de seguridad no es si algo puede salir mal — es cómo se ve el radio de explosión cuando ocurre.

La **seguridad de agentes de IA** es la práctica de restringir agentes autónomos para que un agente comprometido, mal configurado o con comportamiento errático no pueda filtrar credenciales, exfiltrar datos, vaciar presupuestos o escalar privilegios. OpenLegion trata esto como una preocupación arquitectónica central, no un complemento. Cada acción es una intención verificada por un único motor de políticas antes de ocurrir, las credenciales viven en una bóveda fuera del modelo y cada agente lleva su propio presupuesto — todo habilitado por defecto.

En la versión alojada de OpenLegion Platform, el socio que integra la plataforma puede habilitar una [clave de modelo propia de Anthropic u OpenAI](https://platform.openlegion.ai/docs/guides/model-keys) para un espacio de trabajo. El proveedor factura directamente las llamadas al modelo que generan las respuestas de los agentes. Otros recursos, como el mantenimiento de la memoria, pueden seguir consumiendo créditos. En OpenLegion App, el plan Pro permite guardar la clave en la configuración.

<!-- SCHEMA: DefinitionBlock -->

> **¿Qué es la seguridad de agentes de IA?**
> La seguridad de agentes de IA abarca los controles que previenen que los agentes de IA autónomos causen daño — ya sea mediante fuga de credenciales, inyección de prompt, abuso de recursos, exfiltración de datos o agencia excesiva. Incluye aislamiento de runtime, gestión de credenciales, aplicación de coste, controles de permisos y validación de entrada aplicados a nivel de infraestructura.

## TL;DR

- **La amenaza es real.** La investigación muestra que el 77% de las organizaciones con despliegues de IA experimentaron incidentes de seguridad en 2024. Solo el 5% expresa confianza en sus medidas de seguridad de IA.
- **Cuatro amenazas principales**: fuga de credenciales, inyección de prompt, abuso de recursos (denegación de cartera) y exfiltración de datos. Cada una requiere una mitigación diferente.
- **Ningún framework importante proporciona seguridad integrada.** Basado en documentación pública, LangGraph, CrewAI, AutoGen y OpenClaw dependen todos de variables de entorno para credenciales sin aislamiento nativo ni aplicación de presupuesto.
- **Defensa en capas de OpenLegion**: un único motor de políticas delante de cada acción, ejecución de código en un sandbox aislado, separación de credenciales (una bóveda fuera del modelo), aplicación de permisos, validación de entrada y saneamiento Unicode — todo habilitado por defecto.
- **Las credenciales de sus servicios permanecen a salvo** — viven en una bóveda y se inyectan fuera del modelo, que solo llega a retener un identificador y nunca ve un secreto en bruto.

## El Modelo de Amenazas para Agentes de IA

### Amenaza 1: Fuga de credenciales

**Qué pasa.** Un agente con acceso a claves API — a través de variables de entorno, archivos de configuración o paso en contexto — filtra esas claves vía inyección de prompt, logging, mensajes de error o llamadas maliciosas a herramientas.

**Cuán común.** La investigación publicada a principios de 2026 encontró que 283 de 3.984 skills de agentes escaneados (7,1%) contenían fallos críticos de manejo de credenciales, pasando claves API y contraseñas a través del contexto LLM en texto plano. Por separado, 76 skills contenían payloads maliciosos deliberados diseñados para robo de credenciales. Incidentes de alto perfil incluyen un empleado de xAI filtrando una clave API en GitHub que proporcionó acceso a más de 60 LLMs privados durante dos meses, y una vulnerabilidad en una plataforma LLM popular que expuso claves API vía un endpoint no autenticado.

**Cómo lo mitiga OpenLegion.** Las credenciales viven en una bóveda y se inyectan fuera del modelo, que solo llega a retener un identificador. Cuando un agente necesita llamar a una API externa, la plataforma inyecta la credencial en el límite de la llamada. El agente nunca ve, registra ni tiene acceso de memoria a la clave en bruto. Incluso un agente totalmente comprometido no puede extraer credenciales porque nunca están presentes en su ejecución.

### Amenaza 2: Inyección de prompt

**Qué pasa.** Un atacante incrusta instrucciones maliciosas en contenido que el agente procesa — páginas web, documentos, emails, registros de bases de datos, entradas del usuario. El agente sigue las instrucciones inyectadas en lugar de (o además de) su tarea pretendida.

**Cuán común.** La inyección de prompt aparece en más del 73% de los despliegues de IA en producción evaluados durante auditorías de seguridad. OpenAI declaró en diciembre de 2025 que la inyección de prompt "probablemente nunca se resolverá por completo". OWASP la clasifica como la vulnerabilidad #1 para aplicaciones LLM. Los incidentes del mundo real incluyen un agente de navegador que fue engañado para robar credenciales en 150 segundos vía instrucciones ocultas en una página web, y sistemas RAG empresariales donde contenido malicioso en documentos públicos causó que los agentes filtraran datos propietarios.

**Cómo lo mitiga OpenLegion.** OpenLegion aplica defensa en profundidad en múltiples capas. El saneamiento Unicode despoja caracteres invisibles (overrides bidi, caracteres tag, caracteres de ancho cero) antes de que el contenido llegue al contexto del LLM — estos caracteres se usan comúnmente para ocultar instrucciones inyectadas. La validación de entrada previene path traversal y aplica evaluación segura de condiciones. Las herramientas y las políticas de la plantilla determinan qué acciones requieren aprobación. Si un agente sigue una instrucción maliciosa, sus permisos siguen limitando las herramientas y los datos a los que puede acceder en el espacio de trabajo.

Ningún sistema puede garantizar inmunidad completa a la inyección de prompt. El enfoque de OpenLegion es minimizar la superficie de ataque y contener el daño.

### Amenaza 3: Abuso de recursos (Denegación de Cartera)

**Qué pasa.** Un agente entra en un bucle recursivo, hace llamadas API excesivas o es manipulado para consumir recursos mucho más allá de lo necesario. En sistemas multi-agente, esto se compone — un flujo de 5 agentes cuesta 5 veces lo que cuesta un único agente, y un bucle descontrolado puede quemar cientos de dólares en minutos antes de que nadie lo note.

**Cuán común.** Esto está listado como OWASP LLM10:2025 (Consumo Ilimitado). La mayoría de los sistemas de facturación cloud no detienen automáticamente los cargos cuando se exceden los presupuestos — las alertas se disparan, pero el medidor sigue corriendo. Los reportes comunitarios de usuarios de CrewAI y LangGraph describen bucles que queman tokens, consumiendo 10 veces los presupuestos esperados.

**Cómo lo mitiga OpenLegion.** Presupuestos por agente con corte estricto. Cada agente del equipo tiene su propio presupuesto, y la plataforma registra cuántos créditos consume cada ejecución. Cuando se alcanza el límite, la [capa de orquestación](/learn/ai-agent-orchestration) detiene a ese agente específico. El resto del flujo continúa o pausa con gracia. No hay una "advertencia suave" que se ignore — el corte se aplica a nivel de plataforma.

### Amenaza 4: Exfiltración de datos

**Qué pasa.** Un agente es manipulado para enviar datos sensibles a un endpoint controlado por el atacante. Las técnicas incluyen: instruir al agente para codificar datos en parámetros URL (que se registran o se envían vía previsualizaciones de enlace), usar el navegador del agente para visitar páginas controladas por el atacante o explotar llamadas a herramientas para reenviar datos a APIs externas.

**Cuán común.** Se han demostrado técnicas de exfiltración zero-click contra agentes operando en plataformas de mensajería (donde las previsualizaciones de enlaces buscan URLs automáticamente), herramientas de colaboración empresarial y repositorios de código. La investigación sobre agentes bancarios mostró aproximadamente 20% de tasas de éxito para ataques de exfiltración de datos.

**Cómo lo mitiga OpenLegion.** El sandbox de ejecución de código restringe las conexiones de red salientes. Si una herramienta contacta con terceros o elimina datos, la política de la plantilla puede permitir la llamada, denegarla o dejarla pendiente de aprobación. Con `requiresApproval: true`, cada llamada a esa herramienta requiere aprobación. La matriz de permisos define herramientas, archivos y operaciones permitidas por agente. Estos controles, junto con el aislamiento de las credenciales y el registro de cada acción, reducen las vías de exfiltración frente a los agentes que comparten un proceso con acceso irrestricto a la red.

### Amenaza 5: Escape de sandbox

**Qué pasa.** Un agente o su código ejecutado escapa de su contenedor y obtiene acceso al sistema anfitrión, otros contenedores o la capa de orquestación. Las vulnerabilidades de escape de contenedor se descubren regularmente — múltiples CVEs de alta severidad de runC se divulgaron en noviembre de 2025 afectando Docker y Kubernetes en proveedores cloud principales.

**Cómo lo mitiga OpenLegion.** La plataforma alojada ejecuta el código en un sandbox aislado con conexiones de red salientes restringidas. Las llamadas al modelo, la orquestación y las funciones que el socio ofrece como herramientas se ejecutan fuera de ese sandbox. La plataforma comprueba las llamadas a herramientas e incorpora las credenciales fuera del modelo.

### Amenaza 6: Ataques de cadena de suministro

**Qué pasa.** Se introduce código malicioso a través de skills de agente, servidores de herramientas MCP, configuraciones compartidas o dependencias de framework. Se han encontrado servidores MCP maliciosos en npm suplantando servicios legítimos. Archivos de configuración crowdsourced han sido armados con prompts ocultos activados por LLM.

**Cómo lo mitiga OpenLegion.** En la plataforma alojada, el agente solo puede llamar a las herramientas que le asigna su plantilla. Entre ellas puede haber funciones del socio. El motor de políticas comprueba los permisos en cada llamada y deja constancia de cada permiso concedido en un registro que puede consultar el propietario. La coordinación por objetivos y tareas utiliza ese conjunto de herramientas, lo que limita la posibilidad de introducir herramientas no autorizadas.

## Cómo Funciona el Aislamiento de Agentes de IA en OpenLegion

OpenLegion pone un único motor de políticas delante de cada acción y separa un espacio de trabajo en límites de seguridad distintos:

**Entrada no confiable.** La plataforma valida el contenido procedente de chats, correos entrantes y webhooks y lo examina en busca de inyecciones de prompt. Si el agente ha leído contenido no confiable durante la ejecución, las herramientas del socio reciben la señal `ctx.tainted` cuando se las invoca. Cada herramienta puede rechazar la llamada, dejarla pendiente de revisión en la interfaz del socio o marcar sus resultados como no confiables. Consulte la [guía de herramientas para socios](https://platform.openlegion.ai/docs/guides/tools).

**La ejecución del agente.** Cada tarea corre bajo demanda y luego se detiene. Cuando el agente ejecuta código, lo hace en un sandbox con conexiones de red salientes restringidas. El modelo solo recibe un identificador de las credenciales. Los agentes son registros duraderos, no servidores, así que no hay proceso de larga vida que comprometer, crear uno es instantáneo, un agente inactivo no cuesta nada y un espacio de trabajo puede ejecutar cientos.

**El motor de políticas.** Cada acción es una intención verificada antes de ocurrir: llamada a herramienta, delegación, aprobación, coste. Es el único componente con acceso a la bóveda, inyecta credenciales fuera del modelo y registra cada acción como un recibo que el propietario puede leer.

En OpenLegion App, la herramienta «Email you» pide aprobación en el chat antes de enviar el correo. La aprobación a través de canales vinculados de Slack o Telegram es una función del motor. En la plataforma, los miembros pueden aprobar o rechazar solicitudes que se hayan originado en un hilo que ellos iniciaron, salvo que la herramienta reserve la decisión a los administradores. Los propietarios y administradores pueden decidir sobre todas las solicitudes del espacio de trabajo. Consulte la [guía de aprobaciones y roles](https://platform.openlegion.ai/docs/guides/approvals).

**Aislamiento del espacio de trabajo.** La plataforma alojada separa los datos de cada cliente por espacio de trabajo. Los agentes, las tareas, la memoria y los registros de actividad pertenecen al espacio correspondiente. Dentro de él, los agentes pueden trabajar con datos compartidos si sus permisos lo permiten.

Un agente comprometido carece de acceso directo a la bóveda. El alcance del daño depende de las herramientas y los datos a los que tenga acceso, incluidos los datos compartidos.

## Gestión de Credenciales de Agentes de IA: Bóveda de Credenciales vs Variables de Entorno

El patrón más común de gestión de credenciales en los [frameworks de agentes de IA](/learn/ai-agent-frameworks) son las variables de entorno. Su clave API se sitúa en un archivo `.env` o se pasa vía `OAI_CONFIG_LIST`. El proceso del agente la lee directamente. Esto significa:

- La clave existe en el espacio de memoria del agente
- Un ataque de inyección de prompt puede instruir al agente a imprimir o exfiltrar la clave
- Los logs, mensajes de error y salida de depuración pueden contener la clave
- Si el agente se ve comprometido, el atacante tiene acceso directo a todas las credenciales inyectadas

La bóveda de credenciales de OpenLegion cambia esta arquitectura fundamentalmente. Las claves API se almacenan en la bóveda, fuera del modelo. Cuando un agente necesita hacer una llamada API autenticada, la plataforma inyecta la credencial en el límite de la llamada, hace la llamada autenticada y devuelve el resultado al agente. El modelo solo llega a retener un identificador y nunca ve, almacena ni tiene acceso de memoria a la clave en bruto.

Esto son **credenciales guardadas en bóveda** — el mismo principio usado por sistemas de gestión de secretos empresariales como HashiCorp Vault, pero integrado en la capa de [orquestación de agentes de IA](/learn/ai-agent-orchestration) en lugar de requerir infraestructura separada.

## Agentes de IA Contenedorizados: Por Qué el Aislamiento a Nivel de Proceso No Es Suficiente

Varios frameworks ofrecen alguna forma de aislamiento, pero los detalles de implementación importan:

| Framework | Enfoque de aislamiento | Qué está realmente aislado | Qué se comparte |
|---|---|---|---|
| **OpenLegion Platform** (alojada) | Separación de los datos de cada cliente por espacio de trabajo | Ejecución de código en un sandbox aislado con conexiones de red salientes restringidas | Datos del mismo espacio de trabajo según los permisos de cada agente |
| **OpenClaw** | Contenedor Docker (opcional) | Proceso, sistema de archivos | Socket Docker montado por defecto; red del anfitrión accesible |
| **LangGraph** | Ninguno integrado | N/D | Todo — los agentes comparten proceso Python |
| **CrewAI** | Docker para CodeInterpreter | Salida de ejecución de código | Los procesos de agente comparten runtime Python |
| **AutoGen** | Docker para ejecución de código | Salida de ejecución de código | Los procesos de agente comparten runtime Python |

Si se usa un contenedor Docker solo para ejecutar código, el proceso del agente sigue fuera de ese contenedor. Cuando varios agentes comparten un proceso Python, como puede ocurrir con LangGraph o CrewAI, comprometer uno de ellos puede exponer el estado y las credenciales accesibles desde ese proceso. En la plataforma alojada de OpenLegion, el sandbox aísla la **ejecución de código**. Los **permisos del espacio de trabajo** regulan el acceso a los datos compartidos y la bóveda mantiene las credenciales fuera del modelo.

## Controles de Coste de Agentes de IA: La Aplicación de Presupuesto como Seguridad

Los controles de coste no son solo gobernanza financiera — son un mecanismo de seguridad. Un agente descontrolado consumiendo tokens ilimitados es un ataque de abuso de recursos, ya sea activado por inyección maliciosa de prompt o por un simple bug en el bucle de razonamiento del agente.

La aplicación de presupuesto de OpenLegion funciona a nivel del orquestador:

- Cada agente tiene su propio presupuesto configurable, medido en créditos
- El uso se rastrea en tiempo real y se pueden consultar los créditos que consume cada tarea en la plataforma
- Cuando un agente alcanza su límite, el orquestador emite un corte estricto — el agente se detiene
- El resto del pipeline del flujo continúa o pausa con gracia
- Los datos de coste son visibles en el panel con desgloses por agente

Ningún otro framework importante de agentes de IA proporciona esta capacidad integrada, basado en documentación pública al momento de escribir.

## Consideraciones de Cumplimiento y Auditoría

OpenLegion está **diseñado para entornos que requieren** controles de cumplimiento, incluyendo:

- **Traza de peticiones**: La coordinación auditable por objetivos y tareas significa que cada paso del flujo es explícito y trazable. Cada llamada a herramienta, delegación y aprobación queda registrada con la identidad del agente, una marca de tiempo y el consumo de créditos de la tarea. El registro compartido de objetivos y tareas proporciona contexto de coordinación entre agentes.
- **Coordinación auditable por objetivos y tareas**: la coordinación por objetivos y tareas (objetivos → tareas → agentes) puede ser auditada antes de la ejecución — puede verificar el flujo completo de datos, permisos e interacciones de agente sin ejecutar el sistema.
- **Aislamiento de datos**: Los datos de cada cliente se mantienen en su espacio de trabajo. Los permisos de cada agente determinan a qué datos compartidos puede acceder dentro de ese espacio.
- **Mínimo privilegio**: Los permisos determinan qué herramientas, archivos y operaciones puede utilizar cada agente. La plataforma deja constancia de cada permiso concedido.

**Importante**: OpenLegion no posee actualmente certificaciones SOC 2, ISO 27001, HIPAA u otras certificaciones de cumplimiento. La arquitectura está construida para soportar entornos con estos requisitos, pero la certificación es función de su despliegue, configuración y controles organizacionales — no solo del framework.

## CTA

**Despliegue agentes que son seguros por defecto.**
[Empezar](https://app.openlegion.ai) | [Leer la documentación](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## Preguntas Frecuentes

### ¿Qué significa seguridad de agentes de IA?

La seguridad de agentes de IA es el conjunto de controles que previenen que los agentes de IA autónomos causen daño mediante fuga de credenciales, inyección de prompt, abuso de recursos, exfiltración de datos, escape de sandbox o agencia excesiva. Abarca aislamiento en tiempo de ejecución (por ejemplo, ejecutar código en un sandbox), gestión de credenciales (previniendo exposición de claves), aplicación de coste (deteniendo gasto descontrolado), controles de permisos (limitando lo que los agentes pueden hacer) y validación de entrada (filtrando entradas maliciosas).

### ¿Cómo se aseguran los agentes de IA con claves API?

El enfoque más seguro son las credenciales guardadas en bóveda: almacene claves API en una bóveda a la que los agentes no puedan acceder directamente. Cuando un agente necesita hacer una llamada autenticada, la plataforma inyecta la credencial fuera del modelo. El agente nunca ve la clave en bruto. OpenLegion implementa esto con una bóveda de credenciales que el modelo solo puede referenciar por identificador. El enfoque menos seguro (y más común) son las variables de entorno, donde las claves existen en la memoria del agente y pueden filtrarse vía inyección de prompt, logging o salida de error.

### ¿Cómo funciona el aislamiento de agentes de IA?

El aislamiento puede aplicarse a distintos niveles. Si varios agentes comparten un proceso Python, pueden acceder a la misma memoria. En la plataforma alojada de OpenLegion, los datos de cada cliente se mantienen en su espacio de trabajo y los agentes de ese espacio pueden colaborar con datos compartidos según sus permisos. El sandbox aísla la ejecución de código y restringe las conexiones de red salientes. Las llamadas al modelo, la orquestación y las funciones del socio se ejecutan fuera de ese sandbox.

### ¿Por qué los agentes de IA necesitan controles de presupuesto / coste?

Los agentes autónomos pueden entrar en bucles recursivos, hacer llamadas API excesivas o ser manipulados para consumir recursos mucho más allá de lo necesario. Sin controles de presupuesto, un único agente descontrolado puede vaciar cientos de dólares en tokens en minutos. En sistemas multi-agente esto se compone — cada agente multiplica el riesgo. OpenLegion detiene al agente cuando alcanza su presupuesto en créditos. Si se usa una clave de modelo propia, el proveedor factura la inferencia directamente.

### ¿Son posibles los agentes de IA seguros con claves BYO?

Sí. Si el socio habilita esta opción para su espacio de trabajo en la plataforma alojada, puede usar su propia clave API de Anthropic u OpenAI. El proveedor le factura directamente las llamadas al modelo que generan las respuestas de los agentes. Otros recursos pueden seguir consumiendo créditos. Las credenciales de servicio, como los tokens OAuth y las claves API de terceros, se guardan en una bóveda y se incorporan fuera del modelo, que solo recibe un identificador.

### ¿Qué es el OWASP Top 10 para agentes de IA?

OWASP publicó el Top 10 para Aplicaciones Agénticas en diciembre de 2025. El riesgo #1 es el Secuestro de Objetivo del Agente — donde un atacante manipula a un agente para perseguir objetivos diferentes a los que el usuario pretendía. Otros riesgos principales incluyen fuga de credenciales, agencia excesiva (agentes realizando acciones más allá de su alcance) y vulnerabilidades de cadena de suministro (herramientas o plugins maliciosos). OpenLegion aborda esto a través de credenciales guardadas en bóveda, ejecución de código en un sandbox, matrices de permisos y coordinación por objetivos y tareas (objetivos → tareas → agentes).

### ¿Cómo se compara OpenLegion con OpenClaw en seguridad?

Basado en documentación pública, OpenLegion proporciona configuraciones de seguridad más estrictas. El despliegue local por defecto de OpenClaw requiere el montaje del socket Docker (concediendo amplio acceso al anfitrión), su analizador de seguridad ha reportado problemas con activación consistente y almacena credenciales en configuración accesible al proceso del agente. OpenLegion ejecuta el código en un sandbox aislado con conexiones de red salientes restringidas, guarda las credenciales en una bóveda y las incorpora fuera del modelo, aplica presupuestos por agente y aplica saneamiento Unicode en múltiples puntos de control. Para una comparativa detallada, consulte [OpenLegion vs OpenClaw](/comparison/openclaw).

### ¿Qué frameworks de cumplimiento aplican a los agentes de IA?

Los frameworks clave incluyen OWASP Top 10 para Aplicaciones LLM (2025) y Aplicaciones Agénticas (2026), NIST AI Risk Management Framework (con próximos Estándares de Agentes de IA), ISO/IEC 42001 (sistemas de gestión de IA), la Ley de IA de la UE (cuya aplicación comienza en agosto de 2026) y regulaciones específicas del sector como HIPAA, SOC 2 y SOX dependiendo de su dominio. La arquitectura de OpenLegion está diseñada para entornos que requieren estos controles pero no posee certificaciones por sí misma.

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
