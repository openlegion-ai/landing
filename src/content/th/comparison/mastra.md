---
title: ทางเลือก Mastra — แพลตฟอร์ม AI Agent ที่ให้ความสำคัญด้านความปลอดภัย
description: Mastra เป็นเฟรมเวิร์ค TypeScript เท่านั้น ล็อก RBAC ไว้หลัง ee/ กรรมสิทธิ์ และ CVE-2025-61685 เปิดเผยข้อมูลรับรอง เปรียบเทียบทางเลือก Mastra
slug: /comparison/mastra
primary_keyword: ทางเลือก mastra
secondary_keywords:
  - openlegion เทียบ mastra
  - ความปลอดภัย mastra
  - mastra typescript agent framework
  - mastra enterprise edition
last_updated: "2026-05-26"
schema_types:
  - FAQPage
page_type: comparison
related:
  - /comparison/langgraph
  - /comparison/crewai
  - /comparison/autogen
  - /learn/ai-agent-security
  - /learn/ai-agent-frameworks
  - /learn/ai-agent-platform
---

# ทางเลือก Mastra: แพลตฟอร์มที่เน้นความปลอดภัย เทียบกับเฟรมเวิร์ค TypeScript-first

Mastra คือเฟรมเวิร์ค AI Agent ด้วย TypeScript จากทีม Gatsby มี 24,329 GitHub Stars — แต่ CVE-2025-61685 (CVSS 6.5) เปิดเผยไฟล์ข้อมูลรับรอง  ผ่านการฉีด Prompt ใน Cursor IDE, RBAC และ Auth ถูกล็อกไว้หลังไดเรกทอรี่  กรรมสิทธิ์ และ PR สองรายการที่ยังไม่ได้ Merge ทิ้งช่องโหว่ open-redirect และ OAuth CSRF ไว้โดยไม่ได้ Patch จนถึงพฤษภาคม 2026

<!-- SCHEMA: DefinitionBlock -->

> **Mastra คืออะไร?**
> Mastra คือเฟรมเวิร์ค AI Agent TypeScript แบบโอเพนซอร์สจาก Kepler Software (ทีมที่สร้าง Gatsby) มี 24,329 GitHub Stars เปิดตัวสิงหาคม 2024 ให้บริการ workflow orchestration, tool calling และ RAG primitives ภายใต้ใบอนุญาตสองชั้น — Apache 2.0 สำหรับ core และใบอนุญาตกรรมสิทธิ์สำหรับไดเรกทอรี่ 

## เหตุใดนักพัฒนาจึงมองหาทางเลือก Mastra

### CVE-2025-61685: การเปิดเผยไฟล์ข้อมูลรับรองผ่าน MCP Docs Server

CVE-2025-61685 (CVSS 6.5, 24 กันยายน 2025) เป็นช่องโหว่การข้ามผ่านไดเรกทอรี่ใน `@mastra/mcp-docs-server` เวอร์ชัน ≤0.13.8 ค้นพบโดย Liran Tal ช่วยให้ฉีด Prompt ผ่าน Cursor IDE เพื่อเข้าถึง `~/.aws/credentials`, `~/.config/` และ `~/.cursor/` Mastra แก้ไขในเวอร์ชัน 0.17.0

### ใบอนุญาตสองชั้น: ฟีเจอร์ความปลอดภัยอยู่หลัง Paywall `ee/`

ไดเรกทอรี่ `ee/` มี auth integrations, RBAC และการบังคับใช้สิทธิ์ adapter เป็นกรรมสิทธิ์ **RBAC เป็น enterprise add-on** **สิทธิ์ Adapter ถูกล็อก** **Auth integrations เป็นกรรมสิทธิ์**

### PR ความปลอดภัยที่ยังไม่ได้ Merge ใน Enterprise Auth Stack

**CVE-2026-42565 (CVSS 4.3)**: open redirect ใน `@workos/authkit-session`

**GHSA-wxw3-q3m9-c3jr (CVSS 5.3)**: OAuth CSRF ใน `better-auth`

## มุมมอง OpenLegion: ช่องโหว่ความปลอดภัยเชิงโครงสร้างสามด้าน

**การเปิดเผยข้อมูลรับรองตามการออกแบบ** OpenLegion เก็บข้อมูลรับรองไว้ใน vault และฉีดเข้าไปนอกโมเดล — การรันของ agent ไม่เคยได้รับ API key แบบ plaintext

**ความปลอดภัยเป็น enterprise upgrade** RBAC, สิทธิ์ adapter และ auth integrations ต้องการ tier `ee/` ใน OpenLegion สิ่งเหล่านี้เป็นฟีเจอร์หลักสำหรับทุกคน

**ช่องโหว่ auth ที่ไม่ได้ Patch ในระดับที่ต้องชำระเงิน** OpenLegion มีสถิติ CVE เป็นศูนย์จนถึงพฤษภาคม 2026

## Mastra เทียบ OpenLegion: เปรียบเทียบแบบคู่ขนาน

| **มิติ** | **Mastra** | **OpenLegion** |
|---|---|---|
| **รองรับภาษา** | TypeScript เท่านั้น | TypeScript SDK, HTTP API |
| **ใบอนุญาต** | Apache 2.0 (core) + `ee/` กรรมสิทธิ์ | เอนจิน V1 ที่เก็บเข้าคลังแล้ว (PolyForm Perimeter 1.0.1) |
| **GitHub Stars** | 24,329 (พฤษภาคม 2026) | Pre-release |
| **โมเดลข้อมูลรับรอง** | Environment variables | เก็บใน vault — agent ไม่ถือคีย์ |
| **การแยกตัว Agent** | ระดับ Process | การรันในแซนด์บ็อกซ์สำหรับทุกงาน |
| **RBAC** | Tier `ee/` เท่านั้น | สิทธิ์เครื่องมือและ vault ต่อ agent (ทุกผู้ใช้) |
| **สถิติ CVE** | CVE-2025-61685 + 2 PR ที่เปิดอยู่ | Pre-release |
| **Auth** | WorkOS AuthKit / better-auth (ee/) | ลงชื่อเข้าด้วย Google; ข้อมูลรับรองอยู่ใน vault |
| **ควบคุมงบประมาณ** | ไม่มีในตัว | งบประมาณเครดิตต่อ agent |
| **Multi-agent** | Workflow orchestration | เป้าหมาย แล้วงาน แล้ว agent พร้อมการมอบหมาย |
| **Open Issues** | 433 (26 พฤษภาคม 2026) | Pre-release |

## TypeScript เท่านั้น: ความหมายในทางปฏิบัติ

Mastra เป็น TypeScript-first โดยการออกแบบและปัจจุบันเป็น TypeScript เท่านั้น สำหรับทีมที่มีโครงสร้างพื้นฐาน Python ML/data อยู่แล้ว Mastra ไม่ใช่ตัวเลือกที่ใช้งานได้

## สถาปัตยกรรมความปลอดภัย: Vault Proxy เทียบ Environment Variables

Mastra agents รับ LLM API keys ผ่าน `process.env` CVE-2025-61685 แสดงให้เห็นความเสี่ยงที่จับต้องได้ Vault ข้อมูลรับรองของ OpenLegion อยู่นอกโมเดล ระหว่าง agents และบริการที่พวกมันเรียกใช้ การเรียกเครื่องมือของ agent พกเพียง handle และแพลตฟอร์มฉีดข้อมูลรับรองเข้าไปในคำขอขาออก สำหรับการวิเคราะห์เพิ่มเติม ดู [ความปลอดภัย AI agent: การแยกตัว credential](/learn/ai-agent-security)

## OpenLegion เป็นทางเลือก Mastra

การประสานงาน multi-agent ผ่านเป้าหมาย งาน และ agent พร้อมการปลุกด้วย event และการมอบหมาย ข้อมูลรับรองที่เก็บใน vault และฉีดเข้าไปนอกโมเดล การรันในแซนด์บ็อกซ์สำหรับทุกงาน งบประมาณเครดิตต่อ agent โมเดลเลือกด้วยพรีเซ็ต — Smartest, Smart หรือ Normal

OpenLegion Platform มี TypeScript SDK ชื่อ `@openlegion/platform` และ HTTP API สำหรับแบ็กเอนด์อื่น ฟังก์ชันของเครื่องมือทำงานในบริการของคุณเอง **Trade-offs ที่ซื่อสัตย์:** ไม่มี SDK ให้ import — OpenLegion เป็นเว็บแอปที่โฮสต์ให้ ไม่ใช่ไลบรารีที่ฝังในบริการของคุณ ชุมชนเล็กกว่า 24,329 Stars ของ Mastra ไม่มี workflow visualization ในตัว

ดูสิ่งที่ [แพลตฟอร์ม AI agent ให้มากกว่าเฟรมเวิร์ค](/learn/ai-agent-platform) เปรียบเทียบ [OpenLegion กับ LangGraph](/comparison/langgraph), [OpenLegion กับ CrewAI](/comparison/crewai) และ [เฟรมเวิร์ค AI agent 2026](/learn/ai-agent-frameworks)

<!-- SCHEMA: FAQPage -->

## คำถามที่พบบ่อย

### Mastra คืออะไรและใครสร้างมัน?

Mastra คือเฟรมเวิร์ค TypeScript agent มี 24,329 GitHub Stars สร้างโดย Kepler Software (ทีม Gatsby) ตั้งแต่สิงหาคม 2024 ให้บริการ workflow orchestration, tool calling, RAG primitives ภายใต้ใบอนุญาตสองชั้น Apache 2.0 สำหรับ core และใบอนุญาตกรรมสิทธิ์สำหรับไดเรกทอรี `ee/`

### CVE-2025-61685 ส่งผลกระทบต่อการใช้งาน Mastra อย่างไร?

CVE-2025-61685 (CVSS 6.5) เป็นช่องโหว่การข้ามผ่านไดเรกทอรีใน `@mastra/mcp-docs-server` เวอร์ชัน ≤0.13.8 ช่วยให้ผู้โจมตีเข้าถึงไฟล์ `~/.aws/credentials`, `~/.config/` และ `~/.cursor/` ผ่าน Cursor IDE Mastra แก้ไขในเวอร์ชัน 0.17.0 ทีมงานที่ใช้เวอร์ชันก่อนหน้าควรอัปเดตทันที

### ทำไม RBAC ของ Mastra ถึงถูกล็อกไว้หลังไดเรกทอรี `ee/`?

ไดเรกทอรี `ee/` มี auth integrations, RBAC และการบังคับใช้สิทธิ์ adapter ภายใต้ใบอนุญาตกรรมสิทธิ์ โดยไม่มีภายใต้ Apache 2.0 ซึ่งหมายความว่าฟีเจอร์ความปลอดภัยหลักต้องชำระเงิน ทีมที่ต้องการควบคุมการเข้าถึงโดยไม่ต้องชำระเงินเพิ่มเติมควรประเมินทางเลือก OpenLegion ให้สิทธิ์เครื่องมือต่อ agent และข้อมูลรับรองที่เก็บใน vault แก่ผู้ใช้ทุกคนเป็นฟีเจอร์หลัก

### ความแตกต่างสำคัญระหว่าง Mastra และ OpenLegion คืออะไร?

Mastra เป็น TypeScript-only มี environment variable credentials และ RBAC อยู่หลัง tier `ee/` กรรมสิทธิ์ OpenLegion เป็นเว็บแอปที่โฮสต์ให้ มีข้อมูลรับรองที่เก็บใน vault และ RBAC เป็นสิทธิ์หลัก การเลือกขึ้นอยู่กับว่าทีมต้องการ agent ในโค้ดเบสของตัวเองหรือไม่ และข้อกำหนดความปลอดภัยโดยไม่มีต้นทุนเพิ่มเติม

### Mastra รองรับภาษาโปรแกรมอะไรบ้าง?

Mastra รองรับ TypeScript เท่านั้น ไม่มี Python SDK, Go client หรือ JVM integration ทีมที่มีโครงสร้างพื้นฐาน Python ML/data อยู่แล้วควรประเมิน LangGraph หรือ CrewAI แทน ส่วน OpenLegion ไม่ต้องใช้ SDK ใดเลย

### Mastra มีการประสานงาน multi-agent อย่างไร?

Mastra ใช้ workflow orchestration และ tool calling สำหรับการประสานงาน multi-agent รองรับ step sequencing และ parallel execution ผ่าน TypeScript APIs อย่างไรก็ตาม RBAC และ permission enforcement สำหรับ agent-to-agent communication ถูกล็อกไว้หลัง `ee/`

### OpenLegion จัดการการแยกตัว agent อย่างไร?

OpenLegion รันทุกงานในแซนด์บ็อกซ์ที่ไม่มีการเข้าถึงเครือข่ายเป็นค่าเริ่มต้น และ vault ฉีดข้อมูลรับรองเข้าไปนอกโมเดล การรันของ agent ไม่เคยได้รับ API keys แบบ plaintext สิ่งนี้ทำให้การเปิดเผยข้อมูลรับรองในรูปแบบ CVE-2025-61685 เป็นไปไม่ได้เชิงโครงสร้าง

### PR ความปลอดภัยที่ยังไม่ได้ Merge ในระบบ Mastra auth คืออะไร?

PR สองรายการที่ยังไม่ได้ Merge ณ พฤษภาคม 2026: CVE-2026-42565 (CVSS 4.3) open redirect ใน `@workos/authkit-session` และ GHSA-wxw3-q3m9-c3jr (CVSS 5.3) OAuth CSRF ใน `better-auth` ทั้งสองส่งผลกระทบต่อ enterprise auth stack ใน tier `ee/`

### เมื่อใดที่ควรเลือก Mastra แทน OpenLegion?

เลือก Mastra เมื่อทีมเป็น TypeScript-first, ต้องการ workflow visualization ในตัว หรือต้องการระบบนิเวศที่ใหญ่กว่า (24,329 Stars) เลือก OpenLegion เมื่อทีมไม่อยากดูแลโครงสร้างพื้นฐาน, ต้องการการแยกข้อมูลรับรองด้วย vault โดยไม่มีต้นทุนเพิ่มเติม หรือต้องการ RBAC เป็นฟีเจอร์หลักไม่ใช่ enterprise add-on
