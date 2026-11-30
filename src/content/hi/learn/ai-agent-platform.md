---
title: AI एजेंट प्लेटफ़ॉर्म — Secure एजेंट्स Deploy करें
description: >-
  OpenLegion कोड को अस्थायी सैंडबॉक्स में चलाता है। क्रेडेंशियल मॉडल से बाहर रखें, चुने हुए टूल के लिए मंज़ूरी ज़रूरी करें और हर ग्राहक के खर्च की सीमा तय करें।
slug: /learn/ai-agent-platform
primary_keyword: ai agent platform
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

# Production के लिए बना AI एजेंट प्लेटफ़ॉर्म

अधिकांश teams एक framework के साथ शुरू करती हैं। वे LangGraph nodes या CrewAI crews को एक साथ string करती हैं, एक demo को काम करवाती हैं, और फिर एक wall से टकराती हैं: containers कौन manage करता है? API keys कहाँ जाती हैं? एक rogue एजेंट को रात भर में $500 tokens में burn करने से क्या रोकता है?

आपके ग्राहक आपके ऐप में ही काम करते हैं और एजेंट आपके फ़ंक्शन कॉल करता है। OpenLegion एजेंट चलाता है, हर ग्राहक का वर्कस्पेस अलग रखता है और काम पूरा होने पर उसका रिकॉर्ड लौटाता है। OpenLegion कोड को अस्थायी सैंडबॉक्स में चलाता है।

<!-- SCHEMA: DefinitionBlock -->

> **AI एजेंट प्लेटफ़ॉर्म क्या है?**
> एक AI एजेंट प्लेटफ़ॉर्म production में स्वायत्त AI एजेंट्स को deploy, orchestrate, और govern करने के लिए managed infrastructure है। Raw frameworks के विपरीत, एक प्लेटफ़ॉर्म isolation, credential management, cost controls, और observability handle करता है ताकि teams DevOps को scratch से build किए बिना एजेंट्स ship कर सकें।

## TL;DR

- **Platform, framework नहीं** — OpenLegion runs, credentials, budgets, और approvals manage करता है। आप एजेंट logic manage करते हैं।
- **Vault में रखे credentials** — Credentials model के बाहर inject होते हैं, जिसके पास सिर्फ़ एक handle रहता है। एजेंट्स कच्ची keys कभी नहीं देखते।
- **कोड निष्पादन** OpenLegion कोड को अस्थायी सैंडबॉक्स में चलाता है। वेब खोज और पेज फ़ेच करने का काम उस सैंडबॉक्स के बाहर OpenLegion के सर्वर पर होता है।
- **हर ग्राहक के लिए एक सीमा, जो आपके प्लान से मेल खाती है** हर वर्कस्पेस को एक मासिक और एक दैनिक सीमा दें, हार्ड या सॉफ़्ट, जो आपके ग्राहक का प्लान नवीनीकृत होने के दिन नवीनीकृत होती है। नए वर्कस्पेस आपके टेम्पलेट की डिफ़ॉल्ट सीमा लेते हैं।
- **Model presets** App में Fast और Thorough मोड उपलब्ध हैं।
- ज़रूरत पड़ने पर आप खुद एक विशेषज्ञ एजेंट जोड़कर उसकी भूमिका तय कर सकते हैं।
- **अंतर्निहित tool set** वर्कस्पेस का टेम्पलेट तय करता है कि एजेंट कौन से टूल इस्तेमाल कर सकता है।
- **Persistent एजेंट memory** — एजेंट्स vector search, workspace files, और error learnings के साथ sessions में याद रखते हैं। Context automatically managed।

## Managed बनाम Self-Hosted: प्रत्येक कब Sense करता है

AI एजेंट frameworks और AI एजेंट platforms के बीच distinction deploy time पर सबसे अधिक मायने रखता है। एक framework आपको building blocks देता है — एजेंट definitions, tool integrations, conversation patterns। एक प्लेटफ़ॉर्म आपको production layer देता है: एजेंट्स कहाँ चलते हैं, वे credentials कैसे access करते हैं, उन्हें off the rails जाने से क्या रोकता है।

**Self-hosted frameworks** (LangGraph, CrewAI, AutoGen) आपको maximum control देते हैं। आप infrastructure के मालिक हैं। आप containers configure करते हैं। आप credential pipeline build करते हैं। यह तब काम करता है जब आपकी team के पास dedicated DevOps capacity और existing infrastructure है जिसके साथ एजेंट्स को deeply integrate करना है।

**Managed AI एजेंट platforms** operational layer handle करते हैं ताकि आपकी team एजेंट logic पर focus करे। V1 इंजन आर्काइव में है और इसका सोर्स कोड PolyForm Perimeter License 1.0.1 के तहत उपलब्ध है। मौजूदा App और Platform को OpenLegion होस्ट करता है।

प्रश्न यह नहीं है कि कौन सा "better" है। यह है कि आपकी team को एजेंट security infrastructure पर engineering hours खर्च करने चाहिए या एजेंट्स पर ही।

### Self-hosted कब sense करता है

- आपके पास strict data residency आवश्यकताएँ हैं जो किसी भी managed service को preclude करती हैं
- आपके एजेंट्स को existing on-prem infrastructure के साथ deep integration की आवश्यकता है
- आपकी team पहले से Kubernetes clusters operate करती है और परिपक्व DevOps practices हैं
- आपको runtime environment को एक level पर customize करने की आवश्यकता है जो managed platforms expose नहीं करते

### एक managed AI एजेंट प्लेटफ़ॉर्म कब sense करता है

- आपको production में एजेंट्स दिनों में चाहिए, महीनों में नहीं
- आपकी team 1–5 engineers की है और infrastructure के लिए headcount dedicate नहीं कर सकती
- आपको खुद उन्हें build किए बिना [AI एजेंट सुरक्षा](/learn/ai-agent-security) guarantees चाहिए
- आप सब कुछ manually instrument किए बिना cost controls और request tracing चाहते हैं

## Model Preset System — यह क्यों मायने रखता है

अधिकांश managed AI platforms model choice को आपकी समस्या बना देते हैं: एक provider चुनें, एक key wire up करें, उसे rotate करें, बदलने पर फिर से tune करें। यह दो समस्याएँ बनाता है: cost opacity और provider lock-in।

App में Fast और Thorough मोड उपलब्ध हैं।

यह तीन कारणों से मायने रखता है:

**Cost transparency।** हर वर्कस्पेस खाता-बही से सीधे इस्तेमाल हुए, आरक्षित और बचे क्रेडिट बताता है, इसलिए आपके UI में “बचे क्रेडिट” हमेशा सही रहते हैं।

**Model flexibility।** App के Pro प्लान में आप Anthropic या OpenAI की अपनी मॉडल कुंजी इस्तेमाल कर सकते हैं।

**कोई lock-in नहीं।** यदि आप OpenLegion छोड़ते हैं, आप workspace export कर सकते हैं — एजेंट्स, tasks, receipts और deliverables — और जो पीछे रहता है उसे मिटा सकते हैं। दूर migrate करने के लिए कोई proprietary model layer नहीं है।

## यह किसके लिए है

### एजेंट products build करने वाले Solo developers

अपने ऐप के साइन-इन को इस तरह जोड़ें कि हर ग्राहक को अपना अलग वर्कस्पेस मिले। एक फ़ंक्शन को टूल के रूप में उपलब्ध कराएँ। हस्ताक्षरित अनुरोध से आपके हैंडलर को पता चलता है कि अनुरोध किस ग्राहक के लिए है।

### तेज़ ship करने वाली Startup teams

OpenLegion इच्छुक पार्टनर को Platform की दरें सीधे बताता है। [Platform की क्विकस्टार्ट गाइड पढ़ें](https://platform.openlegion.ai/docs/quickstart).

### Enterprise सुरक्षा teams

हर वर्कस्पेस का डेटा डेटाबेस में ही अलग रखा जाता है, और उस पर क्रॉस-टेनेंट टेस्ट चलते हैं। कार्रवाई शुरू होने से पहले प्लेटफ़ॉर्म उसके इनपुट दर्ज करता है और उन्हें टेम्पलेट की नीति के अनुसार जाँचता है। पूरी हुई कार्रवाई की रसीद मिलती है। [AI एजेंट सुरक्षा](/learn/ai-agent-security)

## Production Readiness: OpenLegion क्या handle करता है बनाम DIY

| क्षमता | DIY (केवल Framework) | OpenLegion |
|---|---|---|
| **एजेंट runtime** | आप Docker configure करते हैं, images manage करते हैं, networking handle करते हैं | OpenLegion कोड को अस्थायी सैंडबॉक्स में चलाता है। |
| **Credential management** | Environment variables या custom vault integration | Vault में रखे credentials model के बाहर inject — एजेंट्स कच्ची keys कभी नहीं देखते |
| **Cost controls** | Manual tracking, कोई hard limits नहीं | हर ग्राहक के लिए एक सीमा, जो आपके प्लान से मेल खाती है |
| **Orchestration** | अपनी खुद की routing logic code करें या LLM-आधारित routing का उपयोग करें | कार्रवाई शुरू होने से पहले प्लेटफ़ॉर्म उसके इनपुट दर्ज करता है और उन्हें टेम्पलेट की नीति के अनुसार जाँचता है। पूरी हुई कार्रवाई की रसीद मिलती है। |
| **Observability** | LangSmith, Datadog, या custom logging integrate करें | Live streaming, cost charts, request traces के साथ अंतर्निहित dashboard |
| **Multi-channel deployment** | प्रति channel integrations build करें | App में वेब चैट |
| **Browser automation** | Playwright/Puppeteer configure करें, Chrome instances manage करें | इंटरैक्टिव ब्राउज़र टूल के लिए ऐसे डिप्लॉयमेंट की ज़रूरत होती है जो उन्हें सपोर्ट करे, साथ ही उस साइट की अनुमति भी चाहिए। |
| **Tool extensibility** | Custom integrations build करें या LangChain tools का उपयोग करें | वर्कस्पेस का टेम्पलेट तय करता है कि एजेंट कौन से टूल इस्तेमाल कर सकता है। |
| **एजेंट memory** | Custom RAG या state management build करें | Auto context management के साथ प्रति एजेंट persistent vector memory |
| **Model failover** | प्रति provider Custom retry logic | App में Fast और Thorough मोड उपलब्ध हैं। |

सारांश: यदि आप [AI एजेंट frameworks](/learn/ai-agent-frameworks) का मूल्यांकन कर रहे हैं और खुद को एजेंट logic से अधिक infrastructure build करते हुए पाते हैं, तो आप framework tools के साथ एक platform problem solve कर रहे हैं। OpenLegion platform layer handle करता है ताकि आप focus कर सकें कि आपके एजेंट्स वास्तव में क्या करते हैं।

## अंतर्निहित Tool Extensibility

वर्कस्पेस का टेम्पलेट तय करता है कि एजेंट कौन से टूल इस्तेमाल कर सकता है। एक फ़ंक्शन को टूल के रूप में उपलब्ध कराएँ। हस्ताक्षरित अनुरोध से आपके हैंडलर को पता चलता है कि अनुरोध किस ग्राहक के लिए है।

कार्रवाई शुरू होने से पहले प्लेटफ़ॉर्म उसके इनपुट दर्ज करता है और उन्हें टेम्पलेट की नीति के अनुसार जाँचता है। पूरी हुई कार्रवाई की रसीद मिलती है।

## Persistent एजेंट Memory

OpenLegion में एजेंट्स vector search, workspace files, और error learnings का उपयोग करके sessions में memory maintain करते हैं। जब एक एजेंट एक problem का सामना करता है और इसे solve करता है, solution store और भविष्य के sessions में recall किया जाता है — repeated failures को कम करता है और समय के साथ execution quality को सुधारता है।

Memory प्रति एजेंट scoped है और हर दूसरे एजेंट तथा हर दूसरे workspace से isolated है। Auto context management केवल current task के लिए relevant memories surface करके token usage को efficient रखता है, पूरी conversation histories लोड करने के बजाय।

## Architecture: हर Action के आगे एक Policy Engine

OpenLegion हर workspace को चार trust boundaries plus एक owner-decision tier में separate करता है:

**Untrusted external input।** जब किसी रन में अविश्वसनीय सामग्री पढ़ी जाती है, तो Platform उसके बाद की टूल कॉल पर ctx.tainted का संकेत देता है। आपका टूल इस संकेत के आधार पर अपनी कार्रवाइयाँ सीमित कर सकता है।

**एजेंट का run (untrusted)।** OpenLegion कोड को अस्थायी सैंडबॉक्स में चलाता है। वेब खोज और पेज फ़ेच करने का काम उस सैंडबॉक्स के बाहर OpenLegion के सर्वर पर होता है।

**Policy engine (trusted)।** कार्रवाई शुरू होने से पहले प्लेटफ़ॉर्म उसके इनपुट दर्ज करता है और उन्हें टेम्पलेट की नीति के अनुसार जाँचता है। पूरी हुई कार्रवाई की रसीद मिलती है। सीक्रेट स्टोरेज में एन्क्रिप्टेड रहते हैं, ब्रोकर किए जाते हैं और मॉडल के बाहर इंजेक्ट होते हैं, जिसके पास केवल एक हैंडल होता है। लीक स्कैन लौटते समय टूल आउटपुट को जाँचता है।

टूल की सेटिंग और टेम्पलेट की नीतियाँ तय करती हैं कि किन कार्रवाइयों के लिए मंज़ूरी चाहिए। वर्कस्पेस में अधिकृत उपयोगकर्ता रुकी हुई कार्रवाई की समीक्षा करता है।

**Internal-only control plane।** सबसे-restricted tier: administrative operations जैसे एजेंट बनाना, tool permissions देना और plans बदलना, एक ही admin API के माध्यम से जो एक workspace तक scoped है।

इस architecture का अर्थ है कि [AI एजेंट orchestration](/learn/ai-agent-orchestration) और सुरक्षा अलग concerns नहीं हैं — वे समान system हैं।

## शुरुआत

```text
1. OpenLegion App के आमंत्रण से एक ऐसा वर्कस्पेस खुलता है जिसमें शुरू में एक Assistant होता है।
2. Assistant को कोई काम भेजने के लिए App का सक्रिय प्लान ज़रूरी है।
3. ज़रूरत पड़ने पर आप खुद एक विशेषज्ञ एजेंट जोड़कर उसकी भूमिका तय कर सकते हैं।
```

[OpenLegion App](/app) का इस्तेमाल करने के लिए निमंत्रण चाहिए। OpenLegion इच्छुक पार्टनर को [Platform](/pricing) की दरें सीधे बताता है।

## CTA

**Secure एजेंट्स deploy करने के लिए तैयार हैं?**
[Platform की क्विकस्टार्ट गाइड पढ़ें](https://platform.openlegion.ai/docs/quickstart) | [V1 इंजन के दस्तावेज़ (आर्काइव)](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## अक्सर पूछे जाने वाले प्रश्न

### AI एजेंट प्लेटफ़ॉर्म क्या है?

एक AI एजेंट प्लेटफ़ॉर्म managed infrastructure है जो स्वायत्त AI एजेंट्स चलाने के operational concerns को handle करता है: container isolation, credential management, cost controls, orchestration, और observability। यह LangGraph या CrewAI जैसे frameworks के ऊपर बैठता है और वह production layer प्रदान करता है जो frameworks आपके पास छोड़ते हैं।

### Production के लिए सबसे अच्छा AI एजेंट प्लेटफ़ॉर्म क्या है?

Production के लिए सबसे अच्छा AI एजेंट प्लेटफ़ॉर्म आपकी सुरक्षा और operational आवश्यकताओं पर निर्भर करता है। क्रेडेंशियल मॉडल से बाहर रखें, चुने हुए टूल के लिए मंज़ूरी ज़रूरी करें और हर ग्राहक के खर्च की सीमा तय करें। Microsoft ecosystem में deeply invested teams के लिए, Azure AI Agent Service evaluate करने योग्य है। अधिक DIY effort के साथ maximum flexibility के लिए, LangSmith के साथ LangGraph self-hosting मजबूत observability देता है।

### Enterprise AI एजेंट प्लेटफ़ॉर्म क्या है?

एक enterprise AI एजेंट प्लेटफ़ॉर्म basic एजेंट orchestration के ऊपर governance, compliance, और सुरक्षा controls जोड़ता है। Key आवश्यकताओं में शामिल हैं: credential isolation (एजेंट्स को कच्ची API keys कभी नहीं देखनी चाहिए), workflow traceability, runaway costs को रोकने के लिए बजट enforcement, role-based access control, और deployment options जो data residency आवश्यकताओं को support करते हैं। OpenLegion का architecture उन environments के लिए designed है जिन्हें ये controls चाहिए।

### क्या मैं अपनी खुद की API keys के साथ AI एजेंट्स host कर सकता हूँ?

App के Pro प्लान में आप Anthropic या OpenAI की अपनी मॉडल कुंजी इस्तेमाल कर सकते हैं। App में Fast और Thorough मोड उपलब्ध हैं।

### Managed बनाम self-hosted AI एजेंट्स: अंतर क्या है?

Managed AI एजेंट platforms आपके लिए provisioning, credential vaulting, cost controls, और observability handle करते हैं। Self-hosted का अर्थ है आप एक framework (LangGraph, CrewAI, AutoGen) को अपने स्वयं के infrastructure पर deploy करते हैं और इन operational layers को खुद build करते हैं। Managed production तक faster है और कम DevOps investment की आवश्यकता है। Self-hosted maximum infrastructure control देता है। V1 इंजन आर्काइव में है और इसका सोर्स कोड PolyForm Perimeter License 1.0.1 के तहत उपलब्ध है। मौजूदा App और Platform को OpenLegion होस्ट करता है।

### OpenLegion अन्य AI एजेंट platforms से कैसे तुलना करता है?

OpenLegion कोड को अस्थायी सैंडबॉक्स में चलाता है। क्रेडेंशियल मॉडल से बाहर रखें, चुने हुए टूल के लिए मंज़ूरी ज़रूरी करें और हर ग्राहक के खर्च की सीमा तय करें। [AI एजेंट framework](/learn/ai-agent-frameworks) · [frameworks comparison](/learn/ai-agent-frameworks)

### OpenLegion कौन सी license उपयोग करता है?

आर्काइव किए गए V1 इंजन का सोर्स कोड [GitHub](https://github.com/openlegion-ai/openlegion) पर PolyForm Perimeter License 1.0.1 के तहत उपलब्ध है।

### मैं अपना पहला एजेंट कितनी जल्दी deploy कर सकता हूँ?

OpenLegion App के आमंत्रण से एक ऐसा वर्कस्पेस खुलता है जिसमें शुरू में एक Assistant होता है। Assistant को कोई काम भेजने के लिए App का सक्रिय प्लान ज़रूरी है। [OpenLegion App](/app)

---

## Include करने के लिए आंतरिक Links

| Anchor Text | Destination |
|---|---|
| AI एजेंट प्लेटफ़ॉर्म | /learn/ai-agent-platform |
| AI एजेंट orchestration | /learn/ai-agent-orchestration |
| AI एजेंट frameworks comparison | /learn/ai-agent-frameworks |
| AI एजेंट सुरक्षा | /learn/ai-agent-security |
| OpenClaw विकल्प | /openclaw-alternative |
| OpenLegion बनाम OpenClaw | /comparison/openclaw |
| Documentation | /docs |
| GitHub | https://github.com/openlegion-ai/openlegion |
