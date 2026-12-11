import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.resolve(rootDir, "dist");
const ssrDir = path.resolve(rootDir, "dist-ssr");

const escapeHtml = (str = "") =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

async function prerender() {
  console.log("Starting static prerendering for Stacey Soans routes...");

  const templatePath = path.resolve(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error("dist/index.html not found. Run vite build first.");
  }
  const rawTemplate = fs.readFileSync(templatePath, "utf-8");

  const {
    render,
    SITE_CONFIG,
    buildStructuredData,
    getAllRouteEntries,
    normalizePath,
  } = await import(path.resolve(ssrDir, "entry-server.js"));

  const entries = getAllRouteEntries();
  let renderedCount = 0;

  for (const { path: routePath, config } of entries) {
    const cleanPath = normalizePath(routePath);
    const appHtml = render(cleanPath);

    const canonicalUrl =
      cleanPath === "/"
        ? `${SITE_CONFIG.siteUrl}/`
        : `${SITE_CONFIG.siteUrl}${cleanPath}`;
    const ogImageUrl = `${SITE_CONFIG.siteUrl}${config.image}`;
    const structuredData = buildStructuredData(cleanPath, config);

    let html = rawTemplate;

    // 1. Title
    html = html.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(config.title)}</title>`
    );

    // 2. Meta description
    html = html.replace(
      /<meta\s+name=["']description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(config.description)}" />`
    );

    // 3. Self-referencing canonical
    html = html.replace(
      /<link\s+rel=["']canonical["']\s+href=["'][\s\S]*?["']\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );

    // 4. Open Graph
    html = html.replace(
      /<meta\s+property=["']og:title["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(config.title)}" />`
    );
    html = html.replace(
      /<meta\s+property=["']og:description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(config.description)}" />`
    );
    html = html.replace(
      /<meta\s+property=["']og:url["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );
    html = html.replace(
      /<meta\s+property=["']og:type["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:type" content="${config.ogType}" />`
    );
    html = html.replace(
      /<meta\s+property=["']og:image["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:image" content="${ogImageUrl}" />`
    );

    // 5. Twitter / X Card
    html = html.replace(
      /<meta\s+name=["']twitter:title["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtml(config.title)}" />`
    );
    html = html.replace(
      /<meta\s+name=["']twitter:description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtml(config.description)}" />`
    );
    html = html.replace(
      /<meta\s+name=["']twitter:image["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="twitter:image" content="${ogImageUrl}" />`
    );

    // 6. JSON-LD Structured Data
    const jsonLdString = JSON.stringify(structuredData, null, 2);
    html = html.replace(
      /<script\s+id=["']structured-data-jsonld["']\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/i,
      `<script id="structured-data-jsonld" type="application/ld+json">\n${jsonLdString}\n    </script>`
    );

    // 7. Inject pre-rendered HTML
    html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    // Write output file:
    // Home -> dist/index.html
    // Subpaths -> dist/<slug>/index.html (works cleanly with Vercel trailingSlash: false)
    let targetFile;
    if (cleanPath === "/") {
      targetFile = path.resolve(distDir, "index.html");
    } else {
      const slug = cleanPath.replace(/^\/|\/$/g, "");
      const subDir = path.resolve(distDir, slug);
      if (!fs.existsSync(subDir)) {
        fs.mkdirSync(subDir, { recursive: true });
      }
      targetFile = path.resolve(subDir, "index.html");
    }

    fs.writeFileSync(targetFile, html, "utf-8");
    renderedCount += 1;
  }

  if (fs.existsSync(ssrDir)) {
    fs.rmSync(ssrDir, { recursive: true, force: true });
  }

  console.log(`Prerendered ${renderedCount} static HTML routes successfully.`);
}

prerender().catch((err) => {
  console.error("Prerendering failed:", err);
  process.exit(1);
});
