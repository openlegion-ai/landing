---
title: Plateforme d'agents IA — Déployer des agents sécurisés
description: >-
  OpenLegion exécute le code dans un bac à sable temporaire. Gardez les identifiants hors du modèle, exigez une approbation pour certains outils et fixez un plafond de dépenses par client.
slug: /learn/ai-agent-platform
primary_keyword: plateforme d'agents IA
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

# La plateforme d'agents IA conçue pour la production

La plupart des équipes commencent par un framework. Elles enchaînent des nœuds LangGraph ou des crews CrewAI, font fonctionner une démo, puis se heurtent à un mur : qui gère les conteneurs ? Où vont les clés API ? Qu'est-ce qui empêche un agent voyou de brûler 500 $ en jetons du jour au lendemain ?

Vos clients restent dans votre application. Votre agent appelle vos fonctions. OpenLegion exécute l’agent, isole l’espace de travail de chaque client et renvoie un reçu une fois la tâche terminée. OpenLegion exécute le code dans un bac à sable temporaire.

<!-- SCHEMA: DefinitionBlock -->

> **Qu'est-ce qu'une plateforme d'agents IA ?**
> Une plateforme d'agents IA est une infrastructure managée pour déployer, orchestrer et gouverner des agents IA autonomes en production. Contrairement aux frameworks bruts, une plateforme gère l'isolation, la gestion des identifiants, les contrôles de coûts et l'observabilité afin que les équipes livrent des agents sans construire le DevOps de zéro.

## En bref

- **Plateforme, pas framework** — OpenLegion gère les exécutions, les identifiants, les budgets et les approbations. Vous gérez la logique d'agent.
- **Identifiants conservés en coffre-fort** — Les identifiants sont injectés hors du modèle, qui ne détient jamais qu'une référence. Les agents ne voient jamais les clés brutes.
- **Exécution du code** OpenLegion exécute le code dans un bac à sable temporaire. La recherche sur le Web et la récupération de pages s’effectuent sur les serveurs d’OpenLegion, en dehors de ce bac à sable.
- **Un plafond par client qui reflète vos forfaits** Donnez à chaque espace de travail un plafond mensuel et un plafond quotidien, stricts ou souples, qui se renouvellent le jour où le forfait de votre client se renouvelle. Les nouveaux espaces de travail reprennent le plafond par défaut de votre modèle.
- **Préréglages de modèles** L’application propose les modes Fast et Thorough.
- Vous pouvez ajouter un agent spécialisé et définir son rôle lorsque le travail le demande.
- **Boîte à outils intégrée** Le modèle de configuration de l’espace de travail détermine les outils auxquels l’agent a accès.
- **Mémoire d'agent persistante** — Les agents se souviennent entre les sessions avec recherche vectorielle, fichiers d'espace de travail et apprentissages d'erreurs. Contexte géré automatiquement.

## Managé vs auto-hébergé : quand chacun a du sens

La distinction entre frameworks d'agents IA et plateformes d'agents IA importe surtout au moment du déploiement. Un framework vous donne les briques — définitions d'agents, intégrations d'outils, patrons de conversation. Une plateforme vous donne la couche de production : où s'exécutent les agents, comment ils accèdent aux identifiants, ce qui les empêche de partir en vrille.

**Les frameworks auto-hébergés** (LangGraph, CrewAI, AutoGen) vous donnent un contrôle maximal. Vous possédez l'infrastructure. Vous configurez les conteneurs. Vous construisez le pipeline d'identifiants. Cela fonctionne lorsque votre équipe a une capacité DevOps dédiée et une infrastructure existante avec laquelle les agents doivent s'intégrer profondément.

**Les plateformes d'agents IA managées** gèrent la couche opérationnelle pour que votre équipe se concentre sur la logique d'agent. Le moteur V1 est archivé et son code reste disponible sous licence PolyForm Perimeter License 1.0.1. OpenLegion héberge l’App et la Platform actuelles.

La question n'est pas de savoir lequel est « meilleur ». C'est de savoir si votre équipe doit dépenser des heures d'ingénierie sur l'infrastructure de sécurité d'agents ou sur les agents eux-mêmes.

### Quand l'auto-hébergé a du sens

- Vous avez des exigences strictes de résidence des données qui excluent tout service managé
- Vos agents ont besoin d'une intégration profonde avec une infrastructure on-prem existante
- Votre équipe opère déjà des clusters Kubernetes et a des pratiques DevOps matures
- Vous devez personnaliser l'environnement runtime à un niveau que les plateformes managées n'exposent pas

### Quand une plateforme d'agents IA managée a du sens

- Vous avez besoin d'agents en production en quelques jours, pas en quelques mois
- Votre équipe compte 1 à 5 ingénieurs et ne peut pas dédier d'effectif à l'infrastructure
- Vous avez besoin de garanties de [sécurité des agents IA](/learn/ai-agent-security) sans les construire vous-même
- Vous voulez des contrôles de coûts et du traçage de requêtes sans tout instrumenter manuellement

## Le système de préréglages de modèles — pourquoi cela importe

La plupart des plateformes IA managées font du choix du modèle votre problème : choisir un fournisseur, câbler une clé, la faire tourner, réajuster quand elle change. Cela crée deux problèmes : opacité des coûts et verrouillage fournisseur.

L’application propose les modes Fast et Thorough.

Cela compte pour trois raisons :

**Transparence des coûts.** Chaque espace de travail indique les crédits utilisés, réservés et restants directement depuis le registre, de sorte que les « crédits restants » dans votre UI sont toujours exacts.

**Flexibilité du modèle.** Avec la formule Pro de l’application, vous pouvez utiliser votre propre clé de modèle Anthropic ou OpenAI.

**Pas de verrouillage.** Si vous quittez OpenLegion, vous pouvez exporter l'espace de travail — agents, tâches, reçus et livrables — et effacer ce qui reste. Aucune couche de modèle propriétaire à migrer.

## Pour qui c'est conçu

### Développeurs solo construisant des produits d'agents

À la connexion, dirigez chaque client vers son propre espace de travail isolé dans votre application. Exposez une fonction sous forme d’outil. Votre code peut identifier le client concerné grâce à la requête signée.

### Équipes startup en livraison rapide

OpenLegion communique les tarifs de la Platform aux partenaires intéressés. [Guide de démarrage de la Platform](https://platform.openlegion.ai/docs/quickstart).

### Équipes de sécurité d'entreprise

Les données de chaque espace de travail sont isolées dans la base de données elle-même, et des tests inter-locataires s'exécutent contre elle. Avant d’exécuter une action, la plateforme enregistre ses paramètres et les vérifie selon la politique du modèle d’agent. Les actions terminées ont un reçu. [Sécurité des agents IA](/learn/ai-agent-security)

## Prêt pour la production : ce qu'OpenLegion gère vs DIY

| Capacité | DIY (framework uniquement) | OpenLegion |
|---|---|---|
| **Runtime d'agent** | Vous configurez Docker, gérez les images, gérez le réseau | OpenLegion exécute le code dans un bac à sable temporaire. |
| **Gestion des identifiants** | Variables d'environnement ou intégration de coffre-fort personnalisée | Identifiants en coffre-fort injectés hors du modèle — les agents ne voient jamais les clés brutes |
| **Contrôles de coûts** | Suivi manuel, pas de limites strictes | Un plafond par client qui reflète vos forfaits |
| **Orchestration** | Coder votre propre logique de routage ou utiliser un routage basé LLM | Avant d’exécuter une action, la plateforme enregistre ses paramètres et les vérifie selon la politique du modèle d’agent. Les actions terminées ont un reçu. |
| **Observabilité** | Intégrer LangSmith, Datadog ou un journal personnalisé | Tableau de bord intégré avec streaming en direct, graphiques de coûts, traces de requêtes |
| **Déploiement multi-canal** | Construire des intégrations par canal | Chat web dans l’App |
| **Automatisation de navigateur** | Configurer Playwright/Puppeteer, gérer les instances Chrome | Les outils de navigation interactive nécessitent un déploiement compatible et une autorisation pour le site. |
| **Extensibilité d'outils** | Construire des intégrations personnalisées ou utiliser les outils LangChain | Le modèle de configuration de l’espace de travail détermine les outils auxquels l’agent a accès. |
| **Mémoire d'agent** | Construire RAG personnalisé ou gestion d'état | Mémoire vectorielle persistante par agent avec gestion automatique du contexte |
| **Failover de modèle** | Logique de réessai personnalisée par fournisseur | L’application propose les modes Fast et Thorough. |

Le résumé : si vous évaluez des [frameworks d'agents IA](/learn/ai-agent-frameworks) et vous retrouvez à construire plus d'infrastructure que de logique d'agent, vous résolvez un problème de plateforme avec des outils de framework. OpenLegion gère la couche plateforme afin que vous puissiez vous concentrer sur ce que vos agents font réellement.

## Extensibilité d'outils intégrée

Le modèle de configuration de l’espace de travail détermine les outils auxquels l’agent a accès. Exposez une fonction sous forme d’outil. Votre code peut identifier le client concerné grâce à la requête signée.

Avant d’exécuter une action, la plateforme enregistre ses paramètres et les vérifie selon la politique du modèle d’agent. Les actions terminées ont un reçu.

## Mémoire d'agent persistante

Les agents dans OpenLegion maintiennent une mémoire entre les sessions en utilisant la recherche vectorielle, les fichiers d'espace de travail et les apprentissages d'erreurs. Lorsqu'un agent rencontre un problème et le résout, la solution est stockée et rappelée dans les sessions futures — réduisant les échecs répétés et améliorant la qualité d'exécution au fil du temps.

La mémoire est délimitée par agent et isolée de tout autre agent et de tout autre espace de travail. La gestion automatique du contexte garde l'usage des jetons efficace en remontant uniquement les souvenirs pertinents pour la tâche actuelle, plutôt que de charger des historiques de conversation entiers.

## Architecture : un moteur de politiques devant chaque action

OpenLegion sépare chaque espace de travail en quatre frontières de confiance plus un niveau de décision du propriétaire :

**Entrée externe non fiable.** Lorsqu’une exécution lit du contenu non fiable, la Platform signale les appels d’outils suivants avec ctx.tainted. Votre outil peut alors restreindre ses actions.

**L'exécution de l'agent (non fiable).** OpenLegion exécute le code dans un bac à sable temporaire. La recherche sur le Web et la récupération de pages s’effectuent sur les serveurs d’OpenLegion, en dehors de ce bac à sable.

**Le moteur de politiques (fiable).** Avant d’exécuter une action, la plateforme enregistre ses paramètres et les vérifie selon la politique du modèle d’agent. Les actions terminées ont un reçu. Les secrets sont chiffrés au repos, relayés et injectés en dehors du modèle, qui ne détient qu'un handle. Une analyse de fuite contrôle la sortie des outils au retour.

Les outils et les règles du modèle d’agent déterminent quelles actions nécessitent une approbation. Une personne habilitée examine l’action en attente dans l’espace de travail.

**Plan de contrôle interne uniquement.** Le niveau le plus restreint : les opérations administratives comme créer des agents, accorder des autorisations d'outils et changer de forfait, atteintes via une seule API d'administration délimitée à un espace de travail.

Cette architecture signifie que l'[orchestration d'agents IA](/learn/ai-agent-orchestration) et la sécurité ne sont pas des préoccupations séparées — elles sont le même système.

## Démarrer

```text
1. Une invitation à OpenLegion App donne accès à un espace de travail avec un seul assistant.
2. Un abonnement actif à l’application est nécessaire pour envoyer une tâche à l’assistant.
3. Vous pouvez ajouter un agent spécialisé et définir son rôle lorsque le travail le demande.
```

L’accès à [OpenLegion App](/app) se fait sur invitation. OpenLegion communique les tarifs de la [Platform](/pricing) aux partenaires intéressés.

## CTA

**Prêt à déployer des agents sécurisés ?**
[Guide de démarrage de la Platform](https://platform.openlegion.ai/docs/quickstart) | [Documentation du moteur V1 (archivée)](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## Questions fréquemment posées

### Qu'est-ce qu'une plateforme d'agents IA ?

Une plateforme d'agents IA est une infrastructure managée qui gère les préoccupations opérationnelles de l'exécution d'agents IA autonomes : isolation par conteneur, gestion des identifiants, contrôles de coûts, orchestration et observabilité. Elle se place au-dessus des frameworks comme LangGraph ou CrewAI et fournit la couche de production que les frameworks vous laissent.

### Quelle est la meilleure plateforme d'agents IA pour la production ?

La meilleure plateforme d'agents IA pour la production dépend de vos exigences de sécurité et opérationnelles. Gardez les identifiants hors du modèle, exigez une approbation pour certains outils et fixez un plafond de dépenses par client. Pour les équipes profondément investies dans l'écosystème Microsoft, Azure AI Agent Service vaut la peine d'être évalué. Pour une flexibilité maximale avec plus d'effort DIY, auto-héberger LangGraph avec LangSmith donne une solide observabilité.

### Qu'est-ce qu'une plateforme d'agents IA d'entreprise ?

Une plateforme d'agents IA d'entreprise ajoute des contrôles de gouvernance, de conformité et de sécurité par-dessus l'orchestration de base des agents. Les exigences clés incluent : isolation des identifiants (les agents ne devraient jamais voir les clés API brutes), traçabilité des workflows, application des budgets pour prévenir les coûts incontrôlés, contrôle d'accès basé sur les rôles et options de déploiement qui supportent les exigences de résidence des données. L'architecture d'OpenLegion est conçue pour les environnements qui nécessitent ces contrôles.

### Puis-je héberger des agents IA avec mes propres clés API ?

Avec la formule Pro de l’application, vous pouvez utiliser votre propre clé de modèle Anthropic ou OpenAI. L’application propose les modes Fast et Thorough.

### Agents IA managés vs auto-hébergés : quelle est la différence ?

Les plateformes d'agents IA managées gèrent le provisionnement, le coffre-fort d'identifiants, les contrôles de coûts et l'observabilité pour vous. Auto-hébergé signifie que vous déployez un framework (LangGraph, CrewAI, AutoGen) sur votre propre infrastructure et construisez ces couches opérationnelles vous-même. Managé est plus rapide à mettre en production et nécessite moins d'investissement DevOps. Auto-hébergé donne un contrôle maximal de l'infrastructure. Le moteur V1 est archivé et son code reste disponible sous licence PolyForm Perimeter License 1.0.1. OpenLegion héberge l’App et la Platform actuelles.

### Comment OpenLegion se compare-t-il aux autres plateformes d'agents IA ?

OpenLegion exécute le code dans un bac à sable temporaire. Gardez les identifiants hors du modèle, exigez une approbation pour certains outils et fixez un plafond de dépenses par client. [framework d'agents IA](/learn/ai-agent-frameworks) · [comparaison de frameworks](/learn/ai-agent-frameworks)

### Quelle licence utilise OpenLegion ?

Le code du moteur V1 archivé est disponible sur [GitHub](https://github.com/openlegion-ai/openlegion) sous licence PolyForm Perimeter License 1.0.1. OpenLegion héberge l’App et la Platform actuelles.

### À quelle vitesse puis-je déployer mon premier agent ?

Une invitation à OpenLegion App donne accès à un espace de travail avec un seul assistant. Un abonnement actif à l’application est nécessaire pour envoyer une tâche à l’assistant. [OpenLegion App](/app)

---

## Liens internes à inclure

| Texte d'ancre | Destination |
|---|---|
| Plateforme d'agents IA | /learn/ai-agent-platform |
| Orchestration d'agents IA | /learn/ai-agent-orchestration |
| Comparaison des frameworks d'agents IA | /learn/ai-agent-frameworks |
| Sécurité des agents IA | /learn/ai-agent-security |
| Alternative à OpenClaw | /openclaw-alternative |
| OpenLegion vs OpenClaw | /comparison/openclaw |
| Documentation | /docs |
| GitHub | https://github.com/openlegion-ai/openlegion |
