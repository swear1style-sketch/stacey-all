export interface BreadcrumbItem {
  name: string;
  item: string;
}

export interface PageSEOConfig {
  key: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  ogType: "website" | "profile" | "article";
  schemaType: "WebSite" | "ProfilePage" | "WebPage" | "CollectionPage" | "ContactPage";
  image: string;
  includeArticleSchema?: boolean;
  includeBookSchema?: boolean;
  articleHeadline?: string;
  articleSection?: string;
  breadcrumbs: BreadcrumbItem[];
  extendedPaths: string[];
}

export const SITE_CONFIG = {
  siteUrl: "https://www.staceysoans.org",
  siteName: "Stacey Soans Digital Encyclopedia & Media Archive",
  tagline:
    "A Comprehensive Digital Resource on Stacey Soans, Her Professional Work, Publications & Media",
  personName: "Stacey Soans",
  personId: "https://www.staceysoans.org/#stacey-soans",
  websiteId: "https://www.staceysoans.org/#website",
  creatorOrgId: "https://www.vectoraslab.com/#organization",
  creatorOrgName: "Vectoras Lab",
  creatorOrgUrl: "https://www.vectoraslab.com",
  defaultImage: "/images/Outdoor%20shot.jpeg",
  location: {
    city: "Toronto",
    region: "Ontario",
    country: "Canada",
  },
  sameAs: [
    "https://www.linkedin.com/in/staceysoans/",
    "https://www.instagram.com/stacey.soans/",
    "https://www.youtube.com/@StaceySoansGolf",
    "https://x.com/Staceysoans",
  ],
};

export const CORE_PAGES_SEO: Record<string, PageSEOConfig> = {
  home: {
    key: "home",
    path: "/",
    title: "Stacey Soans Digital Encyclopedia & Media Archive",
    description:
      "A Comprehensive Digital Resource on Stacey Soans, Her Professional Work, Publications & Media",
    h1: "Stacey Soans of Toronto, Canada.",
    ogType: "website",
    schemaType: "WebSite",
    image: "/images/Outdoor%20shot.jpeg",
    includeArticleSchema: false,
    breadcrumbs: [{ name: "Home", item: "/" }],
    extendedPaths: [],
  },
  about: {
    key: "about",
    path: "/about-stacey-soans",
    title: "Stacey Soans of Toronto, Canada | Biography & Professional Background",
    description:
      "Stacey Soans of Toronto, Canada is a Human Resources Business Partner, professional golfer, published author and professional model. Explore her education, career and professional background.",
    h1: "Stacey Soans of Toronto, Canada",
    ogType: "profile",
    schemaType: "ProfilePage",
    image: "/images/IMG_8663.JPG",
    includeArticleSchema: true,
    articleHeadline: "About Stacey Soans — Biography & Professional Background",
    articleSection: "Biography",
    breadcrumbs: [
      { name: "Home", item: "/" },
      { name: "About Stacey Soans", item: "/about-stacey-soans" },
    ],
    extendedPaths: [
      "/about-stacey-soans-toronto-canada",
      "/stacey-soans-biography-professional-background",
      "/stacey-soans-biography",
    ],
  },
  hr: {
    key: "hr",
    path: "/human-resources",
    title: "Stacey Soans of Toronto, Canada | Human Resources Business Partner",
    description:
      "Stacey Soans of Toronto, Canada is a Human Resources Business Partner with HR leadership experience across mining, engineering and commercial real estate.",
    h1: "Stacey Soans of Toronto, Canada — Human Resources",
    ogType: "article",
    schemaType: "WebPage",
    image: "/images/9C219E80-B070-43E2-9205-4C89E9973E4F.JPG",
    includeArticleSchema: true,
    articleHeadline: "Stacey Soans of Toronto, Canada — Human Resources",
    articleSection: "Human Resources",
    breadcrumbs: [
      { name: "Home", item: "/" },
      { name: "Human Resources", item: "/human-resources" },
    ],
    extendedPaths: [
      "/stacey-soans-human-resources-business-partner",
      "/stacey-soans-human-resources",
      "/human-resources-business-partner",
    ],
  },
  golf: {
    key: "golf",
    path: "/professional-golf",
    title: "Stacey Soans of Toronto, Canada | Professional Golfer & Golf Writer",
    description:
      "Stacey Soans of Toronto, Canada is a professional golfer, author and golf writer covering women's golf, golf culture, courses, travel, fashion and the modern game.",
    h1: "Stacey Soans of Toronto, Canada — Professional Golf",
    ogType: "article",
    schemaType: "WebPage",
    image: "/images/Stacey%20Golf.jpeg",
    includeArticleSchema: true,
    articleHeadline: "Stacey Soans of Toronto, Canada — Professional Golf",
    articleSection: "Professional Golf",
    breadcrumbs: [
      { name: "Home", item: "/" },
      { name: "Professional Golf", item: "/professional-golf" },
    ],
    extendedPaths: [
      "/stacey-soans-professional-golfer-golf-writer",
      "/stacey-soans-professional-golf",
      "/professional-golfer-golf-writer",
    ],
  },
  author: {
    key: "author",
    path: "/author-publishing",
    title: "Stacey Soans of Toronto, Canada | Author of Fairways & Femininity",
    description:
      "Stacey Soans of Toronto, Canada is the author of Fairways & Femininity: The Modern Woman’s Guide to Golf, published in 2025.",
    h1: "Stacey Soans of Toronto, Canada — Author & Publishing",
    ogType: "article",
    schemaType: "WebPage",
    image: "/images/DB340C27-DE01-4A28-953E-E56912833156.JPG",
    includeArticleSchema: true,
    includeBookSchema: true,
    articleHeadline: "Stacey Soans of Toronto, Canada — Author & Publishing",
    articleSection: "Author & Publishing",
    breadcrumbs: [
      { name: "Home", item: "/" },
      { name: "Author & Publishing", item: "/author-publishing" },
    ],
    extendedPaths: [
      "/stacey-soans-author-fairways-and-femininity",
      "/stacey-soans-author-publishing",
      "/fairways-and-femininity",
    ],
  },
  modelling: {
    key: "modelling",
    path: "/professional-modelling",
    title: "Stacey Soans of Toronto, Canada | Professional Model & Editorial Work",
    description:
      "Stacey Soans of Toronto, Canada is a professional model with more than a decade of experience in fashion, beauty, editorial, runway and commercial modelling.",
    h1: "Stacey Soans of Toronto, Canada — Professional Modelling",
    ogType: "article",
    schemaType: "CollectionPage",
    image: "/images/IMG_8755.jpg",
    includeArticleSchema: true,
    articleHeadline: "Stacey Soans of Toronto, Canada — Professional Modelling",
    articleSection: "Professional Modelling",
    breadcrumbs: [
      { name: "Home", item: "/" },
      { name: "Professional Modelling", item: "/professional-modelling" },
    ],
    extendedPaths: [
      "/stacey-soans-professional-model-toronto",
      "/stacey-soans-professional-modelling",
      "/professional-model",
    ],
  },
  publications: {
    key: "publications",
    path: "/publications-press",
    title: "Stacey Soans of Toronto, Canada | Publications & Press",
    description:
      "Stacey Soans of Toronto, Canada — published author, professional golfer, Human Resources Business Partner and professional model featured in publications and professional media.",
    h1: "Stacey Soans of Toronto, Canada — Publications & Press",
    ogType: "article",
    schemaType: "CollectionPage",
    image: "/images/DB340C27-DE01-4A28-953E-E56912833156.JPG",
    includeArticleSchema: true,
    articleHeadline: "Stacey Soans of Toronto, Canada — Publications & Press",
    articleSection: "Publications & Press",
    breadcrumbs: [
      { name: "Home", item: "/" },
      { name: "Publications & Press", item: "/publications-press" },
    ],
    extendedPaths: [
      "/stacey-soans-publications-media-press",
      "/stacey-soans-publications-press",
      "/publications-and-press",
    ],
  },
  archive: {
    key: "archive",
    path: "/media-archive",
    title: "Stacey Soans of Toronto, Canada | Digital Media Archive",
    description:
      "The Stacey Soans Digital Media Archive documents professional photography, golf, modelling, publishing, media appearances and career-related materials.",
    h1: "Stacey Soans of Toronto, Canada — Media Archive",
    ogType: "website",
    schemaType: "CollectionPage",
    image: "/images/Outdoor%20shot.jpeg",
    includeArticleSchema: true,
    articleHeadline: "Stacey Soans of Toronto, Canada — Media Archive",
    articleSection: "Media Archive",
    breadcrumbs: [
      { name: "Home", item: "/" },
      { name: "Media Archive", item: "/media-archive" },
    ],
    extendedPaths: [
      "/stacey-soans-digital-encyclopedia-media-archive",
      "/stacey-soans-media-archive",
      "/digital-media-archive",
    ],
  },
  contact: {
    key: "contact",
    path: "/contact",
    title: "Contact Stacey Soans of Toronto, Canada | Professional Inquiries",
    description:
      "Contact Stacey Soans of Toronto, Canada regarding Human Resources, golf, publishing, media, authorship and professional modelling inquiries.",
    h1: "Stacey Soans of Toronto, Canada — Contact",
    ogType: "website",
    schemaType: "ContactPage",
    image: "/images/Outdoor%20shot.jpeg",
    includeArticleSchema: false,
    breadcrumbs: [
      { name: "Home", item: "/" },
      { name: "Contact", item: "/contact" },
    ],
    extendedPaths: ["/stacey-soans-contact-inquiries", "/stacey-soans-contact"],
  },
  legal: {
    key: "legal",
    path: "/legal",
    title: "Stacey Soans of Toronto, Canada | Legal I Lawyers",
    description:
      "Legal, copyright and intellectual property information for the Stacey Soans Digital Encyclopedia & Media Archive.",
    h1: "Stacey Soans of Toronto, Canada — Legal & Copyright",
    ogType: "website",
    schemaType: "WebPage",
    image: "/images/Outdoor%20shot.jpeg",
    includeArticleSchema: false,
    breadcrumbs: [
      { name: "Home", item: "/" },
      { name: "Legal", item: "/legal" },
    ],
    extendedPaths: [
      "/stacey-soans-legal-representation-and-notice",
      "/stacey-soans-legal",
    ],
  },
};

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const cleaned = pathname.replace(/\/+$/, "");
  return cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
}

export function getPageSEOByPath(pathname: string): PageSEOConfig {
  const clean = normalizePath(pathname);
  for (const config of Object.values(CORE_PAGES_SEO)) {
    if (config.path === clean || config.extendedPaths.includes(clean)) {
      return config;
    }
  }
  return CORE_PAGES_SEO.home;
}

export function getAllRouteEntries(): Array<{ path: string; config: PageSEOConfig }> {
  const entries: Array<{ path: string; config: PageSEOConfig }> = [];
  for (const config of Object.values(CORE_PAGES_SEO)) {
    entries.push({ path: config.path, config });
    for (const ext of config.extendedPaths) {
      entries.push({ path: ext, config });
    }
  }
  return entries;
}

export function buildStructuredData(pathname: string, config: PageSEOConfig) {
  const cleanPath = normalizePath(pathname);
  const canonicalUrl =
    cleanPath === "/" ? `${SITE_CONFIG.siteUrl}/` : `${SITE_CONFIG.siteUrl}${cleanPath}`;
  const imageUrl = `${SITE_CONFIG.siteUrl}${config.image}`;

  const personEntity = {
    "@type": "Person",
    "@id": SITE_CONFIG.personId,
    name: SITE_CONFIG.personName,
    url: `${SITE_CONFIG.siteUrl}/`,
    image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.defaultImage}`,
    jobTitle: "Human Resources Business Partner",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Toronto",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.location.city,
      addressRegion: SITE_CONFIG.location.region,
      addressCountry: SITE_CONFIG.location.country,
    },
    knowsAbout: [
      "Human Resources",
      "Human Resources Business Partnering",
      "Professional Golf",
      "Women's Golf",
      "Golf Writing",
      "Authorship & Publishing",
      "Professional Modelling",
    ],
    sameAs: SITE_CONFIG.sameAs,
  };

  const websiteEntity = {
    "@type": "WebSite",
    "@id": SITE_CONFIG.websiteId,
    url: `${SITE_CONFIG.siteUrl}/`,
    name: SITE_CONFIG.siteName,
    description: SITE_CONFIG.tagline,
    inLanguage: "en-CA",
    publisher: { "@id": SITE_CONFIG.personId },
    creator: {
      "@type": "Organization",
      "@id": SITE_CONFIG.creatorOrgId,
      name: SITE_CONFIG.creatorOrgName,
      url: SITE_CONFIG.creatorOrgUrl,
    },
  };

  const graph: Array<Record<string, unknown>> = [websiteEntity, personEntity];

  if (cleanPath !== "/") {
    graph.push({
      "@type": config.schemaType,
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: config.title,
      description: config.description,
      inLanguage: "en-CA",
      isPartOf: { "@id": SITE_CONFIG.websiteId },
      about: { "@id": SITE_CONFIG.personId },
      mainEntity: { "@id": SITE_CONFIG.personId },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: imageUrl,
      },
    });

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: config.breadcrumbs.map((bc, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: bc.name,
        item:
          idx === config.breadcrumbs.length - 1
            ? canonicalUrl
            : bc.item === "/"
              ? `${SITE_CONFIG.siteUrl}/`
              : `${SITE_CONFIG.siteUrl}${bc.item}`,
      })),
    });
  }

  if (config.includeArticleSchema) {
    graph.push({
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      headline: config.articleHeadline || config.h1,
      name: config.title,
      description: config.description,
      articleSection: config.articleSection,
      inLanguage: "en-CA",
      image: imageUrl,
      author: { "@id": SITE_CONFIG.personId },
      publisher: { "@id": SITE_CONFIG.personId },
      about: { "@id": SITE_CONFIG.personId },
      mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
    });
  }

  if (config.includeBookSchema) {
    graph.push({
      "@type": "Book",
      "@id": `${SITE_CONFIG.siteUrl}/author-publishing#fairways-and-femininity`,
      name: "Fairways & Femininity: The Modern Woman's Guide to Golf",
      alternateName: "Fairways & Femininity",
      author: { "@id": SITE_CONFIG.personId },
      datePublished: "2025-05-01",
      inLanguage: "en",
      isbn: ["9781069602435", "9781069602428", "9781069602411"],
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
