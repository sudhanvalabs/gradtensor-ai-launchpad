import { Link, useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import { CallToAction } from "@/components/Blocks";
import { formatDate, getArticle } from "@/lib/content";
import { site } from "@/lib/site";
import NotFound from "./NotFound";

const Article = () => {
  const { slug = "" } = useParams();
  const article = getArticle(slug);
  if (!article) return <NotFound />;

  const path = `/insights/${article.slug}`;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    ...(article.version ? { version: article.version } : {}),
    author: { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}${path}`,
    image: `${site.url}${article.image?.src ?? site.ogImage}`,
  };

  return (
    <>
      <Seo
        title={article.title}
        description={article.description}
        path={path}
        type="article"
        article={{ publishedTime: article.date, author: article.author }}
        jsonLd={[articleLd]}
        image={article.image}
      />

      <article className="page pt-10 md:pt-14">
        <nav aria-label="Breadcrumb" className="text-sm">
          <Link to="/insights" className="link-quiet">
            Insights
          </Link>
        </nav>
        <header className="mt-6 max-w-3xl">
          <h1 className="h1">{article.title}</h1>
          {article.subtitle && <p className="lead mt-5">{article.subtitle}</p>}
          <p className="mt-5 text-muted-foreground">
            {article.author} · <time dateTime={article.date}>{formatDate(article.date)}</time>
            {article.version && <> · Version {article.version}</>}
          </p>
        </header>
        {article.image && (
          <img
            src={article.image.src}
            width={article.image.width}
            height={article.image.height}
            alt={article.image.alt}
            className="mt-10 h-auto w-full max-w-4xl rounded-md border border-border"
          />
        )}
        <div className="prose-site mt-10" dangerouslySetInnerHTML={{ __html: article.html }} />
      </article>

      <CallToAction
        title="Discuss an engagement"
        text="Tell us about the AI system you need evaluated, or the capability you want to build."
        label="Discuss an engagement"
      />
    </>
  );
};

export default Article;
