import Seo from "@/components/Seo";
import { CallToAction, Download, PageHeader, Section, TextLink } from "@/components/Blocks";
import { articles, evaluationHtml } from "@/lib/content";
import { downloads } from "@/lib/site";

const Evaluation = () => {
  const article = articles[0];
  return (
    <>
      <Seo
        title="Independent AI evaluation"
        description="Independent testing of AI systems before and during production, with a clear verdict backed by evidence. Testing runs inside your own environment."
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
        service="evaluation"
      />
    </>
  );
};

export default Evaluation;
