---
title: "Hébergement managé d'agents IA : flottes d'agents sécurisées"
description: >-
  Hébergement managé d'agents IA par OpenLegion : des équipes d'agents
  sécurisées dans une application web hébergée, identifiants en coffre-fort,
  budgets par agent, aucun VPS dédié ni infrastructure à gérer.
slug: /learn/managed-ai-agent-hosting
primary_keyword: hébergement managé d'agents IA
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

# Hébergement managé d'agents IA pour des flottes d'agents sécurisées

Vous vouliez une main-d'œuvre IA. Ce que vous avez obtenu, c'est un second emploi en DevOps. L'hébergement managé d'agents IA vous rend ce travail. Il fait tourner les serveurs, l'isolation, le coffre-fort d'identifiants et les budgets dont vos agents ont besoin, de sorte que vous n'en provisionnez rien vous-même. OpenLegion est une application web hébergée : connectez-vous avec un compte Google invité et démarrez, sans rien à installer ni VPS dédié à louer, vos clés gardées dans un coffre-fort que les agents ne touchent jamais et un budget sur chaque agent par défaut. Vous apportez un objectif ; nous faisons tourner le socle en dessous.

<!-- SCHEMA: DefinitionBlock -->

> **Qu'est-ce que l'hébergement managé d'agents IA ?**
> L'hébergement managé d'agents IA est un service qui provisionne, isole, sécurise et exploite l'infrastructure sur laquelle tournent les agents IA autonomes : conteneurs, stockage des identifiants, budgets, réseau et un tableau de bord de contrôle, afin qu'une équipe puisse déployer des flottes d'agents sans construire ni maintenir cette infrastructure elle-même.

## En bref

- L'hébergement managé d'agents IA supprime le travail entre vous et une flotte en marche : pas de configuration de serveur, pas de réglage Docker, pas de coffre-fort à exploiter.
- Les agents sont des enregistrements durables, pas des serveurs : en créer un est instantané, un agent inactif ne coûte rien, et un espace de travail peut en faire tourner des centaines.
- Les identifiants vivent dans un coffre-fort et sont injectés hors du modèle, qui ne détient jamais qu'une référence, de sorte qu'un agent compromis ne peut pas les lire.
- Chaque agent porte son propre budget, et chaque unité de travail est un réveil enregistré mesuré en crédits.
- Le moteur V1 est archivé et son code reste disponible sous licence PolyForm Perimeter License 1.0.1. OpenLegion héberge l’App et la Platform actuelles.
- L’accès à [OpenLegion App](/app) se fait sur invitation. OpenLegion communique les tarifs de la [Platform](/pricing) aux partenaires intéressés.

## Le coût caché de « faire simplement tourner un agent »

Mettre sur pied un seul agent est l'affaire d'un week-end. Faire tourner une flotte à laquelle vous pouvez vous fier est l'affaire d'un trimestre.

Quelque part entre le prototype et la production, le travail change discrètement de forme. Vous cessez de régler des prompts et commencez à régler des conteneurs. Vous cessez de penser à ce que l'agent devrait dire et commencez à penser à l'endroit où vivent ses clés API, à ce qui se passe quand l'un d'eux boucle à 3 h du matin, et à comment empêcher un agent compromis d'atteindre les neuf autres. Rien de tout cela n'est le travail que vous vous étiez fixé. Tout cela est le travail qui détermine si les agents sont sûrs à laisser tourner.

L'hébergement managé existe pour absorber exactement cette couche. Avec l'offre hébergée d'OpenLegion, vous obtenez :

- **Une application web hébergée** sans rien à installer ni VPS dédié à louer : connectez-vous avec un compte Google invité et démarrez.
- **Une exécution en bac à sable pour chaque tâche** : chaque tâche s'exécute à la demande puis s'arrête, et le code que l'agent écrit n'a aucun accès réseau par défaut.
- **Un coffre-fort d'identifiants** qui détient les clés API et les jetons OAuth entièrement hors du modèle, lequel ne détient jamais qu'une référence.
- **L'application des budgets par agent** avec coupures strictes, de sorte qu'un agent qui boucle ne peut pas générer une facture-surprise.
- **Un tableau de bord de contrôle** pour déployer des templates, discuter avec les agents, surveiller le coût et la santé en direct, et mettre en pause tout ce qui dérape.
- La Platform mesure la consommation en crédits et permet de plafonner les dépenses de chaque espace client.

## Hébergement managé vs auto-hébergement : comment choisir

La colonne consacrée à l’auto-hébergement décrit le moteur V1 archivé. OpenLegion héberge l’App et la Platform actuelles.

| Critère | Moteur V1 archivé (PolyForm Perimeter 1.0.1) | Hébergement managé |
|---|---|---|
| Qui exploite les serveurs | Vous | OpenLegion |
| Temps de mise en place | Trois commandes sur votre machine | Connectez-vous avec un compte Google invité, rien à installer |
| Coffre-fort d'identifiants | Vous l'exploitez | Exploité pour vous, hors du modèle |
| Mises à jour et correctifs | Vous tirez et redéployez | Appliqués pour vous |
| Résidence des données | Entièrement sur votre infrastructure | Sur la plateforme hébergée que nous exploitons |
| Idéal pour | Réglementé, air-gapped, contrôle total | Équipes qui veulent une équipe en marche aujourd'hui |
| Modèle de coût | Vos propres coûts de serveur | L’accès à [OpenLegion App](/app) se fait sur invitation. OpenLegion communique les tarifs de la [Platform](/pricing) aux partenaires intéressés. |

Choisissez l'auto-hébergement quand la conformité, la résidence des données ou le contrôle total de l'hôte l'emportent sur le coût de son exploitation. Choisissez l'hébergement managé quand vous voulez des agents au travail cet après-midi et préférez ne pas posséder un coffre-fort, un runtime et une cadence de mises à jour. OpenLegion ne propose que la plateforme hébergée au lancement : il n'y a donc aucune plateforme auto-hébergée vers laquelle migrer.

## Ce qui se passe quand vous cliquez sur Déployer

Les personnes invitées peuvent confier une tâche à l’assistant et consulter les fichiers dans le chat. Un forfait App actif permet d’ajouter des agents à l’espace de travail accessible sur invitation.

Programmez une exécution hebdomadaire pour recevoir un nouveau rapport. Dans un produit qui coordonne plusieurs agents, la [couche d'orchestration](/learn/ai-agent-orchestration) peut distribuer les tâches et suivre leur progression.

## Une sécurité que vous n'avez pas à construire

La partie la plus difficile de l'hébergement sûr d'agents est celle que les équipes sautent le plus souvent, car elle est invisible jusqu'à ce qu'elle échoue. Le plan managé d'OpenLegion applique la même défense en profondeur décrite dans le modèle [sécurité des agents IA](/learn/ai-agent-security), activée par défaut :

- Une exécution en bac à sable pour chaque tâche, sans processus d'agent durable à compromettre.
- Un coffre-fort d'identifiants qui les injecte hors du modèle, de sorte que les agents ne détiennent jamais de clés brutes.
- Une matrice d'autorisations par agent régissant quels outils, fichiers et opérations chaque agent peut utiliser.
- Désinfection des entrées, protection SSRF et durcissement contre l'injection de prompt à chaque frontière.
- Des plafonds de budget par agent qui échouent en mode fermé.

Vous héritez de tout cela en vous inscrivant, pas en lisant un guide de durcissement et en le mettant en œuvre vous-même. Pour le runtime sous-jacent, voir l'aperçu de la [plateforme d'agents IA](/learn/ai-agent-platform).

## Tarification et ce que vous payez

L’accès à [OpenLegion App](/app) se fait sur invitation. OpenLegion communique les tarifs de la [Platform](/pricing) aux partenaires intéressés. La Platform mesure la consommation en crédits et permet de plafonner les dépenses de chaque espace client.

## Le point de vue d'OpenLegion

La plupart de l'« hébergement d'agents IA » sur le marché est un processus partagé faisant tourner les agents de tout le monde, des clés posées dans la configuration, aucune véritable application des budgets. C'est acceptable pour une démo et dangereux en production, car les modes de défaillance qui vous coûtent réellement (un identifiant divulgué, une boucle de coût incontrôlée, un agent compromis atteignant un autre locataire) sont précisément ceux que l'infrastructure partagée aggrave. L'hébergement managé ne vaut le coup que s'il vous achète une isolation et une sécurité des identifiants que vous devriez sinon construire à la main. Notre position est que ces garanties devraient être le défaut et identiques dans les versions hébergée et auto-hébergée, de sorte que le seul vrai choix restant soit qui exploite la machine.

## CTA

**Déployez une équipe d'agents sécurisée sans exploiter l'infrastructure.**
[Découvrir le fonctionnement de l’App](/app) | [Voir les tarifs](/pricing) | [Documentation du moteur V1 (archivée)](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## Questions fréquemment posées

### Qu'est-ce que l'hébergement managé d'agents IA ?

L'hébergement managé d'agents IA est un service qui provisionne et exploite l'infrastructure dont les agents IA autonomes ont besoin (conteneurs isolés, coffre-fort d'identifiants, application des budgets, réseau et un tableau de bord de contrôle) afin qu'une équipe puisse déployer et faire tourner des flottes d'agents sans construire ni maintenir cette infrastructure. Avec OpenLegion, vous vous connectez avec Google et démarrez : il n'y a rien à installer ni de VPS dédié à louer.

### En quoi l'hébergement managé diffère-t-il de l'auto-hébergement d'OpenLegion ?

OpenLegion est une application web hébergée, et il n'existe aucune plateforme auto-hébergée au lancement. L'auto-hébergement en général signifie que vous exploitez les serveurs, opérez le coffre-fort et appliquez les mises à jour vous-même, ce qui convient aux environnements réglementés ou air-gapped. L'hébergement managé signifie qu'OpenLegion exploite la plateforme, opère le coffre-fort et applique les correctifs pour vous. Le moteur V1 est archivé et son code reste disponible sous licence PolyForm Perimeter License 1.0.1. OpenLegion héberge l’App et la Platform actuelles.

### Est-il sûr d'héberger des agents IA qui détiennent mes clés API et de portefeuille ?

Oui, lorsque les clés ne vivent jamais à l'intérieur de l'agent. Sur OpenLegion, les clés API et les jetons OAuth sont conservés dans un coffre-fort et injectés hors du modèle, qui ne détient jamais qu'une référence, de sorte que même un agent totalement compromis ne peut pas lire ni exfiltrer le secret. OpenLegion ne détient ni clés de portefeuille ni fonds d'agents.

### Combien coûte l'hébergement managé d'agents IA ?

L’accès à OpenLegion App se fait sur invitation. OpenLegion communique les tarifs de la Platform aux partenaires intéressés. La Platform mesure la consommation en crédits et permet de plafonner les dépenses de chaque espace client.

### Dois-je connaître Docker ou le DevOps pour utiliser l'hébergement managé ?

Non. OpenLegion est une application web hébergée : connectez-vous avec un compte Google invité et démarrez, il n'y a rien à installer. Vous travaillez via un tableau de bord : décrivez l'équipe que vous voulez, et l'assistant crée les coéquipiers nécessaires. Docker, Python et l'administration de serveur n'en font pas partie du tout.

### Puis-je passer de l'hébergement managé à l'auto-hébergement plus tard ?

Oui. Le moteur V1 est archivé et son code reste disponible sous licence PolyForm Perimeter License 1.0.1. OpenLegion héberge l’App et la Platform actuelles.

### Combien d'agents puis-je héberger sur un plan managé ?

Les limites d'agents évoluent avec le niveau de plan, d'une petite équipe sur le plan d'entrée jusqu'à de grandes équipes sur les niveaux supérieurs, avec des limites personnalisées pour l'entreprise. Les agents sont des enregistrements durables plutôt que des serveurs : en créer un est instantané et un agent inactif ne coûte rien — chaque agent compte pour un dans la limite, de sorte qu'une équipe à trois rôles comme une Dev Team compte pour trois agents.
