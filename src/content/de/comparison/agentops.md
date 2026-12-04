---
title: "AgentOps: Funktionen, Preise und Alternativen (2026)"
description: "Was AgentOps kann, SDK, Preise und Release-Aktivität, die Rolle bei der Observability von KI-Agenten und die wichtigsten Alternativen. Stand Dezember 2026."
slug: /comparison/agentops
primary_keyword: agentops
secondary_keywords:
  - agentops alternativen
  - agentops alternative
  - agentops preise
  - observability für ki-agenten
  - agentops vs langfuse
  - agentops konkurrenten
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

# AgentOps: Funktionen, Preise und AgentOps-Alternativen

AgentOps ist ein Observability-Tool für KI-Agenten: ein Python-SDK, das aufzeichnet, was Ihre Agenten tun, und ein Dashboard, das jeden Lauf mit seinen LLM-Aufrufen, Tool-Aufrufen und Kosten wiedergibt. Diese Seite erklärt, wie es funktioniert, was es kostet, wie aktiv es gepflegt wird und welche AgentOps-Alternativen für die Observability von KI-Agenten infrage kommen. Jede Angabe zu AgentOps und den anderen Tools wurde am 2026-12-04 auf deren eigenen Websites geprüft.

<!-- SCHEMA: DefinitionBlock -->

> **Was ist AgentOps?**
> AgentOps ist eine Observability- und Debugging-Plattform für KI-Agenten von AgentOps-AI. Das Open-Source-SDK (MIT, Python) instrumentiert Agent-Frameworks und LLM-Clients und sendet Traces an das AgentOps-Dashboard, das Session-Replays, Ausführungsgraphen, Token-Zahlen und Kosten anzeigt. Laut README hilft es Entwicklern, "build, evaluate, and monitor AI agents" (KI-Agenten zu bauen, zu evaluieren und zu überwachen). Das SDK basiert auf OpenTelemetry.

## AgentOps im Überblick

| | AgentOps (geprüft am 2026-12-04) |
|---|---|
| **Was es ist** | Observability-SDK plus gehostetes Dashboard für Agent-Läufe |
| **Hauptfunktionen** | Session- und Trace-Replay ("time travel debugging", Debugging per Zeitreise), Ausführungsgraphen, Token- und Kosten-Tracking, Fine-Tuning auf gespeicherten Completions |
| **SDK** | Python-Paket `agentops`; ein TypeScript-SDK (`agentops` auf npm, v0.1.0) |
| **Instrumentierung** | Auf Basis von OpenTelemetry; Decorators wie `@agent`, `@tool`, `@trace` |
| **Integrationen** | OpenAI, Anthropic, OpenAI Agents SDK, CrewAI, AutoGen/AG2, LangChain, LangGraph, LlamaIndex, Google ADK, Agno, Haystack, LiteLLM, Smolagents und weitere |
| **Lizenz** | SDK: MIT. Die Datei `app/LICENSE` der selbst hostbaren App ist die Elastic License 2.0 (laut README MIT) |
| **Neuestes Python-Release** | 0.4.21, 2025-08-29 |
| **GitHub** | 5.985 Sterne, 665 Forks |
| **Preis** | Basic kostenlos bis 5.000 Events; Pro ab 40 $ pro Monat; Enterprise individuell |

Quellen: [AgentOps auf GitHub](https://github.com/AgentOps-AI/agentops), [PyPI](https://pypi.org/project/agentops/), [AgentOps-Doku](https://docs.agentops.ai/), [agentops.ai](https://www.agentops.ai/).

## So funktioniert AgentOps

Sie installieren das SDK und rufen `agentops.init()` mit einem API-Key auf, der entweder direkt übergeben oder aus der Umgebungsvariable `AGENTOPS_API_KEY` gelesen wird ([Quickstart](https://docs.agentops.ai/v2/quickstart)). Ab dann werden unterstützte LLM-Clients und Frameworks automatisch instrumentiert, und ihre Aufrufe erscheinen als Spans in einem Trace.

Für Ihren eigenen Code bietet das SDK Decorators. `@agent`, `@task`, `@workflow`, `@tool` und `@trace` markieren Funktionen, sodass sie mit Eingaben, Ausgaben und Laufzeit im Trace-Baum erscheinen. Der ältere Decorator `@session` ist zugunsten von `@trace` veraltet. Wenn Sie automatische Sessions abschalten (`auto_start_session=False`), wird nichts aufgezeichnet, bis Sie selbst einen Trace starten.

Da das SDK auf OpenTelemetry basiert ([Core Concepts](https://docs.agentops.ai/v2/concepts/core-concepts)), zeichnet es Standard-Spans auf. Das Dashboard macht daraus eine Session-Ansicht: eine Zeitleiste jedes LLM- und Tool-Aufrufs, die Prompts und Completions, Token-Zahlen, Latenz und geschätzte Kosten sowie einen Graphen, der zeigt, wie die Schritte zusammenhängen.

AgentOps beobachtet; es führt Ihre Agenten nicht aus. Ihr Framework führt weiterhin die Schleife aus, hält die Zugangsdaten und entscheidet, was jedes Tool darf. Dadurch lässt es sich leicht in ein bestehendes System einbauen und deckt jedes Framework ab, das Sie bereits nutzen.

## AgentOps-Preise

Aus dem Preisbereich von [agentops.ai](https://www.agentops.ai/), geprüft im Dezember 2026 (die alte URL `/pricing` liefert inzwischen einen 404):

- **Basic, 0 $ pro Monat:** bis zu 5.000 Events, das SDK, Kosten-Tracking und Replay-Analytics.
- **Pro, ab 40 $ pro Monat:** Pay-as-you-go, unbegrenzte Events und Log-Aufbewahrung, Export von Sessions und Events, rollenbasierte Berechtigungen, Support per Slack und E-Mail.
- **Enterprise, individuell:** SLA, SSO, On-Premise-Deployment und Self-Hosting auf AWS, GCP oder Azure, individuelle Aufbewahrung und die auf der Seite genannten Compliance-Programme (SOC 2, HIPAA, NIST AI RMF).

Die Seite nennt keine Aufbewahrungsdauer für den Basic-Plan. Self-Hosting außerhalb von Enterprise ist über den Ordner `app/` des Repositorys möglich (API, Dashboard, ClickHouse, Supabase und ein OpenTelemetry-Collector), unter der Elastic License 2.0, die Self-Hosting erlaubt, aber nicht, die Software Dritten als gehosteten Dienst anzubieten.

## Wird AgentOps noch gepflegt?

Prüfen Sie das, bevor Sie es einführen. Stand 2026-12-04:

- Das neueste Release des Python-SDK ist 0.4.21, veröffentlicht am 2025-08-29.
- Die letzten drei Commits im Repository sind vom 2025-10-23, 2026-03-19 und 2026-06-25.
- Das TypeScript-SDK steht bei v0.1.0 (Juni 2025).

Der gehostete Dienst läuft, und das SDK funktioniert weiterhin mit den aufgeführten Integrationen. Agent-Frameworks ändern sich aber monatlich, und eine Instrumentierungsbibliothek, die seit über einem Jahr kein Release veröffentlicht hat, kann neuen Framework-Versionen hinterherhinken. Wenn Sie AgentOps wählen, pinnen Sie Versionen und testen Sie die Integration, auf die Sie angewiesen sind. Wenn Sie neu anfangen, senkt ein aktiv veröffentlichtes Tool oder schlichtes OpenTelemetry dieses Risiko.

## Observability für KI-Agenten: Worauf es ankommt

Observability für KI-Agenten bedeutet, über jeden Lauf genug aufzuzeichnen, um hinterher drei Fragen zu beantworten: Was hat der Agent getan, warum, und was hat es gekostet? Bei einem Agenten ist die Einheit eine Trajektorie, keine Anfrage: Ein Lauf kann viele Modellaufrufe machen, Tools mit Seiteneffekten aufrufen und in Schleifen laufen. Unser Leitfaden zur [Observability von KI-Agenten](/learn/ai-agent-observability) behandelt die Signale ausführlich. Prüfen Sie beim Vergleich von Tools Folgendes:

- **Form der Traces.** Verschachtelte Spans für den Agenten, jeden Modellaufruf und jeden Tool-Aufruf, mit Eingaben und Ausgaben, damit Sie einen Lauf wiedergeben können.
- **Kosten und Tokens** pro Aufruf, pro Lauf und pro Nutzer oder Kunde.
- **Evaluation.** Können Sie Läufe bewerten, Datasets aus Produktions-Traces erstellen und Versionen vergleichen? AgentOps konzentriert sich auf Replay und Kosten; mehrere Alternativen sind rund um Evals gebaut.
- **OpenTelemetry.** Die OpenTelemetry GenAI Semantic Conventions definieren Agent-Spans wie `invoke_agent` und `execute_tool`. Sie sind in ein eigenes Repository umgezogen, dessen erstes eigenständiges Release, v0.1.0, am 2026-11-21 erschien, und haben weiterhin den Status "Development" ([semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai)). Rechnen Sie damit, dass sich Attributnamen ändern.
- **Umgang mit Daten.** Traces enthalten Prompts, abgerufene Dokumente und Tool-Ausgaben, die oft personenbezogene Daten enthalten. Prüfen Sie Aufbewahrung, Schwärzung und Speicherort der Daten, oder hosten Sie selbst.
- **Hosting und Lizenz.** Selbst hostbares Open Source, Source-Available oder nur SaaS.

## AgentOps-Alternativen

Jede Zeile wurde am 2026-12-04 auf der Website oder im Repository des Anbieters geprüft. Die Preise sind Einstiegspreise, keine vollständigen Preislisten.

- **Langfuse.** Open-Source-Observability für LLMs und Agenten mit Tracing, Prompt-Management und Evals. MIT außerhalb der `ee/`-Ordner, mit Docker selbst hostbar, 38.183 GitHub-Sterne. Cloud Hobby ist kostenlos mit 50.000 Units pro Monat; Core kostet 29 $ pro Monat ([Preise](https://langfuse.com/pricing)). Akzeptiert OpenTelemetry-Traces. Der naheliegendste Open-Source-Ersatz für AgentOps.
- **LangSmith.** Die gehostete Plattform von LangChain Inc. für Tracing, Evaluation und Deployment, nutzbar ohne LangChain und mit OpenTelemetry. Developer ist kostenlos für einen Seat mit 5.000 Base-Traces pro Monat; Plus kostet 39 $ pro Seat und Monat ([Preise](https://www.langchain.com/pricing)). Self-Hosting ist eine Enterprise-Option.
- **Arize Phoenix.** Open-Source-Tracing und -Evaluation auf Basis von OpenTelemetry und OpenInference, kostenlos selbst hostbar ohne Funktionseinschränkungen, unter der Elastic License 2.0 (12.533 Sterne). Arize AX, das gehostete Produkt, hat eine kostenlose Stufe mit 25.000 Spans pro Monat und Pro für 50 $ pro Monat ([Preise](https://arize.com/pricing/)).
- **Opik (Comet).** Open-Source-Tracing und -Evaluation unter Apache 2.0, vollständig kostenlos selbst hostbar (23.563 Sterne). Cloud Free umfasst 25.000 Spans pro Monat; Pro kostet 19 $ pro Monat ([Preise](https://www.comet.com/site/pricing/)).
- **Braintrust.** Eine gehostete Evaluations- und Observability-Plattform mit Fokus auf Evals, Datasets und Prompt-Experimenten. Starter ist kostenlos mit 1 GB verarbeiteten Daten; Pro kostet 249 $ pro Monat ([Preise](https://www.braintrust.dev/pricing)). Akzeptiert OpenTelemetry. Die Wahl, wenn Evaluation die Hauptaufgabe ist.
- **Pydantic Logfire.** Eine Observability-Plattform, gebaut als Wrapper um OpenTelemetry, mit einem MIT-SDK und einem Closed-Source-Server (Self-Hosting erfordert eine Enterprise-Lizenz). Personal ist kostenlos mit 10 Millionen Records pro Monat; Team kostet 49 $ pro Monat ([Preise](https://pydantic.dev/pricing)). Gut, wenn Sie Agent-Traces neben Ihren Anwendungs-Traces haben wollen.
- **Laminar.** Open-Source-Observability für KI-Agenten unter Apache 2.0, selbst hostbar (3.546 Sterne). Kostenlose Cloud-Stufe mit 1 GB Daten; Pro kostet 30 $ pro Monat ([Preise](https://www.lmnr.ai/pricing)).
- **Datadog LLM Observability.** Für Teams, die bereits Datadog nutzen. Eine kostenlose Stufe mit bis zu 40.000 LLM-Spans pro Monat; Pro kostet 160 $ pro Monat mit 100.000 LLM-Spans bei jährlicher Abrechnung, und nur LLM-Spans werden berechnet ([Preise](https://www.datadoghq.com/pricing/?product=llm-observability)). Akzeptiert OpenTelemetry-GenAI-Traces.

Zwei frühere Favoriten haben den Besitzer gewechselt: Auf der Website von Helicone heißt es, es "is now part of Experiential Labs" (gehört jetzt zu Experiential Labs), und Traceloop, der Hersteller von OpenLLMetry, gibt an, zu ServiceNow zu wechseln. Beide Projekte bleiben Open Source.

## Die Einschätzung von OpenLegion

Für die meisten Teams, die AgentOps ersetzen, ist die Entscheidung einfach. Wenn Sie Open Source wollen, das Sie selbst hosten können, beginnen Sie mit Langfuse, Phoenix oder Opik. Wenn Evaluation die Hauptaufgabe ist, sehen Sie sich Braintrust oder LangSmith an. Wenn Sie bereits für Datadog zahlen oder Logfire nutzen, behalten Sie die Agent-Traces dort. Instrumentieren Sie in jedem Fall, wo möglich, mit OpenTelemetry, damit ein späterer Anbieterwechsel bedeutet, einen Exporter auszutauschen, nicht Ihren Code.

Eine frühere Version dieser Seite argumentierte, AgentOps sei unsicher, weil sein API-Key in der Umgebung des Agenten liegt. Das war unfair. Ein Observability-Key ist ein Schreib-Key für Telemetrie, und jedes Tool dieser Art braucht einen. Die eigentliche Entscheidung lautet: Welches Tool zeichnet auf, was Sie brauchen, wer speichert Ihre Traces, und wie aktiv wird das Tool gepflegt?

## Wo OpenLegion passt

OpenLegion ist kein Observability-Tool und kann keine Agenten tracen, die Sie anderswo betreiben. OpenLegion Platform ist eine gehostete Runtime, um Agenten in Ihr eigenes Produkt einzubauen, mit einem Workspace pro Kunde. Weil die Platform den Agenten ausführt, zeichnet sie ohne zusätzliche Instrumentierung auf, was jeder Lauf getan hat:

- **Läufe.** Was jeden Lauf ausgelöst hat (eine Nachricht, ein Zeitplan, ein API-Aufruf, eine Freigabe), sein Status und seine Kosten. Die Konsole der Platform zeigt jeden Lauf Schritt für Schritt, mit seinen Modellaufrufen und Aktionen.
- **Aktionen und Belege.** Jeder Seiteneffekt, den der Agent anfordert, wird gespeichert, bevor er ausgeführt wird, mit dem Tool, seiner Eingabe, der Entscheidung der Policy und, sobald erledigt, einem Beleg ([How it works](https://platform.openlegion.ai/docs/how-it-works)).
- **Events.** `run.completed`, `run.failed`, `action.requires_approval` und weitere, lesbar mit `GET /events` und signiert an Ihre Webhooks zugestellt ([Events and recovery](https://docs.openlegion.ai/platform/events-and-recovery)).
- **Kosten pro Kunde.** Läufe, Belege und Nutzungszeilen melden `cost_micro`, und jeder Workspace hat eigene Tages- und Periodenlimits.

Was sie nicht bietet: OpenTelemetry-Export, einen allgemeinen Trace-Viewer für Ihre anderen Dienste oder eine Evaluations-Suite. Wenn Sie auf der Platform bauen und Evals oder dienstübergreifende Traces wollen, würden Sie für den Rest Ihres Stacks weiterhin eines der oben genannten Tools nutzen.

**Wählen Sie AgentOps oder eine der Alternativen oben**, wenn Sie Ihre eigenen Agenten auf einem Framework betreiben und hineinsehen müssen. **Ziehen Sie OpenLegion Platform in Betracht**, wenn Sie einem SaaS-Produkt einen Agenten hinzufügen und Workspaces pro Kunde, Budgets und Freigaben lieber nicht selbst bauen wollen; das Laufprotokoll ist inklusive.

## CTA

**Sehen Sie einen Lauf, seine Aktionen und ihre Belege in einem Test-Workspace.**
[Platform-Quickstart lesen](https://platform.openlegion.ai/docs/quickstart) | [Leitfaden zur Observability von KI-Agenten](/learn/ai-agent-observability) | [Alle Vergleiche ansehen](/comparison)

---

<!-- SCHEMA: FAQPage -->

## Häufig gestellte Fragen

### Wofür wird AgentOps verwendet?

AgentOps wird verwendet, um KI-Agenten zu überwachen und zu debuggen. Das Python-SDK zeichnet LLM-Aufrufe, Tool-Aufrufe und Kosten aus Frameworks wie CrewAI, dem OpenAI Agents SDK, LangChain und AutoGen auf, und das Dashboard gibt jede Session Schritt für Schritt wieder. Entwickler nutzen es, um herauszufinden, warum ein Lauf fehlgeschlagen ist, welcher Schritt langsam war und was ein Lauf gekostet hat.

### Ist AgentOps kostenlos?

Es gibt einen kostenlosen Plan. Basic kostet 0 $ pro Monat für bis zu 5.000 Events. Pro beginnt bei 40 $ pro Monat, Pay-as-you-go, mit unbegrenzten Events und unbegrenzter Aufbewahrung. Enterprise ist individuell und ergänzt SSO, Self-Hosting und On-Premise-Deployment. Das SDK steht unter MIT-Lizenz, und die App lässt sich unter der Elastic License 2.0 selbst hosten (geprüft im Dezember 2026).

### Ist AgentOps Open Source?

Teilweise. Das Python-SDK steht unter MIT-Lizenz. Das Repository enthält im Ordner `app/` außerdem das Dashboard und das API-Backend, deren Lizenzdatei die Elastic License 2.0 ist, eine Source-Available-Lizenz, die Self-Hosting erlaubt, aber nicht den Weiterverkauf als gehosteten Dienst. Das README bezeichnet die App als MIT, prüfen Sie daher die Lizenzdatei der Version, die Sie deployen.

### Nutzt AgentOps OpenTelemetry?

Ja. Laut der AgentOps-Doku basiert das SDK auf OpenTelemetry, und es hängt vom OpenTelemetry-SDK und vom OTLP-Exporter ab. Seine Traces sind Standard-Spans. Die OpenTelemetry GenAI Semantic Conventions für Agent-Spans wie `invoke_agent` und `execute_tool` haben weiterhin den Status Development, daher können sich Attributnamen über Tools hinweg ändern.

### Was sind die besten AgentOps-Alternativen?

Für Open Source und Self-Hosting: Langfuse, Arize Phoenix, Opik und Laminar. Für evaluationslastige Arbeit: Braintrust und LangSmith. Für Teams, die bereits eine Plattform nutzen: Datadog LLM Observability oder Pydantic Logfire. Entscheiden Sie danach, ob Sie Self-Hosting brauchen, wie zentral Evaluation ist und welche Frameworks Sie verwenden.

### Was ist Observability für KI-Agenten?

Observability für KI-Agenten bedeutet, jeden Agent-Lauf so detailliert aufzuzeichnen, dass er sich wiedergeben lässt: jeder Modellaufruf, Tool-Aufruf, jede Eingabe, Ausgabe, Entscheidung, Token-Zahl und die Kosten, verknüpft zu einer Trajektorie. Sie unterscheidet sich vom LLM-Monitoring, weil der Weg eines Agenten zur Laufzeit gewählt wird und viele Schritte und Seiteneffekte umfassen kann. Unser [Leitfaden zur Observability von KI-Agenten](/learn/ai-agent-observability) beschreibt, was Sie erfassen sollten.

### Kann ich AgentOps mit OpenLegion nutzen?

Nicht für Agenten, die auf OpenLegion Platform laufen: AgentOps instrumentiert Python-Code in Ihrem Prozess, und Platform-Agenten laufen auf den Servern von OpenLegion. Die Platform zeichnet Läufe, Aktionen, Belege, Events und Kosten selbst auf. Für Agenten und LLM-Aufrufe, die Sie in Ihren eigenen Diensten ausführen, können Sie weiterhin AgentOps oder eine Alternative nutzen.

## Related Pages

- [Observability für KI-Agenten: Was Sie in Produktion erfassen sollten](/learn/ai-agent-observability)
- [LLM-Observability](/learn/llm-observability)
- [Monitoring von KI-Agenten](/learn/ai-agent-monitoring)
- [Debugging von KI-Agenten](/learn/ai-agent-debugging)
- [LangChain-Alternativen: Frameworks und Plattformen](/comparison/langchain-vs-openlegion)
- [Audit-Log für KI-Agenten](/learn/ai-agent-audit-log)
