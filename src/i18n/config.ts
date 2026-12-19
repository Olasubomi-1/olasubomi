// Pure data and helpers. No React and no "@/" imports, because vite.config.ts also reads this file.

// Change this one line when the .com is ready.
export const SITE_URL = "https://olasubomi.lovable.app";

export const LANGS = ["en", "de", "fr", "he"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "en";

export const LANG_INFO: Record<Lang, { native: string; short: string; dir: "ltr" | "rtl"; locale: string }> = {
  en: { native: "English", short: "EN", dir: "ltr", locale: "en_US" },
  de: { native: "Deutsch", short: "DE", dir: "ltr", locale: "de_DE" },
  fr: { native: "Français", short: "FR", dir: "ltr", locale: "fr_FR" },
  he: { native: "עברית", short: "עב", dir: "rtl", locale: "he_IL" },
};

export const PAGES = ["home", "about", "quote", "blog"] as const;
/** Blog stays hidden until real posts are written (current posts are placeholders). */
export const BLOG_ENABLED = false;
export const PUBLIC_PAGES = PAGES.filter((p) => BLOG_ENABLED || p !== "blog");
export type Page = (typeof PAGES)[number];
export const PAGE_PATH: Record<Page, string> = { home: "", about: "/about", quote: "/quote", blog: "/blog" };

export const isLang = (v: string | undefined): v is Lang => !!v && (LANGS as readonly string[]).includes(v);

export const langPrefix = (lang: Lang) => (lang === DEFAULT_LANG ? "" : `/${lang}`);

/** Path inside the app for a language: localePath("de", "/quote") -> "/de/quote". */
export const localePath = (lang: Lang, path: string) => {
  const clean = path === "/" ? "" : path;
  return `${langPrefix(lang)}${clean}` || "/";
};

/** Full public address of a page in a language. */
export const pageUrl = (lang: Lang, page: Page) => {
  if (page === "home") return lang === DEFAULT_LANG ? `${SITE_URL}/` : `${SITE_URL}/${lang}/`;
  return `${SITE_URL}${langPrefix(lang)}${PAGE_PATH[page]}`;
};

/** Index of a letter inside a line, used to pick which letters flicker while typing. */
export const at = (line: string, word: string, offset: number) => line.indexOf(word) + offset;
