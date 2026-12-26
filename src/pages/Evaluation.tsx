import Seo from "@/components/Seo";
import { CallToAction, Download, PageHeader, Section, TextLink } from "@/components/Blocks";
import { evaluationHtml, getArticle } from "@/lib/content";
import { downloads } from "@/lib/site";

const Evaluation = () => {
  const article = getArticle("who-checks-the-ai")!;
  return (
    <>
      <Seo
        title="Independent AI evaluation"
        description="Independent evaluation of AI systems, from choosing a vendor to keeping a live system working: readiness reviews, failure diagnosis and release testing, run in your environment."
        path="/evaluation"
      />

      <PageHeader title="Independent AI evaluation" />

      <div className="page">
        <div className="prose-site" dangerouslySetInnerHTML={{ __html: evaluationHtml }} />
      </div>

      <Section title="Detailed service description" id="detailed">
        <p className="max-w-3xl">
          The detailed version covers each service, what we test, how an engagement runs, what the report contains,
          how we work with your data, and the limits of our work.
        </p>
        <div className="mt-6">
          <Download {...downloads.evaluation} />
        </div>
      </Section>

      <Section title="Testing an AI agent yourself" id="agent-kit">
        <p className="max-w-3xl">
          A recorded run of the try-it agent in our AI Agent Evaluation Kit, with every test, reply and tool call.
        </p>
        <p className="mt-4">
          <TextLink to="/agent-evaluation-kit">See the recorded run</TextLink>
        </p>
      </Section>

      <Section title="Our view" id="view">
        <p className="max-w-3xl">
          Our article on where independent AI evaluation stands at the end of 2026.
        </p>
        <p className="mt-4">
          <TextLink to={`/insights/${article.slug}`}>Read our view: {article.title}</TextLink>
        </p>
      </Section>

      <CallToAction
        title="Request a quote"
        text="Tell us which AI system you want evaluated, how it will be used, and when you need the result."
        label="Request a quote"
      />
    </>
  );
};

export default Evaluation;
