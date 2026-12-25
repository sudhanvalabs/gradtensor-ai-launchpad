import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { CallToAction, Section, TextLink } from "@/components/Blocks";
import { articles, formatDate } from "@/lib/content";
import { site } from "@/lib/site";

const description =
  "GradTensor helps organisations find out whether their AI systems are fit for production, and build the capability to adopt, evaluate and govern AI themselves.";

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GradTensor",
  url: site.url,
  logo: `${site.url}/logo.png`,
  email: site.email,
  description,
  parentOrganization: { "@type": "Organization", name: "Sudhanva Labs LLP" },
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
};

const paths = [
  {
    title: "AI evaluation",
    text: "We test whether AI systems actually work, and give you a verdict backed by evidence. We work independently for organisations that build, buy or sell AI, or inside your own team to build the tests and release gates your AI needs.",
    to: "/evaluation",
    link: "Evaluation services",
  },
  {
    title: "Enterprise AI capability and training",
    text: "We help your organisation build the capability to adopt, evaluate and govern AI. Leadership AI programmes, capability assessments and enablement programmes, based on our Enterprise AI Capability Framework.",
    to: "/capability",
    link: "Capability and training",
  },
];

const Home = () => {
  const latest = articles[0];
  return (
    <>
      <Seo description={description} path="/" jsonLd={[organizationLd]} />

      <div className="page pt-16 pb-12 md:pt-24 md:pb-16">
        <h1 className="h1 max-w-4xl">Independent AI evaluation and enterprise AI capability</h1>
        <p className="lead mt-6 max-w-3xl">
          We help organisations find out whether their AI systems are fit for production. We also help them build
          the capability to adopt, evaluate and govern AI themselves.
        </p>
      </div>

      <Section title="Services" id="services">
        <ul className="grid gap-6 md:grid-cols-2">
          {paths.map((p) => (
            <li key={p.to} className="card flex flex-col">
              <h3 className="h3">{p.title}</h3>
              <p className="mt-3 flex-1">{p.text}</p>
              <p className="mt-6">
                <TextLink to={p.to}>{p.link}</TextLink>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Latest writing" id="latest">
        <article className="max-w-3xl border-l-4 border-gt-green pl-6">
          <h3 className="h3">
            <Link to={`/insights/${latest.slug}`} className="link-quiet">
              {latest.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {latest.author} · <time dateTime={latest.date}>{formatDate(latest.date)}</time>
          </p>
          <p className="mt-4">{latest.excerpt}</p>
          <p className="mt-4">
            <TextLink to={`/insights/${latest.slug}`}>Read the article</TextLink>
          </p>
        </article>
      </Section>

      <CallToAction
        title="Discuss an engagement"
        text="Tell us about the AI system you need evaluated, or the capability you want to build."
        label="Discuss an engagement"
      />
    </>
  );
};

export default Home;
