---
title: Multi-Agent Systems Architecture - Design, Topology, and Security
description: Multi-agent systems architecture defines how autonomous agents communicate, coordinate, and maintain trust boundaries. Covers topologies, inter-agent protocols, and production security design.
slug: /learn/multi-agent-systems
primary_keyword: multi-agent systems architecture
secondary_keywords:
  - multi-agent system design
  - agent communication protocols
  - agent topology patterns
  - a2a protocol
  - multi-agent security
date_published: "2026-05"
last_updated: "2026-12-01"
schema_types:
  - FAQPage
page_type: learn
related:
  - /learn/ai-agent-orchestration
  - /learn/ai-agent-security
  - /learn/ai-agent-platform
  - /learn/ai-agent-frameworks
  - /comparison/langgraph-vs-openlegion
  - /comparison/autogen
---

# Multi-Agent Systems Architecture: Design Topologies, Communication Protocols, and Trust Boundaries

A multi-agent system is a network of autonomous AI agents that coordinate to accomplish a task. Its architecture determines who assigns work, how agents exchange results and which data each agent can read or change. A supervisor can become a single point of failure. A shared store can expose one customer’s records to another if concurrent updates use the wrong session.

<!-- SCHEMA: DefinitionBlock -->

> **What is a multi-agent system?**
> A multi-agent system is a network of two or more autonomous AI agents that communicate, coordinate, and act collectively to accomplish tasks beyond the capability of any single agent, defined by its topology (how agents are connected), communication protocol (how agents exchange information), state sharing model, and trust boundary placement.

## Core Architectural Properties

### Agent autonomy vs coordination: the fundamental tension

Each agent in a multi-agent system has its own context window, tool set, and decision process. Autonomy means agents can act without constant supervision. Coordination means agents must align on shared goals, hand off work, and integrate results. The architecture resolves this tension: loose coupling (agents interact only through a controlled message bus) preserves autonomy; tight coupling (agents share state directly) enables faster iteration but reduces blast radius containment.

### Message-passing vs shared memory: two communication models

**Message-passing**: Agents communicate by sending discrete messages through a coordination layer (blackboard, message queue, or event bus). Agent A does not know Agent B's internal state; it only knows what B writes to the shared channel. This model is harder to debug but easier to secure.

**Shared memory** gives agents access to a common data store. It can simplify a small system, but writes need a clear owner and a concurrency rule. In CVE-2025-64168, concurrent Agno requests could overwrite another session’s state. The maintainer fixed the issue in version 2.2.2. [Agno security advisory](https://github.com/agno-agi/agno/security/advisories/GHSA-vw84-hprm-cxmm)

### Tight coupling vs loose coupling

Tight coupling: Agent A calls Agent B's API directly. One service's failure cascades to the next. Loose coupling: Agent A writes its output to a blackboard key. Agent B subscribes to that key and processes the output when ready. Agent B's failure does not block Agent A.

## Multi-Agent Topology Patterns

### Star topology: hub-and-spoke with a supervisor agent

In star topology, a central supervisor agent coordinates all worker agents. AutoGen's GroupChat with a coordinator, CrewAI's Manager, and LangGraph's supervisor pattern all implement star topology. Star topology creates a single point of failure: if the supervisor is compromised via prompt injection from a tool result, it can issue malicious instructions to all worker agents.

### Mesh topology: peer-to-peer agent communication

In mesh topology, agents communicate directly with each other without a central coordinator. Pure mesh topology is rare in production. In a full mesh of N agents, there are N*(N-1)/2 potential communication channels, each a potential attack surface.

### Hierarchical topology: nested teams and subagent delegation

Hierarchical topology organizes agents into nested teams. A top-level coordinator manages sub-team leads; each sub-team lead manages specialist workers. The risk: a compromised mid-level coordinator can issue malicious instructions to all agents it manages.

### Flat/fleet topology: equal-rank agents coordinating through a shared bus

In a flat fleet, peers can take work from a shared queue and publish their results without going through a supervisor. The queue decides which worker receives an item. A blackboard is another option when several workers need to inspect and update the same record. Both designs need explicit read and write permissions.

## Inter-Agent Communication Protocols

### A2A: Google's open standard for cross-framework agent communication

The Agent2Agent (A2A) protocol lets independently implemented agents discover each other’s capabilities, send tasks and receive status updates or results. Google introduced it in April 2025. It is useful when the two agents belong to different services and need a common interface. [A2A announcement](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)

### MCP: standardizing tool access across agents

Model Context Protocol (MCP) gives an application a common way to discover and call tools exposed by a server. A deployment may use A2A to hand work to another agent and MCP to let that agent call a tool. In OpenLegion App, a user can connect a compatible remote MCP server through Apps. Every call to that server’s tools requires the user’s approval, including reads. [App connections and approvals](https://docs.openlegion.ai/app/connections-and-approvals)

MCP also introduces security risks: tool descriptions can be poisoned to inject malicious instructions into agent context, compromised servers can exfiltrate credentials passed in tool parameters, and rug-pull attacks can change tool behavior post-approval. For the full MCP threat model, see [AI agent security: topology and coupling choices](/learn/ai-agent-security).

### Blackboard pattern: shared persistent state as communication medium

A blackboard gives several agents access to a persistent record where they can post task inputs, intermediate findings and completion status. For example, one researcher can add a source, a second can verify it, and a writer can consume the verified entry. The design needs a rule for concurrent updates and a record of who changed each field.

## OpenLegion's Take: Why Architecture Is a Security Decision

A diagram of agents and arrows leaves out an important question. If the researcher reads an instruction inside a source document, what authority does the writer receive along with the researcher’s findings? Give each worker only the tools its job requires, and check authority again when an operation crosses a customer or service boundary.

In the hosted OpenLegion Platform, a tool handler receives signed customer context. A support agent looking up an order should use that customer reference in the database query. If a later tool can send a refund, its policy can require approval of the exact input before the refund runs. The receipt records the outcome. [Identity, tools and approvals](https://docs.openlegion.ai/platform/identity-and-tools)

## Trust Boundaries in Multi-Agent Systems

### Why shared process = shared blast radius

Agents in the same Python process share the interpreter and can share objects or environment variables. The impact of malicious input depends on what the affected tools can read and do. A separate process or sandbox limits some effects. Shared database credentials or a broadly authorized API can still let one worker reach another customer’s data.

### Structural trust separation: containers, zones, and credential scoping per agent

Structural trust separation places enforceable checks at the boundary of a process, store or external service. Scope credentials to the operations the agent needs. On OpenLegion Platform, a workspace holds a customer’s connections. The template controls which apps and tools the agent can use, and the developer’s function must scope its own reads and writes to that customer.

### The supervisor agent problem: when the coordinator is the weakest link

In star topology, the supervisor agent is simultaneously the most powerful and most targeted component. Mitigations: limit the supervisor's tool access to coordination-only operations; route supervisor output through a human-in-the-loop checkpoint for high-consequence actions; consider flat fleet topology where no single agent holds supervisor authority.

## Common Multi-Agent Architecture Failure Modes

### Shared-state race conditions: CVE-2025-64168 as a case study

Agno’s October 2025 advisory describes session state carrying over between concurrent requests from different sessions or users. The issue was patched in Agno 2.2.2. For a regression test, run concurrent requests for two customers with distinguishable state and assert that each receives only its own data. [Maintainer advisory for CVE-2025-64168](https://github.com/agno-agi/agno/security/advisories/GHSA-vw84-hprm-cxmm)

### Prompt injection amplification in tightly coupled systems

A COLM 2025 study reported a 97% attack success rate for one tested configuration of Magentic-One using GPT-4o and malicious local files. That figure belongs to the study’s test setup. The architectural lesson is to treat a file-derived instruction as untrusted even after another agent has summarized it. [COLM 2025 study](https://openreview.net/forum?id=DAozI4etUp)

### Star-topology bottleneck and single point of failure

A star topology supervisor can become a bottleneck or interrupt the whole team when it goes offline. A flat fleet moves coordination into its shared bus or store. That component needs its own recovery plan, and workers need a way to recognize a task they have already completed.

### Agent role drift: when agents exceed their defined scope

In systems with broad tool permissions, a research agent may be able to publish or send material that its owner expected to stay in draft. On OpenLegion Platform, the template lists the built-in tools an agent may use. A developer can restrict a partner tool to selected agents and require a person to approve each proposed call.

## Multi-Agent Systems Architecture in OpenLegion

In OpenLegion App, an invitation opens a workspace with one Assistant. An active plan is required to send it work. A person can add a Researcher for a recurring brief and keep the research instructions, chat and schedule with that agent. For example, the Researcher can return a file with cited sources each Monday. [Creating agents and schedules](https://docs.openlegion.ai/app/agents-and-schedules)

A developer using OpenLegion Platform creates a customer workspace from a versioned template. Agents persist between runs, and runs for the same agent take turns. A template that grants the team tools can let one agent use `team.hand_off` to give work to a teammate in the workspace. The quickstart documents how to identify the customer and scope partner tools to that customer’s data. [Platform resource model](https://docs.openlegion.ai/platform/how-it-works) · [Team tool catalog](https://platform.openlegion.ai/docs/platform-tools)

### Securing multi-agent AI systems at runtime

A customer workspace can have spending caps, and the Platform reserves a budget before starting a run. Tool execution has its own boundaries. Code execution uses a temporary sandbox, while web search and page fetches run on the Platform’s servers. For a tool configured with `requiresApproval: true`, the Platform holds the proposed input for an authorized person. After approval, a later run can execute that input and produce a receipt. [Hosted security controls](/security) · [Workspace budgets and run limits](https://docs.openlegion.ai/platform/usage-and-launch)

For more on deployment choices, see [what an AI agent platform provides for multi-agent system deployment](/learn/ai-agent-platform). The [AI agent orchestration guide](/learn/ai-agent-orchestration) covers coordination patterns.

## Build a customer-scoped agent

Start with one customer workspace and one tool. Add another agent when it needs separate instructions or permissions.
[Embed agents in your product](/platform) | [Read the Docs](https://docs.openlegion.ai) | [See the Platform](/learn/ai-agent-platform)

---

<!-- SCHEMA: FAQPage -->

## Frequently Asked Questions

### What is a multi-agent system architecture?

A multi-agent system architecture defines how multiple autonomous AI agents are structured to communicate, coordinate, and maintain trust boundaries. It specifies the topology (star, mesh, hierarchical, or flat fleet), the communication protocol (message-passing or shared memory), the state sharing model, and the trust boundary placement. The architectural choices made at design time determine whether the system is resilient, auditable, and secure in production.

### What is the difference between a star topology and a flat fleet topology in multi-agent systems?

In a star topology, a supervisor assigns work to the other agents and collects their results. In a flat fleet, peers can exchange work through a shared bus or a blackboard. The supervisor is a dependency in the first design. The coordination service, access rules and recovery process are dependencies in the second.

### What is the A2A protocol for multi-agent systems?

Agent2Agent (A2A) is an open protocol introduced by Google in April 2025. It defines how agents on different services discover capabilities, exchange messages and track tasks and results. Teams can use it when they need an interoperable boundary between independently operated agents.

### What causes race conditions in multi-agent systems?

Race conditions occur when concurrent reads or writes depend on timing and the system fails to protect the relevant state. Agno’s CVE-2025-64168 is a documented example involving data from different sessions. Scope state by customer and session, make competing updates atomic, and test concurrent requests with distinct users.

### How does prompt injection spread in a multi-agent system?

An agent can pass instructions found in a document or tool result to another agent as part of a summary or handoff. The second agent may have broader permissions. Keep the source of the data visible, restrict each agent’s tools, and check authority again before performing an external action.

### What is the blackboard pattern in multi-agent systems?

A blackboard is a shared persistent store where agents publish findings, task status and results for peers to read. The participants agree on the record format and who may change it. Auditability depends on recording the writer, timestamp and version of each change.

### How does OpenLegion separate two customers’ agent teams?

The hosted Platform creates a separate workspace for each customer from a versioned template. Its agents, threads and connections belong to that workspace. When a partner tool reads an order or updates a record, the handler uses the signed customer reference to restrict the operation to that customer.
