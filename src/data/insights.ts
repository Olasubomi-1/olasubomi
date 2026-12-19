// Blog posts. Plain data only (no asset imports): vite.config.ts also reads this file to
// write a crawlable HTML page, sitemap entry and structured data for every post.
// Images live in /public so their addresses are stable. Videos are linked by id in
// src/components/blog/videos.ts; a video block without a file shows "Video coming soon".

export type PostBlock =
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "img"; src: string; alt: string; caption?: string }
  | { type: "video"; id: string; title: string; poster?: string; caption?: string }
  | { type: "facts"; items: { label: string; value: string }[] }
  | { type: "faq"; items: { q: string; a: string }[] }
  | { type: "cta"; title: string; text: string; button: string; to: string };

export type InsightPost = {
  slug: string;
  title: string;
  /** Shown in the browser tab and search results; " | Afolayan O. Jason" is added after it. */
  seoTitle?: string;
  /** Search result description, about 150 to 160 characters. */
  metaDescription?: string;
  excerpt: string;
  readTime: string;
  category: string;
  /** Human date shown on the page. */
  date: string;
  /** ISO dates for search engines. */
  published?: string;
  modified?: string;
  /** Cover image in /public, also used for link previews. */
  cover?: string;
  coverAlt?: string;
  keywords?: string[];
  body: string[];
  blocks?: PostBlock[];
};

const T = "/blog/tados";

export const insightPosts: InsightPost[] = [
  {
    slug: "tados-smart-lock-product-videos-case-study",
    title: "Tados Case Study: Product Videos for a Smart Lock and Home Security Brand",
    seoTitle: "Tados Case Study: Smart Lock Product Videos",
    metaDescription:
      "How we made a five-video series for Tados, a smart lock and home security brand: the brief, script, storyboard, motion design and what we learned.",
    excerpt:
      "Five product videos for a smart security brand, from the brief and script to storyboard, motion design and delivery.",
    readTime: "6 min read",
    category: "Case Study",
    date: "December 2026",
    published: "2026-12-19",
    modified: "2026-12-19",
    cover: `${T}/cover.jpg`,
    coverAlt: "The Tados smart lock range: door locks, jam lock and smart padlocks on a white background",
    keywords: [
      "smart lock product video",
      "home security product video",
      "smart home video marketing",
      "product video case study",
      "motion graphics product video",
      "product launch video",
    ],
    body: [],
    blocks: [
      {
        type: "p",
        text: "Tados Smart Technology sells smart locks and smart home security products. They asked us for a series of five videos to introduce their range online and send people to their website. This case study walks through how we planned and made the series, from the first brief to the final files, and what we learned along the way.",
      },
      {
        type: "facts",
        items: [
          { label: "Client", value: "Tados Smart Technology" },
          { label: "Industry", value: "Smart locks and home security" },
          { label: "Deliverables", value: "A series of five product videos" },
          { label: "Format", value: "16:9 landscape for Instagram, TikTok and Facebook" },
          { label: "Our role", value: "Script, storyboard, motion design and edit" },
        ],
      },

      { type: "h2", text: "The brief" },
      {
        type: "p",
        text: "Tados wanted videos that present their whole product range, not one lock at a time. The plan was five videos, starting with one hero video that covers every product. All five would be landscape for Instagram, TikTok and Facebook, with an English female voiceover and a clear call to action that sends viewers to the Tados website.",
      },
      {
        type: "p",
        text: "Tados sells beyond one country, so the videos had to speak to anyone, anywhere. We kept the words simple, left out local references and let the products do the talking.",
      },
      {
        type: "p",
        text: "We also set one bigger goal for the series. We want people to think of Tados when they think of home security, not only smart locks. Every video had to support that idea.",
      },

      { type: "h2", text: "Our creative process" },
      { type: "h3", text: "1. Discovery: understanding the range" },
      {
        type: "p",
        text: "Before writing a word, we went through the full range with the client. Tados sells house door locks, jam locks and smart padlocks in two grades: a standard grade that opens with fingerprint, code, key card or phone, and an advanced grade that adds face and palm recognition. Next to the locks, they sell smart home accessories. Seeing how the products fit together shaped the whole series. The hero video had to explain the range in seconds, and the details could follow in the other videos.",
      },
      { type: "h3", text: "2. Script: one problem, one promise" },
      {
        type: "p",
        text: "Many smart lock ads open with a list of features. We opened with a problem everyone has had instead: losing your keys. The hero video starts with \"Keys get lost. Your fingerprint never does.\" Two short lines name the problem and the answer before a single product appears.",
      },
      {
        type: "img",
        src: `${T}/hook.webp`,
        alt: "Opening frame of the Tados video: Keys get lost. Your fingerprint never does.",
        caption: "The hook: the problem first, the product second.",
      },
      {
        type: "p",
        text: "From there the script follows a simple path: meet the range, see the ways to open it, step up to the advanced grade, find the lock that fits your door, then a clear call to action. Each line does one job.",
      },
      { type: "h3", text: "3. Storyboard before animation" },
      {
        type: "p",
        text: "We storyboard every video before animating anything. Each frame gets one job: hook, show, explain or act. If a frame has no job, we cut it. The storyboard is also where the client approves the look, so changes happen while they are still quick to make.",
      },
      { type: "h3", text: "4. Design and motion" },
      {
        type: "p",
        text: "The Tados brand is green and white, so we built the look around clean white space and soft green light. Each product sits on a plain background with a light shadow, which keeps every lock sharp and premium. Text is short and large enough to read on a phone, and the key word in each line is in Tados green.",
      },
      {
        type: "img",
        src: `${T}/endcard.webp`,
        alt: "Tados end card with the logo and a green Shop now at tadossmarttech.com button",
        caption: "The end card: Tados green, the logo and one clear call to action.",
      },
      {
        type: "p",
        text: "The motion stays calm and deliberate. Products slide in with soft easing, feature tags appear one at a time as each feature is named, and transitions carry the eye from one scene to the next instead of cutting hard.",
      },
      {
        type: "img",
        src: `${T}/standard.webp`,
        alt: "Standard grade Tados smart door lock with fingerprint, code, key card and phone unlock tags",
        caption: "Standard grade: four ways to open, each tag timed to the voiceover.",
      },
      {
        type: "img",
        src: `${T}/advanced.webp`,
        alt: "Advanced grade Tados smart lock with face scan and palm unlock",
        caption: "Advanced grade: a face-scan frame draws around the lock as the feature is named.",
      },
      { type: "h3", text: "5. Feedback and revisions" },
      {
        type: "p",
        text: "The client's feedback was specific and quick to act on. In one early cut, a product box in the line-up was empty and the Smart JAM Lock was only shown from the back. We added the missing smart socket and paired the front and back views of the JAM lock, so viewers can see the keypad, camera and fingerprint sensor as well as the back. Small fixes like this make a product video more honest and more useful to someone deciding what to buy.",
      },

      { type: "h2", text: "Inside the series" },
      { type: "h3", text: "Video 1: Meet the Tados smart lock range" },
      {
        type: "video",
        id: "tados-hero",
        title: "Tados smart lock range, hero video",
        poster: `${T}/range.webp`,
        caption: "The hero video, about 35 seconds, 16:9.",
      },
      {
        type: "p",
        text: "The hero video introduces the whole range in about 35 seconds. Here is how it moves, scene by scene:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Hook: \"Keys get lost. Your fingerprint never does.\"",
          "The range: \"Meet the Tados smart lock range. A smart lock for every door.\"",
          "Standard grade: \"Open it your way\" with fingerprint, code, key card or phone, even when you're not home.",
          "Advanced grade: \"Step up to face scan\" with face and palm unlock.",
          "Fit: house door locks, jam locks and smart padlocks. \"The same smart features, in the grade that fits your home.\"",
          "Close: \"No more hunting for keys. Just smarter security.\"",
          "Call to action: \"Shop now at tadossmarttech.com\"",
        ],
      },
      {
        type: "img",
        src: `${T}/grades.webp`,
        alt: "House door locks, jam locks and smart padlocks: the same smart features in the grade that fits your home",
        caption: "One idea per scene: the same features, in the lock that fits your door.",
      },
      {
        type: "img",
        src: `${T}/tagline.webp`,
        alt: "No more hunting for keys. Just smarter security.",
        caption: "The close brings the video back to the opening problem.",
      },
      { type: "h3", text: "Video 3: Smart home accessories" },
      {
        type: "video",
        id: "tados-accessories",
        title: "Tados smart home accessories",
      },
      {
        type: "p",
        text: "Tados also sells smart home accessories: a smart speaker, an alarm, a smart curtain kit, a smart socket and a smart switch. Tados doesn't make these products or put its name on them, so a branded story would have been the wrong fit. We went with a product showcase and shopping approach instead. Each item gets its own clean moment on screen with a short line on what it does, and the video ends by sending viewers to the Tados store.",
      },

      { type: "h2", text: "Results" },
      {
        type: "p",
        text: "Tados now has a consistent set of videos in one look that it can use on its social pages, its website and in ads. The clearest sign the work landed: Tados asked us to keep working with them. Next up is a brand brochure and more content for their social media pages.",
      },
      {
        type: "p",
        text: "We will add view and sales numbers here once the videos have been live long enough to measure them properly.",
      },

      { type: "h2", text: "What we learned" },
      {
        type: "list",
        items: [
          "Lead with the problem, not the product. People stop for a problem they recognise.",
          "Plan a series, not one-off videos. One hero video sets the look and the rest follow it.",
          "Show products honestly, front and back. Buyers want to see what they are getting.",
          "Know what the brand actually owns. For products a brand resells, a shopping approach works better than a branded story.",
        ],
      },

      {
        type: "faq",
        items: [
          {
            q: "How long should a smart lock product video be?",
            a: "For social media, 30 to 40 seconds is usually enough to hook the viewer, show the range and give a clear next step. The Tados hero video runs about 35 seconds.",
          },
          {
            q: "Does a product video need a voiceover?",
            a: "A voiceover helps explain features quickly. Still write the on-screen text so the video works with the sound off, because many people watch social videos muted.",
          },
          {
            q: "Should product videos be landscape or vertical?",
            a: "It depends on where they will run. Tados chose landscape first. If you plan vertical versions for Reels and TikTok too, plan them in the storyboard so the important parts stay in frame.",
          },
          {
            q: "How do you make a video for products a brand resells but doesn't make?",
            a: "Use a product showcase and shopping approach: show each product clearly, say what it does in one line, and send viewers to the store. Don't brand the products as your own.",
          },
        ],
      },

      {
        type: "cta",
        title: "Need product videos for your brand?",
        text: "We plan, script and animate product videos that show what you sell and send people to buy it.",
        button: "Get a quote",
        to: "/quote",
      },
    ],
  },
];

/** Plain text of a post, for word counts and crawlable HTML. */
export const postText = (p: InsightPost) =>
  p.blocks
    ? p.blocks
        .flatMap((b) =>
          b.type === "p" || b.type === "h2" || b.type === "h3"
            ? [b.text]
            : b.type === "list"
              ? b.items
              : b.type === "faq"
                ? b.items.flatMap((i) => [i.q, i.a])
                : b.type === "img"
                  ? [b.caption ?? ""]
                  : []
        )
        .join(" ")
    : p.body.join(" ");
