import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import { LANGS, LANG_INFO, PAGES, PAGE_PATH, DEFAULT_LANG, SITE_URL, langPrefix, pageUrl, type Lang, type Page } from "./src/i18n/config";
import en from "./src/i18n/locales/en";
import de from "./src/i18n/locales/de";
import fr from "./src/i18n/locales/fr";
import he from "./src/i18n/locales/he";

const DICTS = { en, de, fr, he };
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/**
 * After the build, writes a copy of index.html for every language and page with the right
 * <title>, description, language and hreflang links already in it. Crawlers and link previews
 * that do not run JavaScript then still see the correct language. Also writes sitemap.xml.
 */
function languageShells(): Plugin {
  return {
    name: "language-shells",
    apply: "build",
    closeBundle() {
      const dist = path.resolve(__dirname, "dist");
      const indexPath = path.join(dist, "index.html");
      if (!fs.existsSync(indexPath)) return;
      const base = fs.readFileSync(indexPath, "utf8");

      const shell = (lang: Lang, page: Page) => {
        const m = DICTS[lang].meta[page];
        const info = LANG_INFO[lang];
        const links = [
          `<link rel="canonical" href="${pageUrl(lang, page)}" />`,
          ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${pageUrl(l, page)}" data-i18n="1" />`),
          `<link rel="alternate" hreflang="x-default" href="${pageUrl(DEFAULT_LANG, page)}" data-i18n="1" />`,
          `<meta property="og:url" content="${pageUrl(lang, page)}" />`,
          `<meta property="og:locale" content="${info.locale}" />`,
        ].join("\n    ");
        return base
          .replace(/<html lang="[^"]*"[^>]*>/, `<html lang="${lang}" dir="${info.dir}">`)
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(m.description)}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(m.title)}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(m.description)}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(m.title)}$2`)
          .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(m.description)}$2`)
          .replace("</head>", `    ${links}\n  </head>`);
      };

      for (const lang of LANGS) {
        for (const page of PAGES) {
          const out =
            page === "home"
              ? lang === DEFAULT_LANG
                ? indexPath
                : path.join(dist, lang, "index.html")
              : path.join(dist, langPrefix(lang).slice(1), PAGE_PATH[page].slice(1), "index.html");
          fs.mkdirSync(path.dirname(out), { recursive: true });
          fs.writeFileSync(out, shell(lang, page));
        }
      }

      const urls = PAGES.flatMap((page) =>
        LANGS.map((lang) => {
          const alts = [
            ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${pageUrl(l, page)}" />`),
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(DEFAULT_LANG, page)}" />`,
          ].join("\n");
          return `  <url>\n    <loc>${pageUrl(lang, page)}</loc>\n${alts}\n  </url>`;
        })
      ).join("\n");
      fs.writeFileSync(
        path.join(dist, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
      );
      // Robots file points at the sitemap on the current site address.
      const robots = path.join(dist, "robots.txt");
      if (fs.existsSync(robots)) {
        fs.writeFileSync(robots, fs.readFileSync(robots, "utf8").replace(/Sitemap:.*/, `Sitemap: ${SITE_URL}/sitemap.xml`));
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), languageShells(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
