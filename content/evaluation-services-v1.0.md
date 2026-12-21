---
title: "Independent AI Evaluation Services"
version: "1.0"
date: 2026-12-21
source: "GradTensor Independent AI Evaluation Services v1.0.pdf, one-pager (pages 1 to 3)"
note: "The detailed version is the source document's Detailed version tab, exported as public/downloads/GradTensor-Evaluation-Services-v1.1.pdf. The one-pager's Contact block and footer line are replaced by the site's call to action and footer. On 21 December 2026 the page gained the regulatory context, a Helps you meet column, CERT-In audit readiness, AI evaluation engineering, the Trialmark name and a sixth independence commitment. The detailed version 1.1 PDF, exported on 21 December 2026, includes them; the one-pager tab of the source document does not yet."
---

We test whether an AI system actually works before it goes into production, and give you a clear verdict backed by evidence.

We test the whole system as you will run it: the model, its data and retrieval, prompts, permissions and the hardware it runs on. The testing runs inside your own environment, so your data never leaves it.

## Why this matters now

Indian regulators now expect evidence, not assurances, that AI systems work.

- **RBI Guidance on Regulatory Principles for Model Risk Management, 2026 (3 December 2026).** Regulated entities must independently validate the models they use, including models bought from third parties. Where a vendor restricts access to a model's internals, alternative validation methods are allowed, but independent validation is still required.
- **RBI Guidance on Responsible Adoption of Artificial Intelligence in the Financial Sector, 2026 (10 December 2026).** Entities are expected to maintain independent review and assurance over their AI systems across the AI lifecycle.
- **CERT-In AI Security Auditing Guidelines, version 1.0 (4 November 2026).** AI systems developed, deployed or used in India are risk-tiered, and systems from Tier 2 upward need an independent audit by a CERT-In empanelled auditing organisation.

## Who it is for

- Risk and model risk teams at banks, NBFCs and asset reconstruction companies, assessing AI systems they build or buy
- AI vendors selling into regulated financial institutions, who need independent evidence for their customers’ review
- AI vendors whose bank and NBFC customers must now validate the models they buy
- Enterprises deploying AI in operations where a wrong answer is costly

## Our services

| Service | For | What you get | Duration | Helps you meet |
|---|---|---|---|---|
| Vendor Readiness Check | A bank or NBFC deciding on an AI vendor, or a vendor preparing for a customer’s review | The vendor’s claims tested on fresh data, security testing against common attacks, and a verdict memo: ready, ready with conditions, or not ready | 2 to 3 weeks | RBI expectations for validating third-party models, including where model internals are not shared |
| Full System Validation | An AI system going into production, or one already live without independent testing | Everything in the Readiness Check, plus test sets built for your use, checked grading, margins of error, and a full evaluation report | 4 to 6 weeks | RBI model risk management expectations for independent validation before or after go-live |
| Ongoing Release Testing | Teams that update models, prompts or data often | Every new version tested against the same fixed baseline before release, drift alerts, and a quarterly summary for your risk committee | Monthly or quarterly | RBI expectations for ongoing monitoring and revalidation as models change |

### CERT-In audit readiness

For organisations whose AI systems will need a CERT-In AI security audit. We assess your system against the guidelines before the audit, test it, and help you close gaps, so you go into the audit prepared. We do not perform the audit itself, which must be done by a CERT-In empanelled organisation.

All services are fixed-fee and quoted per engagement.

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
