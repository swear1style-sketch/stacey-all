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

const contextualLinks: Record<string, Array<{ text: string; to: string }>> = {
  "/about-stacey-soans": [
    { text: "Stacey Soans, Human Resources Business Partner", to: "/stacey-soans-human-resources-business-partner" },
    { text: "Stacey Soans, professional golfer and golf writer", to: "/stacey-soans-professional-golfer-golf-writer" },
    { text: "Stacey Soans, author of Fairways and Femininity", to: "/stacey-soans-author-fairways-and-femininity" },
  ],
  "/human-resources": [
    { text: "Biography and professional background of Stacey Soans", to: "/stacey-soans-biography-professional-background" },
    { text: "Get in touch with Stacey Soans", to: "/stacey-soans-contact-inquiries" },
    { text: "Stacey Soans publications and press", to: "/stacey-soans-publications-media-press" },
  ],
  "/professional-golf": [
    { text: "Fairways and Femininity, the book by Stacey Soans", to: "/stacey-soans-author-fairways-and-femininity" },
    { text: "Golf photographs in the Stacey Soans media archive", to: "/stacey-soans-digital-encyclopedia-media-archive" },
    { text: "About Stacey Soans of Toronto, Canada", to: "/about-stacey-soans-toronto-canada" },
  ],
  "/author-publishing": [
    { text: "Stacey Soans, professional golfer and golf writer", to: "/stacey-soans-professional-golfer-golf-writer" },
    { text: "Press and media coverage of Stacey Soans", to: "/stacey-soans-publications-media-press" },
    { text: "Biography of Stacey Soans", to: "/stacey-soans-biography-professional-background" },
  ],
  "/professional-modelling": [
    { text: "Stacey Soans digital media archive", to: "/stacey-soans-digital-encyclopedia-media-archive" },
    { text: "Modelling inquiries and contact", to: "/stacey-soans-contact-inquiries" },
    { text: "About Stacey Soans of Toronto, Canada", to: "/about-stacey-soans-toronto-canada" },
  ],
  "/publications-press": [
    { text: "Stacey Soans, author and publishing work", to: "/stacey-soans-author-fairways-and-femininity" },
    { text: "Stacey Soans digital encyclopedia and media archive", to: "/stacey-soans-digital-encyclopedia-media-archive" },
    { text: "Stacey Soans, professional golfer and golf writer", to: "/stacey-soans-professional-golfer-golf-writer" },
  ],
  "/media-archive": [
    { text: "Stacey Soans, professional model in Toronto", to: "/stacey-soans-professional-model-toronto" },
    { text: "Stacey Soans publications and press features", to: "/stacey-soans-publications-media-press" },
    { text: "Biography and professional background", to: "/stacey-soans-biography-professional-background" },
  ],
  "/contact": [
    { text: "Stacey Soans, Human Resources Business Partner", to: "/stacey-soans-human-resources-business-partner" },
    { text: "Legal representation and notice", to: "/stacey-soans-legal-representation-and-notice" },
    { text: "About Stacey Soans of Toronto, Canada", to: "/about-stacey-soans-toronto-canada" },
  ],
  "/legal": [
    { text: "Contact and inquiries for Stacey Soans", to: "/stacey-soans-contact-inquiries" },
    { text: "Biography and professional background", to: "/stacey-soans-biography-professional-background" },
    { text: "Stacey Soans digital encyclopedia and media archive", to: "/stacey-soans-digital-encyclopedia-media-archive" },
  ],
};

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

        {!isHomePage && contextualLinks[seoConfig.path] && (
          <section
            aria-label="Related reading"
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-6"
          >
            <p className="text-xs uppercase tracking-[0.2em] font-bold text-stone-500 mb-3">
              Related reading
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-stone-800">
              {contextualLinks[seoConfig.path].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="underline underline-offset-4 hover:text-stone-950">
                    {l.text}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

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
