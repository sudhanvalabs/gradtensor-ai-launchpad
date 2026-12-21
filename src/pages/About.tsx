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

    <Section title="Who does the work" id="who-does-the-work">
      <div className="max-w-3xl space-y-4">
        <p>
          GradTensor's evaluation and training work is led by Prabhu Eshwarla, Managing Partner of Sudhanva Labs LLP.
        </p>
        <p>
          Prabhu has more than 20 years in enterprise systems and a decade in startups. At HP he led large software
          services organisations, client relationships and global remote teams, including delivery for banks and
          government clients. He has spent four years building cryptographic and security systems, including secure key
          management on confidential computing nodes for a European privacy-technology company. Today his work centres
          on evaluating AI systems: building evaluation harnesses for production models and testing whether AI systems
          are fit for the use they are put to.
        </p>
        <p>
          He holds the Claude Certified Architect - Professional and Claude Certified Developer - Professional
          certifications from Anthropic, an M.E. from BITS Pilani, and is the author of two technical books published
          by Manning and Packt.
        </p>
      </div>
    </Section>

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
