import Seo from "@/components/Seo";
import { PageHeader } from "@/components/Blocks";
import { site } from "@/lib/site";

const Contact = () => (
  <>
    <Seo
      title="Contact"
      description="Contact GradTensor about enterprise AI capability and training, or independent AI evaluation."
      path="/contact"
    />

    <PageHeader title="Contact">
      <p>Write to us about an evaluation or a training engagement.</p>
    </PageHeader>

    <div className="page">
      <dl className="max-w-2xl border-t border-border pt-6">
        <dt className="text-sm text-muted-foreground">Email</dt>
        <dd className="mt-1 text-2xl sm:text-3xl" style={{ fontFamily: "var(--font-display)" }}>
          {site.email}
        </dd>
        <dt className="mt-6 text-sm text-muted-foreground">Prabhu Eshwarla, Managing Partner</dt>
        <dd className="mt-1 text-xl sm:text-2xl" style={{ fontFamily: "var(--font-display)" }}>
          <a href="mailto:prabhu@gradtensor.com" className="link">
            prabhu@gradtensor.com
          </a>
        </dd>
      </dl>
      <p className="mt-8 max-w-2xl">
        Tell us which service you are interested in, your organisation, and what you want to achieve. For an
        evaluation, tell us which AI system you want evaluated and how it will be used.
      </p>
    </div>
  </>
);

export default Contact;
