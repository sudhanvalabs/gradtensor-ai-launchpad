import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";

const Wordmark = () => (
  <Link to="/" className="wordmark" aria-label="GradTensor home">
    <span className="text-gt-green">Grad</span>
    <span>Tensor</span>
  </Link>
);

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="border-b border-border">
      <div className="page flex items-center justify-between py-4">
        <Wordmark />
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="nav-link">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="icon-button md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      <nav id="mobile-nav" aria-label="Main" className={`${open ? "block" : "hidden"} border-t border-border md:hidden`}>
        <ul className="page flex flex-col py-2">
          {nav.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} className="nav-link block py-3">
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

const Footer = () => (
  <footer className="mt-24 border-t border-border">
    <div className="page grid gap-8 py-12 md:grid-cols-[2fr_1fr]">
      <div className="space-y-3 text-sm">
        <Wordmark />
        <p className="max-w-md text-muted-foreground">{site.statement}</p>
        <p>
          <a href={site.productsUrl} className="link">
            Sudhanva Labs products
          </a>
        </p>
      </div>
      <nav aria-label="Footer">
        <ul className="space-y-2 text-sm">
          {nav.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="link-quiet">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <div className="page border-t border-border py-6 text-xs text-muted-foreground">{site.copyright}</div>
  </footer>
);

const Layout = ({ children }: { children: ReactNode }) => (
  <>
    <a href="#main" className="skip-link">
      Skip to content
    </a>
    <Header />
    <main id="main" tabIndex={-1}>
      {children}
    </main>
    <Footer />
  </>
);

export default Layout;
