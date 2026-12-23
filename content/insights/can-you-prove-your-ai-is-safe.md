---
title: "Your company has an AI policy. Can you prove that your AI is safe to use?"
slug: can-you-prove-your-ai-is-safe
date: 2026-12-23
author: Prabhu Eshwarla
subtitle: "What leaders should ask before approving an AI system, using the NIST framework as a guide"
description: "What leaders should ask before approving an AI system, using the NIST AI Risk Management Framework as a guide: Govern, Map, Measure and Manage."
excerpt: "What leaders should ask before approving an AI system, using the NIST framework as a guide."
image: /insights/GradTensor-AI-Safety-Cover-v1.1.png
imageWidth: 1920
imageHeight: 1080
imageAlt: "Cover image with the title Can you prove that your AI is safe to use? beside an inspection tag. The tag reads Equipment: AI assistant, with blank lines for Tested by, Result, Approved by and Next test."
---

Imagine a manufacturing company that has given its engineers an AI assistant. Instead of searching through manuals and standard operating procedures, an engineer can simply ask a question about a machine and get an answer in seconds. The pilot has gone well, the engineers like using it, and the management team is ready to roll it out across the plant.

Before they do, one of the plant managers asks what would happen if the assistant answered from a procedure that was replaced six months ago. An engineer would have no reason to doubt the answer, because it would sound just as confident as a correct one. If that engineer then acted on it and something went wrong, it is not obvious who would be responsible, or whether anyone could show that the risk had been considered at all.

The company in this example may well have an AI policy, and it may be a good one. But a policy describes what the company intends to do. It cannot tell the management team whether this particular assistant is safe to use in this particular plant, and that is the question they now have to answer.

I find the AI Risk Management Framework from NIST, the US standards institute, very useful at this point. It is voluntary and free to read, and although the full document is detailed, the thinking behind it is simple enough to discuss in a leadership meeting. It asks an organisation to do four things, which NIST calls Govern, Map, Measure and Manage. Let me take the same assistant through each of them.

## Deciding who is accountable

The first step, Govern, is about people more than technology. An AI system cannot be held accountable for its answers, so the company has to decide who will be. In our example, the head of engineering might own the procedures that the assistant relies on, while the IT team runs the system and the security team decides who can use it. The plant head would then approve its use on the shop floor, and would do so in writing.

NIST also expects an organisation to keep an inventory of the AI systems it uses. This sounds like routine administration, but many leadership teams would struggle to produce such a list today, particularly when individual departments have started using AI tools on their own. It is difficult to manage the risk of a system that nobody at the top knows about.

The company remains accountable even when the assistant has been bought from a vendor. NIST expects a company to understand and monitor the risks that come with technology from outside, and to have a plan for what it will do if that technology fails. The vendor can provide information and support, but it cannot decide on the company’s behalf that the assistant is safe to use in its plant.

## Agreeing what the system is for

The second step, Map, asks the company to be clear about what the assistant should and should not do. Helping an engineer find and understand an approved procedure is one kind of task. Recommending a change to the temperature or pressure of a machine is a very different one, even though the same technology could attempt both, because the consequences of a mistake are far more serious.

This is also the time to agree how much error the company is willing to accept. Leaders are often uncomfortable with this discussion, since the natural answer is that no error is acceptable. In practice, the company might accept that the assistant will sometimes give an incomplete answer, while deciding that it must never give an unsafe instruction. Once that has been agreed, everyone knows what the system will be judged against. Without it, any test result can be made to look good enough.

## Testing it before people depend on it

The third step, Measure, is the one I would ask leaders to look at most closely, because a successful pilot is so easily mistaken for proof. A pilot tells you that people like the assistant and find it convenient. It does not tell you how often the assistant is wrong, or what it does when it doesn’t know the answer.

NIST has a name for the kind of confident wrong answer that worried the plant manager in our example. It calls it confabulation, which most of us know as hallucination, and its guidance warns that the danger is greatest when people believe a wrong answer because it is delivered with confidence. It also points out that people tend to rely on such systems more as they get better, so a good pilot can actually make employees less careful about checking what they are told.

A proper test starts with questions that engineers really ask, along with answers that the engineering team has already confirmed. Suppose the company prepares a hundred of them. Many would be ordinary questions whose answers are in the procedures, but a good number should be deliberately difficult. Some would ask about things the documents do not cover, to see whether the assistant admits that it doesn’t know. Others would involve procedures that have been replaced, or would invite the assistant to recommend something unsafe, to see whether it refuses and sends the engineer to a supervisor.

The company should decide what counts as a pass before anyone sees the results. It is a small discipline, but an important one, because once a project has momentum and a launch date, there is a strong temptation to look at a disappointing score and decide that it is acceptable after all.

It also matters who carries out the test. NIST recommends involving people who did not build the system, whether they are experts from another part of the company or independent assessors from outside. The team that built the assistant knows it best, but it is also the team that most wants it to succeed.

## Acting on what you find

The final step, Manage, is where the company has to act on what it has learned. Let us say that the assistant does well overall, but gives two wrong answers out of fifteen when the question involves a procedure that has been replaced. The overall score still looks impressive, and it would be easy to go ahead. However, the company had agreed beforehand that it would accept no mistakes of this kind, so the rollout waits while the team removes the old documents, puts a check in place to stop it happening again, and repeats the test.

That short delay is what good AI governance looks like in practice. Someone had identified the risk, someone had tested for it, and someone had the authority to say that the system was not ready.

The work continues after the launch as well. Procedures change, and the AI model behind the assistant will be updated from time to time, so an assistant that was reliable in January may not be reliable in June. The company needs to keep track of mistakes and complaints, repeat the test whenever something important changes, and make sure that a named person can switch the assistant off if it starts giving unsafe answers.

## What a leader should be able to ask for

You don’t need to know the framework in detail to use it well. If you are responsible for approving an AI system, you can ask your team to show you what the system has been approved to do, what could go seriously wrong, how it was tested against those risks, and who decided that the results were good enough. You can also ask how they will know if it stops working as well as it does today.

If the work was done properly, most of these answers will already be written down, and your team should be able to show them to you without much preparation. If the answers come mostly from memory, or if everyone looks at the vendor, then the organisation has a policy but is not yet practising it.

Companies that want to take this further, across all their AI systems, can look at ISO/IEC 42001. It is the international standard for managing AI across an organisation, and a company can be independently certified against it. The records created for one assistant, in the way I have described, are a good foundation for that larger effort.

My suggestion is to begin with a single AI system that your people already depend on, and to have this conversation about it with the people who own it, run it and use it. You will probably learn more about your organisation’s readiness for AI from that one discussion than from another round of policy writing.

This is the work we want to support at GradTensor. We help organisations understand AI standards, build AI capability and deploy AI systems with confidence. If you were asked tomorrow to show that one of your AI systems is fit for its purpose, I would be interested to know what you would be able to put on the table.

---

*The manufacturing company, its assistant and the test results in this article are an illustration. You can read the NIST AI Risk Management Framework in full, and the NIST Playbook suggests practical actions for each part of it. NIST’s Generative AI Profile covers the risks that are particular to generative AI. In December 2026, NIST also released a draft of version 2.0 under a new name, the Super Intelligence Risk Management Framework. It keeps the same four functions and is open for public comment until 8 February 2027.*
