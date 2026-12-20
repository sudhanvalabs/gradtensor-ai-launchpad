import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FileDown } from "lucide-react";

/** Page heading block: one H1 and an optional introduction. */
export const PageHeader = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="page pt-14 pb-10 md:pt-20 md:pb-14">
    <h1 className="h1 max-w-4xl">{title}</h1>
    {children && <div className="lead mt-6 max-w-3xl space-y-4">{children}</div>}
  </div>
);

export const Section = ({
  title,
  id,
  children,
  className = "",
}: {
  title?: string;
  id?: string;
  children: ReactNode;
  className?: string;
}) => {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section className={`page py-10 md:py-14 ${className}`} aria-labelledby={headingId}>
      {title && (
        <h2 id={headingId} className="h2 mb-6">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
};

export const TextLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="link inline-flex items-center gap-1.5 font-medium">
    {children}
    <ArrowRight size={16} aria-hidden="true" />
  </Link>
);

export const Download = ({ href, label, meta }: { href: string; label: string; meta: string }) => (
  <a href={href} download className="download">
    <FileDown size={22} aria-hidden="true" className="shrink-0" />
    <span>
      <span className="block font-medium">Download: {label}</span>
      <span className="block text-sm text-muted-foreground">{meta}</span>
    </span>
  </a>
);

/** Closing call to action that leads to the contact page. */
export const CallToAction = ({
  title,
  text,
  label,
  service,
}: {
  title: string;
  text: string;
  label: string;
  service?: string;
}) => (
  <section className="page py-10 md:py-14" aria-labelledby="cta-heading">
    <div className="cta">
      <h2 id="cta-heading" className="h2">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-lg">{text}</p>
      <Link to={service ? `/contact?service=${service}` : "/contact"} className="button mt-6">
        {label}
      </Link>
    </div>
  </section>
);
