---
title: "Verwaltetes KI-Agenten-Hosting: Sichere Agenten-Flotten bereitstellen"
description: >-
  Verwaltetes KI-Agenten-Hosting von OpenLegion: sichere Agenten-Teams in einer
  gehosteten Web-App mit Vault-Credentials und Pro-Agent-Budgets, ganz ohne
  dedizierten VPS oder eigene Infrastruktur.
slug: /learn/managed-ai-agent-hosting
primary_keyword: verwaltetes ki-agenten-hosting
secondary_keywords:
  - host ai agents
  - managed ai agent platform
  - hosted ai agents
  - ai agent hosting service
  - dedicated vps for ai agents
  - ai agent infrastructure
  - cloud ai agent hosting
  - secure ai agent hosting
date_published: 2026-05
last_updated: 2026-05
schema_types:
  - FAQPage
related:
  - /learn/ai-agent-platform
  - /learn/ai-agent-security
  - /learn/ai-agent-orchestration
  - /comparison
---

# Verwaltetes KI-Agenten-Hosting für sichere Agenten-Flotten

Sie wollten eine KI-Belegschaft. Was Sie bekamen, war ein zweiter Job in DevOps. Verwaltetes KI-Agenten-Hosting gibt diesen Job zurück. Es betreibt die Server, die Isolation, den Credential-Vault und die Budgets, die Ihre Agenten brauchen, sodass Sie nichts davon selbst provisionieren. OpenLegion ist eine gehostete Web-App: mit einem eingeladenen Google-Konto anmelden und loslegen, ohne Installation und ohne dedizierten VPS, mit Ihren Keys in einem Vault, den die Agenten nie berühren, und einem Budget für jeden Agenten standardmäßig. Sie bringen ein Ziel; wir betreiben den Unterbau.

<!-- SCHEMA: DefinitionBlock -->

> **Was ist verwaltetes KI-Agenten-Hosting?**
> Verwaltetes KI-Agenten-Hosting ist ein Dienst, der die Infrastruktur, auf der autonome KI-Agenten laufen, provisioniert, isoliert, absichert und betreibt: Container, Credential-Speicherung, Budgets, Networking und ein Control-Dashboard, sodass ein Team Agenten-Flotten ausspielen kann, ohne diese Infrastruktur selbst zu bauen oder zu warten.

## Auf einen Blick

- Verwaltetes KI-Agenten-Hosting entfernt die Arbeit zwischen Ihnen und einer laufenden Flotte: kein Server-Setup, kein Docker-Tuning, kein Vault zu betreiben.
- Agenten sind dauerhafte Datensätze, keine Server: Einen anzulegen geht sofort, ein untätiger Agent kostet nichts, und ein Workspace kann Hunderte betreiben.
- Credentials liegen in einem Vault und werden außerhalb des Modells injiziert, das immer nur ein Handle hält, sodass ein kompromittierter Agent sie nicht lesen kann.
- Jeder Agent trägt sein eigenes Budget, und jede Arbeitseinheit ist ein festgehaltener Lauf, abgerechnet in Credits.
- Die archivierte V1-Engine steht unter der PolyForm Perimeter License 1.0.1. OpenLegion betreibt die aktuelle App und die Platform als gehostete Dienste.
- [OpenLegion App](/app) ist auf Einladung zugänglich. OpenLegion teilt die Preise für die [Platform](/pricing) interessierten Partnern direkt mit.

## Die versteckten Kosten von „Betreib einfach einen Agenten"

Einen Agenten aufzusetzen ist ein Wochenende. Eine Flotte zu betreiben, der Sie vertrauen können, ist ein Quartal.

Irgendwo zwischen Prototyp und Produktion ändert die Arbeit still ihre Gestalt. Sie hören auf, Prompts zu tunen, und fangen an, Container zu tunen. Sie hören auf, darüber nachzudenken, was der Agent sagen soll, und fangen an, darüber nachzudenken, wo seine API-Keys liegen, was passiert, wenn einer um 3 Uhr morgens in einer Schleife hängt, und wie Sie einen kompromittierten Agenten davon abhalten, die anderen neun zu erreichen. Nichts davon ist die Arbeit, die Sie sich vorgenommen hatten. All das ist die Arbeit, die darüber entscheidet, ob die Agenten sicher laufen gelassen werden können.

Verwaltetes Hosting existiert, um genau diese Schicht zu absorbieren. Mit OpenLegions gehostetem Angebot bekommen Sie:

- **Eine gehostete Web-App** ohne Installation und ohne dedizierten VPS — mit einem eingeladenen Google-Konto anmelden und loslegen.
- **Einen Sandbox-Lauf für jede Aufgabe** — jede Aufgabe läuft bei Bedarf und endet dann, und Code, den der Agent schreibt, hat standardmäßig keinen Netzwerkzugriff.
- **Einen Credential-Vault**, der API-Keys und OAuth-Tokens vollständig außerhalb des Modells hält, das immer nur ein Handle hält.
- **Budgetdurchsetzung pro Agent** mit Hartabschaltungen, sodass ein in einer Schleife hängender Agent keine Überraschungsrechnung erzeugen kann.
- **Ein Control-Dashboard**, um Templates auszuspielen, mit Agenten zu chatten, Kosten und Zustand live zu beobachten und alles zu pausieren, was sich fehlverhält.
- Die Platform misst die Nutzung in Credits und unterstützt Ausgabenlimits pro Kunden-Workspace.

## Verwaltetes Hosting vs. Self-Hosting: Wie man wählt

Die Spalte zum Self-Hosting beschreibt die archivierte V1-Engine. Die aktuelle App und die Platform werden von OpenLegion gehostet.

| Erwägung | Archivierte V1-Engine (PolyForm Perimeter 1.0.1) | Verwaltetes Hosting |
|---|---|---|
| Wer betreibt die Server | Sie | OpenLegion |
| Setup-Zeit | Drei Befehle auf Ihrer Maschine | Mit einem eingeladenen Google-Konto anmelden, nichts zu installieren |
| Credential-Vault | Sie betreiben ihn | Für Sie betrieben, außerhalb des Modells |
| Updates und Patching | Sie pullen und deployen neu | Für Sie eingespielt |
| Datenresidenz | Vollständig auf Ihrer Infrastruktur | Auf der gehosteten Plattform, die wir betreiben |
| Am besten für | Reguliert, air-gapped, volle Kontrolle | Teams, die heute ein laufendes Team wollen |
| Kostenmodell | Ihre eigenen Serverkosten | [OpenLegion App](/app) ist auf Einladung zugänglich. OpenLegion teilt die Preise für die [Platform](/pricing) interessierten Partnern direkt mit. |

Wählen Sie Self-Hosting, wenn Compliance, Datenresidenz oder die vollständige Kontrolle über den Host die Kosten des Betriebs überwiegen. Wählen Sie verwaltetes Hosting, wenn Sie Agenten noch heute Nachmittag bei der Arbeit haben wollen und lieber keinen Vault, keine Runtime und keine Update-Kadenz besitzen möchten. OpenLegion bietet zum Start nur die gehostete Plattform, es gibt also keine selbst gehostete Plattform, zu der man wechseln könnte.

## Was passiert, wenn Sie auf Deploy klicken

Eingeladene Nutzer können dem Assistenten Aufgaben zuweisen und Dateien im Chat prüfen. Mit einem aktiven App-Tarif können Sie Ihrem Workspace nach der Einladung weitere Agenten hinzufügen.

Planen Sie eine wöchentliche Ausführung, wenn Sie regelmäßig einen neuen Bericht erhalten möchten. In einem Produkt mit mehreren Agenten kann die [Orchestrierungsebene](/learn/ai-agent-orchestration) Aufgaben verteilen und deren Fortschritt verfolgen.

## Sicherheit, die Sie nicht selbst bauen müssen

Der schwierigste Teil, Agenten sicher zu hosten, ist der Teil, den Teams am häufigsten überspringen, weil er unsichtbar ist, bis er versagt. OpenLegions verwaltete Ebene erzwingt dieselbe Defense-in-Depth, die im Modell der [KI-Agenten-Sicherheit](/learn/ai-agent-security) beschrieben ist, standardmäßig aktiviert:

- Ein Sandbox-Lauf für jede Aufgabe, ohne langlebigen Agentenprozess, der kompromittiert werden könnte.
- Ein Credential-Vault, der Credentials außerhalb des Modells injiziert, sodass Agenten nie rohe Keys halten.
- Eine Berechtigungsmatrix pro Agent, die regelt, welche Tools, Dateien und Operationen jeder Agent nutzen darf.
- Input-Sanitisierung, SSRF-Schutz und Prompt-Injection-Härtung an jeder Grenze.
- Budget-Obergrenzen pro Agent, die fail-closed sind.

Sie erben diese durch die Anmeldung, nicht durch das Lesen eines Härtungsleitfadens und dessen eigene Umsetzung. Für die Laufzeit darunter siehe die Übersicht zur [KI-Agenten-Plattform](/learn/ai-agent-platform).

## Preise und wofür Sie zahlen

[OpenLegion App](/app) ist auf Einladung zugänglich. OpenLegion teilt die Preise für die [Platform](/pricing) interessierten Partnern direkt mit. Die Platform misst die Nutzung in Credits und unterstützt Ausgabenlimits pro Kunden-Workspace.

## OpenLegions Sicht

Das meiste „KI-Agenten-Hosting" auf dem Markt ist ein geteilter Prozess, der die Agenten aller betreibt, mit Keys in der Konfiguration und ohne echte Budgetdurchsetzung. Das ist für eine Demo in Ordnung und in Produktion gefährlich, denn die Fehlerszenarien, die Sie wirklich etwas kosten (ein geleaktes Credential, eine außer Kontrolle geratene Kostenschleife, ein kompromittierter Agent, der einen anderen Mandanten erreicht), sind genau jene, die geteilte Infrastruktur verschlimmert. Verwaltetes Hosting ist nur dann das Geld wert, wenn es Ihnen Isolation und Credential-Sicherheit erkauft, die Sie sonst von Hand bauen müssten. Unser Standpunkt ist, dass diese Garantien der Standard sein sollten statt eine Stufe, in die man upgraden muss, sodass jeder Plan dieselbe Isolation, denselben Vault und dieselbe Policy-Engine vor jeder Aktion erhält.

## CTA

**Stellen Sie ein sicheres Agenten-Team bereit, ohne die Infrastruktur zu betreiben.**
[Rundgang durch die App](/app) | [Preise ansehen](/pricing) | [Dokumentation der V1-Engine (archiviert)](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## Häufig gestellte Fragen

### Was ist verwaltetes KI-Agenten-Hosting?

Verwaltetes KI-Agenten-Hosting ist ein Dienst, der die Infrastruktur provisioniert und betreibt, die autonome KI-Agenten brauchen: isolierte Container, einen Credential-Vault, Budgetdurchsetzung, Networking und ein Control-Dashboard, sodass ein Team Agenten-Flotten ausspielen und betreiben kann, ohne diese Infrastruktur zu bauen oder zu warten. Bei OpenLegion melden Sie sich mit einem eingeladenen Google-Konto an und legen los — es gibt nichts zu installieren und keinen dedizierten VPS zu mieten.

### Wie unterscheidet sich verwaltetes Hosting vom Self-Hosting von OpenLegion?

OpenLegion ist eine gehostete Web-App, und es gibt zum Start keine selbst gehostete Plattform. Self-Hosting bedeutet allgemein, dass Sie die Server betreiben, den Vault betreiben und Updates selbst einspielen, was zu regulierten oder air-gapped Umgebungen passt. Verwaltetes Hosting bedeutet, dass OpenLegion die Plattform betreibt, den Vault betreibt und sie für Sie patcht. Die archivierte V1-Engine steht unter der PolyForm Perimeter License 1.0.1. OpenLegion betreibt die aktuelle App und die Platform als gehostete Dienste.

### Ist es sicher, KI-Agenten zu hosten, die meine API- und Wallet-Keys halten?

Ja, wenn die Keys nie im Agenten selbst liegen. Bei OpenLegion werden API-Keys und OAuth-Tokens in einem Vault gehalten und außerhalb des Modells injiziert, das immer nur ein Handle hält, sodass selbst ein vollständig kompromittierter Agent das Secret nicht lesen oder exfiltrieren kann. OpenLegion hält weder Wallet-Keys noch Agenten-Gelder.

### Was kostet verwaltetes KI-Agenten-Hosting?

OpenLegion App ist auf Einladung zugänglich. OpenLegion teilt die Preise für die Platform interessierten Partnern direkt mit. Die Platform misst die Nutzung in Credits und unterstützt Ausgabenlimits pro Kunden-Workspace.

### Muss ich Docker oder DevOps kennen, um verwaltetes Hosting zu nutzen?

Nein. OpenLegion ist eine gehostete Web-App: mit einem eingeladenen Google-Konto anmelden und loslegen — es gibt nichts zu installieren. Sie arbeiten über ein Dashboard: Sie beschreiben das gewünschte Team, und der Assistent erstellt die nötigen Teammitglieder. Docker, Python und Server-Administration gehören überhaupt nicht dazu.

### Kann ich später von verwaltetem Hosting zu Self-Hosting wechseln?

Zum Start nicht. Die archivierte V1-Engine steht unter der PolyForm Perimeter License 1.0.1. OpenLegion betreibt die aktuelle App und die Platform als gehostete Dienste.

### Wie viele Agenten kann ich in einem verwalteten Plan hosten?

Mit einem aktiven App-Tarif können Sie Ihrem Workspace nach der Einladung weitere Agenten hinzufügen.
