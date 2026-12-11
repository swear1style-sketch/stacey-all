import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  SITE_CONFIG,
  buildStructuredData,
  getPageSEOByPath,
  normalizePath,
} from "@/config/seo";

export const SEO = () => {
  const { pathname } = useLocation();
  const cleanPath = normalizePath(pathname);
  const config = getPageSEOByPath(cleanPath);

  const canonicalUrl =
    cleanPath === "/" ? `${SITE_CONFIG.siteUrl}/` : `${SITE_CONFIG.siteUrl}${cleanPath}`;
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${config.image}`;

  useEffect(() => {
    document.title = config.title;

    const upsertMeta = (attrName: "name" | "property", attrValue: string, content: string) => {
      let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    upsertMeta("name", "description", config.description);
    upsertMeta("name", "author", SITE_CONFIG.personName);
    upsertMeta("name", "robots", "index, follow");

    // Self-referencing canonical tag
    let canonicalEl = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonicalUrl);

    // Open Graph
    upsertMeta("property", "og:title", config.title);
    upsertMeta("property", "og:description", config.description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:type", config.ogType);
    upsertMeta("property", "og:image", ogImageUrl);
    upsertMeta("property", "og:site_name", SITE_CONFIG.siteName);
    upsertMeta("property", "og:locale", "en_CA");

    // Twitter / X Card
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", config.title);
    upsertMeta("name", "twitter:description", config.description);
    upsertMeta("name", "twitter:image", ogImageUrl);

    // Structured Data JSON-LD
    let scriptEl = document.getElementById("structured-data-jsonld") as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = "structured-data-jsonld";
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }
    scriptEl.text = JSON.stringify(buildStructuredData(cleanPath, config), null, 2);
  }, [cleanPath, canonicalUrl, ogImageUrl, config]);

  return null;
};

export default SEO;
