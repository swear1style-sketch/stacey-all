import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import SEO from "./SEO";
import { getPageSEOByPath, normalizePath } from "@/config/seo";

const archiveDirectoryLinks = [
  { name: "About Stacey Soans", path: "/about-stacey-soans" },
  { name: "Human Resources", path: "/human-resources" },
  { name: "Professional Golf", path: "/professional-golf" },
  { name: "Author & Publishing", path: "/author-publishing" },
  { name: "Professional Modelling", path: "/professional-modelling" },
  { name: "Publications & Press", path: "/publications-press" },
  { name: "Media Archive", path: "/media-archive" },
  { name: "Contact", path: "/contact" },
  { name: "Legal", path: "/legal" },
];

interface PageLayoutProps {
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  const { pathname } = useLocation();
  const cleanPath = normalizePath(pathname);
  const isHomePage = cleanPath === "/";
  const seoConfig = getPageSEOByPath(cleanPath);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const relatedLinks = archiveDirectoryLinks.filter(
    (item) => item.path !== seoConfig.path
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfcf9] text-stone-900 font-serif selection:bg-stone-300 selection:text-stone-950">
      <SEO />
      {!isHomePage && <Header />}
      <main className={`flex-1 w-full ${isHomePage ? "" : "pt-24 sm:pt-28"}`}>
        {!isHomePage && (
          <nav
            aria-label="Breadcrumb"
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4"
          >
            <ol className="flex items-center gap-2 text-xs uppercase tracking-wider text-stone-500">
              <li>
                <Link to="/" className="hover:text-stone-950 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              </li>
              <li className="text-stone-900 font-semibold" aria-current="page">
                {seoConfig.breadcrumbs[seoConfig.breadcrumbs.length - 1]?.name}
              </li>
            </ol>
          </nav>
        )}

        {children}

        {!isHomePage && (
          <aside
            aria-label="Archive Sections"
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-4"
          >
            <div className="border-t border-stone-300 pt-8 mt-4">
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-stone-500 mb-4">
                Stacey Soans Digital Encyclopedia &amp; Media Archive
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to="/"
                  className="text-xs sm:text-sm px-3.5 py-2 border border-stone-300 bg-white hover:border-stone-900 text-stone-800 hover:text-stone-950 rounded-sm transition-colors"
                >
                  Home
                </Link>
                {relatedLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-xs sm:text-sm px-3.5 py-2 border border-stone-300 bg-white hover:border-stone-900 text-stone-800 hover:text-stone-950 rounded-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default PageLayout;
