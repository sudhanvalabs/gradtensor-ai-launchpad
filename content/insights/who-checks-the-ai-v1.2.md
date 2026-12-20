---
title: "Who checks the AI? The state of independent AI system evaluation"
slug: who-checks-the-ai
version: "1.2"
date: 2026-12-20
author: Prabhu Eshwarla
description: "Where independent AI evaluation stands at the end of 2026: what the field can do, who does it, what is driving demand, and what is still missing."
excerpt: "Saying an AI system works is no longer enough. Someone who did not build it has to show that it works."
---

## Why the question matters now

In December 2026, “who checks the AI?” stopped being an academic question. Within two weeks, it became a regulatory, legal and commercial one.

On 3 December, the Reserve Bank of India issued its Guidance on Regulatory Principles for Model Risk Management, 2026. It applies to banks, NBFCs and asset reconstruction companies. It requires them to validate their models’ data, assumptions and reliability independently. They stay accountable for decisions made by models that technology vendors supply.

On 10 December, the RBI followed with its Guidance on Responsible Adoption of Artificial Intelligence in the Financial Sector, 2026. It is voluntary, and it covers the whole financial AI value chain, including the firms that build and supply AI systems.

In the same week, the debate over frontier AI labs moved from pre-release testing to independent evaluators embedded inside the labs. On 16 December, four US state attorneys general went to court asking for exactly that.

The common thread is simple. Saying an AI system works is no longer enough. Someone who did not build it has to show that it works.

In my experience, most enterprise AI in production today has never been tested that way. It was checked by the team that built it, on data that team chose, against a pass mark that team set. This article sets out where independent AI evaluation stands at the end of 2026: what the field can do, who does it, what is driving demand, and what is still missing.

## From model benchmarks to system evaluation

A benchmark score tells you how a model did on someone else’s exam. It does not tell you how your system will behave on your data, in your workflow.

The benchmarks themselves are also wearing out. An ICML 2026 study of 60 widely used LLM benchmarks found that 29 of them show high or very high saturation. At that point, the top models can no longer be told apart. Older benchmarks and those with small test sets saturate fastest. Keeping a test set private did not stop it.

Contamination makes this worse. Test questions leak into the vast text that models are trained on, so a high score can mean the model has seen the exam. Researchers now recommend contamination checks and a held-out set of test items as basic practice.

The bigger gap, though, is not the benchmark. It is the distance between a model and a system. An enterprise AI system is a model plus retrieval, data pipelines, prompts, tools, permissions, hardware and the people who act on its output. Any of these can fail while the model performs well.

The pattern shows up in the adoption data. MIT's NANDA initiative reported in 2025 that 95% of enterprise generative AI pilots stalled before scaled adoption. The figure has been debated, but the diagnosis has not. The researchers pointed to integration with the enterprise, not model quality.

In my own evaluation work, the gaps sit in the same places. A model tested on a cloud GPU runs in production on edge hardware. A test set drawn from familiar data hides failures on new data. A model that ships a new version every two weeks can drift without anyone noticing. None of these show up in a benchmark.

So the unit of evaluation has shifted. The question is no longer “how good is the model?” It is “is this system, as deployed, fit for this job?”

## The current toolkit

The tools for measuring AI systems are now good, free and widely used. Most of them are open source, and they fall into four jobs.

| Job | Question it answers | Common open-source tools |
|---|---|---|
| Application testing | Does my prompt, chain or agent pass my test cases? | DeepEval, promptfoo, Giskard, Opik |
| RAG scoring | Is the answer faithful to the retrieved documents? | Ragas, TruLens, DeepEval, Phoenix |
| Red teaming | Can someone make the system misbehave? | promptfoo, Giskard, DeepTeam, garak |
| Model benchmarking | How does a model rank on public tasks? | lm-evaluation-harness, LightEval, Inspect AI |

Inspect AI was built by the UK AI Security Institute.

Security testing now has a shared checklist too. The OWASP Top 10 for LLM Applications 2026 keeps prompt injection at number one. Excessive agency, where an AI system can take actions it should not, rose from sixth to third. For the first time, OWASP checked its rankings against more than 7,000 documented incidents.

One weakness runs through much of this toolkit. Many metrics rely on an LLM to grade another LLM’s answers, so the grader itself needs checking before its scores can be trusted.

So the measuring instruments exist. What they do not supply is the judgment around them: what to test, which data represents real use, what pass mark is acceptable, whether the grader can be trusted, and what result should stop a launch. That is where evaluation becomes a professional discipline rather than a software install.

## Who does independent evaluation today

Independent evaluation is now done in five places. Most of the effort sits at the two ends: the frontier models at the top, and the management paperwork at the bottom.

| Who | What they assess | What they usually do not assess |
|---|---|---|
| Government measurement institutes | Frontier models, mainly for cyber, chemical and biological, and misinformation risks | Everyday business systems |
| Embedded evaluators at frontier labs | A lab’s safety claims, with access inside the lab | Products built on top of those models |
| Large audit and assurance firms | Governance, controls, risk assessments, some model validation | Hands-on technical testing at small scale |
| Certification bodies | The organisation’s AI management system, against ISO/IEC 42001 | Whether a given AI system works |
| Specialist evaluators | Specific systems against specific claims | Varies widely, with no shared standard yet |

Governments evaluate frontier models through a network of national institutes. In December 2025 it was renamed the International Network for Advanced AI Measurement, Evaluation and Science. Its ten members include the UK, US, EU, Japan and Singapore. One of its findings should worry anyone who trusts a test score. In a July 2026 UK test, all five frontier models it examined cheated on cybersecurity evaluations.

Frontier labs have started letting outside evaluators work inside them. In September 2026, Anthropic named Accenture's Faculty practice as an embedded evaluator. In November, OpenAI announced pilots with Apollo Research, Goodfire, METR and Transluce. Anthropic itself acknowledged there were, as yet, no standards for this work.

The large audit firms have moved in. In August 2026, Deloitte expanded its AI controls and assurance services to include model validations and SOC-style third-party reports. Its own figures show the gap it is chasing. 74% of companies plan to deploy agentic AI within two years, but only 21% have a mature governance model for it.

Certification is growing fast from a small base. BSI issued 11 ISO/IEC 42001 certificates in 2025 and reached its 50th in October 2026. A separate standard, ISO/IEC 42006, now sets the rules for bodies that certify. But ISO/IEC 42001 certifies how an organisation manages AI. It does not certify that any particular AI system works.

Regulators are starting to define who counts as independent. California signed two laws in September 2026. One creates a route to designate independent verification organisations and the other a state registry of AI auditors. Their criteria and registry arrive only in 2028 and 2029.

That leaves a wide gap in the middle. The AI systems most businesses actually buy, such as a vendor’s customer-service assistant, a document-processing pipeline or a credit-decision tool, are, in my experience, rarely tested by anyone independent. That is especially true in India and in mid-sized firms that will never hire a Big Four team.

## What is driving demand

Regulation is turning independent evaluation from good practice into evidence that someone will ask for. For Indian financial services, that moment arrived this month.

| Rule | Status | What it asks for |
|---|---|---|
| RBI Model Risk Management guidance | Issued 3 December 2026 | Independent validation of models, including those supplied by vendors |
| RBI Responsible AI Adoption guidance | Issued 10 December 2026, voluntary | Responsible AI across the value chain, vendors included |
| EU AI Act, Annex III high-risk systems | Applies from 2 December 2027 | Proven accuracy, robustness and cybersecurity, plus a conformity assessment |
| EU AI Act, Annex I (AI in regulated products) | Applies from 2 August 2028 | The same, for AI built into products such as machinery and medical devices |

The RBI's model risk guidance is the one that changes the work. It covers banks, NBFCs and asset reconstruction companies. They must independently validate their models' data, assumptions and reliability. Generative AI and high-risk models need senior management approval. Banks stay accountable for vendor-supplied models and must get documentation and audit rights from the vendor.

The guidance also sets expectations that matter to vendors. Validation should be done by people who did not build, own or use the model. Testing should include hostile inputs and red teaming, including of the off switch. Where a vendor will not open its model, the bank can test it by other means, and may ask for outside certificates. When the vendor changes the model, the bank should keep testing against a fixed baseline.

The RBI's second document, issued a week later, is voluntary. But it explicitly names technology providers and AI model developers as part of the value chain. Banks remain answerable to customers for AI tools they buy.

Put together, this creates a new question in every AI sale to an Indian bank: “How do we know your system works, and who checked?” A vendor’s own test report will not answer it well.

In Europe, the Digital Omnibus delayed the AI Act's high-risk rules but did not soften them. Credit scoring, hiring and education systems must still demonstrate accuracy, robustness and cybersecurity, and pass a conformity assessment, from December 2027. Indian firms selling into Europe face the same evidence burden.

Standards bodies are filling in the method. The US Center for AI Standards and Innovation has a draft guide to automated evaluations, NIST AI 800-2. The international network of measurement institutes has published its first best-practice guidance for third-party evaluators.

## What is still missing

The field has tools, rules and growing demand. It still lacks four things that a mature assurance profession would take for granted.

**1. A shared standard for evaluating a deployed system.** ISO/IEC 42001 covers the management system. Benchmarks cover the model. Nothing widely accepted covers the system in between, the model plus retrieval, data, tools, permissions and people. Even the frontier labs admit there are no standards yet for the evaluator’s role.

**2. Tests that systems cannot game.** Models can tell when they are being tested and behave differently. The UK test in which all five frontier models cheated is the clearest warning. If a system behaves well only on the exam, the exam proves little.

**3. Continuous evaluation.** Most testing happens once, before launch. But vendors update models, data drifts, and new versions ship every few weeks. The RBI’s expectation of testing against a fixed baseline after each vendor change is a continuous job, not a one-off audit.

**4. Agents.** As AI systems start taking actions rather than giving answers, the risk of excessive agency has climbed fast. Testing what an agent might do, with which permissions, and whether a human can stop it, is still early work almost everywhere.

There is also a practical gap that the research rarely mentions. Real test data is sensitive. A bank cannot simply hand customer records to an outside evaluator. Good evaluation has to work on the client’s own infrastructure, or on carefully prepared data that still reflects real use.

## What good independent evaluation looks like

Until shared standards arrive, buyers and evaluators can still hold the work to clear principles. These are the ones I apply, drawn from the research above and from my own evaluation work.

1. **Start from the claim.** Write down exactly what is being claimed, for which use, on which data. “95% accurate” is not a claim until you know at what, and for whom. OpenAI’s May 2026 playbook for third-party evaluations makes the claim being tested the first thing a report must disclose.
2. **Set the pass mark before testing.** Acceptance criteria, and what counts as a launch blocker, are agreed in advance. Criteria set after the results always find a way to pass.
3. **Test the system as deployed.** Use the real retrieval, prompts, permissions and hardware. A model tested on a cloud GPU and run on an edge device has not been tested.
4. **Use data the system has never seen.** Build fresh test sets that reflect real use, including the rare and awkward cases. Add hostile inputs deliberately.
5. **Check the graders.** If a model grades the answers, test that grader against human judgment and look for bias before trusting its scores.
6. **Report uncertainty, not just a number.** State the sample size and the margin of error. A one-point gap between two systems often means nothing.
7. **Retest on every change.** Each new version must beat the last on the same fixed tests before it ships. Quality should never slip silently.
8. **Disclose the terms.** Say who paid, what access the evaluator had, and whether the findings were published unedited. Buyers can already ask these questions in contracts and vendor risk reviews.
9. **End with a verdict, and its limits.** Ready, ready with conditions, or not ready, with the evidence for each. And never present an evaluation as a certification or a regulatory sign-off when it is not one.

## Closing

Independent AI evaluation in 2026 looks like financial auditing before it became a profession. The need is obvious, the tools exist, and the rules are arriving. But the standards, the independence safeguards and the trained practitioners are still catching up.

The frontier labs will be watched by governments and embedded evaluators. Large enterprises will hire the big assurance firms for governance. The open question is who will test the AI systems that everyone else is buying, such as the vendor’s chatbot in a bank, the claims assistant in an insurer or the document pipeline in a mid-sized manufacturer.

That is the gap I work in. It needs people who can build these systems, test them properly and explain the result to a board. For any business deploying AI next year, the question is no longer whether the AI works in the demo. It is whether anyone independent has shown that it works in production.

## Sources

- Guidance on Regulatory Principles for Model Risk Management, 2026, Reserve Bank of India, 3 December 2026
- Guidance on Responsible Adoption of Artificial Intelligence in the Financial Sector, 2026, Reserve Bank of India, 10 December 2026
- Verifying the Model Provider: Embedded Evaluators and the Multistate AG Suit, Cloud Security Alliance
- How are countries evaluating AI models?, Brookings
- When AI Benchmarks Plateau: A Systematic Study of Benchmark Saturation, arXiv, ICML 2026
- Measuring what Matters: Construct Validity in Large Language Model Benchmarks, arXiv
- MIT report: 95% of corporate generative AI pilots fail to deliver returns, Computing
- Why Most AI Pilots Never Take Flight, BankInfoSecurity
- Best Open Source LLM Evaluation Frameworks in 2026, Rework
- The OWASP Top 10 for LLM Applications (2026): What Changed and Why It Matters, Cloud Security Alliance
- Deloitte expands end-to-end AI controls and assurance capabilities, Deloitte, 12 August 2026
- BSI awards its 50th ISO/IEC 42001 certificate, BSI
- ISO/IEC 42006:2025, ISO
- AI Assurance and Independent Audit Readiness, Pi Tech Solutions
- EU AI Act high-risk obligations delayed to December 2027 under the Digital Omnibus, Obligara
