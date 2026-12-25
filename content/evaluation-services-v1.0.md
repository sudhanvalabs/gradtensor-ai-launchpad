---
title: "Independent AI Evaluation Services"
version: "1.0"
date: 2026-12-21
source: "GradTensor Independent AI Evaluation Services v1.0.pdf, one-pager (pages 1 to 3)"
note: "The detailed version is the source document's Detailed version tab, exported as public/downloads/GradTensor-Evaluation-Services-v1.3.pdf. The one-pager's Contact block and footer line are replaced by the site's call to action and footer. On 21 December 2026 the page gained the regulatory context, a Helps you meet column, CERT-In audit readiness, AI evaluation engineering, the Trialmark name and a sixth independence commitment. The detailed version 1.1 PDF, exported on 21 December 2026, includes them; the one-pager tab of the source document does not yet. On 25 December 2026 the services were reordered by the stages of an AI system’s life, each led by the problem it answers, and Failure Diagnosis was added; the detailed version 1.2 PDF, exported the same day, includes this, and the one-pager tab still does not. On 25 December 2026 the page was made general: the RBI and CERT-In context, which RBI expectations each service helps meet, and CERT-In audit readiness moved into a section for organisations in India, as in the detailed version 1.3 PDF."
---

We test whether an AI system actually works before it goes into production, and give you a clear verdict backed by evidence.

We test the whole system as you will run it: the model, its data and retrieval, prompts, permissions and the hardware it runs on. The testing runs inside your own environment, so your data never leaves it.

## Why this matters now

AI systems now answer customers, route work and support decisions that affect people and money. A demo or a vendor’s claim shows what a system can do on a good day. It does not show how it behaves on your data, with your users, after the next update. Customers, auditors and regulators increasingly ask for that evidence, and few organisations can produce it.

## Who it is for

- Teams putting an AI system into production, who need to know it is ready
- Organisations choosing between AI vendors or models
- AI vendors who need independent evidence for their customers’ review
- Regulated organisations whose risk, audit or compliance teams must validate the AI they build or buy
- Any organisation running AI where a wrong answer is costly

## Our services

Each service answers a problem at one stage of an AI system’s life, from choosing it to keeping it working.

### 1. You need to choose an AI vendor or model, but the demos cannot tell you which one will work on your data

**Vendor Readiness Check.** We will test each option on your own data and the cases that matter to you, so that you can choose on evidence rather than on a demo. For a vendor preparing for a customer’s review, we will test its claims in the same way.

- **What you get:** the vendor’s claims tested on fresh data, security testing against common attacks, and a verdict memo: ready, ready with conditions, or not ready
- **Duration:** 2 to 3 weeks

### 2. You have built an AI system, but you are not sure it is ready for production

**Full System Validation.** We will test it the way your customers and attackers will use it, and we will give you a clear verdict, the failures that matter and what to fix before you launch. It also suits a system that is already live but has never been tested independently.

- **What you get:** everything in the Readiness Check, plus test sets built for your use, checked grading, margins of error, and a full evaluation report
- **Duration:** 4 to 6 weeks

### 3. Your AI system was working well, but its results have got worse and you do not know why

**Failure Diagnosis.** We will find the cause, whether it is changed data, new vocabulary, poor labels or a changed model. We will then recommend the fix, and retest the system after your team has made it.

- **What you get:** the cause measured and explained, a clean test set to measure against, the recommended fix, and a retest once your team has made it
- **Duration:** quoted after a first look at the system and its data

### 4. If your AI system starts to slip, you will not know until your customers tell you

**Ongoing Release Testing.** We will set up monitoring, and a test set that you can rerun after every change, so that you hear about problems before your customers do.

- **What you get:** every new version tested against the same fixed baseline before release, drift alerts, and a quarterly summary for your risk committee
- **Duration:** monthly or quarterly

All services are fixed-fee and quoted per engagement.

## For organisations in India

Indian regulators now expect evidence, not assurances, that AI systems work.

- **RBI Guidance on Regulatory Principles for Model Risk Management, 2026 (3 December 2026).** Regulated entities must independently validate the models they use, including models bought from third parties. Where a vendor restricts access to a model’s internals, alternative validation methods are allowed, but independent validation is still required.
- **RBI Guidance on Responsible Adoption of Artificial Intelligence in the Financial Sector, 2026 (10 December 2026).** Entities are expected to maintain independent review and assurance over their AI systems across the AI lifecycle.
- **CERT-In AI Security Auditing Guidelines, version 1.0 (4 November 2026).** AI systems developed, deployed or used in India are risk-tiered, and systems from Tier 2 upward need an independent audit by a CERT-In empanelled auditing organisation.

For banks, NBFCs, asset reconstruction companies and the AI vendors that sell to them, our services help meet these expectations:

- **Vendor Readiness Check:** RBI expectations for validating third-party models, including where model internals are not shared
- **Full System Validation:** RBI model risk management expectations for independent validation before or after go-live
- **Failure Diagnosis:** RBI expectations for revalidating a model when its performance changes
- **Ongoing Release Testing:** RBI expectations for ongoing monitoring and revalidation as models change

### CERT-In audit readiness

For organisations whose AI systems will need a CERT-In AI security audit. We assess your system against the guidelines before the audit, test it, and help you close gaps, so you go into the audit prepared. We do not perform the audit itself, which must be done by a CERT-In empanelled organisation.

## AI evaluation engineering

Some teams need evaluation built into how they develop AI, not a one-off verdict. We work inside your team to define what good means for your system, build the test sets and tests that measure it, set the gates a model must pass before each release, and use the evidence to choose models on quality, cost and speed. Your team owns the result and keeps running it after we leave.

This is a separate service from independent evaluation. See our independence commitments below.

## How we evaluate

- We start from the exact claim being made, for which use and on which data
- We agree the pass mark and what would block a launch before any testing begins
- We test the system as deployed, on data it has never seen, including hostile inputs
- We check any automated grading against human judgment before trusting its scores
- We report margins of error, not just a single number
- We retest every new version against the same fixed baseline

Our evaluations run on [Trialmark](https://github.com/peshwar9/trialmark), our open-source evaluation framework, inside your environment. Because it is open source, you and your auditors can see exactly how every test was run.

## Our independence commitments

- We take no referral fees, commissions or reseller margins from AI vendors
- We do not sell our own AI products to an institution while evaluating a vendor’s system for it
- Every report states who paid for it and what access we had
- Findings are not edited by the party being evaluated, which may add its response separately
- Our reports are independent technical evidence. They are not a certification or a regulatory approval, and accountability for the system stays with the institution that uses it
- We never independently evaluate a system we helped build or test as part of an evaluation engineering engagement
