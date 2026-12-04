---
title: "Pydantic AI Alternativen (2026): Frameworks vs. gehostete Plattform"
description: "Pydantic AI Alternativen im Vergleich: OpenAI Agents SDK, LangGraph, Mastra, CrewAI, Google ADK und OpenLegion. Fakten zu Pydantic AI v2, Stand Dezember 2026."
slug: /comparison/pydantic-ai
primary_keyword: pydantic ai alternative
secondary_keywords:
  - pydantic ai alternativen
  - pydantic alternativen
  - pydantic ai vs openlegion
  - pydantic ai produktion
  - pydantic ai sicherheit
  - pydanticai alternative python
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

# Pydantic AI Alternative: Von der typsicheren Bibliothek zur Produktionsplattform

Pydantic AI ist ein Python-Agent-Framework mit typisierten Ausgaben, Dependency Injection, Tool-Freigaben und Durable Execution. Nach einer Pydantic AI Alternative sollten Sie suchen, wenn Ihr Problem nicht mehr die Agent-Schleife ist, sondern der Dienst darum herum: ein Workspace pro Kunde, ein Ausgabenlimit pro Kunde, Freigaben, über die Ihre Nutzer entscheiden können, und Tools, die immer wissen, für welchen Kunden ein Aufruf bestimmt ist. Diese Seite vergleicht die wichtigsten Frameworks und die gehostete OpenLegion Platform.

<!-- SCHEMA: DefinitionBlock -->

> **Was ist Pydantic AI?**
> Pydantic AI (auch PydanticAI geschrieben) ist ein Open-Source-Agent-Framework für Python vom Team hinter Pydantic, veröffentlicht unter der MIT-Lizenz. Es validiert Modellausgaben gegen Pydantic-Typen, injiziert Abhängigkeiten über `RunContext`, unterstützt die meisten Modellanbieter und bringt Pydantic Evals und Pydantic Graph mit. Version 2.0 ist seit 2026-06-23 stabil; das aktuelle Release ist am 2026-12-04 v2.78.0.

## Warum Entwickler eine Pydantic AI Alternative suchen

Im Kern eines Agenten ist Pydantic AI sehr gut. Sie deklarieren einen Ausgabetyp und bekommen ein validiertes Objekt zurück. Tools und Instruktionen erhalten typisierte Abhängigkeiten über `RunContext`. Eine API deckt OpenAI, Anthropic, Google, Bedrock, Azure AI Foundry, Groq, Mistral, xAI, Ollama und viele weitere Anbieter ab ([Pydantic-AI-Dokumentation](https://pydantic.dev/docs/ai/overview/), geprüft am 2026-12-04). Version 2 hat *Capabilities* eingeführt, eine Einheit, die die Tools, Hooks, Instruktionen und Modelleinstellungen eines Agenten bündelt ([Release Notes zu v2.0.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.0.0)).

Es gibt drei Gründe, sich anderswo umzusehen. Manche wollen eine andere Sprache oder ein anderes Programmiermodell: TypeScript oder einen expliziten Graphen. Manche wollen ein Framework von ihrem Modellanbieter. Und manche bauen ein Produkt für viele Kunden, bei dem die schwierigen Teile Mandantentrennung, Budgets pro Kunde, verbundene Konten und ein Ort sind, an dem Freigaben warten können. Dieser letzten Gruppe liefert Pydantic AI die Bausteine; den Dienst bauen und betreiben Sie weiterhin selbst.

Falls Sie Pydantic selbst meinten, die Bibliothek zur Datenvalidierung: Die üblichen Alternativen sind msgspec, attrs mit cattrs und marshmallow. Der Rest dieser Seite behandelt das Agent-Framework.

## TL;DR

| Dimension | OpenLegion Platform | Pydantic AI |
|---|---|---|
| **Typ** | Gehostete Agent-Laufzeit mit TypeScript-SDK, CLI und Next.js-Kit | Python-Bibliothek (MIT) |
| **Wo Agenten laufen** | Auf den Servern von OpenLegion; Ihre App stellt ihre Tools bereit | In Ihrem Python-Prozess |
| **Kundentrennung** | Ein Workspace pro Kunde, verknüpft mit Ihrer Kunden-ID (`external_ref`) | Aufgabe Ihrer Anwendung |
| **Ihre Tools** | Signierte Aufrufe an Ihre App; `ctx.external_ref` benennt den Kunden | Python-Funktionen; `RunContext` trägt Ihre Abhängigkeiten |
| **Secrets** | Vault-Einträge im Workspace, per Handle genutzt; Tokens verbundener Konten speichert die Platform | Was immer Sie in `deps` oder über die Umgebung übergeben |
| **Freigaben** | `requiresApproval`; die Aktion wird gespeichert, der Lauf endet, ein späterer Lauf führt die freigegebene Eingabe aus | `requires_approval=True`; der Lauf endet mit `DeferredToolRequests`, Sie setzen ihn mit `DeferredToolResults` fort |
| **Dauerhafte Läufe** | Agent-Zustand in Postgres; Freigaben überstehen Deployments | Durable Execution auf zehn Engines, darunter Temporal, DBOS, Prefect und Restate |
| **Ausgabenlimits** | Budget pro Lauf, vorab reserviert; Tages- und Periodenlimits pro Workspace | `UsageLimits` pro Lauf: Requests, Tool-Aufrufe, Tokens und Kosten |
| **Typisierte Ausgabe** | Tool-Eingaben gegen ein zod-Schema validiert | Pydantic-Ausgabetypen, eine Kernstärke |
| **Evals** | Nicht eingebaut | Pydantic Evals |
| **GitHub-Stars** | Entfällt (gehostet) | 21.525 am 2026-12-04 |

## Pydantic AI Alternativen im Überblick

Jede dieser Optionen ist aus einem anderen Grund eine vernünftige Wahl. Jede Zeile wurde am 2026-12-04 am Repository des jeweiligen Projekts geprüft; die Links führen zu unseren ausführlicheren Vergleichen.

- **[OpenAI Agents SDK](/comparison/openai-agents-sdk).** Python und TypeScript. Agents, Handoffs, Guardrails, Sessions und Tracing von OpenAI, mit Unterstützung für andere Modellanbieter. Wählen Sie es, wenn Sie auf das Tooling von OpenAI standardisieren.
- **[LangGraph](/comparison/langgraph-vs-openlegion).** Python und TypeScript. Explizite Graphen, Durable Execution und persistenter Zustand. Wählen Sie es, wenn Sie den Kontrollfluss selbst zeichnen wollen.
- **[Mastra](/comparison/mastra).** Ein TypeScript-Framework mit Agenten, graphbasierten Workflows, Suspend-and-Resume für Freigaben und Memory. Das nächstliegende Gegenstück für ein Team, das seinen Stack auf TypeScript umgestellt hat.
- **[CrewAI](/comparison/crewai).** Python, organisiert um rollenbasierte Crews von Agenten. Wählen Sie es für Multi-Agent-Pipelines, die als Rollen und Aufgaben beschrieben werden.
- **[Google ADK](/comparison/google-adk).** Googles quelloffenes Agent Development Kit (Apache 2.0). Naheliegend, wenn Sie bereits auf Google Cloud und Gemini bauen.
- **OpenLegion Platform.** Kein Framework. Eine gehostete Laufzeit, um einen Agenten in ein SaaS-Produkt einzubauen, mit Workspace, Budget und Freigabe-Inbox für jeden Ihrer Kunden. Unten im Detail behandelt.

Wenn Sie mit Python zufrieden sind und Ihr Agent einer einzigen Organisation dient, ist es meist richtig, bei Pydantic AI zu bleiben.

## OpenLegions Einschätzung

Pydantic AI ist eine gut gemachte Bibliothek. Typisierte Ausgaben mit automatischen Wiederholungen bei Validierungsfehlern sind der richtige Weg, strukturierte Daten aus einem Modell zu holen. Dependency Injection hält Tools testbar. Und Pydantic AI hat Lücken geschlossen, die ältere Vergleiche, darunter eine frühere Version dieser Seite, ihm vorhielten. Tool-Freigaben sind eingebaut. Durable Execution läuft auf zehn Engines. `UsageLimits` kann einen Lauf nach Kosten ebenso wie nach Tokens und Requests stoppen. Die Neufassung des Graph-Builders, auf die wir im Mai hingewiesen hatten, ist erschienen: Die Doku-Änderung wurde am 2026-05-15 gemergt, und V2 ist seit 2026-06-23 stabil.

Der verbleibende Unterschied betrifft die Frage, wer was betreibt. Mit Pydantic AI betreiben Sie den Prozess, speichern die Konversation, entscheiden, wo eine Freigabe wartet und wer über sie entscheiden darf, summieren die Nutzung über mehrere Läufe, um das Budget eines Kunden durchzusetzen, und halten die Daten eines Kunden von denen eines anderen fern. Mit OpenLegion Platform ist all das gehostet, und Ihre Arbeit sind die Tools und das Template. Für ein SaaS-Team, das einen Agenten an viele Kunden ausliefert, lohnt sich dieser Tausch. Für ein Python-Team, das ein internes Tool oder eine Extraktions-Pipeline baut, nicht.

## PydanticAI vs. OpenLegion: Vergleich

### Credential-Management

**Pydantic AI** hat keinen eigenen Secret-Speicher. Sie legen einen API-Key oder einen authentifizierten Client in Ihre Abhängigkeiten, und Ihre Tools nutzen ihn über `ctx.deps`. Das Modell sieht `deps` nicht, sofern ein Tool sie nicht zurückgibt, aber der Key liegt in Ihrem Prozess; ihn aus Logs und Tool-Ergebnissen herauszuhalten, ist Ihre Aufgabe.

**OpenLegion** belässt Ihren Server-Key (`OPENLEGION_API_KEY`) auf Ihrem Server. Ein Vault-Eintrag im Workspace ist mit den Origins oder Hosts versiegelt, für die er verwendet werden darf, und Agenten verweisen auf ihn über ein Handle wie `vault://name`, ohne den Wert zu sehen ([API-Referenz](https://platform.openlegion.ai/docs/api)). Bei Apps, die Ihre Kunden verbinden, speichert die Platform das Konto-Token und gibt dem Agenten nur die Tools dieser Verbindung ([Identity and tools](https://docs.openlegion.ai/platform/identity-and-tools)).

### Agent-Isolierung

**Pydantic AI** führt Agenten als Python-Objekte in Ihrem Prozess aus. Agent-Delegation ist ein Funktionsaufruf. Kunden voneinander zu isolieren oder Code in einer Sandbox auszuführen, ist Sache Ihres Deployments.

**OpenLegion** gibt jedem Kunden einen Workspace mit seinen Agenten, Konversationen, Verbindungen, seinem Memory und seinen Limits. Ihr Server legt ihn einmal an, mit Ihrer Kunden-ID als `external_ref` ([How it works](https://docs.openlegion.ai/platform/how-it-works)). `sandbox.run` führt einen Befehl in einer temporären Sandbox aus, deren Netzwerkziele das Template festlegt.

### Budget-Kontrollen

**Pydantic AI** nimmt beim Start eines Laufs `UsageLimits` entgegen: ein Request-Limit, ein Limit für Tool-Aufrufe, Token-Limits und ein `cost_limit` in US-Dollar. Ein Lauf, der eines davon erreicht, wirft `UsageLimitExceeded` ([Usage Limits](https://pydantic.dev/docs/ai/core-concepts/agent/#usage-limits)). Ein Budget, das sich viele Läufe teilen, etwa der Monat eines Kunden, müssen Sie selbst verfolgen.

**OpenLegion** reserviert das Budget eines Laufs vor dem Start und gibt den ungenutzten Teil danach zurück. Jeder Workspace hat ein Tageslimit und ein Periodenlimit, und ein abgelehnter Lauf nennt das Limit, an das er gestoßen ist (`cap_reached`, `credits_exhausted`, `run_budget_exhausted`) ([Usage and launch](https://docs.openlegion.ai/platform/usage-and-launch)).

### Freigaben und lang laufende Arbeit

**Pydantic AI** markiert ein Tool mit `requires_approval=True`. Der Lauf endet mit einer `DeferredToolRequests`-Ausgabe, und Sie starten einen neuen Lauf mit `DeferredToolResults`, sobald jemand entschieden hat ([Deferred Tools](https://pydantic.dev/docs/ai/tools-toolsets/deferred-tools/)). Wo diese offene Anfrage gespeichert wird und wer sie freigeben darf, bauen Sie selbst. Die eigene Dokumentation weist darauf hin, dass eine Freigabe nicht vor einem nicht vertrauenswürdigen Client schützt; Sie autorisieren also zusätzlich im Tool.

**OpenLegion** speichert die zurückgehaltene Aktion und beendet den Lauf. Die Person sieht im Chat eine Freigabekarte. Workspace-Owner und -Admins können über jede Aktion entscheiden, ein Mitglied über die Aktionen aus Threads, die es selbst gestartet hat. Ein späterer Lauf führt genau die freigegebene Eingabe aus ([Identity and tools](https://docs.openlegion.ai/platform/identity-and-tools)).

### Multi-Agent-Koordination

**Pydantic AI** unterstützt Delegation (ein Agent ruft einen anderen aus einem Tool heraus auf), programmatische Übergabe und Pydantic Graph für explizite Zustandsautomaten.

**OpenLegion**-Templates können mehrere Agenten definieren. Mit eingebauten Tools kann ein Agent eine Aufgabe an einen anderen übergeben oder ihm eine Frage stellen, und ein Tool lässt sich auf benannte Agenten beschränken.

## Was PydanticAI gut macht

### Pydantic-v2-Validierung: strukturierte Ausgaben mit typisierten Response-Modellen

Sie deklarieren einen Ausgabetyp, Pydantic AI validiert die Antwort des Modells dagegen und bittet das Modell um einen neuen Versuch, wenn die Validierung fehlschlägt. Für Extraktion, Klassifikation und Dokumentenverarbeitung ist das unter den Python-Agent-Frameworks die stärkste Lösung für strukturierte Ausgaben.

### Dependency Injection: RunContext für saubere Secret- und State-Übergabe

Agenten sind generisch in ihren Abhängigkeits- und Ausgabetypen, sodass ein falscher Abhängigkeitstyp als Fehler im Type-Checker auffällt. Einen echten HTTP-Client gegen ein Test-Double zu tauschen, ist gewöhnliches Python. Tests können `TestModel` und `FunctionModel` anstelle eines echten Modells verwenden.

### Pydantic Evals: Offline-Benchmarking und Regressionstests für Agenten

Pydantic Evals bewertet finale Ausgaben und Verläufe von Tool-Aufrufen anhand von Datensätzen, die Sie definieren. Damit fangen Sie Regressionen ab, wenn Sie einen Prompt oder ein Modell ändern. OpenLegion hat kein Gegenstück.

### Durable Execution und Observability

Integrationen für Durable Execution gibt es für Temporal, DBOS, Prefect, Restate, Hatchet, AWS Lambda, Absurd, pgtask, Azure Durable Task und Apache Airflow ([Durable Execution](https://pydantic.dev/docs/ai/integrations/durable_execution/overview/)). Die Instrumentierung ist OpenTelemetry-nativ und funktioniert mit jedem OTel-Backend. Pydantics eigenes Logfire hat einen kostenlosen Personal-Plan mit 10 Millionen Records pro Monat, einen Team-Plan für $49 und einen Growth-Plan für $249; zusätzliche Records kosten $2 pro Million ([Logfire-Preise](https://pydantic.dev/pricing), geprüft am 2026-12-04).

## Die Produktionslücke: Was Sie selbst verdrahten

### Mandantenfähigkeit: Agenten, Daten und Limits eines Kunden

Pydantic AI kennt keinen Begriff von Kunde. Wenn Ihr Produkt viele Unternehmen bedient, entscheiden Sie, wo Konversationen, Memory und verbundene Konten jedes einzelnen liegen, und stellen sicher, dass jedes Tool seine Abfragen auf den richtigen Kunden einschränkt.

### Wo Freigaben warten und wer entscheidet

Ein zurückgestellter Tool-Aufruf ist ein Datensatz, den Sie verwalten. Sie speichern ihn, zeigen ihn jemandem, prüfen, ob diese Person ihn freigeben darf, und setzen den Lauf fort, unter Umständen Tage später und nach einem Deployment.

### Budget-Durchsetzung über Läufe und Agenten hinweg

`UsageLimits` begrenzt einen einzelnen Lauf. Ein monatliches Kontingent pro Kunde, das sich Zeitpläne und mehrere Agenten teilen, braucht vor jedem Laufstart Ihre eigene Verbrauchserfassung.

### Hosting und Wiederherstellung

Sie betreiben die Prozesse, die Queue oder Durable-Engine und den Chat-Transport, einschließlich des erneuten Verbindens eines Browsers mit einer Antwort, die noch geschrieben wird.

## OpenLegion als Pydantic AI Alternative

### Was OpenLegion abdeckt

Ihr Server ordnet den angemeldeten Nutzer einem Workspace zu und startet den Agenten dort. Wenn der Agent eine Ihrer Funktionen aufruft, sendet OpenLegion eine signierte Anfrage an Ihre App, mit der Kunden-ID in `ctx.external_ref` und der Person in `ctx.subject`. Jedes Tool deklariert seinen `trust` und seinen `effect` (`read`, `draft`, `write` oder `egress`). Ein mit `requiresApproval` markiertes Tool wartet auf eine Person. `ctx.action` ist der Idempotenzschlüssel für Wiederholungen. Webhooks wie `run.completed` und `action.requires_approval` teilen Ihrem Backend mit, was passiert ist, nachdem der Tab geschlossen wurde ([Your functions as tools](https://platform.openlegion.ai/docs/guides/tools), [Events and recovery](https://docs.openlegion.ai/platform/events-and-recovery)).

Organisationen starten im Testmodus. Der Live-Zugang wird geprüft, und zu den Prüfungen gehört ein promotetes Template mit einem Standard-Ausgabenlimit.

### Ehrlicher Trade-off: worauf Sie verzichten

SDK und Kit sind in TypeScript geschrieben, und der Quickstart zielt auf eine Next.js-App. Ein Python-Team würde seine Tools über diese Route bereitstellen oder eine eigene Integration planen. Sie verzichten außerdem auf Pydantic-Ausgabetypen für die Antworten des Agenten (OpenLegion validiert Tool-Eingaben, kein typisiertes Endergebnis), auf Pydantic Evals und auf die Freiheit, die Schleife laufen zu lassen, wo Sie wollen. OpenLegion ist ein gehosteter Dienst; Pydantic AI ist Code, der Ihnen gehört.

### Wer bei PydanticAI bleiben und wer einen Wechsel erwägen sollte

**Bleiben Sie bei Pydantic AI**, wenn Sie in Python arbeiten, Ihr Agent Ihrer eigenen Organisation oder einem einzelnen Mandanten dient, typisierte Ausgaben und Evals am wichtigsten sind oder Sie bereits Temporal oder DBOS betreiben und den Agenten darauf laufen lassen wollen.

**Erwägen Sie OpenLegion Platform**, wenn Sie einem SaaS-Produkt mit vielen Kunden einen Agenten hinzufügen und Workspaces, Limits pro Kunde, eine Freigabe-Inbox mit Rollen und signierten Kundenkontext für Ihre Tools lieber nicht selbst bauen wollen.

Den breiteren Überblick gibt der [Vergleich von KI-Agent-Frameworks](/learn/ai-agent-frameworks). Wie Tool-Aufrufe deklariert, signiert und zurückgehalten werden, zeigt [KI-Agenten Tool-Nutzung](/learn/ai-agent-tool-use).

## CTA

**Sehen Sie, wie ein signierter Tool-Aufruf in einem Test-Workspace Ihre App erreicht.**
[Platform-Quickstart lesen](https://platform.openlegion.ai/docs/quickstart) | [Wie die Platform einen Agenten ausführt](https://docs.openlegion.ai/platform/how-it-works) | [Alle Vergleiche ansehen](/comparison)

---

<!-- SCHEMA: FAQPage -->

## Häufig gestellte Fragen

### Was ist die beste PydanticAI-Alternative 2026?

Das hängt davon ab, warum Sie wechseln. Für TypeScript kommen Mastra oder das OpenAI Agents SDK in Frage. Für explizite Graphen LangGraph. Für rollenbasierte Crews CrewAI. Wenn Sie einen Agenten in ein SaaS-Produkt einbauen wollen, mit Workspace, Ausgabenlimit und Freigabe-Inbox für jeden Kunden, prüfen Sie OpenLegion Platform. Trifft keiner dieser Gründe zu, ist Pydantic AI wahrscheinlich weiterhin die richtige Wahl.

### Hat PydanticAI einen Credential-Vault?

Nein. Sie übergeben Keys oder authentifizierte Clients über Abhängigkeiten, und sie liegen in Ihrem Prozess. Das Modell sieht sie nicht, sofern ein Tool sie nicht zurückgibt. OpenLegion Platform führt Vault-Einträge pro Workspace, versiegelt mit den Hosts oder Origins, für die sie verwendet werden dürfen, und Agenten nutzen sie per Handle, ohne den Wert zu sehen.

### Ist PydanticAI 2026 produktionsreif?

Ja. Version 2.0 ist seit 2026-06-23 stabil, und Releases erscheinen mehrmals pro Woche (v2.78.0 am 2026-12-02). Es bietet Tool-Freigaben, Durable Execution auf zehn Engines und OpenTelemetry-Instrumentierung. Was es nicht bietet, ist der gehostete Dienst um den Agenten herum: Mandantentrennung, ein gemeinsames Kundenbudget und eine Freigabe-Inbox.

### Wie handhabt PydanticAI Multi-Agent-Koordination?

Die Dokumentation beschreibt Agent-Delegation (ein Agent ruft einen anderen aus einem Tool auf), programmatische Übergabe in Ihrem Code und graphbasierten Kontrollfluss mit Pydantic Graph. All das läuft dort, wo Sie Pydantic AI betreiben. OpenLegion-Templates können mehrere Agenten definieren, die sich auf der gehosteten Laufzeit gegenseitig Aufgaben übergeben oder Fragen stellen.

### Was ist pydantic_evals und wie verhält es sich zu Produktions-Monitoring?

Pydantic Evals lässt Ihren Agenten gegen Datensätze laufen, die Sie definieren, und bewertet finale Ausgaben und Verläufe von Tool-Aufrufen. Es dient zum Testen vor dem Release. Für das Monitoring in Produktion erzeugt Pydantic AI OpenTelemetry-Traces, die Logfire oder jedes OTel-Backend speichern kann. OpenLegion hat kein Eval-Harness. Es speichert jede Aktion, die der Agent anfordert, mit ihrer Policy-Entscheidung und, sobald sie gelaufen ist, ihrem Beleg.

### Kann PydanticAI agentenspezifische Budget-Limits durchsetzen?

Pro Lauf, ja. `UsageLimits` kann Requests, Tool-Aufrufe, Tokens und Kosten in US-Dollar begrenzen, und ein Lauf, der eine dieser Grenzen überschreitet, wirft `UsageLimitExceeded`. Ein Budget über Läufe, Agenten oder Zeitpläne hinweg, etwa das Monatskontingent eines Kunden, müssen Sie selbst verfolgen. OpenLegion reserviert für jeden Lauf ein Budget und setzt Tages- und Periodenlimits für jeden Kunden-Workspace durch.

### Was bedeutet die pydantic_graph v2-Umschreibung für PydanticAI-Nutzer?

Die Umschreibung, auf die wir im Mai hingewiesen haben, ist abgeschlossen. Die Änderung, mit der die Graph-Dokumentation auf die Builder-API umgestellt wurde (PR #5465), wurde am 2026-05-15 gemergt, und Pydantic AI V2 ist seit 2026-06-23 stabil. Teams auf V1 sollten dem Upgrade-Leitfaden im Changelog folgen. Neue Projekte können direkt auf V2 aufbauen.

## Related Pages

- [OpenLegion vs. LangGraph: graphbasierte Workflows im Vergleich](/comparison/langgraph-vs-openlegion)
- [OpenLegion vs. OpenAI Agents SDK](/comparison/openai-agents-sdk)
- [Mastra Alternative: TypeScript-Agent-Frameworks im Vergleich](/comparison/mastra)
- [KI-Agenten Tool-Nutzung: Funktionsaufrufe, MCP und Freigaben](/learn/ai-agent-tool-use)
- [Vergleich von KI-Agent-Frameworks: Bibliothek oder Plattform](/learn/ai-agent-frameworks)
- [Mandantenfähigkeit für KI-Agenten: ein Agent, viele Kunden](/learn/ai-agent-multi-tenancy)
