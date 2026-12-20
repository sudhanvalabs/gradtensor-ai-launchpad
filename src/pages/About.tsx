import Seo from "@/components/Seo";
import { CallToAction, PageHeader, Section } from "@/components/Blocks";
import { site } from "@/lib/site";

const principles = [
  {
    title: "Independent of vendors",
    text: "We take no referral fees, commissions or reseller margins from AI vendors. Our methods can be applied on any technology platform.",
  },
  {
    title: "Your data stays with you",
    text: "Evaluation testing runs inside your own infrastructure, on premises or in your cloud account. We sign your confidentiality agreement before any access.",
  },
  {
    title: "Grounded in recognised standards",
    text: "Our work draws on the NIST AI Risk Management Framework, ISO/IEC 42001 and the OWASP Top 10 for LLM Applications.",
  },
  {
    title: "Clear about limits",
    text: "Our evaluations are independent technical evidence, and our assessments are advisory reviews. Neither is a certification, a compliance sign-off or a regulatory approval.",
  },
  {
    title: "Fixed fees",
    text: "Evaluation services are fixed-fee, quoted after a short scoping discussion of the system and its use. We do not bill by the hour.",
  },
];

const aboutLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About GradTensor",
  url: `${site.url}/about`,
  publisher: { "@type": "Organization", name: site.name, url: site.url },
};

const About = () => (
  <>
    <Seo
      title="About"
      description="GradTensor is the consulting and training division of Sudhanva Labs LLP, Bengaluru. We offer enterprise AI capability development and training, and independent AI evaluation."
      path="/about"
      jsonLd={[aboutLd]}
    />

    <PageHeader title="About GradTensor">
      <p>
        {site.statement} We offer two services: enterprise AI capability development and training, and independent
        AI evaluation.
      </p>
      <p>
        We help organisations find out whether their AI systems are fit for production, and build the capability to
        adopt, evaluate and govern AI themselves.
      </p>
    </PageHeader>

    <Section title="How we work" id="how-we-work">
      <ul className="grid max-w-5xl gap-x-10 gap-y-8 md:grid-cols-2">
        {principles.map((p) => (
          <li key={p.title}>
            <h3 className="h4">{p.title}</h3>
            <p className="mt-1">{p.text}</p>
          </li>
        ))}
      </ul>
    </Section>

    <CallToAction
      title="Discuss an engagement"
      text="Tell us about the AI system you need evaluated, or the capability you want to build."
      label="Discuss an engagement"
    />
  </>
);

export default About;
