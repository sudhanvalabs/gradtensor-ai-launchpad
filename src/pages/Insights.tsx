import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { PageHeader, Section, TextLink } from "@/components/Blocks";
import { articles, formatDate } from "@/lib/content";

const Insights = () => (
  <>
    <Seo
      title="Insights"
      description="Articles on independent AI evaluation and enterprise AI capability from GradTensor."
      path="/insights"
    />

    <PageHeader title="Insights">
      <p>Articles on independent AI evaluation and enterprise AI capability.</p>
    </PageHeader>

    <Section>
      <ul className="max-w-3xl divide-y divide-border border-y border-border">
        {articles.map((a) => (
          <li key={a.slug} className="py-8">
            <article>
              {a.image && (
                <Link to={`/insights/${a.slug}`} tabIndex={-1} aria-hidden="true" className="mb-5 block">
                  <img
                    src={a.image.src}
                    width={a.image.width}
                    height={a.image.height}
                    alt=""
                    loading="lazy"
                    className="h-auto w-full rounded-md border border-border"
                  />
                </Link>
              )}
              <h2 className="h3">
                <Link to={`/insights/${a.slug}`} className="link-quiet">
                  {a.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {a.author} · <time dateTime={a.date}>{formatDate(a.date)}</time>
              </p>
              <p className="mt-4">{a.excerpt}</p>
              <p className="mt-4">
                <TextLink to={`/insights/${a.slug}`}>Read the article</TextLink>
              </p>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  </>
);

export default Insights;
