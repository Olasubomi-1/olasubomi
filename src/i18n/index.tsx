import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { insightPosts } from "@/data/insights";
import {
  DEFAULT_LANG,
  LANGS,
  LANG_INFO,
  PAGES,
  SITE_URL,
  localePath,
  pageUrl,
  type Lang,
  type Page,
} from "./config";
import type { Dict } from "./types";
import en from "./locales/en";
import de from "./locales/de";
import fr from "./locales/fr";
import he from "./locales/he";

export const DICTS: Record<Lang, Dict> = { en, de, fr, he };

type Ctx = { lang: Lang; dict: Dict; dir: "ltr" | "rtl" };
const LangContext = createContext<Ctx>({ lang: DEFAULT_LANG, dict: en, dir: "ltr" });

export const useLang = () => useContext(LangContext);
export const useDict = () => useContext(LangContext).dict;

/** Turns an app path ("/quote") into one for the current language ("/de/quote"). */
export function useLocalePath() {
  const { lang } = useLang();
  return (path: string) => localePath(lang, path);
}

/** Strips a language prefix off a pathname: "/de/quote" -> "/quote". */
export function stripLang(pathname: string): string {
  const m = pathname.match(/^\/(en|de|fr|he)(\/.*)?$/);
  if (!m) return pathname || "/";
  return m[2] && m[2] !== "/" ? m[2] : "/";
}

/** Same page, another language. */
export function useSwitchPath() {
  const { pathname, search, hash } = useLocation();
  return (to: Lang) => `${localePath(to, stripLang(pathname))}${search}${hash}`;
}

function setTag(selector: string, create: () => HTMLElement, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

function pageFor(rest: string): { page: Page | "post"; slug?: string } {
  if (rest === "/" || rest === "") return { page: "home" };
  if (rest.startsWith("/blog/")) return { page: "post", slug: rest.slice(6) };
  const found = PAGES.find((p) => p !== "home" && rest === `/${p}`);
  return { page: found ?? "home" };
}

/** Keeps <html lang dir>, the title, description and language links in step with the page. */
function useHead(lang: Lang, dict: Dict) {
  const { pathname } = useLocation();
  useEffect(() => {
    const rest = stripLang(pathname).replace(/\/$/, "") || "/";
    const { page, slug } = pageFor(rest);
    const info = LANG_INFO[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = info.dir;

    let title: string;
    let description: string;
    let canonical: string;
    let alternates: { lang: Lang | "x-default"; href: string }[] = [];

    if (page === "post") {
      // Blog posts are English only, so every language points to the English address.
      const post = insightPosts.find((p) => p.slug === slug);
      title = `${post?.seoTitle ?? post?.title ?? dict.meta.blog.title} | Afolayan O. Jason`;
      description = post?.metaDescription ?? post?.excerpt ?? dict.meta.blog.description;
      canonical = `${SITE_URL}/blog/${slug}`;
    } else {
      title = dict.meta[page].title;
      description = dict.meta[page].description;
      canonical = pageUrl(lang, page);
      alternates = [
        ...LANGS.map((l) => ({ lang: l, href: pageUrl(l, page) })),
        { lang: "x-default" as const, href: pageUrl(DEFAULT_LANG, page) },
      ];
    }

    document.title = title;
    setTag('meta[name="description"]', () => Object.assign(document.createElement("meta"), { name: "description" }), { content: description });
    const og = (p: string, v: string) =>
      setTag(`meta[property="${p}"]`, () => { const m = document.createElement("meta"); m.setAttribute("property", p); return m; }, { content: v });
    og("og:title", title);
    og("og:description", description);
    og("og:url", canonical);
    og("og:locale", info.locale);
    const post = page === "post" ? insightPosts.find((p) => p.slug === slug) : undefined;
    og("og:type", post ? "article" : "website");
    og("og:image", `${SITE_URL}${post?.cover ?? "/og-image.png"}`);
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), { href: canonical });

    document.head.querySelectorAll('link[rel="alternate"][data-i18n]').forEach((n) => n.remove());
    alternates.forEach((a) => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.setAttribute("hreflang", a.lang);
      link.href = a.href;
      link.setAttribute("data-i18n", "1");
      document.head.appendChild(link);
    });
  }, [lang, dict, pathname]);
}

/** Wraps every page of one language. */
export function LangLayout({ lang, children }: { lang: Lang; children?: ReactNode }) {
  const dict = DICTS[lang];
  const value = useMemo(() => ({ lang, dict, dir: LANG_INFO[lang].dir }), [lang, dict]);
  useHead(lang, dict);
  return <LangContext.Provider value={value}>{children ?? <Outlet />}</LangContext.Provider>;
}
