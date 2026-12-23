import { Helmet } from "react-helmet-async";
import { site } from "@/lib/site";

interface SeoProps {
  /** Page title without the site name. Omit on the home page. */
  title?: string;
  description: string;
  path: string;
  type?: "website" | "article";
  article?: { publishedTime: string; author: string };
  jsonLd?: Record<string, unknown>[];
  /** Social preview image. Defaults to the site image. */
  image?: { src: string; width: number; height: number; alt: string };
}

const DEFAULT_IMAGE = {
  src: site.ogImage,
  width: 1200,
  height: 630,
  alt: "GradTensor: independent AI evaluation and enterprise AI capability",
};

const Seo = ({ title, description, path, type = "website", article, jsonLd = [], image: img = DEFAULT_IMAGE }: SeoProps) => {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | Independent AI evaluation and enterprise AI capability`;
  const url = `${site.url}${path}`;
  const image = `${site.url}${img.src}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:site_name" content={site.name} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content={String(img.width)} />
      <meta property="og:image:height" content={String(img.height)} />
      <meta property="og:image:alt" content={img.alt} />
      <meta property="og:locale" content="en_GB" />
      {article && <meta property="article:published_time" content={article.publishedTime} />}
      {article && <meta property="article:author" content={article.author} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={img.alt} />

      {jsonLd.map((ld, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(ld)}
        </script>
      ))}
    </Helmet>
  );
};

export default Seo;
