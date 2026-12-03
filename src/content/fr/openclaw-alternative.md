---
title: "Alternatives à OpenClaw (2026) : auto-hébergées et hébergées"
description: >-
  Alternatives à OpenClaw en trois groupes : agents open source (Hermes Agent, nanobot, NanoClaw, ZeroClaw, PicoClaw), hébergeurs gérés et agents hébergés.
slug: /openclaw-alternative
primary_keyword: alternatives à openclaw
secondary_keywords:
  - alternative à openclaw
  - alternatives open source à openclaw
  - alternative auto-hébergée à openclaw
  - openclaw hébergé
  - openclaw vs hermes agent
  - openclaw vs nanobot
  - openclaw vs nanoclaw
  - hébergement openclaw géré
date_published: 2026-03
last_updated: 2026-12
schema_types:
  - FAQPage
related:
  - /comparison/openclaw
  - /comparison/nanobot
  - /comparison/nanoclaw
  - /comparison/zeroclaw
  - /comparison/picoclaw
  - /comparison/manus-ai
---

# Alternatives à OpenClaw : agents open source, hébergeurs gérés et agents hébergés

Les alternatives à OpenClaw se répartissent en trois groupes : des agents open source que vous faites tourner vous-même, comme Hermes Agent et nanobot ; des entreprises qui hébergent l'original pour vous ; et des agents hébergés auxquels il suffit de vous connecter. Cette page en présente huit, chacune vérifiée le 4 décembre 2026, avec une phrase honnête sur le profil auquel elle convient. Pour une comparaison ligne par ligne avec OpenLegion App, consultez notre [page comparative](/comparison/openclaw).

<!-- SCHEMA: DefinitionBlock -->

> **Qu'est-ce qui compte comme alternative à OpenClaw ?**
> OpenClaw est un assistant IA personnel gratuit, sous licence MIT, que vous faites tourner sur votre propre ordinateur ou serveur et auquel vous parlez depuis des messageries comme WhatsApp et Telegram. Il compte environ 396 000 étoiles GitHub. Une alternative, c'est tout ce qui fait le même travail : un agent qui se souvient de vous, utilise des outils, s'exécute selon une planification et agit pour vous. Certaines sont des projets open source plus modestes, d'autres des services d'hébergement, d'autres encore des produits auxquels il suffit de se connecter.

## Pourquoi chercher ailleurs

**C'est beaucoup de code auquel faire confiance.** OpenClaw exécute des commandes shell et détient l'accès à vos comptes. L'auteur de NanoClaw explique avoir lancé un projet plus petit parce qu'OpenClaw « compte près d'un demi-million de lignes de code, 53 fichiers de configuration et plus de 70 dépendances » ([README de NanoClaw](https://github.com/nanocoai/nanoclaw)).

**Son historique de sécurité.** Une faille d'exécution de code à distance en un clic a été corrigée dans la version 2026.1.29 ([avis GHSA-g8p2-7wf7-98mq](https://github.com/openclaw/openclaw/security/advisories/GHSA-g8p2-7wf7-98mq), 31 janvier 2026), et des chercheurs ont signalé des instances exposées et des skills malveillants. Notre [comparaison avec OpenClaw](/comparison/openclaw) détaille cet historique et ses sources.

**Le matériel.** Certains veulent un agent qui tienne sur une petite carte ou un vieil ordinateur portable.

**Ne pas vouloir gérer de serveur du tout.** Mises à jour, disponibilité, sauvegardes, maintien hors de l'Internet public : avec n'importe quel agent auto-hébergé, tout cela vous revient.

## Huit options en un coup d'œil

Étoiles GitHub et licences relevées le 4 décembre 2026.

| Option | Groupe | Licence | Tourne sur | Coût |
|---|---|---|---|---|
| **Hermes Agent** | Open source, auto-hébergé (ou cloud de Nous) | MIT | Votre ordinateur, un VPS ou du serverless ; Hermes Cloud sur Nous Portal | Gratuit ; Nous Portal Plus à 20 $ par mois inclut un agent cloud |
| **nanobot** | Open source, auto-hébergé | MIT | Votre portable ou un petit VPS | Gratuit, plus votre modèle |
| **NanoClaw** | Open source, auto-hébergé | MIT | Votre machine, un conteneur par agent | Gratuit, plus votre modèle |
| **ZeroClaw** | Open source, auto-hébergé | Apache 2.0 | Un seul binaire Rust, tout système d'exploitation | Gratuit, plus votre modèle |
| **PicoClaw** | Open source, auto-hébergé | MIT | Petites cartes et vieux matériel | Gratuit, plus votre modèle |
| **OpenClaw géré** | OpenClaw exploité par un hébergeur | MIT (OpenClaw) | Les serveurs de l'hébergeur | Hostinger à partir de 4,99 $ par mois sur un engagement de 24 mois ; Agent 37 à la minute |
| **Manus** | Agent hébergé | Propriétaire | Les serveurs de Manus | Forfait gratuit avec crédits limités ; forfaits payants Pro et Team |
| **OpenLegion App** | Équipe d'IA hébergée | Propriétaire | Les serveurs d'OpenLegion | Plus 20 $ par mois, Pro 50 $ ; sur invitation |

## Auto-hébergées : Hermes Agent, nanobot, NanoClaw, ZeroClaw et PicoClaw

### Hermes Agent : le plus gros projet dans le style d'OpenClaw, après OpenClaw

Développé par Nous Research, sous licence MIT, environ 268 000 étoiles. Il rédige des skills réutilisables à partir de son propre travail passé (« les skills s'améliorent à l'usage »), tourne sous Linux, macOS, Windows ou sur un VPS à 5 $, communique via Telegram, Discord, Slack, WhatsApp, Signal ou e-mail, et fonctionne avec « le modèle de votre choix » ([GitHub](https://github.com/NousResearch/hermes-agent)). Si vous ne voulez pas de serveur, le forfait Plus à 20 $ de Nous Portal inclut l'usage de Hermes dans des limites quotidiennes, hebdomadaires et mensuelles, ainsi qu'« un agent cloud avec jusqu'à 4 Go de RAM et 25 Go de disque » ([portal.nousresearch.com](https://portal.nousresearch.com/)). Choisissez-le si vous voulez la portée d'OpenClaw avec un agent qui apprend.

### nanobot : un petit agent Python avec une interface web

Développé par HKUDS, sous licence MIT, environ 50 500 étoiles. Un « agent IA personnel léger, open source et auto-hébergé, écrit en Python », avec un espace de travail dans le navigateur et une interface en terminal, plus de 15 messageries, la prise en charge de MCP, des tâches planifiées et des modèles cloud ou locaux via Ollama, vLLM ou LM Studio ([GitHub](https://github.com/HKUDS/nanobot)). Choisissez-le si vous voulez un outil que vous pouvez lire de bout en bout. Voir [nanobot vs OpenLegion](/comparison/nanobot).

### NanoClaw : chaque agent dans son propre conteneur

Sous licence MIT, environ 31 200 étoiles. Un seul processus hôte, et chaque agent dans son propre conteneur Linux, « avec une isolation du système de fichiers, et pas simplement derrière des contrôles d'autorisation ». Il s'appuie sur l'environnement d'agent de code de votre choix (Claude Code par défaut, ou Codex, Cursor ou OpenCode) et communique via Slack, WhatsApp, Telegram et Discord ([GitHub](https://github.com/nanocoai/nanoclaw)). Choisissez-le si l'isolation sur votre propre machine est la priorité. Voir [NanoClaw vs OpenLegion](/comparison/nanoclaw).

### ZeroClaw : un seul binaire Rust

Apache 2.0, environ 33 700 étoiles. « Un seul binaire Rust que vous configurez et lancez », avec une vingtaine de fournisseurs de modèles dont Ollama, plus de 30 canaux et des outils pour le shell, un navigateur et HTTP ([GitHub](https://github.com/zeroclaw-labs/zeroclaw)). Choisissez-le pour une installation légère et rapide sur n'importe quel système d'exploitation. Voir [ZeroClaw vs OpenLegion](/comparison/zeroclaw).

### PicoClaw : pour du matériel à 10 $

Développé par Sipeed, sous licence MIT, environ 30 200 étoiles. Écrit en Go, il vise du « matériel à 10 $ » doté de très peu de mémoire. Son README avertit qu'il « est en développement rapide, à un stade précoce » et demande de ne pas le déployer en production avant la v1.0 ([GitHub](https://github.com/sipeed/picoclaw)). Choisissez-le pour une carte de bricolage, pas encore pour vos comptes professionnels. Voir [PicoClaw vs OpenLegion](/comparison/picoclaw).

IronClaw, de NEAR AI (Apache 2.0, environ 12 700 étoiles), est une autre option auto-hébergée, conçue autour de la confidentialité et de la sécurité ([GitHub](https://github.com/nearai/ironclaw)).

## Hébergement géré : Hostinger et Agent 37

Il n'existe pas d'OpenClaw hébergé officiel. Des tiers le vendent :

- **Hostinger** propose une offre OpenClaw gérée, installable en un clic, à partir de 4,99 $ par mois sur un engagement de 24 mois payé d'avance (119,76 $), renouvelée à 9,99 $ par mois ([hostinger.com/openclaw](https://www.hostinger.com/openclaw)).
- **Agent 37** fait tourner OpenClaw, Hermes et d'autres agents dans des bacs à sable facturés à la minute. Les nouveaux comptes reçoivent 5 $ de crédit, et un bac à sable de 2 vCPU et 4 Go qui tourne tout le mois coûte 4,76 $ ([agent37.com](https://www.agent37.com/)).

Vous choisissez toujours le modèle, que vous payez généralement, et vous configurez toujours les approbations et le bac à sable d'OpenClaw. Ce que l'hébergeur corrige pour vous dépend de l'hébergeur. C'est la façon la moins chère de garder OpenClaw lui-même sans posséder de serveur.

## Agents hébergés : Manus et OpenLegion App

### Manus : un agent généraliste dans le navigateur

Manus exécute les tâches sur ses propres serveurs. Il propose un forfait gratuit avec des « crédits mensuels limités » et des forfaits payants Pro et Team ([forfaits Manus](https://manus.im/docs/introduction/plans)). Choisissez-le si vous voulez un agent hébergé généraliste avec un forfait gratuit pour l'essayer d'abord. Voir [Manus vs OpenLegion](/comparison/manus-ai).

### OpenLegion App : une équipe d'IA hébergée qui demande avant d'agir

Vous vous connectez sur app.openlegion.ai et confiez des tâches à un Assistant, ainsi qu'aux agents spécialisés que vous ajoutez. Ils font des recherches sur le web, lisent les pièces jointes, livrent des fichiers, travaillent dans 83 applications connectables ou sur votre propre serveur MCP, utilisent un navigateur hébergé sur les sites que vous autorisez et s'exécutent selon des planifications pendant que l'App est fermée. Par défaut, un agent demande avant d'envoyer quelque chose en votre nom, de payer, de supprimer ou de remplacer quelque chose, d'effectuer la plupart des modifications dans une application connectée ou d'utiliser un nouveau site web ([connexions et approbations](https://docs.openlegion.ai/app/connections-and-approvals)). Il n'y a pas de shell. Plus coûte 20 $ par mois pour 10 000 crédits, Pro 50 $ pour 30 000 crédits et votre propre clé Anthropic ou OpenAI, et vous fixez une limite quotidienne ([forfaits et limites](https://docs.openlegion.ai/app/plans-and-limits)). Il n'y a ni forfait gratuit, ni édition auto-hébergée, ni canal de messagerie comme WhatsApp, et l'accès se fait sur invitation.

## Comment choisir

- **Vous voulez du gratuit et de l'ouvert, sur votre matériel :** Hermes Agent pour les fonctionnalités, nanobot ou NanoClaw pour un code que vous pouvez lire, ZeroClaw ou PicoClaw pour les petites machines.
- **Vous voulez OpenClaw lui-même, sans serveur :** un hébergeur géré comme Hostinger ou Agent 37.
- **Vous voulez un agent dans vos messageries :** restez sur l'auto-hébergement ; la plupart des agents hébergés, OpenLegion App comprise, ne répondent pas dans WhatsApp ni dans Telegram.
- **Vous ne voulez rien configurer et voulez des approbations activées par défaut :** un agent hébergé. OpenLegion App est conçue pour cela, moyennant un prix.

## Notre avis

La plupart des personnes qui cherchent des alternatives à OpenClaw veulent l'une de deux choses : la même idée avec moins de code auquel faire confiance, ou la même idée sans serveur à faire tourner. Les projets open source ci-dessus répondent bien à la première, et Hermes Agent et nanobot ont de vraies communautés derrière eux. Les hébergeurs gérés répondent à la seconde pour pas cher, mais vous restez sur les réglages par défaut d'OpenClaw. OpenLegion App répond à la seconde autrement : un service hébergé où les actions risquées demandent d'abord et où les dépenses s'arrêtent à une limite que vous fixez. Elle coûte plus cher qu'un hébergeur à 5 $, n'est accessible que sur invitation et vous joint par moins de canaux : ce n'est donc le bon choix que si ne pas être l'administrateur est justement le but.

## CTA

**Envie d'une équipe d'IA sans rien à héberger ?**
[Voir la présentation de l'App](/app) | [Demander une invitation](https://app.openlegion.ai/sign-in) | [OpenLegion vs OpenClaw](/comparison/openclaw)

---

<!-- SCHEMA: FAQPage -->

## Questions fréquemment posées

### Quelle est la meilleure alternative à OpenClaw ?

Tout dépend de la raison pour laquelle vous partez. Hermes Agent est l'équivalent open source le plus proche, avec la plus grande communauté après OpenClaw. nanobot et NanoClaw ont des bases de code plus petites, et NanoClaw place chaque agent dans son propre conteneur. ZeroClaw et PicoClaw conviennent aux petites machines. Un hébergeur géré vous permet de garder OpenClaw sans serveur. Un agent hébergé comme Manus ou OpenLegion App supprime entièrement la mise en place.

### Existe-t-il une alternative gratuite à OpenClaw ?

Oui. Hermes Agent, nanobot, NanoClaw, ZeroClaw et PicoClaw sont tous gratuits et open source, sous licence MIT ou Apache 2.0. Vous payez l'ordinateur et le modèle d'IA, sauf si vous utilisez un modèle local. Nous Portal propose aussi un forfait gratuit limité aux modèles gratuits.

### Quelle est la différence entre OpenClaw et Hermes Agent ?

Ce sont deux agents personnels open source que vous faites tourner vous-même et auxquels vous accédez via des messageries. Hermes Agent, de Nous Research, crée et améliore des skills réutilisables à partir de son propre travail, et Nous vend un agent hébergé dans le cloud avec son forfait Plus à 20 $. OpenClaw a la plus grande communauté (environ 396 000 étoiles contre 268 000 au 4 décembre 2026) et le plus vaste écosystème de skills et d'hébergeurs.

### Puis-je faire héberger OpenClaw pour moi ?

Pas par le projet OpenClaw. Hostinger vend OpenClaw en version gérée à partir de 4,99 $ par mois sur un engagement de 24 mois, renouvelé à 9,99 $, et Agent 37 facture ses bacs à sable à la minute, environ 4,76 $ par mois pour un bac à sable qui tourne tout le mois (vérifié le 4 décembre 2026). Le modèle est généralement facturé en plus, et bien régler OpenClaw reste à votre charge.

### OpenLegion App est-elle une alternative à OpenClaw ?

Pour les personnes qui veulent un agent IA personnel sans avoir à l'héberger ni à le sécuriser. C'est une application web hébergée, avec des approbations activées par défaut, 83 applications, un navigateur sur les sites que vous autorisez et des planifications. Elle n'est pas open source, n'a ni shell ni canaux de messagerie, coûte 20 $ ou 50 $ par mois et est accessible sur invitation. Notre [comparaison avec OpenClaw](/comparison/openclaw) détaille les compromis ligne par ligne.

### Quelle alternative à OpenClaw est la plus sûre ?

Aucune n'est sûre par défaut dans toutes les configurations, et la réponse dépend de ce à quoi vous faites confiance. NanoClaw isole chaque agent dans un conteneur sur votre machine, et IronClaw est conçu autour de la confidentialité et de la sécurité. Un agent hébergé comme OpenLegion App supprime le serveur que vous auriez sinon à corriger et à exposer, mais il lit toujours des pages web et des fichiers : ne connectez donc que les comptes dont une tâche a besoin.

## Related Pages

- [OpenLegion vs OpenClaw : une alternative à OpenClaw sans rien à héberger](/comparison/openclaw)
- [nanobot vs OpenLegion](/comparison/nanobot)
- [NanoClaw vs OpenLegion](/comparison/nanoclaw)
- [ZeroClaw vs OpenLegion](/comparison/zeroclaw)
- [PicoClaw vs OpenLegion](/comparison/picoclaw)
- [Manus vs OpenLegion](/comparison/manus-ai)
