// Blog posts. Plain data only (no asset imports): vite.config.ts also reads this file to
// write a crawlable HTML page, sitemap entry and structured data for every post.
// Images and videos live in /public so their addresses are stable and can be listed
// in structured data. A video block without `src` shows "Video coming soon".

export type PostBlock =
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "img"; src: string; alt: string; caption?: string }
  | {
      type: "video";
      id: string;
      title: string;
      /** File in /public. */
      src?: string;
      poster?: string;
      caption?: string;
      /** For search engines (VideoObject). */
      description?: string;
      /** ISO 8601 duration, e.g. PT40S. */
      duration?: string;
      /** Voiceover script, shown in a "Read the voiceover" panel. */
      transcript?: string;
    }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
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

import translations from "./insights.translations.json";

const T = "/blog/tados";
const V = "/blog/tados/videos";
const SHOP = "Shop now at tadossmarttech.com.";

export const insightPosts: InsightPost[] = [
  {
    slug: "tados-smart-lock-product-videos-case-study",
    title: "Tados Case Study: Five Smart Home Product Videos, From Brand Film to Checkout",
    seoTitle: "Tados Case Study: 5 Smart Home Product Videos",
    metaDescription:
      "How we planned and animated five smart home product videos for Tados: brand film, smart lock range, accessories, a day in a smart home and how to shop.",
    excerpt:
      "A five-video series for a smart lock and smart home brand, each video built for one job: from the brand film that sparks interest to the video that walks buyers through checkout.",
    readTime: "13 min read",
    category: "Case Study",
    date: "December 2026",
    published: "2026-12-19",
    modified: "2026-12-21",
    cover: `${T}/cover.jpg`,
    coverAlt: "The Tados smart lock range: door locks, jam lock and smart padlocks on a white background",
    keywords: [
      "smart home product video",
      "smart lock product video",
      "product video case study",
      "ecommerce product video",
      "motion graphics product video",
      "product explainer video",
      "video marketing funnel",
    ],
    body: [],
    blocks: [
      {
        type: "p",
        text: "Tados Smart Technology sells smart locks, smart switches and smart home accessories through its online store. They asked us for five videos. We could have made five product ads that all say the same thing. Instead, we planned one series where every video answers a different question a buyer has, from \"is smart living even for me?\" to \"is it safe to pay on this site?\". This case study breaks down how we planned, wrote, designed and animated each one, and why each decision was made.",
      },
      {
        type: "facts",
        items: [
          { label: "Client", value: "Tados Smart Technology" },
          { label: "Industry", value: "Smart locks and smart home products" },
          { label: "Deliverables", value: "Five product videos, about 3 minutes 12 seconds in total" },
          { label: "Format", value: "16:9 landscape, mastered in 4K at 30 fps" },
          { label: "Channels", value: "Instagram, TikTok, Facebook and the Tados website" },
          { label: "Our role", value: "Concept, scripts, storyboards, design, motion and edit" },
        ],
      },

      { type: "h2", text: "The challenge" },
      {
        type: "p",
        text: "The brief was clear: five videos, a hero video first that covers the whole range, all in landscape, with an English female voiceover and a call to action that sends people to the Tados website. The hard part sat underneath the brief. Tados had four problems to solve, and one video could not solve all of them.",
      },
      {
        type: "list",
        items: [
          "Perception: many people think a smart home is expensive and built for someone richer. Until that changes, no feature list matters.",
          "A wide catalogue: door locks, jam locks and padlocks in two grades, plus switches, sockets, a speaker, a smoke alarm, a curtain kit and a control panel. Too much for one video.",
          "Resold products: Tados sells the accessories but doesn't make them, so they carry no Tados branding. A branded hero shot would be dishonest.",
          "Trust at checkout: buying a door lock online means trusting the store with your money and your front door. Buyers need to see how paying and delivery work before they commit.",
        ],
      },

      { type: "h2", text: "The strategy: one series, five jobs" },
      {
        type: "p",
        text: "We mapped the five videos to the path a buyer takes, from first seeing the brand to placing an order. Each video owns one stage and answers one question. Nothing is repeated, so a viewer who sees all five gets the full story, and a viewer who sees just one still gets a complete message and a clear next step.",
      },
      {
        type: "table",
        caption: "The Tados series, mapped to the buyer's journey",
        head: ["Video", "Stage", "The buyer's question", "Length"],
        rows: [
          ["1. Brand film", "Awareness", "Is smart living for someone like me?", "0:40"],
          ["2. Smart lock range", "Consideration", "Which lock fits my door?", "0:35"],
          ["3. Smart home accessories", "Consideration", "What else can I add?", "0:43"],
          ["4. A day in a smart home", "Desire", "What would my day actually look like?", "0:37"],
          ["5. How to shop online", "Conversion", "Is it easy and safe to buy here?", "0:38"],
        ],
      },
      {
        type: "p",
        text: "Every video ends on the same end card: the Tados logo, the line \"Smarter products. Simpler homes.\" and a green \"Shop now at tadossmarttech.com\" button. Repeating one sign-off across the series builds recall. By the third video, the viewer knows the line and the address before the voiceover says them.",
      },

      { type: "h2", text: "One visual system across all five videos" },
      {
        type: "p",
        text: "A series only feels like a series if the rules stay the same. Before animating anything, we set a small design system and kept every video inside it.",
      },
      {
        type: "list",
        items: [
          "Colour: Tados green and clean white as the base. Each video then gets one mood on top: soft green light for the brand film and lock range, a dark green stage for the accessories, a time-of-day palette for the day-in-the-life video, and bright white for the shopping video.",
          "Type: a bold, rounded sans-serif in short lines. The key word in each line is set in Tados green, and lines often end on a green full stop. On a phone, the viewer reads the green word first.",
          "Products: every product sits on a plain background with a soft shadow. No busy scenes, so the shape and finish of each lock and switch stay sharp.",
          "Callouts: features appear as small labels with a green dot, drawn in one at a time as the voiceover names them. One feature on screen per spoken line.",
          "Interface: a simple \"My Home\" phone app and the store's cart and checkout screens recur through the series, so the viewer learns them once and recognises them later.",
          "Sound and pace: the same English female voiceover throughout, every video between 35 and 43 seconds, and the same end card.",
        ],
      },

      { type: "h2", text: "Our process" },
      { type: "h3", text: "1. Discovery" },
      {
        type: "p",
        text: "We started by going through the full catalogue with the client and sorting it: which products Tados makes or brands, which it resells, and which features matter most to a buyer. That sorting decided the series. Locks got their own video, accessories got a shopping-led video, and lifestyle and checkout each got a video of their own.",
      },
      { type: "h3", text: "2. Scripts" },
      {
        type: "p",
        text: "Each script opens on the viewer, not the product: a belief to break, a problem to name, or a scene to imagine. Lines are short enough to read on screen while they are spoken, and each line carries one idea. We wrote the voiceover and the on-screen text together, so every video still makes sense with the sound off, which is how many people watch on social media.",
      },
      { type: "h3", text: "3. Storyboards" },
      {
        type: "p",
        text: "Every video was storyboarded frame by frame before animation, with the voiceover line, the on-screen text and the motion written under each frame. Each frame had one job: hook, show, explain or act. Frames without a job were cut. The client approved the look at storyboard stage, when changes cost minutes instead of hours.",
      },
      { type: "h3", text: "4. Design and motion" },
      {
        type: "p",
        text: "We built the scenes, then animated them to the voiceover word by word. Products ease in and settle, callouts draw on as they are named, and transitions carry shapes and colour from one scene into the next instead of hard cuts. Text animates on with the voice, so the viewer is never asked to read a full paragraph at once.",
      },
      { type: "h3", text: "5. Review and revisions" },
      {
        type: "p",
        text: "The client's notes were specific. In one cut, a product box in the line-up was empty and the Smart JAM Lock was only shown from the back. We added the smart socket and paired the front and back of the JAM lock side by side, labelled Front and Back, so a buyer sees the keypad, camera and fingerprint sensor as well as the mechanism. In a product video, that kind of honesty is what turns interest into an order.",
      },
      { type: "h3", text: "6. Delivery" },
      {
        type: "p",
        text: "All five videos were mastered in 4K at 30 frames per second in 16:9, so Tados can use them on its website and in social feeds without losing sharpness.",
      },

      { type: "h2", text: "Video 1: The brand film" },
      {
        type: "video",
        id: "tados-brand-film",
        title: "Tados brand film: Smart living, chosen for the way you live",
        src: `${V}/tados-hero-brand-film.mp4`,
        poster: `${T}/v1-logo.webp`,
        duration: "PT40S",
        description:
          "Tados brand film. Smart homes aren't only for the rich: smart locks, face unlock, the Smart JAM Lock, switches, sockets, music and alarms, all controlled from your phone.",
        caption: "Brand film, 0:40, 16:9.",
        transcript:
          "Smart homes. Most of us think they cost millions, that they're built for someone else. But comfort shouldn't be a luxury. Tados brings smart living home, chosen for the way you live. Unlock your door with a touch of your finger. Or just a look. Face unlock knows it's you. And a smart JAM lock for one more layer of security. Smart switches, smart sockets, music and alarms. Your whole home, made smarter. And it all works from your phone, wherever you are. Shop online, delivered to your door. Smarter products, simpler homes. " +
          SHOP,
      },
      {
        type: "p",
        text: "Job: change how people see smart homes before showing them anything to buy. The film opens on the biggest objection, the price, and knocks it down in the first eight seconds.",
      },
      {
        type: "img",
        src: `${T}/v1-cost.webp`,
        alt: "Smart homes. Most of us think they cost $1M+ on a green background",
        caption: "The hook: a price counter climbs past $1M+ as the voiceover says what most people believe.",
      },
      {
        type: "list",
        items: [
          "0:00 Hook: \"Smart homes. Most of us think they cost millions.\" A counter ticks up through $900K to $1M+ on screen. The number is the belief being shown, not a claim about Tados.",
          "0:06 The turn: \"But comfort shouldn't be a luxury.\" The words \"a luxury\" get crossed out on screen.",
          "0:08 Logo reveal: a single dot grows into the Tados T mark, with the line \"Smart living, chosen for the way you live.\"",
          "0:12 Proof, product by product: a fingerprint lock (\"Unlock with a touch\"), face unlock with a scan frame (\"Or just a look\"), and the Smart JAM Lock shown front and back (\"One more layer of security\").",
          "0:21 The wider home: switches, sockets, a speaker and an alarm on Tados green, \"Your whole home, made smarter.\"",
          "0:27 Control: a phone app with switches flipping on, \"All from your phone, wherever you are.\"",
          "0:30 Buying: a product box, \"Shop online. Delivered to your door.\" Then the end card.",
        ],
      },
      {
        type: "img",
        src: `${T}/v1-luxury.webp`,
        alt: "But comfort shouldn't be a luxury, with the words a luxury crossed out",
        caption: "The turn. Crossing out \"a luxury\" says the message without another word of voiceover.",
      },
      {
        type: "img",
        src: `${T}/v1-jam.webp`,
        alt: "Tados Smart JAM Lock shown front and back: One more layer of security",
        caption: "The Smart JAM Lock, front and back, after the client's revision note.",
      },
      {
        type: "img",
        src: `${T}/v1-whole-home.webp`,
        alt: "Smart switches, sockets, a speaker and an alarm: Your whole home, made smarter",
        caption: "The film widens from the door to the whole home in one scene.",
      },
      {
        type: "p",
        text: "Why it works: a brand film for a new category has to remove doubt before it adds desire. Opening on what the viewer already believes earns their attention, because they recognise themselves. The product scenes then act as proof that the belief is wrong.",
      },

      { type: "h2", text: "Video 2: The smart lock range" },
      {
        type: "video",
        id: "tados-smart-lock-range",
        title: "Tados smart lock range: a smart lock for every door",
        src: `${V}/tados-smart-lock-range.mp4`,
        poster: `${T}/range.webp`,
        duration: "PT35S",
        description:
          "The Tados smart lock range: house door locks, jam locks and smart padlocks in a standard grade (fingerprint, code, key card, phone) and an advanced grade (face and palm).",
        caption: "Smart lock range, 0:35, 16:9.",
        transcript:
          "Keys get lost. Your fingerprint never does. Meet the Tados smart lock range. A smart lock for every door. Open it with a touch, a code, a key card, or straight from your phone, even when you're not home. Want more? Step up to face scan. Your door opens with just a look, or the palm of your hand. House door locks, jam locks and smart padlocks. The same smart features, in the grade that fits your home. No more hunting for keys. Just smarter security. " +
          SHOP,
      },
      {
        type: "p",
        text: "Job: help a buyer understand the whole lock range in one viewing and find the lock that fits their door. Locks are what Tados is known for, so this is the most product-dense video in the series.",
      },
      {
        type: "img",
        src: `${T}/hook.webp`,
        alt: "Keys get lost. Your fingerprint never does.",
        caption: "Problem first: two short lines before a single product appears.",
      },
      {
        type: "list",
        items: [
          "0:00 Hook: \"Keys get lost. Your fingerprint never does.\" A key fades as the fingerprint line lands.",
          "0:04 The range: all five locks slide into one clean line-up, \"Meet the Tados smart lock range. A smart lock for every door.\"",
          "0:08 Standard grade: \"Open it your way.\" Fingerprint, code, key card and phone tags appear one by one as each is named, then \"even when you're not home.\"",
          "0:14 Advanced grade: \"Want more? Step up to face scan.\" A scan frame draws around the lock, and Face and Palm tags appear.",
          "0:20 Find your fit: house door locks, jam locks and smart padlocks, \"The same smart features, in the grade that fits your home.\"",
          "0:26 Close: \"No more hunting for keys. Just smarter security.\" Then the end card.",
        ],
      },
      {
        type: "img",
        src: `${T}/standard.webp`,
        alt: "Standard grade Tados smart door lock with fingerprint, code, key card and phone unlock tags",
        caption: "Standard grade: four ways to open, each tag timed to the word.",
      },
      {
        type: "img",
        src: `${T}/advanced.webp`,
        alt: "Advanced grade Tados smart lock with face scan and palm unlock",
        caption: "Advanced grade: the scan frame shows the feature instead of describing it.",
      },
      {
        type: "img",
        src: `${T}/grades.webp`,
        alt: "House door locks, jam locks and smart padlocks: the same smart features in the grade that fits your home",
        caption: "Grades and lock types made simple: same features, pick your door.",
      },
      {
        type: "p",
        text: "Why it works: buyers compare locks by two things, how they open and what door they fit. The video is built on exactly those two axes, grade first and lock type second, so the viewer leaves knowing which product to look at in the store.",
      },

      { type: "h2", text: "Video 3: Smart home accessories" },
      {
        type: "video",
        id: "tados-accessories",
        title: "Tados smart home accessories: everything your home needs in one store",
        src: `${V}/tados-smart-home-accessories.mp4`,
        poster: `${T}/v3-smoke-alarm.webp`,
        duration: "PT43S",
        description:
          "Smart home accessories from the Tados store: smart speaker, smart smoke alarm, smart curtain kit, smart socket, smart switch and smart control panel.",
        caption: "Smart home accessories, 0:43, 16:9.",
        transcript:
          "Finish your smart home with smart accessories from Tados. A smart speaker: your music in every room. A smart smoke alarm: always checking, so you know it's all clear. A smart curtain kit: a track and a motor that turn your curtains smart. A smart socket: charge by USB and see how much power you use. A smart switch: tap it, or just ask Alexa or Google. And a smart control panel: one touch, total control. Your whole space on one sleek screen. Everything your home needs, all in one store. Smarter products, simpler homes. " +
          SHOP,
      },
      {
        type: "p",
        text: "Job: grow the basket. Someone who came for a lock should leave knowing Tados sells everything else their home needs too. Because Tados resells these accessories rather than making them, we didn't dress them up as Tados products. We built the video as a shopping experience instead.",
      },
      {
        type: "img",
        src: `${T}/v3-store.webp`,
        alt: "The Tados online store accessories page with add to cart buttons under each product",
        caption: "The video opens on the store page, so the viewer starts in a shopping frame of mind.",
      },
      {
        type: "list",
        items: [
          "0:00 The store: a browser window opens on the \"Smart accessories\" page, and the cursor moves across the products.",
          "0:04 One product per scene on a dark green stage. As each product finishes, an \"Added to cart\" tag pops up and the cart badge in the corner counts up.",
          "Smart speaker: \"Music in every room\", \"Plays from your phone\".",
          "Smart smoke alarm: \"Always checking\", with an \"All clear\" alert on the phone.",
          "Smart curtain kit: the track draws on first, then \"Motor makes it smart\" and \"Opens and closes them\" as the curtain moves.",
          "Smart socket: \"RGB light\", \"USB-A + USB-C charging\" and a small power chart for \"Power monitor (kWh)\".",
          "Smart switch: \"Touch glass panel\", \"Works with Alexa + Google\", with a voice bubble saying \"Turn on the lights\".",
          "Smart control panel: \"One touch. Total control.\", \"Home, office or commercial\", \"Sleek touchscreen\".",
          "0:34 Checkout: the cart opens with all six products ticked, and the cursor clicks Checkout. Then the end card.",
        ],
      },
      {
        type: "img",
        src: `${T}/v3-smoke-alarm.webp`,
        alt: "Smart smoke alarm on a dark green stage with Always checking and All clear on your phone callouts",
        caption: "Dark stage, one product, two callouts. The cart badge top right counts every item added.",
      },
      {
        type: "img",
        src: `${T}/v3-curtain-kit.webp`,
        alt: "Smart curtain kit with callouts for the curtain track, the motor and opening and closing",
        caption: "The curtain kit is built in the order the voiceover explains it: track, motor, movement.",
      },
      {
        type: "img",
        src: `${T}/v3-switch.webp`,
        alt: "Smart switch with touch glass panel and works with Alexa and Google callouts",
        caption: "A voice bubble shows the Alexa and Google feature instead of just naming it.",
      },
      {
        type: "img",
        src: `${T}/v3-cart.webp`,
        alt: "Cart with six smart home accessories ticked and a green Checkout button",
        caption: "The payoff: a full cart and a click on Checkout.",
      },
      {
        type: "p",
        text: "Why it works: the dark stage makes six unbranded products feel like one premium collection, and the cart mechanic turns a product list into a story with an ending. The viewer watches a basket fill up, which is exactly the behaviour the video is meant to cause.",
      },

      { type: "h2", text: "Video 4: A day in a smart home" },
      {
        type: "video",
        id: "tados-day-in-a-smart-home",
        title: "A day in a Tados smart home: a home that knows what you need",
        src: `${V}/tados-a-day-in-a-smart-home.mp4`,
        poster: `${T}/v4-curtains.webp`,
        duration: "PT37S",
        description:
          "A day in a Tados smart home, from 6:30 AM to 11:00 PM: smart curtains, music, a smart lock, phone control, voice-controlled lights, a control panel and a smart smoke alarm working together.",
        caption: "A day in a smart home, 0:37, 16:9.",
        transcript:
          "Imagine a home that knows what you need. 6:30. Your curtains open with the morning light. Your music fills the room and the kettle's already on. Step out and lock up with a single touch. At work, your whole home is right in your phone. Back home? Just ask, and the lights come on. One panel on the wall controls it all. And while you sleep, your smoke alarm keeps watch. Every device, working together as one. Smarter products. Simpler homes. " +
          SHOP,
      },
      {
        type: "p",
        text: "Job: make the viewer want the life, not just the products. The first three videos explain what Tados sells. This one shows what it feels like to live with it, by following one full day.",
      },
      {
        type: "img",
        src: `${T}/v4-imagine.webp`,
        alt: "A line drawing of a house: Imagine a home that knows you",
        caption: "The opening draws the home as a simple line plan that the rest of the day fills in.",
      },
      {
        type: "list",
        items: [
          "0:00 \"Imagine a home that knows you.\" A house draws itself in thin lines, room by room.",
          "6:30 AM: \"Curtains open with the morning.\" The curtains slide apart and warm light fills the window.",
          "7:15 AM: \"Music on. Kettle on.\" The speaker pulses and the switch lights up.",
          "8:00 AM: \"Lock up with one touch.\" The lock turns, and the phone beside it changes to Front door: Locked.",
          "1:00 PM: \"Away? Still in control.\" The phone app fills the frame with every device and its status.",
          "6:45 PM: \"Back home? Just ask.\" A voice bubble says \"Alexa, turn on the lights\" and the lamp comes on.",
          "7:30 PM: \"One panel. Total control.\" The wall panel takes over the evening.",
          "11:00 PM: \"While you sleep, it keeps watch.\" The smoke alarm glows on a night-blue background.",
          "\"Every device. One home.\" The house plan returns with every device linked to the phone. Then the end card.",
        ],
      },
      {
        type: "img",
        src: `${T}/v4-curtains.webp`,
        alt: "Curtains open with the morning: a smart curtain opening at 6:30 AM with the phone app beside it",
        caption: "Morning: warm peach background, a time chip, and the phone mirroring every change.",
      },
      {
        type: "img",
        src: `${T}/v4-lock.webp`,
        alt: "Lock up with one touch: a smart door lock at 8:00 AM with the phone showing Front door Locked",
        caption: "Midday blues: the lock and the app change state together.",
      },
      {
        type: "img",
        src: `${T}/v4-sleep.webp`,
        alt: "While you sleep, it keeps watch: a smart smoke alarm at 11:00 PM on a navy background",
        caption: "Night: the palette turns navy and the smoke alarm keeps watch.",
      },
      {
        type: "img",
        src: `${T}/v4-every-device.webp`,
        alt: "Every device. One home: a house plan with every smart device linked to a phone",
        caption: "The close brings back the opening house plan, now connected.",
      },
      {
        type: "p",
        text: "Why it works: the background colour follows the time of day, peach at dawn, light blue at midday, warm orange in the evening and navy at night. The viewer feels the day pass without reading a single clock. A time chip in the corner and a phone that mirrors each change tie every device back to one idea: it all works together.",
      },

      { type: "h2", text: "Video 5: How to shop online" },
      {
        type: "video",
        id: "tados-how-to-shop",
        title: "Smart home shopping made simple: how to buy from the Tados online store",
        src: `${V}/tados-how-to-shop-online.mp4`,
        poster: `${T}/v5-pay.webp`,
        duration: "PT38S",
        description:
          "How to shop at tadossmarttech.com: browse locks, switches and accessories, check out in a few taps, pay securely with PayFast (card, Google Pay, Capitec Pay or Lay-by) and get it delivered to your door.",
        caption: "How to shop online, 0:38, 16:9.",
        transcript:
          "Smart home shopping, made simple. Visit tadossmarttech.com and browse locks, switches and smart accessories. Pick what you need and check out in a few taps. Pay your way, safely, with PayFast: card, Google Pay, Capitec Pay, or Lay-by and pay over time. Then sit back. It's delivered right to your door. Unbox it, set it up, and your home just got smarter. Locks, switches, accessories, all in one place. Smarter products, simpler homes. " +
          SHOP,
      },
      {
        type: "p",
        text: "Job: remove the last reasons not to buy. By now the viewer wants the product. This video answers the practical questions that stop people at checkout: how do I order, how do I pay, and when does it arrive?",
      },
      {
        type: "img",
        src: `${T}/v5-simple.webp`,
        alt: "Smart home shopping, made simple, with a smart lock, switches, a speaker and a control panel around the text",
        caption: "The promise in the first two seconds: shopping, made simple.",
      },
      {
        type: "list",
        items: [
          "0:00 \"Smart home shopping, made simple.\" The products float in around the line.",
          "0:03 Browse: a phone opens tadossmarttech.com and the grid fills with locks, switches and accessories.",
          "0:08 Check out: a product page, Add to cart, then \"Check out in a few taps.\"",
          "0:11 Pay: the PayFast checkout screen, with each payment option sliding in beside it: card, Google Pay, Capitec Pay and Lay-by.",
          "0:18 Delivery: a dashed route draws across a simple map to a house, \"Delivered right to your door.\"",
          "0:21 Set up: the box opens, the lock goes on the door and shows Unlocked, \"Unbox it. Set it up. Home, smarter.\"",
          "0:25 \"Locks, switches, accessories. All in one place.\" Then the end card.",
        ],
      },
      {
        type: "img",
        src: `${T}/v5-pay.webp`,
        alt: "Pay securely with PayFast: card, Google Pay, Capitec Pay and Lay-by options beside the checkout screen",
        caption: "Payment options shown by name and logo: the strongest trust signal in the series.",
      },
      {
        type: "img",
        src: `${T}/v5-delivered.webp`,
        alt: "Delivered right to your door: a dashed delivery route on a map ending at a house",
        caption: "Delivery explained in one moving line.",
      },
      {
        type: "img",
        src: `${T}/v5-unbox.webp`,
        alt: "Unbox it. Set it up. Home, smarter: a smart lock fitted on a door showing Unlocked",
        caption: "The story ends at home, not at checkout.",
      },
      {
        type: "p",
        text: "Why it works: people don't abandon a purchase because they don't want the product. They abandon it because something feels unclear or risky. Showing the real payment options a buyer recognises, including paying over time, and showing the box arriving, answers those doubts before they become reasons to leave.",
      },

      { type: "h2", text: "Results" },
      {
        type: "p",
        text: "Tados now has a complete video series that covers every stage of a buyer's decision, in one consistent look, ready for its social pages, its website and its ads. The clearest sign the work landed: Tados asked us to keep working with them. Next up is a brand brochure and ongoing content for their social media pages.",
      },
      {
        type: "p",
        text: "We'll add view and sales figures here once the videos have run long enough to measure them properly. We'd rather show real numbers late than estimates now.",
      },

      { type: "h2", text: "What other brands can take from this" },
      {
        type: "list",
        items: [
          "Plan a series, not a pile of ads. Give each video one stage of the buyer's journey and one question to answer.",
          "Open on the viewer, not the product. A belief, a problem or a scene they recognise earns the next 30 seconds.",
          "Show features, don't list them. A scan frame, a voice bubble or a phone that changes state says more than a bullet point.",
          "Be honest about what you sell. Show products front and back, and don't brand items you resell as your own.",
          "Make a video for checkout. Payment options and delivery are part of the product for an online store.",
          "Keep one system. Same colours, type, callouts and end card in every video, so each one strengthens the others.",
        ],
      },

      {
        type: "faq",
        items: [
          {
            q: "How many product videos does an ecommerce brand need?",
            a: "Start with one video per stage of the buying journey: a brand video for awareness, product videos for consideration, a lifestyle video for desire and a how-to-buy video for checkout. For Tados that came to five, because locks and accessories each needed their own product video.",
          },
          {
            q: "How long should a smart home product video be?",
            a: "For social media, 30 to 45 seconds is enough to hook the viewer, show the product and give a clear next step. The five Tados videos run between 35 and 43 seconds each.",
          },
          {
            q: "Should a product video have a voiceover?",
            a: "A voiceover helps explain features quickly, but write the on-screen text so the video still works on mute. Every line in the Tados series appears on screen as it is spoken.",
          },
          {
            q: "Landscape or vertical for product videos?",
            a: "It depends on where they will run. Tados chose 16:9 landscape mastered in 4K. If you also want vertical versions for Reels and TikTok, plan the vertical framing at storyboard stage so the key product and text stay in frame.",
          },
          {
            q: "How do you make a video for products a brand resells but doesn't make?",
            a: "Use a shopping-led approach: show each product clearly on a consistent stage, give it one or two plain feature lines, and make the store the hero. That's how we built the Tados accessories video.",
          },
        ],
      },

      {
        type: "cta",
        title: "Planning product videos for your brand?",
        text: "We plan the series, write the scripts, storyboard every frame and animate it, so each video does one job and every video sells.",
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
                  : b.type === "table"
                    ? b.rows.flat()
                    : b.type === "video"
                      ? [b.transcript ?? ""]
                      : []
        )
        .join(" ")
    : p.body.join(" ");

/** Labels used on post pages, per language. */
export const POST_LABELS: Record<string, { faq: string; voiceover: string; voiceoverNote: string }> = {
  en: { faq: "Frequently asked questions", voiceover: "Read the voiceover", voiceoverNote: "" },
  de: { faq: "Häufige Fragen", voiceover: "Sprechertext lesen", voiceoverNote: "Der Sprechertext ist im Original auf Englisch." },
  fr: { faq: "Questions fréquentes", voiceover: "Lire la voix off", voiceoverNote: "La voix off est en anglais dans la version originale." },
  he: { faq: "שאלות נפוצות", voiceover: "לקריאת הקריינות", voiceoverNote: "הקריינות המקורית באנגלית." },
};

/** The post in the visitor's language, falling back to English for anything not translated. */
export const localizePost = (post: InsightPost, lang: string): InsightPost => {
  const t = (translations as Record<string, Record<string, Partial<InsightPost>>>)[post.slug]?.[lang];
  return t ? { ...post, ...t } : post;
};
