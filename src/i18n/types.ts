export type Option = { value: string; label: string; slug?: string };

export type QuoteStep = {
  key: "service" | "scope" | "timeline" | "budget";
  title: string;
  subtitle?: string;
  options: Option[];
};

export interface Dict {
  meta: Record<"home" | "about" | "quote" | "blog", { title: string; description: string }>;
  nav: { home: string; projects: string; blog: string; contact: string; workWithUs: string; language: string; menu: string };
  hero: { title: string; sub: string; primary: string; secondary: string };
  idea: {
    label: string;
    lineOne: string;
    lineTwo: string;
    /** Positions (in lineOne + lineTwo) of letters that flicker as currency symbols while typing. */
    flicker: number[];
    body: string;
    points: { title: string; text: string }[];
  };
  work: { title: string; sub: string; all: string; tabs: string[]; tabsLabel: string; watch: string; more: string };
  process: { title: string; sub: string; steps: { title: string; text: string }[]; primary: string; secondary: string };
  services: {
    title: string;
    sub: string;
    tagMost: string;
    tagAlso: string;
    cta: string;
    items: { name: string; statement: string; id?: string; cta?: string }[];
  };
  proof: { title: string; caption: string; platforms: { crypto: string; agency: string; fiverr: string; amazon: string } };
  blog: { title: string; readMore: string; viewAll: string; pageSub: string; back: string; englishNote: string };
  cta: { title: string; sub: string; button: string; copyright: string };
  footer: {
    tagline: string; explore: string; services: string; contact: string;
    home: string; work: string; about: string; blog: string;
    startProject: string; email: string; terms: string; privacy: string;
  };
  clients: { title: string };
  legal: { englishNote: string };
  quote: {
    steps: QuoteStep[];
    final: { title: string; sub: string };
    name: string;
    email: string;
    notes: string;
    optional: string;
    namePh: string;
    notesPh: string;
    send: string;
    sending: string;
    fallback: string;
    stepOf: string; // uses {n} and {total}
    back: string;
    thanksTitle: string;
    thanksSub: string;
    errFill: string;
    errEmail: string;
    errSend: string;
  };
  about: {
    role: string;
    text: string;
    skillsTitle: string;
    stats: { label: string }[];
    cta: string;
  };
  notFound: { title: string; home: string };
}
