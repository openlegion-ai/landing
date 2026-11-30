---
title: "Managed AI एजेंट Hosting - सुरक्षित Agent Fleets Deploy करें"
description: >-
  OpenLegion से managed AI एजेंट hosting: vaulted credentials और प्रति-एजेंट
  budgets के साथ एक hosted web app में सुरक्षित agent teams चलाएँ, बिना VPS के
  deploy करें, खुद चलाने के लिए कोई infrastructure नहीं।
slug: /learn/managed-ai-agent-hosting
primary_keyword: managed AI एजेंट hosting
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

# सुरक्षित Agent Fleets के लिए Managed AI एजेंट Hosting

आप एक AI workforce चाहते थे। जो आपको मिला वह DevOps में एक दूसरी नौकरी थी। Managed AI एजेंट hosting वह नौकरी वापस सौंप देता है। यह आपके एजेंट्स को चाहिए वे servers, isolation, credential vault, और budgets चलाता है, ताकि आप उनमें से कुछ भी खुद provision न करें। OpenLegion एक hosted web app है: आमंत्रित Google खाते से sign in करें और शुरू करें, install करने को कुछ नहीं और किराए पर लेने के लिए कोई dedicated VPS नहीं, आपकी keys एक ऐसे vault में जिसे एजेंट्स कभी touch नहीं करते, और default रूप से हर एजेंट पर एक बजट। आप एक goal लाते हैं; हम नीचे का floor चलाते हैं।

<!-- SCHEMA: DefinitionBlock -->

> **Managed AI एजेंट hosting क्या है?**
> Managed AI एजेंट hosting एक service है जो उस infrastructure को provision, isolate, secure, और operate करती है जिस पर स्वायत्त AI एजेंट्स चलते हैं: containers, credential storage, budgets, networking, और एक control dashboard, ताकि एक team उस infrastructure को खुद build या maintain किए बिना agent fleets deploy कर सके।

## TL;DR

- Managed AI एजेंट hosting आपके और एक running fleet के बीच का काम हटा देता है: कोई server setup नहीं, कोई Docker tuning नहीं, चलाने के लिए कोई vault नहीं।
- एजेंट्स durable records हैं, servers नहीं: एक बनाना instant है, एक idle एजेंट कुछ खर्च नहीं करता, और एक workspace सैकड़ों चला सकता है।
- Credentials एक vault में रहती हैं और model के बाहर inject होती हैं, जिसके पास सिर्फ़ एक handle रहता है, इसलिए एक compromised एजेंट उन्हें पढ़ नहीं सकता।
- हर एजेंट का अपना बजट होता है, और काम की हर unit एक record किया गया wake है जो क्रेडिट में metered है।
- V1 इंजन आर्काइव में है और इसका सोर्स कोड PolyForm Perimeter License 1.0.1 के तहत उपलब्ध है। मौजूदा App और Platform को OpenLegion होस्ट करता है।
- [OpenLegion App](/app) का इस्तेमाल करने के लिए निमंत्रण चाहिए। OpenLegion इच्छुक पार्टनर को [Platform](/pricing) की दरें सीधे बताता है।

## "बस एक एजेंट चलाओ" की छिपी हुई लागत

एक एजेंट खड़ा करना एक weekend है। एक ऐसा fleet चलाना जिस पर आप भरोसा कर सकें एक quarter है।

prototype और production के बीच कहीं, काम चुपचाप अपना आकार बदल देता है। आप prompts tune करना बंद कर देते हैं और containers tune करना शुरू कर देते हैं। आप यह सोचना बंद कर देते हैं कि एजेंट को क्या कहना चाहिए और यह सोचना शुरू कर देते हैं कि इसकी API keys कहाँ रहती हैं, जब कोई 3am पर loop करता है तो क्या होता है, और एक compromised एजेंट को बाकी नौ तक पहुँचने से कैसे रोका जाए। उनमें से कुछ भी वह काम नहीं है जो आपने करने का इरादा किया था। यह सब वह काम है जो तय करता है कि एजेंट्स को चलता छोड़ना safe है या नहीं।

Managed hosting ठीक उसी layer को absorb करने के लिए मौजूद है। OpenLegion की hosted offering के साथ आपको मिलता है:

- **एक hosted web app** जिसमें install करने को कुछ नहीं और किराए पर लेने के लिए कोई dedicated VPS नहीं — आमंत्रित Google खाते से sign in करें और शुरू करें।
- **हर task के लिए एक sandboxed run** — प्रत्येक task on demand चलता है और फिर रुक जाता है, और एजेंट जो code लिखता है उसके पास default पर कोई network access नहीं होता।
- **एक credential vault** जो API keys और OAuth tokens को पूरी तरह model के बाहर रखता है, जिसके पास सिर्फ़ एक handle रहता है।
- **प्रति-एजेंट budget enforcement** hard cutoffs के साथ, ताकि एक looping एजेंट एक surprise invoice generate न कर सके।
- **एक control dashboard** templates deploy करने, एजेंट्स के साथ chat करने, live cost और health देखने, और misbehave करने वाली किसी भी चीज़ को pause करने के लिए।
- Platform उपयोग को क्रेडिट में मापता है और हर ग्राहक के वर्कस्पेस के लिए खर्च की सीमा तय करने देता है।

## Managed Hosting बनाम Self-Hosting: कैसे चुनें

सेल्फ़-होस्टिंग वाले कॉलम में आर्काइव किए गए V1 इंजन का विवरण है। मौजूदा App और Platform को OpenLegion होस्ट करता है।

| विचार | आर्काइव किया गया V1 इंजन (PolyForm Perimeter 1.0.1) | Managed hosting |
|---|---|---|
| Servers कौन चलाता है | आप | OpenLegion |
| Setup time | आपकी machine पर तीन commands | आमंत्रित Google खाते से sign in, install करने को कुछ नहीं |
| Credential vault | आप इसे operate करते हैं | आपके लिए operated, model के बाहर |
| Updates और patching | आप pull और redeploy करते हैं | आपके लिए applied |
| Data residency | पूरी तरह आपके infrastructure पर | हमारे द्वारा चलाए जाने वाले hosted प्लेटफ़ॉर्म पर |
| किसके लिए best | Regulated, air-gapped, full control | वे teams जो आज एक team चलाना चाहती हैं |
| Cost model | आपके अपने server costs | [OpenLegion App](/app) का इस्तेमाल करने के लिए निमंत्रण चाहिए। OpenLegion इच्छुक पार्टनर को [Platform](/pricing) की दरें सीधे बताता है। |

Self-hosting तब चुनें जब compliance, data residency, या host पर total control इसे चलाने की लागत से अधिक भारी हो। Managed hosting तब चुनें जब आप चाहते हैं कि एजेंट्स आज दोपहर काम करें और एक vault, एक runtime, और एक update cadence के मालिक नहीं बनना पसंद करते। OpenLegion launch पर केवल hosted प्लेटफ़ॉर्म प्रदान करता है, इसलिए जाने के लिए कोई self-hosted प्लेटफ़ॉर्म है ही नहीं।

## जब आप Deploy दबाते हैं तो क्या होता है

निमंत्रण मिलने पर आप असिस्टेंट को काम सौंप सकते हैं और चैट में फ़ाइलें देख सकते हैं। App प्लान सक्रिय होने पर आप उस वर्कस्पेस में एजेंट जोड़ सकते हैं जिसमें आपको आमंत्रित किया गया है।

नई रिपोर्ट पाने के लिए साप्ताहिक रन शेड्यूल करें। कई एजेंट वाले उत्पाद में [orchestration layer](/learn/ai-agent-orchestration) काम बाँट सकती है और उसकी प्रगति दर्ज कर सकती है।

## ऐसी Security जो आपको Build नहीं करनी पड़ती

एजेंट्स को safely host करने का सबसे कठिन हिस्सा वह हिस्सा है जिसे teams अक्सर छोड़ देती हैं, क्योंकि यह तब तक invisible है जब तक यह fail न हो जाए। OpenLegion का managed plane वही defense-in-depth enforce करता है जो [AI एजेंट सुरक्षा](/learn/ai-agent-security) model में वर्णित है, default रूप से on:

- हर task के लिए एक sandboxed run, compromise करने के लिए कोई long-lived एजेंट process नहीं।
- एक credential vault जो credentials को model के बाहर inject करता है, इसलिए एजेंट्स कभी कच्ची keys नहीं रखते।
- एक प्रति-एजेंट permission matrix जो govern करती है कि प्रत्येक एजेंट कौन से tools, files, और operations उपयोग कर सकता है।
- हर boundary पर input sanitization, SSRF protection, और prompt-injection hardening।
- प्रति-एजेंट budget ceilings जो fail closed होते हैं।

आप इन्हें sign up करके inherit करते हैं, एक hardening guide पढ़कर और इसे खुद implement करके नहीं। नीचे के runtime के लिए, [AI एजेंट प्लेटफ़ॉर्म](/learn/ai-agent-platform) overview देखें।

## Pricing और आप किसके लिए भुगतान करते हैं

[OpenLegion App](/app) का इस्तेमाल करने के लिए निमंत्रण चाहिए। OpenLegion इच्छुक पार्टनर को [Platform](/pricing) की दरें सीधे बताता है। Platform उपयोग को क्रेडिट में मापता है और हर ग्राहक के वर्कस्पेस के लिए खर्च की सीमा तय करने देता है।

## OpenLegion की राय

market पर अधिकांश "AI agent hosting" एक shared process है जो सबकी एजेंट्स चलाता है, config में बैठी keys, कोई real budget enforcement नहीं। यह एक demo के लिए ठीक है और production में dangerous, क्योंकि जो failure modes वास्तव में आपको महंगे पड़ते हैं: एक leaked credential, एक runaway cost loop, एक compromised एजेंट जो दूसरे tenant तक पहुँचता है, ठीक वही हैं जिन्हें shared infrastructure और बदतर बनाता है। Managed hosting केवल तभी भुगतान करने लायक है अगर यह आपको isolation और credential safety खरीद कर देता है जो आपको अन्यथा हाथ से build करनी पड़ती। हमारा रुख यह है कि वे guarantees default होनी चाहिए, न कि कोई ऐसा tier जिसमें आप upgrade करें, इसलिए हर plan को वही isolation, वही vault, और हर action के आगे वही policy engine मिलता है।

## CTA

**Infrastructure चलाए बिना एक सुरक्षित agent team deploy करें।**
[देखें कि App कैसे काम करता है](/app) | [Pricing देखें](/pricing) | [V1 इंजन के दस्तावेज़ (आर्काइव)](https://docs.openlegion.ai)

---

<!-- SCHEMA: FAQPage -->

## अक्सर पूछे जाने वाले प्रश्न

### Managed AI एजेंट hosting क्या है?

Managed AI एजेंट hosting एक service है जो उस infrastructure को provision और operate करती है जिसकी स्वायत्त AI एजेंट्स को आवश्यकता है: isolated containers, एक credential vault, budget enforcement, networking, और एक control dashboard, ताकि एक team उस infrastructure को build या maintain किए बिना agent fleets deploy और चला सके। OpenLegion के साथ आप आमंत्रित Google खाते से sign in करते हैं और शुरू करते हैं — install करने को कुछ नहीं है और किराए पर लेने के लिए कोई dedicated VPS नहीं।

### Managed hosting OpenLegion self-hosting से कैसे भिन्न है?

OpenLegion एक hosted web app है, और launch पर कोई self-hosted प्लेटफ़ॉर्म नहीं है। सामान्य रूप से self-hosting का अर्थ है आप servers चलाते हैं, vault operate करते हैं, और updates खुद apply करते हैं, जो regulated या air-gapped environments के लिए उपयुक्त है। Managed hosting का अर्थ है OpenLegion प्लेटफ़ॉर्म चलाता है, vault operate करता है, और आपके लिए उसे patch करता है। V1 इंजन आर्काइव में है और इसका सोर्स कोड PolyForm Perimeter License 1.0.1 के तहत उपलब्ध है। मौजूदा App और Platform को OpenLegion होस्ट करता है।

### क्या मेरी API और wallet keys रखने वाले AI एजेंट्स को host करना safe है?

हाँ, जब keys कभी एजेंट के अंदर नहीं रहतीं। OpenLegion पर, API keys और OAuth tokens एक vault में रखे जाते हैं और model के बाहर inject किए जाते हैं, जिसके पास सिर्फ़ एक handle रहता है, इसलिए एक पूरी तरह compromised एजेंट भी secret को पढ़ या exfiltrate नहीं कर सकता। OpenLegion wallet keys या agent funds बिल्कुल नहीं रखता।

### Managed AI एजेंट hosting की क्या लागत है?

OpenLegion App का इस्तेमाल करने के लिए निमंत्रण चाहिए। OpenLegion इच्छुक पार्टनर को Platform की दरें सीधे बताता है। Platform उपयोग को क्रेडिट में मापता है और हर ग्राहक के वर्कस्पेस के लिए खर्च की सीमा तय करने देता है।

### क्या managed hosting उपयोग करने के लिए मुझे Docker या DevOps जानने की आवश्यकता है?

नहीं। OpenLegion एक hosted web app है: आमंत्रित Google खाते से sign in करें और शुरू करें — install करने को कुछ नहीं है। आप एक dashboard के माध्यम से काम करते हैं: जो team आप चाहते हैं वह बताएँ, और assistant ज़रूरी teammates बना देता है। Docker, Python, और server administration इसका हिस्सा ही नहीं हैं।

### क्या मैं बाद में managed hosting से self-hosted पर जा सकता हूँ?

Launch पर नहीं। V1 इंजन आर्काइव में है और इसका सोर्स कोड PolyForm Perimeter License 1.0.1 के तहत उपलब्ध है। मौजूदा App और Platform को OpenLegion होस्ट करता है।

### एक managed plan पर मैं कितने एजेंट्स host कर सकता हूँ?

App प्लान सक्रिय होने पर आप उस वर्कस्पेस में एजेंट जोड़ सकते हैं जिसमें आपको आमंत्रित किया गया है।
