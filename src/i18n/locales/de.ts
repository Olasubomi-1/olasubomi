import { at } from "../config";
import type { Dict } from "../types";

const ONE = "Aufmerksamkeit ist die neue Währung.";
const TWO = " Wir machen Videos, die sie verdienen.";

const de: Dict = {
  meta: {
    home: {
      title: "Afolayan O. Jason | Video, Motion Design & Content für Marken",
      description:
        "Launch-Videos, KI-gestützte UGC-Ads, Motion Design und Markengeschichten für Unternehmen weltweit sowie Blogartikel, Social Content und Marketingtexte.",
    },
    about: {
      title: "Über uns | Afolayan O. Jason",
      description:
        "Jason leitet ein Videostudio für Launch-Videos, Kurzvideos und Markengeschichten und schreibt die passenden Blog-, Social-Media- und Marketingtexte dazu.",
    },
    quote: {
      title: "Angebot anfragen | Afolayan O. Jason",
      description: "Beschreiben Sie Ihr Projekt in vier kurzen Schritten und erhalten Sie innerhalb von 24 Stunden ein individuelles Angebot.",
    },
    blog: {
      title: "Blog | Afolayan O. Jason",
      description: "Video, Motion und Content: wie wir denken, was wir machen und was wir lernen.",
    },
  },
  nav: { home: "Startseite", projects: "Projekte", blog: "Blog", contact: "Kontakt", workWithUs: "Projekt anfragen", language: "Sprache", menu: "Menü" },
  hero: {
    title: "Vom Skript bis zum Launch: Wir machen Content, der gesehen wird.",
    sub: "Video, Motion und Social-Media-Content für Marken.",
    primary: "Projekt anfragen",
    secondary: "Arbeiten ansehen",
  },
  idea: {
    label: "Die Idee",
    lineOne: ONE,
    lineTwo: TWO,
    flicker: [at(ONE, "ist", 1), at(ONE, "neue", 1), at(ONE, "neue", 3), at(ONE, "Währung", 5)],
    body:
      "Jede Marke kämpft um dieselben wenigen Sekunden. Wir machen Videos, die sie gewinnen: eine klare Idee im ersten Moment, Motion, bei der jede Bewegung einen Grund hat, und Sound, der die Zuschauer bis zum Call-to-Action hält. Vom ersten Skript bis zum finalen Schnitt zielt jede Entscheidung darauf, Aufmerksamkeit zu halten und Menschen zum Handeln zu bewegen.",
    points: [
      { title: "Erst die Geschichte", text: "Wir beginnen mit dem Skript, nicht mit den Effekten. Ist die Idee klar, hat die Bewegung etwas zu sagen." },
      { title: "Gemacht für den Feed", text: "Geschnitten für TikTok, Reels, Shorts und Anzeigen und so gebaut, dass es auf dem Handy auch ohne Ton funktioniert." },
      {
        title: "Von Anfang bis Ende",
        text: "Skript, Motion, Schnitt und Lieferung aus einer Hand, dazu die passenden Blogbeiträge und Posts, damit nichts zwischen den Schritten verloren geht.",
      },
    ],
  },
  work: {
    title: "Ausgewählte Arbeiten",
    sub: "Jede Kategorie. Jedes Format. Jedes Ergebnis.",
    all: "Alle",
    tabs: ["Motion Visuals", "Langformat-Videos", "Kurzformat-Content", "3D-Produktrenderings"],
    tabsLabel: "Portfolio-Kategorien",
    watch: "Ansehen",
    more: "Weitere Arbeiten",
  },
  process: {
    title: "Ablauf",
    sub: "Wie ein Projekt von der Idee zum Launch kommt.",
    steps: [
      { title: "Briefing", text: "Sie teilen Skript oder Idee, Logo, Markenfarben und Schriften, Format (9:16 oder 16:9), Länge und Call-to-Action." },
      { title: "Storyboard und Freigabe", text: "Sie bekommen zuerst einen kurzen Plan oder ein Storyboard. Gebaut wird erst nach Ihrer Freigabe." },
      { title: "Umsetzung und Lieferung", text: "Saubere, durchdachte Animation, exportiert im richtigen Format für jede Plattform, auf der Sie posten." },
    ],
    primary: "Zusammenarbeiten",
    secondary: "Projekte ansehen",
  },
  services: {
    title: "Was wir machen",
    sub: "Video ist das, was wir am besten können, und die Worte drumherum schreiben wir auch. Wählen Sie, was zu Ihrem Projekt passt, und erhalten Sie innerhalb von 24 Stunden ein individuelles Angebot.",
    tagMost: "Am häufigsten gefragt",
    tagAlso: "Zusätzlich im Angebot",
    cta: "Angebot anfragen",
    items: [
      {
        id: "ai-ugc",
        name: "KI-gestützte UGC-Ads",
        statement: "Wir machen aus Ihrer Produktdemo einen kurzen Werbeclip im Creator-Stil für TikTok, Reels oder Shorts. Wir schreiben den Einstieg, zeigen Ihr Produkt mit einem KI-Avatar im Einsatz und schneiden das Hochformatvideo mit Untertiteln, Ton und Animationen.",
        cta: "UGC-Angebot anfragen",
      },
      {
        name: "Launch- & Promo-Videos",
        statement: "Wir machen die Videos, mit denen Produkte und Apps starten: klare Geschichten, saubere Motion und Sound, der Aufmerksamkeit hält.",
      },
      {
        name: "Kurzvideos & Werbung",
        statement: "Hochformat-Videos für den Feed auf TikTok, Reels und Shorts, die zum Stehenbleiben bringen, ohne wie Werbung zu wirken.",
      },
      {
        name: "Geschichten & Langformat",
        statement: "Gründergeschichten, Vlogs, Tutorials und Podcasts, geschnitten zu etwas, bei dem Menschen wirklich dranbleiben.",
      },
      {
        name: "Texte & Marketing-Content",
        statement: "Blogbeiträge, Social-Media-Posts, Skripte und Marketingtexte in der Stimme Ihrer Marke, damit Ihre Worte so hart arbeiten wie Ihr Video.",
      },
    ],
  },
  proof: {
    title: "Marken aus vielen Branchen vertrauen uns",
    caption: "Kundenbewertungen im englischen Original.",
    platforms: { crypto: "Krypto-Marke", agency: "Agentur", fiverr: "Fiverr", amazon: "Amazon-Händler" },
  },
  blog: {
    title: "Blog",
    readMore: "Weiterlesen",
    viewAll: "Alle Beiträge ansehen",
    pageSub: "Video, Motion und Content: wie wir denken, was wir machen und was wir lernen.",
    back: "Zurück zum Blog",
    englishNote: "Dieser Beitrag ist auf Englisch.",
  },
  cta: {
    title: "Bereit, etwas Großartiges zu machen?",
    sub: "Lassen Sie uns etwas schaffen, das Ihr Publikum nicht vergisst.",
    button: "Projekt anfragen",
    copyright: "© 2026 Afolayan O. Jason. Einige der gezeigten Arbeiten gehören unseren Kunden und deren Partnern.",
  },  footer: {
    tagline: "Video-, Motion- und Social-Content für Marken, vom Skript bis zum Launch.",
    explore: "Entdecken",
    services: "Leistungen",
    contact: "Kontakt",
    home: "Startseite",
    work: "Ausgewählte Arbeiten",
    about: "Über uns",
    blog: "Blog",
    startProject: "Projekt anfragen",
    email: "E-Mail",
    terms: "Nutzungsbedingungen",
    privacy: "Datenschutz",
  },
  clients: { title: "Marken, für die wir Content erstellt haben" },
  legal: { englishNote: "Dieser Rechtstext ist nur auf Englisch verfügbar. Die englische Fassung ist maßgeblich." },

  quote: {
    steps: [
      {
        key: "service",
        title: "Was brauchen Sie?",
        options: [
          { value: "Launch & Promo Video", label: "Launch- & Promo-Video" },
          { value: "AI UGC Ads", slug: "ai-ugc", label: "KI-gestützte UGC-Ads" },
          { value: "Short-Form & Ads", label: "Kurzvideos & Werbung" },
          { value: "Stories & Long-Form", label: "Geschichten & Langformat" },
          { value: "Writing & Marketing Content", label: "Texte & Marketing-Content" },
          { value: "Something Else", label: "Etwas anderes" },
        ],
      },
      {
        key: "scope",
        title: "Wie groß ist der Umfang?",
        options: [
          { value: "Just one video", label: "Nur ein Video" },
          { value: "A few videos", label: "Einige Videos" },
          { value: "Ongoing monthly content", label: "Laufender monatlicher Content" },
        ],
      },
      {
        key: "timeline",
        title: "Wann brauchen Sie es?",
        options: [
          { value: "ASAP, it's urgent", label: "So schnell wie möglich, es ist dringend" },
          { value: "2–4 weeks", label: "In 2 bis 4 Wochen" },
          { value: "I'm flexible", label: "Ich bin flexibel" },
        ],
      },
      {
        key: "budget",
        title: "Wie hoch ist Ihr Budget?",
        subtitle: "Hilft uns, das passende Paket zu schnüren. Unverbindlich.",
        options: [
          { value: "Under $100", label: "Unter 100 $" },
          { value: "$100–400", label: "100 bis 400 $" },
          { value: "$400+", label: "Über 400 $" },
          { value: "Not sure yet, let's discuss", label: "Noch unsicher, lassen Sie uns darüber sprechen" },
        ],
      },
    ],
    final: { title: "Wohin sollen wir Ihr Angebot schicken?", sub: "Wir melden uns innerhalb von 24 Stunden." },
    name: "Name",
    email: "E-Mail",
    notes: "Gibt es noch etwas, das wir wissen sollten?",
    optional: "(optional)",
    namePh: "Ihr Name",
    notesPh: "Projektdetails, Referenzen, Fristen ...",
    send: "Anfrage senden",
    sending: "Wird gesendet ...",
    fallback: "Falls das Formular nicht funktioniert, schreiben Sie an",
    stepOf: "Schritt {n} von {total}",
    back: "Zurück",
    thanksTitle: "Danke. Ihre Anfrage wurde gesendet.",
    thanksSub: "Wir sehen uns Ihre Antworten an und melden uns innerhalb von 24 Stunden.",
    errFill: "Bitte geben Sie Ihren Namen und Ihre E-Mail-Adresse ein.",
    errEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    errSend: "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an olasubomiafolayan@gmail.com.",
  },
  about: {
    role: "Motion Designer",
    text:
      "Wir werden von Jason geleitet, einem Motion Designer, dessen Kernarbeit Video ist: Launch-Videos, Kurzformat-Content und längere Geschichten. Dazu schreiben wir Blogbeiträge, Social-Media-Posts und Marketingtexte. Wir arbeiten mit Gründern, E-Commerce-Marken und Kreativteams, die Visuals wollen, die nicht nur gut aussehen. Sie verkaufen.",
    skillsTitle: "Tools & Fähigkeiten",
    stats: [{ label: "Jahre Erfahrung" }, { label: "Projekte geliefert" }, { label: "Sterne-Bewertung" }, { label: "Kunden weltweit" }],
    cta: "Lassen Sie uns zusammenarbeiten",
  },
  notFound: { title: "Hoppla! Seite nicht gefunden", home: "Zur Startseite" },
};

export default de;
