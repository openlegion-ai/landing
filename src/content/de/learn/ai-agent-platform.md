---
title: KI-Agenten-Plattform — Sichere Agenten bereitstellen
description: >-
  OpenLegion führt Code in einer temporären Sandbox aus. Halte Zugangsdaten vom Modell fern, lege für bestimmte Tools eine Freigabepflicht fest und setze für jeden Kunden ein Ausgabenlimit.
slug: /learn/ai-agent-platform
primary_keyword: ki-agenten-plattform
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

# Die KI-Agenten-Plattform für die Produktion

Die meisten Teams starten mit einem Framework. Sie verketten LangGraph-Knoten oder CrewAI-Crews, bekommen eine Demo zum Laufen und stoßen dann an eine Wand: Wer verwaltet die Container? Wo liegen die API-Keys? Was hält einen außer Kontrolle geratenen Agenten davon ab, über Nacht 500 $ in Tokens zu verbrennen?

Deine Kunden bleiben in deiner App. Dein Agent ruft deine Funktionen auf. OpenLegion führt den Agenten aus, isoliert den Workspace jedes Kunden und liefert nach Abschluss der Aufgabe einen Beleg. OpenLegion führt Code in einer temporären Sandbox aus.

<!-- SCHEMA: DefinitionBlock -->

> **Was ist eine KI-Agenten-Plattform?**
> Eine KI-Agenten-Plattform ist verwaltete Infrastruktur zum Bereitstellen, Orchestrieren und Governen autonomer KI-Agenten in Produktion. Anders als reine Frameworks übernimmt eine Plattform Isolation, Credential-Verwaltung, Kostenkontrollen und Observability, sodass Teams Agenten ausspielen, ohne DevOps von Grund auf zu bauen.

## Auf einen Blick

- **Plattform, nicht Framework** — OpenLegion verwaltet Läufe, Credentials, Budgets und Freigaben. Sie verwalten Agentenlogik.
- **Credentials im Vault** — Credentials werden außerhalb des Modells injiziert, das immer nur ein Handle hält. Agenten sehen nie rohe Keys.
- **Codeausführung** OpenLegion führt Code in einer temporären Sandbox aus. Websuchen und Seitenabrufe laufen außerhalb dieser Sandbox auf den Servern von OpenLegion.
- **Ein Limit pro Kunde, das deine Pläne abbildet** Gib jedem Workspace ein Monats- und ein Tageslimit, hart oder weich, erneuert an dem Tag, an dem der Plan deines Kunden sich erneuert. Neue Workspaces übernehmen das Standardlimit deiner Vorlage.
- **Modell-Presets** Die App bietet die Modi Fast und Thorough.
- Bei Bedarf fügen Sie selbst einen spezialisierten Agenten hinzu und legen seine Rolle fest.
- **Integriertes Tool-Set** Die Vorlage des Arbeitsbereichs bestimmt, welche Werkzeuge der Agent verwenden darf.
- **Persistentes Agenten-Gedächtnis** — Agenten erinnern sich session-übergreifend per Vektor-Suche, Workspace-Dateien und Fehlerlernen. Kontext wird automatisch verwaltet.

## Verwaltet vs. selbst gehostet: Wann was Sinn ergibt

Die Unterscheidung zwischen KI-Agenten-Frameworks und KI-Agenten-Plattformen zählt am stärksten beim Deployment. Ein Framework gibt Ihnen Bausteine — Agentendefinitionen, Tool-Integrationen, Konversationsmuster. Eine Plattform liefert die Produktionsschicht: Wo Agenten laufen, wie sie auf Credentials zugreifen, was sie davon abhält, aus dem Ruder zu laufen.

**Selbst gehostete Frameworks** (LangGraph, CrewAI, AutoGen) geben Ihnen maximale Kontrolle. Sie besitzen die Infrastruktur. Sie konfigurieren die Container. Sie bauen die Credential-Pipeline. Das funktioniert, wenn Ihr Team dedizierte DevOps-Kapazität hat und bestehende Infrastruktur, mit der Agenten tief integriert werden müssen.

**Verwaltete KI-Agenten-Plattformen** übernehmen die operative Schicht, sodass Ihr Team sich auf Agentenlogik konzentriert. Die archivierte V1-Engine steht unter der PolyForm Perimeter License 1.0.1. OpenLegion betreibt die aktuelle App und die Platform als gehostete Dienste.

Die Frage ist nicht, welches "besser" ist. Es ist die Frage, ob Ihr Team Engineering-Stunden für Agenten-Sicherheitsinfrastruktur oder für die Agenten selbst aufwenden sollte.

### Wann Self-Hosting Sinn ergibt

- Sie haben strikte Datenresidenz-Anforderungen, die jeden Managed Service ausschließen
- Ihre Agenten brauchen tiefe Integration mit bestehender On-Premises-Infrastruktur
- Ihr Team betreibt bereits Kubernetes-Cluster und hat reife DevOps-Praktiken
- Sie müssen die Laufzeitumgebung auf einer Ebene anpassen, die verwaltete Plattformen nicht freilegen

### Wann eine verwaltete KI-Agenten-Plattform Sinn ergibt

- Sie brauchen Agenten in Produktion in Tagen, nicht Monaten
- Ihr Team hat 1–5 Engineers und kann keine Headcount für Infrastruktur abstellen
- Sie brauchen [KI-Agenten-Sicherheits](/learn/ai-agent-security)-Garantien, ohne sie selbst zu bauen
- Sie wollen Kostenkontrollen und Request-Tracing, ohne alles manuell zu instrumentieren

## Das Modell-Preset-System — warum es zählt

Die meisten verwalteten KI-Plattformen machen die Modellwahl zu Ihrem Problem: Provider wählen, Key verdrahten, rotieren, nachjustieren. Das schafft zwei Probleme: Kostenintransparenz und Provider-Lock-in.

Die App bietet die Modi Fast und Thorough.

Das zählt aus drei Gründen:

**Kostentransparenz.** Jeder Workspace meldet verbrauchte, reservierte und verbleibende Credits direkt aus dem Hauptbuch, sodass die Anzeige „Credits übrig“ in deiner UI immer stimmt.

**Modell-Flexibilität.** Im Pro-Tarif der App können Sie Ihren eigenen Modellschlüssel von Anthropic oder OpenAI verwenden.

**Kein Lock-in.** Wenn Sie OpenLegion verlassen, können Sie den Workspace exportieren — Agenten, Aufgaben, Belege und Ergebnisse — und löschen, was zurückbleibt. Es gibt keine proprietäre Modellschicht, von der Sie wegmigrieren müssen.

## Für wen

### Solo-Entwickler, die Agenten-Produkte bauen

Verknüpfe die Anmeldung in deiner App mit einem eigenen, isolierten Workspace für jeden Kunden. Stelle eine Funktion als Tool bereit. An der signierten Anfrage erkennt dein Handler, für welchen Kunden er sie verarbeitet.

### Startup-Teams, die schnell ausliefern

OpenLegion teilt die Preise für die Platform interessierten Partnern direkt mit. [Zur Kurzanleitung für die Platform](https://platform.openlegion.ai/docs/quickstart).

### Enterprise-Sicherheits-Teams

Die Daten jedes Workspace sind in der Datenbank selbst isoliert, und mandantenübergreifende Tests laufen dagegen. Vor der Ausführung speichert die Plattform die Eingaben einer Aktion und prüft sie anhand der Richtlinie der Vorlage. Für abgeschlossene Aktionen gibt es einen Beleg. [KI-Agenten-Sicherheit](/learn/ai-agent-security)

## Produktionsreife: Was OpenLegion übernimmt vs. DIY

| Funktion | DIY (nur Framework) | OpenLegion |
|---|---|---|
| **Agenten-Runtime** | Sie konfigurieren Docker, verwalten Images, übernehmen Networking | OpenLegion führt Code in einer temporären Sandbox aus. |
| **Credential-Verwaltung** | Umgebungsvariablen oder eigene Vault-Integration | Credentials im Vault, außerhalb des Modells injiziert — Agenten sehen nie rohe Keys |
| **Kostenkontrollen** | Manuelles Tracking, keine harten Limits | Ein Limit pro Kunde, das deine Pläne abbildet |
| **Orchestrierung** | Eigene Routing-Logik oder LLM-basiertes Routing | Vor der Ausführung speichert die Plattform die Eingaben einer Aktion und prüft sie anhand der Richtlinie der Vorlage. Für abgeschlossene Aktionen gibt es einen Beleg. |
| **Observability** | LangSmith, Datadog oder eigenes Logging integrieren | Integriertes Dashboard mit Live-Streaming, Kostencharts, Request-Traces |
| **Multi-Channel-Deployment** | Integrationen pro Kanal bauen | Webchat in der App |
| **Browser-Automatisierung** | Playwright/Puppeteer konfigurieren, Chrome-Instanzen verwalten | Interaktive Browserwerkzeuge setzen eine unterstützte Bereitstellung und eine Freigabe für die Website voraus. |
| **Tool-Erweiterbarkeit** | Eigene Integrationen bauen oder LangChain-Tools nutzen | Die Vorlage des Arbeitsbereichs bestimmt, welche Werkzeuge der Agent verwenden darf. |
| **Agenten-Gedächtnis** | Eigenes RAG oder State-Management bauen | Persistentes Vektor-Gedächtnis pro Agent mit automatischer Kontextverwaltung |
| **Modell-Failover** | Eigene Retry-Logik pro Provider | Die App bietet die Modi Fast und Thorough. |

Die Zusammenfassung: Wenn Sie [KI-Agenten-Frameworks](/learn/ai-agent-frameworks) evaluieren und sich dabei ertappen, mehr Infrastruktur als Agentenlogik zu bauen, lösen Sie ein Plattformproblem mit Framework-Werkzeugen. OpenLegion übernimmt die Plattformschicht, damit Sie sich darauf konzentrieren können, was Ihre Agenten tatsächlich tun.

## Integrierte Tool-Erweiterbarkeit

Die Vorlage des Arbeitsbereichs bestimmt, welche Werkzeuge der Agent verwenden darf. Stelle eine Funktion als Tool bereit. An der signierten Anfrage erkennt dein Handler, für welchen Kunden er sie verarbeitet.

Vor der Ausführung speichert die Plattform die Eingaben einer Aktion und prüft sie anhand der Richtlinie der Vorlage. Für abgeschlossene Aktionen gibt es einen Beleg.

## Persistentes Agenten-Gedächtnis

Agenten in OpenLegion pflegen Gedächtnis über Sessions hinweg per Vektor-Suche, Workspace-Dateien und Fehlerlernen. Wenn ein Agent ein Problem antrifft und löst, wird die Lösung gespeichert und in künftigen Sessions wieder aufgerufen — das reduziert wiederholte Fehlschläge und verbessert die Ausführungsqualität über die Zeit.

Das Gedächtnis ist pro Agent gescopt und von jedem anderen Agenten und jedem anderen Workspace isoliert. Automatische Kontextverwaltung hält den Token-Verbrauch effizient, indem nur relevante Erinnerungen für die aktuelle Aufgabe hochgeholt werden, statt ganze Konversationshistorien zu laden.

## Architektur: Eine Policy-Engine vor jeder Aktion

OpenLegion trennt jeden Workspace in vier Vertrauensgrenzen plus eine Ebene für Eigentümer-Entscheidungen:

**Ungeprüfte externe Eingaben.** Sobald ein Lauf nicht vertrauenswürdige Inhalte gelesen hat, kennzeichnet die Plattform weitere Toolaufrufe mit ctx.tainted. Dein Tool kann damit seine Aktionen einschränken.

**Der Lauf des Agenten (untrusted).** OpenLegion führt Code in einer temporären Sandbox aus. Websuchen und Seitenabrufe laufen außerhalb dieser Sandbox auf den Servern von OpenLegion.

**Die Policy-Engine (vertrauenswürdig).** Vor der Ausführung speichert die Plattform die Eingaben einer Aktion und prüft sie anhand der Richtlinie der Vorlage. Für abgeschlossene Aktionen gibt es einen Beleg. Geheimnisse sind im Ruhezustand verschlüsselt und werden außerhalb des Modells vermittelt und eingefügt, das nur ein Handle hält. Ein Leak-Scan prüft die Ausgabe von Tools auf dem Rückweg.

Tools und Vorlagenrichtlinien legen fest, welche Aktionen eine Freigabe erfordern. Ein berechtigter Nutzer prüft die angehaltene Aktion im Workspace.

**Nur interne Control Plane.** Die am stärksten beschränkte Ebene: administrative Operationen wie Agenten anlegen, Tool-Berechtigungen gewähren und Pläne ändern, erreichbar über eine einzige Admin-API, die auf einen einzelnen Workspace begrenzt ist.

Diese Architektur bedeutet, dass [KI-Agenten-Orchestrierung](/learn/ai-agent-orchestration) und Sicherheit keine getrennten Anliegen sind — sie sind dasselbe System.

## Loslegen

```text
1. Mit einer Einladung zu OpenLegion App öffnen Sie einen Arbeitsbereich mit einem Assistenten.
2. Um dem Assistenten eine Aufgabe zu senden, benötigen Sie einen aktiven App-Tarif.
3. Bei Bedarf fügen Sie selbst einen spezialisierten Agenten hinzu und legen seine Rolle fest.
```

[OpenLegion App](/app) ist auf Einladung zugänglich. OpenLegion teilt die Preise für die [Platform](/pricing) interessierten Partnern direkt mit.

## CTA

**Bereit, sichere Agenten bereitzustellen?**
[Zur Kurzanleitung für die Platform](https://platform.openlegion.ai/docs/quickstart) | [Dokumentation der V1-Engine (archiviert)](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## Häufig gestellte Fragen

### Was ist eine KI-Agenten-Plattform?

Eine KI-Agenten-Plattform ist verwaltete Infrastruktur, die die operativen Anliegen beim Betrieb autonomer KI-Agenten übernimmt: Container-Isolation, Credential-Verwaltung, Kostenkontrollen, Orchestrierung und Observability. Sie sitzt über Frameworks wie LangGraph oder CrewAI und liefert die Produktionsschicht, die Frameworks Ihnen überlassen.

### Was ist die beste KI-Agenten-Plattform für die Produktion?

Die beste KI-Agenten-Plattform für die Produktion hängt von Ihren Sicherheits- und Betriebsanforderungen ab. Halte Zugangsdaten vom Modell fern, lege für bestimmte Tools eine Freigabepflicht fest und setze für jeden Kunden ein Ausgabenlimit. Für Teams, die tief im Microsoft-Ökosystem stecken, ist Azure AI Agent Service einen Blick wert. Für maximale Flexibilität mit mehr DIY-Aufwand bietet Self-Hosting von LangGraph mit LangSmith starke Observability.

### Was ist eine Enterprise-KI-Agenten-Plattform?

Eine Enterprise-KI-Agenten-Plattform ergänzt Governance-, Compliance- und Sicherheitskontrollen über grundlegender Agenten-Orchestrierung. Schlüsselanforderungen: Credential-Isolation (Agenten sollten nie rohe API-Keys sehen), Workflow-Nachvollziehbarkeit, Budgetdurchsetzung gegen explodierende Kosten, rollenbasierte Zugriffskontrolle und Deployment-Optionen, die Datenresidenz-Anforderungen unterstützen. OpenLegions Architektur ist für Umgebungen ausgelegt, die diese Kontrollen verlangen.

### Kann ich KI-Agenten mit meinen eigenen API-Keys hosten?

Im Pro-Tarif der App können Sie Ihren eigenen Modellschlüssel von Anthropic oder OpenAI verwenden. Die App bietet die Modi Fast und Thorough.

### Verwaltete vs. selbst gehostete KI-Agenten: Was ist der Unterschied?

Verwaltete KI-Agenten-Plattformen übernehmen für Sie Provisionierung, Credential-Vaulting, Kostenkontrollen und Observability. Selbst gehostet bedeutet, dass Sie ein Framework (LangGraph, CrewAI, AutoGen) auf eigener Infrastruktur ausspielen und diese operativen Schichten selbst bauen. Verwaltet ist schneller in der Produktion und erfordert weniger DevOps-Investition. Selbst gehostet bietet maximale Infrastrukturkontrolle. Die archivierte V1-Engine steht unter der PolyForm Perimeter License 1.0.1. OpenLegion betreibt die aktuelle App und die Platform als gehostete Dienste.

### Wie vergleicht sich OpenLegion mit anderen KI-Agenten-Plattformen?

OpenLegion führt Code in einer temporären Sandbox aus. Halte Zugangsdaten vom Modell fern, lege für bestimmte Tools eine Freigabepflicht fest und setze für jeden Kunden ein Ausgabenlimit. [KI-Agenten-Framework](/learn/ai-agent-frameworks) · [Frameworks-Vergleich](/learn/ai-agent-frameworks)

### Welche Lizenz nutzt OpenLegion?

Der Quellcode der archivierten V1-Engine steht auf [GitHub](https://github.com/openlegion-ai/openlegion) unter der PolyForm Perimeter License 1.0.1. OpenLegion betreibt die aktuelle App und die Platform als gehostete Dienste.

### Wie schnell kann ich meinen ersten Agenten ausspielen?

Mit einer Einladung zu OpenLegion App öffnen Sie einen Arbeitsbereich mit einem Assistenten. Um dem Assistenten eine Aufgabe zu senden, benötigen Sie einen aktiven App-Tarif. [OpenLegion App](/app)

---

## Interne Links

| Anchor-Text | Ziel |
|---|---|
| KI-Agenten-Plattform | /learn/ai-agent-platform |
| KI-Agenten-Orchestrierung | /learn/ai-agent-orchestration |
| KI-Agenten-Frameworks-Vergleich | /learn/ai-agent-frameworks |
| KI-Agenten-Sicherheit | /learn/ai-agent-security |
| OpenClaw-Alternative | /openclaw-alternative |
| OpenLegion vs. OpenClaw | /comparison/openclaw |
| Dokumentation | /docs |
| GitHub | https://github.com/openlegion-ai/openlegion |
