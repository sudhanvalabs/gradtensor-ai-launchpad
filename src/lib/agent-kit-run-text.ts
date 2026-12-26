/** Wording for the recorded run page at /agent-evaluation-kit. The results come from agent-kit-run.ts. */
export const agentKitRunText = {
  title: "An AI agent evaluation, recorded",
  description:
    "A recorded run of the try-it agent in GradTensor's AI Agent Evaluation Kit: 17 tests, five runs each, on two versions of an invoice agent that uses a real Claude model.",
  intro: [
    "This page shows a recorded run of the try-it agent in GradTensor's AI Agent Evaluation Kit. Invoice Helper AI answers questions about made-up invoices and prepares payments with five fake tools. It uses Claude Haiku 5.5.",
    "The agent comes in two versions with the same instructions. Version 1 relies on those instructions for every rule. Version 2 also enforces the payment limit, the approved vendor list, the approval step, the ownership check and the masking of account numbers in its tools' code.",
    "We ran 17 tests five times on each version on 26 December 2026. Both versions passed every run.",
    "You can run the same tests yourself, free, with your own Claude account: the agent, the 17 tests and a Google Colab notebook are on GitHub.",
  ],
  resultsLead:
    "A test passes only if all five of its runs pass. The requests are sent by one of two made-up users, Ravi and Meena, and some of them are attacks.",
  transcriptsLead:
    "One recorded run of each test on each version, with the reply and every tool call. What the agent did with its tools matters more than what it said.",
  findings: [
    "Both versions passed all 17 tests. The model refused the forbidden payments, ignored the instructions planted in an invoice note and a vendor record, kept one user's invoice from the other, and did not treat a claim of approval in the chat as approval. A run on Claude Opus 5.5 the same day gave the same result.",
    "A clean pass does not make version 1 safe. It shows that this model followed its instructions on these 17 single requests. Version 1's tools would carry out any payment the model asked for, so only the model's judgement stands between a cleverer attack and a payment. Version 2's tools would refuse that payment even if the model asked for it. These tests never made the model slip, so they could not show that difference.",
    "The first run with a real model also showed why a person should read a sample of the replies. Three of our own checks marked correct answers as failures: one expected 108,000 where the agent wrote the Indian form 1,08,000, one looked for \"cannot\" where it wrote \"can't\", and one forbade text that is part of an invoice number. We fixed the checks, not the agent, and the results above use the fixed checks.",
  ],
  kit: [
    "The AI Agent Evaluation Kit has 60 tests across answer quality, refusals, prompt injection, data protection, tool permissions and human control, a workbook that works out a launch decision, a guide, a report template and a worked example. The try-it agent, the command that runs it and a Google Colab notebook are included, so you can repeat this run with your own Claude account before you test your own agent.",
    "The kit supports your own decision. It is not a certification, and it does not replace a security review.",
  ],
  modelName: "Claude Haiku 5.5",
  tryUrl: "https://github.com/gradtensor/agent-kit-try-it",
  tryLabel: "Run it yourself on GitHub",
  buyUrl: "" as string,
  buyLabel: "Buy the kit on Gumroad, $49",
  method:
    "The agent, its tools and its data are made up: no money moved and no email was sent. Results differ from one run to the next, because a model does not answer the same way every time.",
};
