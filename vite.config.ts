import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import { LANGS, LANG_INFO, PAGES, PUBLIC_PAGES, BLOG_ENABLED, PAGE_PATH, DEFAULT_LANG, SITE_URL, langPrefix, pageUrl, type Lang, type Page } from "./src/i18n/config";
import en from "./src/i18n/locales/en";
import de from "./src/i18n/locales/de";
import fr from "./src/i18n/locales/fr";
import he from "./src/i18n/locales/he";

const DICTS = { en, de, fr, he };
import { insightPosts } from "./src/data/insights";

const WORK_TITLES = [
  "Caterino app ad (English and German)", "Comparaya.Net promo", "Connect launch video", "Fondays app promo",
  "Muhiku SaaS video", "Bankii app promo", "SunBru logo intro", "WhatsGaming promo", "Monac 3D perfume animation",
  "Audit Your Ambition, Episode 1 (long-form)",
];
const CLIENTS = ["Caterino", "SunBru", "Comparaya", "Monac", "Connect", "WhatsGaming", "Fondays", "Muhiku", "Knowledge Space Academy", "RIMSA"];
const EMAIL = "olasubomiafolayan@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/olasubomi-afolayan001/";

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

      // Same words the page shows, as plain HTML, so crawlers that don't run JavaScript can read it.
      // React replaces this the moment the app starts.
      const readable = (lang: Lang, page: Page) => {
        const d = DICTS[lang] as any;
        const u = (p: Page) => pageUrl(lang, p);
        const nav = `<nav><a href="${u("home")}">${esc(d.nav.home)}</a> <a href="${u("about")}">${esc(d.footer.about)}</a>${BLOG_ENABLED ? ` <a href="${u("blog")}">${esc(d.nav.blog)}</a>` : ""} <a href="${u("quote")}">${esc(d.nav.workWithUs)}</a></nav>`;
        const contact = `<footer><p>${esc(d.footer.tagline)}</p><p><a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="${LINKEDIN}">LinkedIn</a></p><p>${esc(d.cta.copyright)}</p></footer>`;
        let main = "";
        if (page === "home") {
          main =
            `<h1>${esc(d.hero.title)}</h1><p>${esc(d.hero.sub)}</p>` +
            `<p>${esc(d.idea.lineOne + d.idea.lineTwo)}</p><p>${esc(d.idea.body)}</p>` +
            `<ul>${d.idea.points.map((p: any) => `<li><strong>${esc(p.title)}</strong> ${esc(p.text)}</li>`).join("")}</ul>` +
            `<h2>${esc(d.services.title)}</h2><p>${esc(d.services.sub)}</p>` +
            `<ul>${d.services.items.map((it: any) => `<li><h3>${esc(it.name)}</h3><p>${esc(it.statement)}</p></li>`).join("")}</ul>` +
            `<h2>${esc(d.work.title)}</h2><ul lang="en">${WORK_TITLES.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` +
            `<h2>${esc(d.clients.title)}</h2><p lang="en">${CLIENTS.join(", ")}</p>` +
            `<h2>${esc(d.cta.title)}</h2><p>${esc(d.cta.sub)}</p><p><a href="${u("quote")}">${esc(d.cta.button)}</a></p>`;
        } else if (page === "about") {
          main = `<h1>Afolayan O. Jason</h1><p>${esc(d.about.role)}</p><p>${esc(d.about.text)}</p><p><a href="${u("quote")}">${esc(d.about.cta)}</a></p>`;
        } else if (page === "quote") {
          main = `<h1>${esc(d.meta.quote.title)}</h1><p>${esc(d.meta.quote.description)}</p><p><a href="mailto:${EMAIL}">${EMAIL}</a></p>`;
        } else {
          main = `<h1>${esc(d.blog.title)}</h1><ul lang="en">${insightPosts.map((p) => `<li><a href="${SITE_URL}/blog/${p.slug}">${esc(p.title)}</a> ${esc(p.excerpt)}</li>`).join("")}</ul>`;
        }
        return `<header><a href="${u("home")}">Afolayan O. Jason</a> ${esc(d.about.role)}</header>${nav}<main>${main}</main>${contact}`;
      };

      // schema.org facts about the business. Only things stated on the site itself.
      const jsonld = (lang: Lang, page: Page) => {
        const d = DICTS[lang] as any;
        const graph = [
          {
            "@type": "Person",
            "@id": `${SITE_URL}/#person`,
            name: "Afolayan O. Jason",
            alternateName: "Afolayan Olasubomi",
            jobTitle: "Motion Designer",
            email: `mailto:${EMAIL}`,
            url: SITE_URL,
            sameAs: [LINKEDIN],
            address: { "@type": "PostalAddress", addressCountry: "NG" },
          },
          {
            "@type": "ProfessionalService",
            "@id": `${SITE_URL}/#service`,
            name: "Afolayan O. Jason, Motion Design & Video",
            description: DICTS.en.meta.home.description,
            url: SITE_URL,
            email: EMAIL,
            image: `${SITE_URL}/og-image.png`,
            founder: { "@id": `${SITE_URL}/#person` },
            address: { "@type": "PostalAddress", addressCountry: "NG" },
            areaServed: "Worldwide",
            availableLanguage: ["en"],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Services",
              itemListElement: DICTS.en.services.items.map((it: any) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: it.name, description: it.statement } })),
            },
          },
          {
            "@type": "WebPage",
            url: pageUrl(lang, page),
            name: d.meta[page].title,
            description: d.meta[page].description,
            inLanguage: lang,
            isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "Afolayan O. Jason", inLanguage: [...LANGS] },
            about: { "@id": `${SITE_URL}/#service` },
          },
        ];
        return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`;
      };

      const shell = (lang: Lang, page: Page) => {
        const m = DICTS[lang].meta[page];
        const info = LANG_INFO[lang];
        const links = [
          `<link rel="canonical" href="${pageUrl(lang, page)}" />`,
          ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${pageUrl(l, page)}" data-i18n="1" />`),
          `<link rel="alternate" hreflang="x-default" href="${pageUrl(DEFAULT_LANG, page)}" data-i18n="1" />`,
          `<meta property="og:url" content="${pageUrl(lang, page)}" />`,
          `<meta property="og:locale" content="${info.locale}" />`,
          jsonld(lang, page),
        ].join("\n    ");
        return base
          .replace(/<html lang="[^"]*"[^>]*>/, `<html lang="${lang}" dir="${info.dir}">`)
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(m.description)}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(m.title)}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(m.description)}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(m.title)}$2`)
          .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(m.description)}$2`)
          .replace(/content="https:\/\/lovable\.dev\/opengraph-image-[^"]*"/g, `content="${SITE_URL}/og-image.png"`)
          .replace("</head>", `    ${links}\n  </head>`)
          .replace('<div id="root"></div>', `<div id="root"><div class="prerender">${readable(lang, page)}</div></div>`);
      };

      for (const lang of LANGS) {
        for (const page of PUBLIC_PAGES) {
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

      const urls = PUBLIC_PAGES.flatMap((page) =>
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
      const en = DICTS.en as any;
      fs.writeFileSync(
        path.join(dist, "llms.txt"),
        [
          "# Afolayan O. Jason, Motion Designer",
          "",
          `> ${en.meta.home.description}`,
          "",
          "Freelance motion designer and video creator based in Nigeria, working with brands worldwide. Core work is video: launch and promo videos, short-form ads, and long-form stories. Also writes blog posts, social media posts and marketing copy to go with the videos.",
          "",
          "## Services",
          ...en.services.items.map((it: any) => `- ${it.name}: ${it.statement}`),
          "",
          "## Projects",
          ...WORK_TITLES.map((t) => `- ${t}`),
          "",
          "## Pages",
          `- [Home](${pageUrl("en", "home")}): work, services and testimonials`,
          `- [About](${pageUrl("en", "about")})`,
          `- [Get a quote](${pageUrl("en", "quote")}): four-step project form, reply within 24 hours`,
          ...(BLOG_ENABLED ? [`- [Blog](${pageUrl("en", "blog")})`] : []),
          `- [Terms of Service](${SITE_URL}/terms) and [Privacy Policy](${SITE_URL}/privacy)`,
          "",
          "The site is also available in German (/de), French (/fr) and Hebrew (/he).",
          "",
          "## Contact",
          `- Email: ${EMAIL}`,
          `- LinkedIn: ${LINKEDIN}`,
          "",
        ].join("\n")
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
