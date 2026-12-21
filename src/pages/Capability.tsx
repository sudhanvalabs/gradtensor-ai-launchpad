import Seo from "@/components/Seo";
import { CallToAction, Download, PageHeader, Section } from "@/components/Blocks";
import { downloads } from "@/lib/site";

const flagship = {
  title: "AI evaluation engineering for teams",
  text: "A hands-on programme for teams that build or buy AI. Participants learn how to turn what the business wants from an AI system into measurable quality targets, build test sets and tests, set release gates, compare models on quality, cost and speed, and produce the evidence regulators and customers now ask for. Delivered on the open-source Trialmark framework, using examples from your own systems where possible.",
};

const programmes = [
  {
    title: "Leadership AI programmes",
    text: "Workshops for CXOs, business heads and functional leaders. Participants learn where AI creates value, where people must keep the judgment, and what it takes to govern AI. Every programme ends with participants identifying and ranking AI opportunities in their own area.",
  },
  {
    title: "Capability assessments",
    text: "An evidence-based assessment of your organisation across the six capabilities below. You get maturity scores, a gap analysis and a 90-day roadmap. An assessment is an advisory review, not an audit or a certification.",
  },
  {
    title: "Enablement programmes",
    text: "Functional training for the teams that will use AI, and technical programmes for the teams that will build it. We support adoption with a trained champion in each team and regular capability reviews.",
  },
];

const capabilities = [
  {
    name: "AI literacy",
    text: "People have the skills to work differently with AI, and someone in each team leads the change.",
    pillar: "People and organisational transformation (Adopt)",
  },
  {
    name: "Finding the right problems",
    text: "The organisation chooses where AI creates measurable value, and where people must keep the judgment.",
    pillar: "AI strategy and leadership (Decide)",
  },
  {
    name: "Workflow integration",
    text: "AI is built into the work with the simplest design that does the job. Most use cases need a well-designed workflow, not an agent.",
    pillar: "AI engineering and applications (Build)",
  },
  {
    name: "Data readiness",
    text: "The data each use case needs exists, can be reached, is correct and current, has an owner, and may be used for that purpose.",
    pillar: "Data and AI readiness (Prepare)",
  },
  {
    name: "Governance and trust",
    text: "Each AI system has an owner, limits on what it may see and do, and a record of what it did.",
    pillar: "AI security, governance and trust (Govern)",
  },
  {
    name: "Measurement",
    text: "Each system shows that it works and pays off, before release and every month after.",
    pillar: "AI operations and evaluation (Prove)",
  },
];

const Capability = () => (
  <>
    <Seo
      title="Enterprise AI capability and training"
      description="Leadership AI programmes, capability assessments and enablement programmes that help organisations adopt, evaluate and govern AI."
      path="/capability"
    />

    <PageHeader title="Enterprise AI capability and training">
      <p>
        AI tools are now common in organisations. Few organisations have AI capability: the ability to choose where
        AI creates value, build it into their work, govern it, and show that it delivers results. We help
        organisations build that capability.
      </p>
    </PageHeader>

    <Section title="Programmes" id="programmes">
      <ul className="grid gap-6 lg:grid-cols-3">
        <li className="card lg:col-span-3">
          <h3 className="h3">{flagship.title}</h3>
          <p className="mt-3 max-w-4xl">{flagship.text}</p>
        </li>
        {programmes.map((p) => (
          <li key={p.title} className="card">
            <h3 className="h3">{p.title}</h3>
            <p className="mt-3">{p.text}</p>
          </li>
        ))}
      </ul>
    </Section>

    <Section title="Six capabilities an organisation needs" id="capabilities">
      <ol className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        {capabilities.map((c, i) => (
          <li key={c.name} className="flex gap-4">
            <span className="numeral" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h3 className="h4">{c.name}</h3>
              <p className="mt-1">{c.text}</p>
              <p className="mt-2 text-sm text-muted-foreground">Framework pillar: {c.pillar}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>

    <Section title="Enterprise AI Capability Framework" id="framework">
      <p className="max-w-3xl">
        The framework sets out each capability in detail, with a tool for each, five maturity levels, a worked
        example and a cross-reference to the NIST AI Risk Management Framework and ISO/IEC 42001. It names the six
        capabilities as pillars, one for each stage in the life of an AI use case.
      </p>
      <div className="mt-6">
        <Download {...downloads.framework} />
      </div>
    </Section>

    <CallToAction
      title="Discuss an engagement"
      text="Tell us which teams you want to train, or what you want to assess."
      label="Discuss an engagement"
    />
  </>
);

export default Capability;
