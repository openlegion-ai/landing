---
title: OpenLegion vs. Google ADK — Detaillierter Vergleich
description: >-
 OpenLegion vs. Google Agent Development Kit: Vergleich von Sicherheit, Agenten-Isolation,
 Credential-Verwaltung, A2A-Protokoll und Multi-Agenten-Orchestrierung.
slug: /comparison/google-adk
primary_keyword: openlegion vs google adk
date_published: 2026-03
last_updated: 2026-12
schema_types:
 - FAQPage
related:
 - /comparison/langgraph-vs-openlegion
 - /comparison/crewai
 - /comparison/aws-strands
 - /comparison/openai-agents-sdk
---

# OpenLegion vs. Google ADK: Welches KI-Agenten-Framework für die Produktion?

Googles Agent Development Kit (ADK) ist der architektonisch ambitionierteste Eintrag in der Agenten-Framework-Landschaft. Mit ~17.600 GitHub-Stars, drei Agententypen (LLM, Workflow, Custom) und dem an die Linux Foundation gespendeten A2A-Protokoll (Agent-to-Agent) mit 150+ Partnern positioniert sich ADK als Interoperabilitäts-Standard für Multi-Agenten-Systeme. Es spielt nativ auf die Vertex AI Agent Engine Runtime aus und integriert sich tief in Google-Cloud-Dienste.

OpenLegion führt Code in einer temporären Sandbox aus. Halte Zugangsdaten vom Modell fern, lege für bestimmte Tools eine Freigabepflicht fest und setze für jeden Kunden ein Ausgabenlimit. [KI-Agenten-Plattform](/learn/ai-agent-platform)

Dies ist ein direkter **OpenLegion vs. Google ADK**-Vergleich auf Basis öffentlicher Dokumentation zum Zeitpunkt des Schreibens. Die Angaben zu anderen Anbietern stammen aus der Prüfung vom März 2026.

<!-- SCHEMA: DefinitionBlock -->

> **Was ist der Unterschied zwischen OpenLegion und Google ADK?**
> Google ADK ist ein event-driven async Agenten-Framework mit drei Agententypen und dem A2A-Interoperabilitäts-Protokoll, optimiert für Google-Cloud-Deployment. OpenLegion führt Code in einer temporären Sandbox aus. Geheimnisse sind im Ruhezustand verschlüsselt und werden außerhalb des Modells vermittelt und eingefügt, das nur ein Handle hält. Ein Leak-Scan prüft die Ausgabe von Tools auf dem Rückweg.

## Auf einen Blick

- **Google ADK** ist die richtige Wahl, wenn Sie A2A-Protokoll-Interoperabilität, Google-Cloud-Integration und gestaffeltes Sandboxing mit Vertex-AI-Deployment brauchen.
- **OpenLegion** — Halte Zugangsdaten vom Modell fern, lege für bestimmte Tools eine Freigabepflicht fest und setze für jeden Kunden ein Ausgabenlimit.
- **A2A-Protokoll**: ADK war Wegbereiter der Agent-to-Agent-Kommunikation, nun ein Linux-Foundation-Projekt mit 150+ Partnern, darunter Salesforce, SAP, Deloitte.
- **Google-Ökosystem-Lock-in**: ADK läuft auf der Vertex AI Agent Engine Runtime (0,0864 $/vCPU-Stunde + 0,25 $/1.000 Events). Self-Hosted verliert verwaltetes Sandboxing.
- **Credential-Modell**: ADK nutzt Google Secret Manager. OpenLegion hält Credentials in einem Vault und injiziert sie außerhalb des Modells.
- **Sandbox-Stufen**: ADK bietet drei Ebenen (Vertex, Docker, Unsafe). OpenLegion führt Code in einer temporären Sandbox aus.

## Direkter Vergleich

| Dimension | OpenLegion | Google ADK |
|---|---|---|
| **Primärer Fokus** | Sichere Multi-Agenten-Orchestrierung | Event-driven Agenten-Framework mit A2A-Interoperabilität |
| **Architektur** | Eine Policy-Engine vor jeder einzelnen Aktion | Runner/Events mit drei Agententypen (LLM, Workflow, Custom) |
| **Agenten-Isolation** | OpenLegion führt Code in einer temporären Sandbox aus. | Gestaffelt: Vertex-Sandbox (verwaltet), Docker, Unsafe (keine Isolation) |
| **Credential-Verwaltung** | Im Vault, außerhalb des Modells injiziert, Agenten sehen nie Keys | Google-Secret-Manager-Integration |
| **Budget-/Kostenkontrollen** | Ein Limit pro Kunde, das deine Pläne abbildet | Keine integriert; Vertex rechnet pro vCPU-Stunde und Events ab |
| **Orchestrierung** | Vor der Ausführung speichert die Plattform die Eingaben einer Aktion und prüft sie anhand der Richtlinie der Vorlage. Für abgeschlossene Aktionen gibt es einen Beleg. | Event-driven async mit Sequential-, Parallel- und Loop-Workflows |
| **Interoperabilität** | Events werden mit einem HMAC mit Zeitstempel signiert und mindestens einmal zugestellt, mit einer stabilen Event-ID. | A2A-Protokoll (Linux Foundation, 150+ Partner) + MCP |
| **LLM-Unterstützung** | Die App bietet die Modi Fast und Thorough. | Gemini nativ + LiteLLM für 100+ Modelle |
| **Deployment** | Gehostete Web-App, nichts zu installieren | Vertex AI Agent Engine Runtime oder selbst gehostet |
| **Abhängigkeiten** | Mit einer Einladung zu OpenLegion App öffnen Sie einen Arbeitsbereich mit einem Assistenten. Um dem Assistenten eine Aufgabe zu senden, benötigen Sie einen aktiven App-Tarif. | Google Cloud SDK + ADK-Pakete |
| **GitHub-Stars** | entfällt | ~17.600 |
| **Lizenz** | Archivierte V1-Engine (PolyForm Perimeter 1.0.1) | Apache 2.0 |
| **Geeignet für** | Produktions-Teams mit Security-First-Governance | Google-Cloud-Teams mit Bedarf an A2A-Interoperabilität |

## Architektur-Unterschiede

### Google ADKs Architektur

ADK nutzt eine event-driven async Architektur mit einem Runner, der Agentenausführung verwaltet, und einem Events-System für Kommunikation. Drei Agententypen decken verschiedene Anwendungsfälle ab: LLM Agents (modellgetriebenes Reasoning), Workflow Agents (deterministische Sequential-, Parallel- und Loop-Muster) und Custom Agents (entwicklerdefinierte Logik).

Das A2A-Protokoll ist ADKs bedeutendster Beitrag. An die Linux Foundation gespendet mit Unterstützung von 150+ Partnern, darunter Salesforce, SAP, Deloitte und ServiceNow, definiert A2A, wie Agenten verschiedener Frameworks einander entdecken und kommunizieren. Das positioniert ADK als Interoperabilitäts-Hub für Multi-Vendor-Agenten-Ökosysteme.

Sandboxing nutzt drei Stufen: Vertex (Google-verwaltete Isolation), Docker (lokaler Container) und Unsafe (keine Isolation, für Entwicklung). Die Vertex-Stufe bietet verwaltete Sicherheit, aber nur auf Google Cloud. Secret-Manager-Integration handhabt Credentials über Googles Cloud-IAM.

Für ADK existieren keine direkten CVEs. Ein Sicherheits-Patch auf Abhängigkeitsebene wurde herausgegeben. ADKs Kritik konzentriert sich auf Google-Cloud-Lock-in und Benchmark-Ergebnisse, die es als langsamstes Framework in Ausführungsgeschwindigkeits-Tests zeigen.

### OpenLegions Architektur

OpenLegion führt Code in einer temporären Sandbox aus. Websuchen und Seitenabrufe laufen außerhalb dieser Sandbox auf den Servern von OpenLegion. Vor der Ausführung speichert die Plattform die Eingaben einer Aktion und prüft sie anhand der Richtlinie der Vorlage. Für abgeschlossene Aktionen gibt es einen Beleg.

## Wann Google ADK wählen

**Sie brauchen A2A-Protokoll-Interoperabilität.** Wenn Ihr Agenten-System mit Agenten anderer Frameworks (Salesforce, SAP, ServiceNow) kommunizieren muss, ist ADKs A2A-Implementierung der Standard. OpenLegion implementiert A2A nicht.

**Sie bauen auf Google Cloud.** Die Vertex AI Agent Engine Runtime bietet verwaltetes Deployment, Auto-Scaling und Google-verwaltetes Sandboxing. Wenn Sie bereits auf GCP sind, ist ADK der Weg des geringsten Widerstands.

**Sie brauchen mehrere Agententypen.** ADKs drei Agententypen (LLM, Workflow, Custom) bieten architektonische Flexibilität, mit der Ziel-und-Aufgaben-Koordination bei komplexen Mixed-Pattern-Systemen nicht mithalten kann.

**Sie schätzen einen sauberen Sicherheits-Track-Record.** ADK hat keine Framework-Level-CVEs und profitiert von Googles Sicherheitsinfrastruktur auf Vertex.

## Wann OpenLegion wählen

**Sie wollen überhaupt keine Infrastruktur.** ADK ist auf Google Cloud optimiert. Es außerhalb von GCP zu betreiben, bedeutet den Verlust von verwaltetem Sandboxing, Secret Manager und Agent Engine. Mit einer Einladung zu OpenLegion App öffnen Sie einen Arbeitsbereich mit einem Assistenten. Um dem Assistenten eine Aufgabe zu senden, benötigen Sie einen aktiven App-Tarif.

**Credential-Sicherheit muss cloud-unabhängig sein.** ADKs Credential-Verwaltung hängt von Google Secret Manager ab. OpenLegion hält Credentials in einem Vault und injiziert sie außerhalb des Modells.

**Ein Limit pro Kunde, das deine Pläne abbildet** ADK hat keine integrierten Kostenkontrollen. Vertex rechnet pro vCPU-Stunde und pro Event ab. Das Monatslimit eines Workspace lässt sich am Abrechnungstag des Kunden ausrichten. Ein optionales Tageslimit gilt pro UTC-Tag. Neue Workspaces übernehmen die Limits der Vorlage.

**Codeausführung** ADKs dreistufiges Sandbox-Modell enthält eine Unsafe-Option. OpenLegion führt Code in einer temporären Sandbox aus. Websuchen und Seitenabrufe laufen außerhalb dieser Sandbox auf den Servern von OpenLegion.

**Sie wollen nichts installieren.** Mit einer Einladung zu OpenLegion App öffnen Sie einen Arbeitsbereich mit einem Assistenten. ADK benötigt Google Cloud SDK und Pakete.

Die App bietet die Modi Fast und Thorough. Im Pro-Tarif der App können Sie Ihren eigenen Modellschlüssel von Anthropic oder OpenAI verwenden.

## Der ehrliche Kompromiss

Google ADK hat das A2A-Protokoll, Google-Cloud-Integration und einen sauberen Sicherheits-Track-Record. OpenLegion führt Code in einer temporären Sandbox aus. Die Daten jedes Workspace sind in der Datenbank selbst isoliert, und mandantenübergreifende Tests laufen dagegen.

Wenn Sie Agenten-Interoperabilität und Google-Cloud-Deployment brauchen, lautet die Antwort ADK. Wenn Sie Produktions-Sicherheit brauchen, ohne selbst etwas zu betreiben, lautet die Antwort OpenLegion.

Für die gesamte Landschaft siehe unseren [KI-Agenten-Frameworks-Vergleich](/learn/ai-agent-frameworks).

## CTA

**Produktionsgrade Sicherheit für Ihr Agenten-Team?**
[Zur Kurzanleitung für die Platform](https://platform.openlegion.ai/docs/quickstart) | [Dokumentation der V1-Engine (archiviert)](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## Häufig gestellte Fragen

### Was ist der Unterschied zwischen OpenLegion und Google ADK?

Google ADK (~17.600 Stars) ist ein event-driven Agenten-Framework mit A2A-Interoperabilität und Google-Cloud-Integration. OpenLegion führt Code in einer temporären Sandbox aus. Geheimnisse sind im Ruhezustand verschlüsselt und werden außerhalb des Modells vermittelt und eingefügt, das nur ein Handle hält. Ein Leak-Scan prüft die Ausgabe von Tools auf dem Rückweg. [KI-Agenten-Framework](/learn/ai-agent-platform)

### Was ist das A2A-Protokoll?

A2A (Agent-to-Agent) ist ein Interoperabilitäts-Protokoll, das von Google initiiert und an die Linux Foundation gespendet wurde. Es definiert, wie Agenten verschiedener Frameworks einander entdecken und kommunizieren. Über 150 Partner unterstützen A2A, darunter Salesforce, SAP und Deloitte.

### Funktioniert Google ADK außerhalb von Google Cloud?

ADK unterstützt Self-Hosted-Deployment, verliert aber außerhalb von GCP verwaltetes Sandboxing, Secret-Manager-Integration und Agent Engine Runtime. OpenLegion ist gehostet, es gibt also nichts auszurollen.

### Wie vergleicht sich ADK-Sandboxing mit OpenLegion?

ADK bietet drei Stufen: Vertex (Google-verwaltet), Docker und Unsafe (keine Isolation). OpenLegion führt Code in einer temporären Sandbox aus. Websuchen und Seitenabrufe laufen außerhalb dieser Sandbox auf den Servern von OpenLegion. [KI-Agenten-Sicherheit](/learn/ai-agent-security)

### Wie vergleicht sich ADK-Pricing mit OpenLegion?

ADK ist kostenlos (Apache 2.0). Die Vertex AI Agent Engine Runtime kostet 0,0864 $/vCPU-Stunde plus 0,25 $ pro 1.000 Events. [OpenLegion App](/app) ist auf Einladung zugänglich. OpenLegion teilt die Preise für die [Platform](/pricing) interessierten Partnern direkt mit.

### Kann ich A2A-Agenten mit OpenLegion nutzen?

OpenLegion implementiert A2A nicht nativ, erreicht andere Systeme aber über Webhooks und seine Kanal-Connectors. Teams, die sowohl A2A-Interoperabilität als auch Security-First-[Orchestrierung](/learn/ai-agent-orchestration) brauchen, können ADK für Inter-Agent-Kommunikation und OpenLegion für credential-sensitive Workloads betreiben.

---

## Internal Links

| Anchor-Text | Ziel |
|---|---|
| KI-Agenten-Plattform | /learn/ai-agent-platform |
| KI-Agenten-Orchestrierung | /learn/ai-agent-orchestration |
| KI-Agenten-Frameworks-Vergleich | /learn/ai-agent-frameworks |
| KI-Agenten-Sicherheit | /learn/ai-agent-security |
| OpenLegion vs. LangGraph | /comparison/langgraph-vs-openlegion |
| OpenLegion vs. CrewAI | /comparison/crewai |
| Dokumentation | /docs |
| GitHub | https://github.com/openlegion-ai/openlegion |
