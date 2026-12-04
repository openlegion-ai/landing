---
title: "AgentOps : fonctionnalités, tarifs et alternatives (2026)"
description: "Ce que fait AgentOps, son SDK, ses tarifs, son rythme de versions, sa place en observabilité des agents IA et ses alternatives. Vérifié en décembre 2026."
slug: /comparison/agentops
primary_keyword: agentops
secondary_keywords:
  - alternatives à agentops
  - alternative à agentops
  - tarifs agentops
  - observabilité des agents ia
  - agentops vs langfuse
  - concurrents d'agentops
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

# AgentOps : fonctionnalités, tarifs et alternatives à AgentOps

AgentOps est un outil d'observabilité pour agents IA : un SDK Python qui enregistre ce que font vos agents et un tableau de bord qui rejoue chaque exécution avec ses appels au LLM, ses appels d'outils et son coût. Cette page explique comment il fonctionne, ce qu'il coûte, à quel rythme il est maintenu et quelles alternatives à AgentOps envisager pour l'observabilité des agents IA. Chaque information sur AgentOps et les autres outils a été vérifiée sur leurs propres sites le 2026-12-04.

<!-- SCHEMA: DefinitionBlock -->

> **Qu'est-ce qu'AgentOps ?**
> AgentOps est une plateforme d'observabilité et de débogage pour agents IA, éditée par AgentOps-AI. Son SDK open source (MIT, Python) instrumente les frameworks d'agents et les clients LLM et envoie des traces au tableau de bord AgentOps, qui affiche des replays de sessions, des graphes d'exécution, le nombre de tokens et le coût. Son README indique qu'il aide les développeurs à « build, evaluate, and monitor AI agents » (créer, évaluer et surveiller des agents IA). Le SDK est construit sur OpenTelemetry.

## AgentOps en bref

| | AgentOps (vérifié le 2026-12-04) |
|---|---|
| **Ce que c'est** | SDK d'observabilité et tableau de bord hébergé pour les exécutions d'agents |
| **Fonctionnalités principales** | Replay de sessions et de traces (« time travel debugging », débogage par retour dans le temps), graphes d'exécution, suivi des tokens et des coûts, fine-tuning sur les complétions enregistrées |
| **SDK** | Paquet Python `agentops` ; un SDK TypeScript (`agentops` sur npm, v0.1.0) |
| **Instrumentation** | Basée sur OpenTelemetry ; décorateurs comme `@agent`, `@tool`, `@trace` |
| **Intégrations** | OpenAI, Anthropic, OpenAI Agents SDK, CrewAI, AutoGen/AG2, LangChain, LangGraph, LlamaIndex, Google ADK, Agno, Haystack, LiteLLM, Smolagents et d'autres |
| **Licence** | SDK : MIT. Le fichier `app/LICENSE` de l'application auto-hébergeable est l'Elastic License 2.0 (le README indique MIT) |
| **Dernière version Python** | 0.4.21, 2025-08-29 |
| **GitHub** | 5 985 étoiles, 665 forks |
| **Prix** | Basic gratuit jusqu'à 5 000 événements ; Pro à partir de 40 $ par mois ; Enterprise sur devis |

Sources : [GitHub d'AgentOps](https://github.com/AgentOps-AI/agentops), [PyPI](https://pypi.org/project/agentops/), [documentation AgentOps](https://docs.agentops.ai/), [agentops.ai](https://www.agentops.ai/).

## Comment fonctionne AgentOps

Vous installez le SDK et appelez `agentops.init()` avec une clé d'API, passée directement ou lue dans la variable d'environnement `AGENTOPS_API_KEY` ([quickstart](https://docs.agentops.ai/v2/quickstart)). À partir de là, les clients LLM et frameworks pris en charge sont instrumentés automatiquement, et leurs appels apparaissent comme des spans dans une trace.

Pour votre propre code, le SDK fournit des décorateurs. `@agent`, `@task`, `@workflow`, `@tool` et `@trace` marquent des fonctions pour qu'elles apparaissent dans l'arbre de la trace avec leurs entrées, leurs sorties et leur durée. L'ancien décorateur `@session` est déprécié au profit de `@trace`. Si vous désactivez les sessions automatiques (`auto_start_session=False`), rien n'est enregistré tant que vous ne démarrez pas vous-même une trace.

Comme le SDK est construit sur OpenTelemetry ([concepts de base](https://docs.agentops.ai/v2/concepts/core-concepts)), ce qu'il enregistre, ce sont des spans standard. Le tableau de bord les transforme en vue de session : une chronologie de chaque appel au LLM et de chaque appel d'outil, les prompts et les complétions, le nombre de tokens, la latence et le coût estimé, ainsi qu'un graphe des relations entre les étapes.

AgentOps observe ; il n'exécute pas vos agents. Votre framework exécute toujours la boucle, détient les identifiants et décide de ce que chaque outil peut faire. Il est donc facile de l'ajouter à un système existant, et il couvre le framework que vous utilisez déjà, quel qu'il soit.

## Tarifs d'AgentOps

D'après la section tarifs d'[agentops.ai](https://www.agentops.ai/), consultée en décembre 2026 (l'ancienne URL `/pricing` renvoie désormais une 404) :

- **Basic, 0 $ par mois :** jusqu'à 5 000 événements, le SDK, le suivi des coûts et l'analyse des replays.
- **Pro, à partir de 40 $ par mois :** paiement à l'usage, événements et rétention des logs illimités, export des sessions et des événements, permissions par rôle, support par Slack et par e-mail.
- **Enterprise, sur devis :** SLA, SSO, déploiement on-premise et auto-hébergement sur AWS, GCP ou Azure, rétention personnalisée, et les programmes de conformité listés sur la page (SOC 2, HIPAA, NIST AI RMF).

La page n'indique pas la durée de rétention du plan Basic. En dehors d'Enterprise, l'auto-hébergement est possible depuis le dossier `app/` du dépôt (API, tableau de bord, ClickHouse, Supabase et un collecteur OpenTelemetry), sous l'Elastic License 2.0, qui autorise l'auto-hébergement mais pas la fourniture du logiciel à des tiers sous forme de service hébergé.

## AgentOps est-il encore maintenu ?

Vérifiez-le avant de l'adopter. Au 2026-12-04 :

- La dernière version du SDK Python est la 0.4.21, publiée le 2025-08-29.
- Les trois derniers commits du dépôt datent du 2025-10-23, du 2026-03-19 et du 2026-06-25.
- Le SDK TypeScript en est à la v0.1.0 (juin 2025).

Le service hébergé fonctionne, et le SDK marche toujours avec les intégrations qu'il liste. Mais les frameworks d'agents changent tous les mois, et une bibliothèque d'instrumentation qui n'a publié aucune version depuis plus d'un an peut prendre du retard sur les nouvelles versions des frameworks. Si vous choisissez AgentOps, figez les versions et testez l'intégration dont vous dépendez. Si vous partez de zéro, un outil publié activement, ou OpenTelemetry seul, réduit ce risque.

## Observabilité des agents IA : ce qu'il faut regarder

L'observabilité des agents IA consiste à enregistrer suffisamment d'informations sur chaque exécution pour répondre ensuite à trois questions : qu'a fait l'agent, pourquoi, et combien cela a-t-il coûté. Pour un agent, l'unité est une trajectoire, pas une requête : une exécution peut faire de nombreux appels au modèle, appeler des outils qui ont des effets de bord, et boucler. Notre guide sur l'[observabilité des agents IA](/learn/ai-agent-observability) détaille ces signaux. Pour comparer les outils, vérifiez les points suivants :

- **Forme des traces.** Des spans imbriqués pour l'agent, chaque appel au modèle et chaque appel d'outil, avec entrées et sorties, pour pouvoir rejouer une exécution.
- **Coût et tokens** par appel, par exécution et par utilisateur ou client.
- **Évaluation.** Pouvez-vous noter des exécutions, constituer des datasets à partir de traces de production et comparer des versions ? AgentOps se concentre sur le replay et le coût ; plusieurs alternatives sont construites autour des evals.
- **OpenTelemetry.** Les conventions sémantiques GenAI d'OpenTelemetry définissent des spans d'agent comme `invoke_agent` et `execute_tool`. Elles ont été déplacées dans leur propre dépôt, dont la première version autonome, la v0.1.0, est sortie le 2026-11-21, et elles sont toujours au statut « Development » ([semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai)). Attendez-vous à ce que les noms d'attributs changent.
- **Traitement des données.** Les traces contiennent des prompts, des documents récupérés et des sorties d'outils, qui incluent souvent des données personnelles. Vérifiez la rétention, le masquage et le lieu de stockage des données, ou auto-hébergez.
- **Hébergement et licence.** Open source auto-hébergeable, source-available, ou SaaS uniquement.

## Alternatives à AgentOps

Chaque ligne a été vérifiée sur le site ou le dépôt de l'éditeur le 2026-12-04. Les prix sont des prix d'entrée, pas des grilles tarifaires complètes.

- **Langfuse.** Observabilité open source pour LLM et agents, avec traces, gestion des prompts et evals. MIT hors de ses dossiers `ee/`, auto-hébergeable avec Docker, 38 183 étoiles sur GitHub. Cloud Hobby est gratuit avec 50 000 unités par mois ; Core coûte 29 $ par mois ([tarifs](https://langfuse.com/pricing)). Accepte les traces OpenTelemetry. Le remplaçant open source le plus proche d'AgentOps.
- **LangSmith.** La plateforme hébergée de traçage, d'évaluation et de déploiement de LangChain Inc., utilisable sans LangChain et avec OpenTelemetry. Developer est gratuit pour un siège avec 5 000 traces de base par mois ; Plus coûte 39 $ par siège et par mois ([tarifs](https://www.langchain.com/pricing)). L'auto-hébergement est une option Enterprise.
- **Arize Phoenix.** Traçage et évaluation open source construits sur OpenTelemetry et OpenInference, gratuit en auto-hébergement sans limite de fonctionnalités, sous Elastic License 2.0 (12 533 étoiles). Arize AX, le produit hébergé, propose une offre gratuite avec 25 000 spans par mois et Pro à 50 $ par mois ([tarifs](https://arize.com/pricing/)).
- **Opik (Comet).** Traçage et évaluation open source sous Apache 2.0, entièrement gratuit en auto-hébergement (23 563 étoiles). Cloud Free inclut 25 000 spans par mois ; Pro coûte 19 $ par mois ([tarifs](https://www.comet.com/site/pricing/)).
- **Braintrust.** Une plateforme hébergée d'évaluation et d'observabilité centrée sur les evals, les datasets et les expériences sur les prompts. Starter est gratuit avec 1 Go de données traitées ; Pro coûte 249 $ par mois ([tarifs](https://www.braintrust.dev/pricing)). Accepte OpenTelemetry. À choisir quand l'évaluation est la tâche principale.
- **Pydantic Logfire.** Une plateforme d'observabilité conçue comme une surcouche d'OpenTelemetry, avec un SDK MIT et un serveur propriétaire (l'auto-hébergement exige une licence entreprise). Personal est gratuit avec 10 millions d'enregistrements par mois ; Team coûte 49 $ par mois ([tarifs](https://pydantic.dev/pricing)). Un bon choix si vous voulez les traces d'agents à côté des traces de votre application.
- **Laminar.** Observabilité open source pour agents IA sous Apache 2.0, auto-hébergeable (3 546 étoiles). Offre cloud gratuite avec 1 Go de données ; Pro coûte 30 $ par mois ([tarifs](https://www.lmnr.ai/pricing)).
- **Datadog LLM Observability.** Pour les équipes déjà sur Datadog. Une offre gratuite jusqu'à 40 000 spans LLM par mois ; Pro coûte 160 $ par mois avec 100 000 spans LLM, facturé annuellement, et seuls les spans LLM sont facturés ([tarifs](https://www.datadoghq.com/pricing/?product=llm-observability)). Accepte les traces GenAI OpenTelemetry.

Deux anciens favoris ont changé de mains : le site de Helicone indique qu'il « is now part of Experiential Labs » (fait désormais partie d'Experiential Labs), et Traceloop, l'éditeur d'OpenLLMetry, annonce rejoindre ServiceNow. Les deux projets restent open source.

## L'avis d'OpenLegion

Pour la plupart des équipes qui remplacent AgentOps, la décision est simple. Si vous voulez de l'open source auto-hébergeable, commencez par Langfuse, Phoenix ou Opik. Si l'évaluation est la tâche principale, regardez Braintrust ou LangSmith. Si vous payez déjà Datadog ou utilisez Logfire, gardez-y les traces d'agents. Dans tous les cas, instrumentez avec OpenTelemetry quand c'est possible, pour que changer de fournisseur plus tard revienne à changer un exporter, pas votre code.

Une version antérieure de cette page soutenait qu'AgentOps n'était pas sûr parce que sa clé d'API se trouve dans l'environnement de l'agent. C'était injuste. Une clé d'observabilité est une clé d'écriture pour la télémétrie, et tout outil de ce type en a besoin d'une. La vraie décision porte sur l'outil qui enregistre ce dont vous avez besoin, sur qui stocke vos traces, et sur le rythme auquel l'outil est maintenu.

## Où se situe OpenLegion

OpenLegion n'est pas un outil d'observabilité, et il ne peut pas tracer des agents que vous exécutez ailleurs. OpenLegion Platform est un runtime hébergé pour intégrer des agents dans votre propre produit, avec un espace de travail par client. Comme c'est la Platform qui exécute l'agent, elle enregistre ce qu'a fait chaque exécution sans instrumentation supplémentaire :

- **Exécutions.** Ce qui a déclenché chaque exécution (un message, une planification, un appel d'API, une approbation), son statut et son coût. La console de la Platform affiche chaque exécution étape par étape, avec ses appels au modèle et ses actions.
- **Actions et reçus.** Chaque effet de bord demandé par l'agent est enregistré avant son exécution, avec l'outil, son entrée, la décision de la politique et, une fois l'action terminée, un reçu ([How it works](https://platform.openlegion.ai/docs/how-it-works)).
- **Événements.** `run.completed`, `run.failed`, `action.requires_approval` et d'autres, lisibles avec `GET /events` et livrés signés à vos webhooks ([Events and recovery](https://docs.openlegion.ai/platform/events-and-recovery)).
- **Coût par client.** Les exécutions, les reçus et les lignes d'usage indiquent `cost_micro`, et chaque espace de travail a ses propres plafonds quotidiens et par période.

Ce qu'elle n'offre pas : l'export OpenTelemetry, un visualiseur de traces général pour vos autres services, ni une suite d'évaluation. Si vous construisez sur la Platform et voulez des evals ou des traces entre services, vous utiliserez toujours l'un des outils ci-dessus pour le reste de votre stack.

**Choisissez AgentOps ou l'une des alternatives ci-dessus** quand vous exécutez vos propres agents sur un framework et devez voir ce qui s'y passe. **Envisagez OpenLegion Platform** quand vous ajoutez un agent à un produit SaaS et préférez ne pas construire vous-même les espaces de travail par client, les budgets et les approbations, avec le registre des exécutions inclus.

## CTA

**Voyez une exécution, ses actions et leurs reçus dans un espace de travail de test.**
[Lire le quickstart de la Platform](https://platform.openlegion.ai/docs/quickstart) | [Guide de l'observabilité des agents IA](/learn/ai-agent-observability) | [Voir tous les comparatifs](/comparison)

---

<!-- SCHEMA: FAQPage -->

## Questions fréquentes

### À quoi sert AgentOps ?

AgentOps sert à surveiller et déboguer des agents IA. Son SDK Python enregistre les appels au LLM, les appels d'outils et les coûts de frameworks comme CrewAI, l'OpenAI Agents SDK, LangChain et AutoGen, et son tableau de bord rejoue chaque session étape par étape. Les développeurs l'utilisent pour comprendre pourquoi une exécution a échoué, quelle étape a été lente et ce qu'une exécution a coûté.

### AgentOps est-il gratuit ?

Il dispose d'un plan gratuit. Basic coûte 0 $ par mois jusqu'à 5 000 événements. Pro commence à 40 $ par mois, en paiement à l'usage, avec événements et rétention illimités. Enterprise est sur devis et ajoute le SSO, l'auto-hébergement et le déploiement on-premise. Le SDK est sous licence MIT, et l'application peut être auto-hébergée sous l'Elastic License 2.0 (vérifié en décembre 2026).

### AgentOps est-il open source ?

En partie. Le SDK Python est sous licence MIT. Le dépôt contient aussi le tableau de bord et le backend d'API dans son dossier `app/`, dont le fichier de licence est l'Elastic License 2.0, une licence source-available qui autorise l'auto-hébergement mais pas la revente sous forme de service hébergé. Le README décrit l'application comme MIT : vérifiez donc le fichier de licence de la version que vous déployez.

### AgentOps utilise-t-il OpenTelemetry ?

Oui. La documentation d'AgentOps indique que le SDK est construit sur OpenTelemetry, et il dépend du SDK OpenTelemetry et de l'exportateur OTLP. Ses traces sont des spans standard. Les conventions sémantiques GenAI d'OpenTelemetry pour les spans d'agent, comme `invoke_agent` et `execute_tool`, sont toujours au statut Development, donc les noms d'attributs entre outils peuvent changer.

### Quelles sont les meilleures alternatives à AgentOps ?

Pour l'open source et l'auto-hébergement : Langfuse, Arize Phoenix, Opik et Laminar. Pour un travail centré sur l'évaluation : Braintrust et LangSmith. Pour les équipes déjà sur une plateforme : Datadog LLM Observability ou Pydantic Logfire. Choisissez selon votre besoin d'auto-hébergement, la place de l'évaluation et les frameworks que vous utilisez.

### Qu'est-ce que l'observabilité des agents IA ?

L'observabilité des agents IA consiste à enregistrer chaque exécution d'un agent avec assez de détails pour la rejouer : chaque appel au modèle, appel d'outil, entrée, sortie, décision, nombre de tokens et coût, reliés en une seule trajectoire. Elle diffère du monitoring de LLM parce que le chemin d'un agent est choisi à l'exécution et peut comporter de nombreuses étapes et effets de bord. Notre [guide de l'observabilité des agents IA](/learn/ai-agent-observability) détaille ce qu'il faut suivre.

### Puis-je utiliser AgentOps avec OpenLegion ?

Pas pour les agents qui s'exécutent sur OpenLegion Platform : AgentOps instrumente du code Python dans votre processus, et les agents de la Platform s'exécutent sur les serveurs d'OpenLegion. La Platform enregistre elle-même les exécutions, les actions, les reçus, les événements et les coûts. Vous pouvez toujours utiliser AgentOps ou une alternative pour les agents et les appels LLM que vous exécutez dans vos propres services.

## Related Pages

- [Observabilité des agents IA : ce qu'il faut suivre en production](/learn/ai-agent-observability)
- [Observabilité des LLM](/learn/llm-observability)
- [Monitoring des agents IA](/learn/ai-agent-monitoring)
- [Débogage des agents IA](/learn/ai-agent-debugging)
- [Alternatives à LangChain : frameworks et plateformes](/comparison/langchain-vs-openlegion)
- [Journal d'audit des agents IA](/learn/ai-agent-audit-log)
