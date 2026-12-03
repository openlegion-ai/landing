# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**SaaS builders** are technical founders, engineers and product leads adding agents to their own product. They need to see the API, understand the customer isolation model and estimate operating costs. Security reviewers and readers arriving from integration guides and comparisons are part of this buying process.

**People who want an AI team** use the hosted OpenLegion App. They bring a task and judge the product by what comes back. Show them the result of a real assignment, how to schedule it again and which actions need a decision.

## Product Purpose

OpenLegion App gives an invited user a workspace with one Assistant. With an active App plan, the user can assign tasks, review files in chat and add specialist agents. A team in the App refers to a team of agents. The App runs on OpenLegion Platform, which developers can also integrate into their own products. The partner defines tools, provisions a workspace for each customer and owns the interface and customer relationship. [App quickstart](https://docs.openlegion.ai/app/quickstart) · [Platform resource model](https://docs.openlegion.ai/platform/how-it-works)

## Positioning

- Builders can read the public quickstart and API reference, inspect the published SDK and CLI, and request partner access. Running the quickstart requires a hosted test project. An organization owner or admin can request live access once the test integration passes the launch checks. [Developer quickstart](https://platform.openlegion.ai/docs/quickstart) · [API reference](https://platform.openlegion.ai/docs/api) · [Go-live requirements](https://docs.openlegion.ai/platform/usage-and-launch)
- Per-customer workspaces, credit caps, signed tool requests and action receipts explain what the Platform does for a partner. Show the actual tool declaration to explain approval behavior. The configuration determines which actions require approval.
- Visitors can explore the App walkthrough without an account. It shows a delivered research file, a weekly schedule and an email held for approval. Invited users can sign in with their invited address. Other visitors can book a demo. [App walkthrough](https://www.openlegion.ai/en/app) · [App sign-in](https://app.openlegion.ai/sign-in) · [Book a demo](https://calendly.com/admin-openlegion/30min)
- Partner pricing is shared directly. Use the current product access terms and avoid publishing planning figures or retired subscription prices.

## Operating Context

Offer a useful first click to each audience on desktop and mobile. The public quickstart serves builders who may hand the integration to a coding agent. The localized App walkthrough lets an operator inspect the work before requesting a conversation. Keep names and availability consistent across the homepage, docs links, FAQs, structured data and machine-readable summaries.

## Capabilities and Constraints

- Ship localized product copy in en, de, es, fr, pt, ru, hi, th, ja, ko, zh, zh-TW and ar. Arabic uses RTL. Technical identifiers and filenames retain their writing direction.
- Preserve existing URLs, article slugs, titles, H1s, target keywords, canonical URLs, hreflang and entity identifiers. Keep earning guides linked. Assess material changes to ranking articles against production and preserve the surrounding editorial material when correcting obsolete claims.
- The Platform and App have distinct sign-ins. Send existing developers to the console and prospective partners to the Platform waitlist. Offer an App invitation form only when the destination can accept and acknowledge a request. [Platform sign-in](https://platform.openlegion.ai/sign-in?for=developers) · [Platform access request](https://app.openlegion.ai/sign-in?for=platform)
- Stack: Next.js App Router, Tailwind, next-intl and authored Markdown.

## Brand Commitments

- Name **OpenLegion**, domain www.openlegion.ai, logo `public/logo.png`.
- On 2026-11-04 Jeff rejected the **Specimen** (security print) build and approved comp A, **product-grade dark**, with Stripe as the reference for polish and real product UI as the visual standard. The site now follows the visitor's light or dark system setting. The homepage pairs two native coded demos in one player. The App example follows an assignment through to a delivered file. The Platform example follows an order lookup through the partner's function to the customer's result.
- History: the light "Enterprise Standard" build (Aug–Nov 2026), the glowing-blue effects of the old dark site (gradient text, glass, particles) and Specimen are all retired. Jeff called the light build "trash" on 2026-11-03; any redesign is screenshot-reviewed with him before merge.
- Voice: plain, concrete, no hype; claims must be mechanically true of the contract or the shipped harness.

## Product Evidence

Use the public App guides and captured walkthrough for App claims. Check Platform claims against the developer guides, published SDK and CLI. The self-hosted v1 manual is archived for people maintaining that release. [App guides](https://docs.openlegion.ai/app/quickstart) · [Platform reference](https://docs.openlegion.ai/platform/reference) · [Archived v1 manual](https://github.com/openlegion-ai/docs/tree/0de25f57ec69b43a91cd2a23312abc42071c575e)

Preserve screenshots as captured and label translated excerpts of the example. Keep partner identities private unless publication is approved. Customer stories, certifications, metrics and endorsements require their own evidence.

## Product Principles

1. Give each visitor a concrete next step that works with their current access.
2. Show the operator a delivered result and the builder the code behind a real control.
3. Keep the partner's product and customer relationship under the partner's control.
4. Count a CTA click as intent. Confirmed bookings, saved requests and first successful runs belong to the systems that complete them.

## Accessibility & Inclusion

Skip-nav, `:focus-visible` outlines, `prefers-reduced-motion` guards on all animation, semantic prose and tables, RTL logical properties, and type stacks that hold up in CJK, Thai, Devanagari and Arabic.
