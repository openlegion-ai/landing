---
title: "AgentOps: ฟีเจอร์ ราคา และทางเลือกอื่น (2026)"
description: "AgentOps ทำอะไรได้บ้าง ทั้ง SDK ราคา และความถี่ในการออกรีลีส บทบาทใน AI agent observability และทางเลือกหลักแทน AgentOps ตรวจสอบเมื่อธันวาคม 2026"
slug: /comparison/agentops
primary_keyword: agentops
secondary_keywords:
  - ทางเลือกแทน agentops
  - ตัวเลือกแทน agentops
  - ราคา agentops
  - observability สำหรับ AI agent
  - agentops vs langfuse
  - คู่แข่ง agentops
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

# AgentOps: ฟีเจอร์ ราคา และทางเลือกแทน AgentOps

AgentOps เป็นเครื่องมือ observability สำหรับ AI agent ประกอบด้วย Python SDK ที่บันทึกสิ่งที่เอเจนต์ของคุณทำ และแดชบอร์ดที่เล่นซ้ำแต่ละรันพร้อมการเรียก LLM การเรียกเครื่องมือ (tool call) และค่าใช้จ่าย หน้านี้อธิบายว่ามันทำงานอย่างไร ราคาเท่าไร ยังได้รับการดูแลอย่างต่อเนื่องแค่ไหน และมีทางเลือกใดแทน AgentOps ที่ควรพิจารณาสำหรับ AI agent observability ข้อเท็จจริงทุกข้อเกี่ยวกับ AgentOps และเครื่องมืออื่นตรวจสอบจากเว็บไซต์ของแต่ละเจ้าเมื่อ 2026-12-04

<!-- SCHEMA: DefinitionBlock -->

> **AgentOps คืออะไร?**
> AgentOps คือแพลตฟอร์ม observability และดีบักสำหรับ AI agent จาก AgentOps-AI โดย SDK แบบโอเพนซอร์ส (MIT, Python) จะทำ instrumentation ให้เฟรมเวิร์กเอเจนต์และ LLM client แล้วส่ง trace ไปยังแดชบอร์ดของ AgentOps ซึ่งแสดงการเล่นซ้ำเซสชัน กราฟการทำงาน จำนวนโทเค็น และค่าใช้จ่าย README ของโปรเจกต์อธิบายว่ามันช่วยให้นักพัฒนา "build, evaluate, and monitor AI agents" (สร้าง ประเมิน และมอนิเตอร์ AI agent) ตัว SDK สร้างบน OpenTelemetry

## AgentOps โดยสรุป

| | AgentOps (ตรวจสอบเมื่อ 2026-12-04) |
|---|---|
| **คืออะไร** | SDK สำหรับ observability พร้อมแดชบอร์ดแบบโฮสต์สำหรับรันของเอเจนต์ |
| **ฟีเจอร์หลัก** | เล่นซ้ำเซสชันและ trace ("time travel debugging") กราฟการทำงาน ติดตามโทเค็นและค่าใช้จ่าย fine-tuning จาก completion ที่บันทึกไว้ |
| **SDK** | แพ็กเกจ Python `agentops`; TypeScript SDK (`agentops` บน npm, v0.1.0) |
| **Instrumentation** | อิง OpenTelemetry; มี decorator เช่น `@agent`, `@tool`, `@trace` |
| **อินทิเกรชัน** | OpenAI, Anthropic, OpenAI Agents SDK, CrewAI, AutoGen/AG2, LangChain, LangGraph, LlamaIndex, Google ADK, Agno, Haystack, LiteLLM, Smolagents และอื่นๆ |
| **ไลเซนส์** | SDK: MIT ส่วนไฟล์ `app/LICENSE` ของแอปที่ self-host ได้เป็น Elastic License 2.0 (README ระบุว่าเป็น MIT) |
| **Python รีลีสล่าสุด** | 0.4.21, 2025-08-29 |
| **GitHub** | 5,985 stars, 665 forks |
| **ราคา** | Basic ฟรีสูงสุด 5,000 events; Pro เริ่มต้น $40 ต่อเดือน; Enterprise กำหนดราคาเฉพาะ |

แหล่งที่มา: [AgentOps GitHub](https://github.com/AgentOps-AI/agentops), [PyPI](https://pypi.org/project/agentops/), [เอกสาร AgentOps](https://docs.agentops.ai/), [agentops.ai](https://www.agentops.ai/)

## AgentOps ทำงานอย่างไร

คุณติดตั้ง SDK แล้วเรียก `agentops.init()` พร้อม API key ซึ่งจะส่งเข้าไปตรงๆ หรือให้อ่านจาก environment variable `AGENTOPS_API_KEY` ก็ได้ ([quickstart](https://docs.agentops.ai/v2/quickstart)) จากนั้น LLM client และเฟรมเวิร์กที่รองรับจะถูก instrument โดยอัตโนมัติ และการเรียกของมันจะปรากฏเป็น span ใน trace

สำหรับโค้ดของคุณเอง SDK มี decorator ให้ใช้ `@agent`, `@task`, `@workflow`, `@tool` และ `@trace` ใช้มาร์กฟังก์ชันเพื่อให้ปรากฏใน trace tree พร้อม input, output และเวลาที่ใช้ decorator `@session` แบบเดิมถูก deprecate แล้วและให้ใช้ `@trace` แทน ถ้าคุณปิดเซสชันอัตโนมัติ (`auto_start_session=False`) จะไม่มีอะไรถูกบันทึกจนกว่าคุณจะเริ่ม trace เอง

เนื่องจาก SDK สร้างบน OpenTelemetry ([core concepts](https://docs.agentops.ai/v2/concepts/core-concepts)) สิ่งที่มันบันทึกจึงเป็น span มาตรฐาน แดชบอร์ดจะแปลง span เหล่านั้นเป็นมุมมองเซสชัน ได้แก่ ไทม์ไลน์ของการเรียก LLM และการเรียกเครื่องมือแต่ละครั้ง prompt และ completion จำนวนโทเค็น latency ค่าใช้จ่ายโดยประมาณ และกราฟที่แสดงความสัมพันธ์ระหว่างขั้นตอนต่างๆ

AgentOps ทำหน้าที่สังเกตการณ์ ไม่ได้รันเอเจนต์ของคุณ เฟรมเวิร์กของคุณยังเป็นตัวรันลูป เก็บ credential และตัดสินว่าเครื่องมือแต่ละตัวทำอะไรได้บ้าง ทำให้เพิ่มเข้าไปในระบบที่มีอยู่แล้วได้ง่าย และครอบคลุมเฟรมเวิร์กที่คุณใช้อยู่แล้ว

## ราคา AgentOps

จากส่วนราคาบน [agentops.ai](https://www.agentops.ai/) ตรวจสอบเมื่อธันวาคม 2026 (URL `/pricing` เดิมตอนนี้คืนค่า 404):

- **Basic, $0 ต่อเดือน:** สูงสุด 5,000 events, SDK, การติดตามค่าใช้จ่าย และ analytics สำหรับการเล่นซ้ำ
- **Pro, เริ่มต้น $40 ต่อเดือน:** จ่ายตามการใช้งาน events และการเก็บ log ไม่จำกัด export เซสชันและ event สิทธิ์ตามบทบาท (role-based permissions) ซัพพอร์ตทาง Slack และอีเมล
- **Enterprise, กำหนดราคาเฉพาะ:** SLA, SSO, การติดตั้งแบบ on-premise และ self-host บน AWS, GCP หรือ Azure ระยะเวลาเก็บข้อมูลแบบกำหนดเอง และโปรแกรม compliance ที่หน้านั้นระบุไว้ (SOC 2, HIPAA, NIST AI RMF)

หน้าราคาไม่ได้ระบุระยะเวลาเก็บข้อมูลของแพลน Basic การ self-host นอกแพลน Enterprise ทำได้จากโฟลเดอร์ `app/` ใน repository (API, แดชบอร์ด, ClickHouse, Supabase และ OpenTelemetry collector) ภายใต้ Elastic License 2.0 ซึ่งอนุญาตให้ self-host ได้ แต่ไม่อนุญาตให้นำซอฟต์แวร์ไปให้บริการแบบโฮสต์แก่ผู้อื่น

## AgentOps ยังได้รับการดูแลอยู่หรือไม่?

ควรตรวจสอบเรื่องนี้ก่อนนำไปใช้ ณ วันที่ 2026-12-04:

- Python SDK รีลีสล่าสุดคือ 0.4.21 เผยแพร่เมื่อ 2025-08-29
- commit สามรายการล่าสุดของ repository ลงวันที่ 2025-10-23, 2026-03-19 และ 2026-06-25
- TypeScript SDK อยู่ที่ v0.1.0 (มิถุนายน 2025)

บริการแบบโฮสต์ยังทำงานอยู่ และ SDK ยังใช้งานได้กับอินทิเกรชันที่ระบุไว้ แต่เฟรมเวิร์กเอเจนต์เปลี่ยนทุกเดือน และไลบรารี instrumentation ที่ไม่ได้ออกรีลีสมานานกว่าหนึ่งปีอาจตามเวอร์ชันใหม่ของเฟรมเวิร์กไม่ทัน ถ้าคุณเลือก AgentOps ให้ pin เวอร์ชันและทดสอบอินทิเกรชันที่คุณพึ่งพา ถ้าคุณเริ่มต้นใหม่ เครื่องมือที่ยังออกรีลีสอย่างสม่ำเสมอ หรือ OpenTelemetry ล้วนๆ จะช่วยลดความเสี่ยงนี้

## AI Agent Observability: สิ่งที่ควรดู

AI agent observability หมายถึงการบันทึกข้อมูลของแต่ละรันมากพอที่จะตอบคำถามสามข้อในภายหลัง: เอเจนต์ทำอะไร ทำไม และเสียค่าใช้จ่ายเท่าไร สำหรับเอเจนต์ หน่วยที่ใช้คือ trajectory ไม่ใช่ request: รันหนึ่งครั้งอาจเรียกโมเดลหลายครั้ง เรียกเครื่องมือที่มี side effect และวนลูปได้ คู่มือ [AI agent observability](/learn/ai-agent-observability) ของเราอธิบายสัญญาณเหล่านี้อย่างละเอียด เมื่อเปรียบเทียบเครื่องมือ ให้ตรวจสอบสิ่งเหล่านี้:

- **รูปแบบของ trace** มี span ซ้อนกันสำหรับเอเจนต์ การเรียกโมเดลแต่ละครั้ง และการเรียกเครื่องมือแต่ละครั้ง พร้อม input และ output เพื่อให้เล่นซ้ำรันได้
- **ค่าใช้จ่ายและโทเค็น** ต่อการเรียก ต่อรัน และต่อผู้ใช้หรือลูกค้า
- **การประเมินผล (evaluation)** คุณให้คะแนนรัน สร้าง dataset จาก trace ใน production และเปรียบเทียบเวอร์ชันได้หรือไม่? AgentOps เน้นการเล่นซ้ำและค่าใช้จ่าย ส่วนทางเลือกหลายตัวสร้างขึ้นโดยมี evals เป็นแกนหลัก
- **OpenTelemetry** OpenTelemetry GenAI semantic conventions กำหนด span สำหรับเอเจนต์ เช่น `invoke_agent` และ `execute_tool` ซึ่งย้ายไปอยู่ใน repository ของตัวเองแล้ว โดยรีลีสแบบแยกครั้งแรก v0.1.0 ออกเมื่อ 2026-11-21 และยังอยู่ในสถานะ "Development" ([semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai)) ให้คาดไว้ว่าชื่อ attribute จะเปลี่ยน
- **การจัดการข้อมูล** trace มี prompt เอกสารที่ดึงมา และ output ของเครื่องมือ ซึ่งมักมีข้อมูลส่วนบุคคล ให้ตรวจสอบระยะเวลาเก็บข้อมูล การปกปิดข้อมูล (redaction) และตำแหน่งที่เก็บข้อมูล หรือ self-host เอง
- **การโฮสต์และไลเซนส์** โอเพนซอร์สที่ self-host ได้, source-available หรือ SaaS อย่างเดียว

## ทางเลือกแทน AgentOps

แต่ละรายการตรวจสอบจากเว็บไซต์หรือ repository ของผู้ให้บริการเมื่อ 2026-12-04 ราคาที่ระบุเป็นราคาเริ่มต้น ไม่ใช่รายการราคาทั้งหมด

- **Langfuse** observability แบบโอเพนซอร์สสำหรับ LLM และเอเจนต์ มี tracing, prompt management และ evals ใช้ MIT ยกเว้นโฟลเดอร์ `ee/` self-host ได้ด้วย Docker มี 38,183 GitHub stars แพลน Cloud Hobby ฟรีพร้อม 50,000 units ต่อเดือน; Core ราคา $29 ต่อเดือน ([ราคา](https://langfuse.com/pricing)) รับ trace จาก OpenTelemetry ได้ เป็นตัวแทน AgentOps แบบโอเพนซอร์สที่ใกล้เคียงที่สุด
- **LangSmith** แพลตฟอร์มแบบโฮสต์ของ LangChain Inc. สำหรับ tracing, evaluation และ deployment ใช้ได้โดยไม่ต้องใช้ LangChain และใช้กับ OpenTelemetry ได้ แพลน Developer ฟรีสำหรับหนึ่ง seat พร้อม 5,000 base traces ต่อเดือน; Plus ราคา $39 ต่อ seat ต่อเดือน ([ราคา](https://www.langchain.com/pricing)) การ self-host เป็นตัวเลือกของ Enterprise
- **Arize Phoenix** tracing และ evaluation แบบโอเพนซอร์สที่สร้างบน OpenTelemetry และ OpenInference self-host ได้ฟรีโดยไม่จำกัดฟีเจอร์ ภายใต้ Elastic License 2.0 (12,533 stars) ส่วน Arize AX ซึ่งเป็นผลิตภัณฑ์แบบโฮสต์ มีแพลนฟรีพร้อม 25,000 spans ต่อเดือน และ Pro ราคา $50 ต่อเดือน ([ราคา](https://arize.com/pricing/))
- **Opik (Comet)** tracing และ evaluation แบบโอเพนซอร์สภายใต้ Apache 2.0 self-host ได้ฟรีเต็มรูปแบบ (23,563 stars) แพลน Cloud Free มี 25,000 spans ต่อเดือน; Pro ราคา $19 ต่อเดือน ([ราคา](https://www.comet.com/site/pricing/))
- **Braintrust** แพลตฟอร์ม evaluation และ observability แบบโฮสต์ที่เน้น evals, dataset และการทดลอง prompt แพลน Starter ฟรีพร้อมข้อมูลที่ประมวลผล 1 GB; Pro ราคา $249 ต่อเดือน ([ราคา](https://www.braintrust.dev/pricing)) รับ OpenTelemetry ได้ เลือกตัวนี้เมื่องานหลักคือ evaluation
- **Pydantic Logfire** แพลตฟอร์ม observability ที่สร้างเป็น wrapper ครอบ OpenTelemetry มี SDK แบบ MIT และเซิร์ฟเวอร์แบบปิดซอร์ส (การ self-host ต้องใช้ไลเซนส์ enterprise) แพลน Personal ฟรีพร้อม 10 ล้าน records ต่อเดือน; Team ราคา $49 ต่อเดือน ([ราคา](https://pydantic.dev/pricing)) เหมาะถ้าคุณต้องการดู trace ของเอเจนต์คู่กับ trace ของแอปพลิเคชัน
- **Laminar** observability แบบโอเพนซอร์สสำหรับ AI agent ภายใต้ Apache 2.0 self-host ได้ (3,546 stars) มีแพลนคลาวด์ฟรีพร้อมข้อมูล 1 GB; Pro ราคา $30 ต่อเดือน ([ราคา](https://www.lmnr.ai/pricing))
- **Datadog LLM Observability** สำหรับทีมที่ใช้ Datadog อยู่แล้ว มีแพลนฟรีสูงสุด 40,000 LLM spans ต่อเดือน; Pro ราคา $160 ต่อเดือนพร้อม 100,000 LLM spans เรียกเก็บรายปี และคิดเงินเฉพาะ LLM spans ([ราคา](https://www.datadoghq.com/pricing/?product=llm-observability)) รับ trace แบบ OpenTelemetry GenAI ได้

เครื่องมือยอดนิยมเดิมสองตัวเปลี่ยนเจ้าของแล้ว: เว็บไซต์ของ Helicone ระบุว่า "is now part of Experiential Labs" (ตอนนี้เป็นส่วนหนึ่งของ Experiential Labs) และ Traceloop ผู้สร้าง OpenLLMetry ระบุว่ากำลังเข้าร่วมกับ ServiceNow ทั้งสองโปรเจกต์ยังคงเป็นโอเพนซอร์ส

## มุมมองของ OpenLegion

สำหรับทีมส่วนใหญ่ที่จะเปลี่ยนจาก AgentOps การตัดสินใจไม่ซับซ้อน ถ้าคุณต้องการโอเพนซอร์สที่ self-host ได้ ให้เริ่มจาก Langfuse, Phoenix หรือ Opik ถ้างานหลักคือ evaluation ให้ดู Braintrust หรือ LangSmith ถ้าคุณจ่ายค่า Datadog อยู่แล้วหรือใช้ Logfire ก็เก็บ trace ของเอเจนต์ไว้ที่นั่น ไม่ว่ากรณีใด ให้ instrument ด้วย OpenTelemetry เท่าที่ทำได้ เพื่อที่การเปลี่ยนผู้ให้บริการในอนาคตจะหมายถึงการเปลี่ยน exporter ไม่ใช่เปลี่ยนโค้ดของคุณ

หน้านี้เวอร์ชันก่อนหน้าเคยแย้งว่า AgentOps ไม่ปลอดภัยเพราะ API key อยู่ใน environment ของเอเจนต์ ซึ่งไม่เป็นธรรม key ของ observability คือ write key สำหรับ telemetry และเครื่องมือประเภทนี้ทุกตัวก็ต้องใช้ การตัดสินใจจริงๆ อยู่ที่ว่าเครื่องมือไหนบันทึกสิ่งที่คุณต้องการ ใครเป็นคนเก็บ trace ของคุณ และเครื่องมือนั้นได้รับการดูแลอย่างต่อเนื่องแค่ไหน

## OpenLegion อยู่ตรงไหน

OpenLegion ไม่ใช่เครื่องมือ observability และไม่สามารถ trace เอเจนต์ที่คุณรันที่อื่นได้ OpenLegion Platform เป็น runtime แบบโฮสต์สำหรับใส่เอเจนต์เข้าไปในผลิตภัณฑ์ของคุณเอง โดยมีหนึ่ง workspace ต่อลูกค้าหนึ่งราย เนื่องจาก Platform เป็นผู้รันเอเจนต์ มันจึงบันทึกว่าแต่ละรันทำอะไรไปบ้างโดยไม่ต้อง instrument เพิ่ม:

- **รัน** อะไรเป็นตัวเริ่มรันแต่ละครั้ง (ข้อความ กำหนดเวลา การเรียก API หรือการอนุมัติ) สถานะ และค่าใช้จ่าย คอนโซลของ Platform แสดงแต่ละรันทีละขั้นตอน พร้อมการเรียกโมเดลและ action
- **Action และใบรับ (receipt)** side effect ทุกอย่างที่เอเจนต์ขอจะถูกบันทึกก่อนรัน พร้อมเครื่องมือ input การตัดสินของ policy และเมื่อเสร็จแล้วจะมี receipt ([How it works](https://platform.openlegion.ai/docs/how-it-works))
- **Event** `run.completed`, `run.failed`, `action.requires_approval` และอื่นๆ อ่านได้ด้วย `GET /events` และส่งไปยัง webhook ของคุณพร้อมลายเซ็น ([Events and recovery](https://docs.openlegion.ai/platform/events-and-recovery))
- **ค่าใช้จ่ายต่อลูกค้า** รัน, receipt และแถวข้อมูลการใช้งานรายงาน `cost_micro` และแต่ละ workspace มีเพดานรายวันและเพดานรายรอบของตัวเอง

สิ่งที่ไม่มีให้: การ export ไปยัง OpenTelemetry ตัวดู trace ทั่วไปสำหรับบริการอื่นของคุณ หรือชุดเครื่องมือ evaluation ถ้าคุณสร้างบน Platform และต้องการ evals หรือ trace ข้ามบริการ คุณยังต้องใช้เครื่องมือตัวใดตัวหนึ่งข้างต้นสำหรับส่วนอื่นของ stack

**เลือก AgentOps หรือทางเลือกข้างต้น** เมื่อคุณรันเอเจนต์ของตัวเองบนเฟรมเวิร์กและต้องการเห็นสิ่งที่เกิดขึ้นข้างใน **พิจารณา OpenLegion Platform** เมื่อคุณกำลังเพิ่มเอเจนต์เข้าไปในผลิตภัณฑ์ SaaS และไม่อยากสร้าง workspace ต่อลูกค้า งบประมาณ และการอนุมัติเอง โดยได้บันทึกการรันมาด้วย

## CTA

**ดูรัน, action และ receipt ของมันใน workspace ทดสอบ**
[อ่าน quickstart ของ Platform](https://platform.openlegion.ai/docs/quickstart) | [คู่มือ AI agent observability](/learn/ai-agent-observability) | [ดูการเปรียบเทียบทั้งหมด](/comparison)

---

<!-- SCHEMA: FAQPage -->

## คำถามที่พบบ่อย

### AgentOps ใช้ทำอะไร?

AgentOps ใช้สำหรับมอนิเตอร์และดีบัก AI agent โดย Python SDK จะบันทึกการเรียก LLM การเรียกเครื่องมือ และค่าใช้จ่ายจากเฟรมเวิร์กอย่าง CrewAI, OpenAI Agents SDK, LangChain และ AutoGen และแดชบอร์ดจะเล่นซ้ำแต่ละเซสชันทีละขั้นตอน นักพัฒนาใช้มันเพื่อหาว่าทำไมรันถึงล้มเหลว ขั้นตอนไหนช้า และรันหนึ่งครั้งเสียค่าใช้จ่ายเท่าไร

### AgentOps ใช้ฟรีไหม?

มีแพลนฟรี โดย Basic ราคา $0 ต่อเดือนสำหรับสูงสุด 5,000 events Pro เริ่มต้น $40 ต่อเดือน จ่ายตามการใช้งาน พร้อม events และการเก็บข้อมูลไม่จำกัด Enterprise กำหนดราคาเฉพาะ และเพิ่ม SSO, self-hosting และการติดตั้งแบบ on-premise ตัว SDK ใช้ไลเซนส์ MIT และแอปสามารถ self-host ได้ภายใต้ Elastic License 2.0 (ตรวจสอบเมื่อธันวาคม 2026)

### AgentOps เป็นโอเพนซอร์สไหม?

เป็นโอเพนซอร์สบางส่วน Python SDK ใช้ไลเซนส์ MIT repository ยังมีแดชบอร์ดและ API backend อยู่ในโฟลเดอร์ `app/` ซึ่งไฟล์ไลเซนส์เป็น Elastic License 2.0 เป็นไลเซนส์แบบ source-available ที่อนุญาตให้ self-host ได้ แต่ไม่อนุญาตให้นำไปขายต่อเป็นบริการแบบโฮสต์ README อธิบายว่าแอปเป็น MIT ดังนั้นให้ตรวจสอบไฟล์ไลเซนส์ของเวอร์ชันที่คุณจะ deploy

### AgentOps ใช้ OpenTelemetry ไหม?

ใช้ เอกสารของ AgentOps ระบุว่า SDK สร้างบน OpenTelemetry และมี dependency เป็น OpenTelemetry SDK และ OTLP exporter trace ของมันเป็น span มาตรฐาน OpenTelemetry GenAI semantic conventions สำหรับ span ของเอเจนต์ เช่น `invoke_agent` และ `execute_tool` ยังอยู่ในสถานะ Development ดังนั้นชื่อ attribute ในแต่ละเครื่องมืออาจเปลี่ยนได้

### ทางเลือกแทน AgentOps ที่ดีที่สุดมีอะไรบ้าง?

สำหรับโอเพนซอร์สและ self-hosting: Langfuse, Arize Phoenix, Opik และ Laminar สำหรับงานที่เน้น evaluation: Braintrust และ LangSmith สำหรับทีมที่ใช้แพลตฟอร์มใดอยู่แล้ว: Datadog LLM Observability หรือ Pydantic Logfire ให้เลือกตามว่าคุณต้อง self-host หรือไม่ evaluation สำคัญแค่ไหน และคุณใช้เฟรมเวิร์กอะไร

### AI agent observability คืออะไร?

AI agent observability คือการบันทึกแต่ละรันของเอเจนต์อย่างละเอียดพอที่จะเล่นซ้ำได้ ทั้งการเรียกโมเดล การเรียกเครื่องมือ input, output การตัดสินใจ จำนวนโทเค็น และค่าใช้จ่ายทุกครั้ง โดยเชื่อมโยงกันเป็น trajectory เดียว ซึ่งต่างจาก LLM monitoring เพราะเส้นทางของเอเจนต์ถูกเลือกตอนรันไทม์ และอาจมีหลายขั้นตอนและ side effect จำนวนมาก [คู่มือ AI agent observability](/learn/ai-agent-observability) ของเราอธิบายว่าควรติดตามอะไรบ้าง

### ใช้ AgentOps กับ OpenLegion ได้ไหม?

ไม่ได้สำหรับเอเจนต์ที่รันบน OpenLegion Platform เพราะ AgentOps ทำ instrumentation ให้โค้ด Python ใน process ของคุณ แต่เอเจนต์ของ Platform รันอยู่บนเซิร์ฟเวอร์ของ OpenLegion ตัว Platform บันทึกรัน, action, receipt, event และค่าใช้จ่ายเอง คุณยังใช้ AgentOps หรือทางเลือกอื่นได้สำหรับเอเจนต์และการเรียก LLM ที่คุณรันในบริการของคุณเอง

## Related Pages

- [AI agent observability: ควรติดตามอะไรใน production](/learn/ai-agent-observability)
- [LLM observability](/learn/llm-observability)
- [การมอนิเตอร์ AI agent](/learn/ai-agent-monitoring)
- [การดีบัก AI agent](/learn/ai-agent-debugging)
- [ทางเลือกแทน LangChain: เฟรมเวิร์กและแพลตฟอร์ม](/comparison/langchain-vs-openlegion)
- [Audit log สำหรับ AI agent](/learn/ai-agent-audit-log)
