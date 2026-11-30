# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**SaaS builders** are technical founders, engineers and product leads adding agents to their own product. They need to see the API, understand the customer isolation model and estimate operating costs. Security reviewers and readers arriving from integration guides and comparisons are part of this buying process.

**People who want an AI team** use the hosted OpenLegion App. They bring a task and judge the product by what comes back. Show them the result of a real assignment, how to schedule it again and which actions need a decision.

## Product Purpose

The OpenLegion Platform runs agents inside a partner's product. The partner defines tools, provisions a workspace for each customer and owns the interface and customer relationship. The OpenLegion App uses the Platform to give an invited user an assistant and a place to assign work and review the result. A team in the App refers to a team of agents.

## Positioning

- Builders can read the public quickstart and API reference, inspect the published SDK and CLI, and request partner access. Hosted test and live projects require access. The go-live guide describes the production requirements.
- Per-customer workspaces, credit caps, signed tool requests and action receipts explain what the Platform does for a partner. Show the actual tool declaration to explain approval behavior. The configuration determines which actions require approval.
- Visitors can explore the App walkthrough without an account. It shows a delivered research file, a weekly schedule and an email held for approval. Invited users can sign in. Other visitors can book a demo.
- Partner pricing is shared directly. Use the current product access terms and avoid publishing planning figures or retired subscription prices.

## Operating Context

Offer a useful first click to each audience on desktop and mobile. The public quickstart serves builders who may hand the integration to a coding agent. The localized App walkthrough lets an operator inspect the work before requesting a conversation. Keep names and availability consistent across the homepage, docs links, FAQs, structured data and machine-readable summaries.

## Capabilities and Constraints

- Ship localized product copy in en, de, es, fr, pt, ru, hi, th, ja, ko, zh, zh-TW and ar. Arabic uses RTL. Technical identifiers and filenames retain their writing direction.
- Preserve existing URLs, article slugs, titles, H1s, target keywords, canonical URLs, hreflang and entity identifiers. Keep earning guides linked. Assess material changes to ranking articles against production and preserve the surrounding editorial material when correcting obsolete claims.
- The Platform and App have distinct sign-ins. The SaaS partner interest link goes to the existing waitlist. Offer an App invitation form only when the destination can accept and acknowledge a request.
- Stack: Next.js App Router, Tailwind, next-intl and authored Markdown.

## Brand Commitments

- Name **OpenLegion**, domain www.openlegion.ai, logo `public/logo.png`.
- 2026-11-04: the **Specimen** (security print) build was rejected on sight ("we want to be like stripe"). Jeff then approved comp A: **product-grade dark**. That means the incumbent near-black and blue brand held to Stripe-grade polish, real product UI instead of concept art, and one authored motion moment: a simple agent chat inside a partner's own app.
- History: the light "Enterprise Standard" build (Aug–Nov 2026), the glowing-blue effects of the old dark site (gradient text, glass, particles) and Specimen are all retired. Jeff called the light build "trash" on 2026-11-03; any redesign is screenshot-reviewed with him before merge.
- Voice: plain, concrete, no hype; claims must be mechanically true of the contract or the shipped harness.

## Product Evidence

Use the public Platform quickstart, go-live guide, published SDK and CLI, and the App walkthrough to substantiate claims. Preserve screenshots as captured and label translated excerpts of the example. Keep partner identities private unless publication is approved. Customer stories, certifications, metrics and endorsements require their own evidence.

## Product Principles

1. Give each visitor a concrete next step that works with their current access.
2. Show the operator a delivered result and the builder the code behind a real control.
3. Keep the partner's product and customer relationship under the partner's control.
4. Count a CTA click as intent. Confirmed bookings, saved requests and first successful runs belong to the systems that complete them.

## Accessibility & Inclusion

Skip-nav, `:focus-visible` outlines, `prefers-reduced-motion` guards on all animation, semantic prose and tables, RTL logical properties, and type stacks that hold up in CJK, Thai, Devanagari and Arabic.
