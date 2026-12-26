import { at } from "../config";
import type { Dict } from "../types";

const ONE = "Attention is the new currency.";
const TWO = " We make videos that earn it.";

const en: Dict = {
  meta: {
    home: {
      title: "Afolayan O. Jason | Video, Motion Design & Content for Brands",
      description:
        "Launch videos, AI UGC ads, motion graphics and brand stories for companies worldwide, plus blog posts, social content and marketing copy.",
    },
    about: {
      title: "About | Afolayan O. Jason",
      description:
        "Jason leads a video studio for launch videos, short-form content and brand stories, and writes the blogs, social posts and marketing copy that go with them.",
    },
    quote: {
      title: "Get a Quote | Afolayan O. Jason",
      description: "Tell us about your project in four quick steps and get a custom quote within 24 hours.",
    },
    blog: {
      title: "Blog | Afolayan O. Jason",
      description: "Video, motion and content: how we think, what we make and what we learn.",
    },
  },
  nav: { home: "Home", projects: "Projects", blog: "Blog", contact: "Contact", workWithUs: "Work with us", language: "Language", menu: "Menu" },
  hero: {
    title: "From script to launch, we make content that gets seen.",
    sub: "Video, motion and social content for brands.",
    primary: "Work with us",
    secondary: "See the work",
  },
  idea: {
    label: "The idea",
    lineOne: ONE,
    lineTwo: TWO,
    flicker: [at(ONE, "is", 1), at(ONE, "currency", 0), at(ONE, "currency", 4), at(ONE, "currency", 6), at(ONE, "currency", 7)],
    body:
      "Every brand is fighting for the same few seconds. We build video that wins them: a clear idea in the first moment, motion that has a reason for every move, and sound that keeps people watching until the call to action. From the first script to the final cut, each choice is made to hold attention and move people to act.",
    points: [
      { title: "Story first", text: "We start with the script, not the effects. If the idea is clear, the motion has something to say." },
      { title: "Made for the feed", text: "Cut for TikTok, Reels, Shorts and ads, and built to read on a phone with the sound off." },
      {
        title: "Start to finish",
        text: "Script, motion, edit and delivery in one place, plus the blogs and posts to go with it, so nothing gets lost between steps.",
      },
    ],
  },
  work: {
    title: "Projects",
    sub: "Every category. Every format. Every result.",
    all: "All",
    tabs: ["Motion visuals", "Long-form videos", "Short-form content", "3D product renders"],
    tabsLabel: "Portfolio categories",
    watch: "Watch",
    more: "More work",
  },
  process: {
    title: "Process",
    sub: "How a project moves from idea to launch.",
    steps: [
      { title: "Brief", text: "You share the script or idea, your logo, brand colours and fonts, the format (9:16 or 16:9), the length and the call to action." },
      { title: "Storyboard and approval", text: "You get a short plan or storyboard first. Nothing gets built until you approve it." },
      { title: "Build and deliver", text: "Clean, intentional motion, exported in the right size for each platform you post on." },
    ],
    primary: "Work with us",
    secondary: "See projects",
  },
  services: {
    title: "What we do",
    sub: "Video is what we do best, and we write the words around it. Pick what fits your project and get a custom quote in 24 hours.",
    tagMost: "Most requested",
    tagAlso: "Also offered",
    cta: "Work with us",
    items: [
      {
        id: "ai-ugc",
        name: "AI UGC ads",
        statement: "We turn a product demo into a short, creator-style ad for TikTok, Reels or Shorts. We write the hook, show your product in use with an AI presenter, and edit the vertical video with captions, sound and motion graphics.",
        cta: "Get an AI UGC quote",
      },
      {
        name: "Launch & Promo Videos",
        statement:
          "We make the videos that launch products and apps: clear stories, motion polish and sound designed to hold attention.",
      },
      {
        name: "Short-Form & Ads",
        statement:
          "Vertical-first videos built for the feed on TikTok, Reels and Shorts, made to stop the scroll without feeling like an ad.",
      },
      {
        name: "Stories & Long-Form",
        statement: "Founder stories, vlogs, tutorials and podcasts, edited into something people actually stay for.",
      },
      {
        name: "Writing & Marketing Content",
        statement:
          "Blog posts, social media posts, scripts and marketing copy, written in your brand's voice so your words work as hard as your video.",
      },
    ],
  },
  proof: {
    title: "Trusted by brands across industries",
    caption: "Client reviews, shown in the original English.",
    platforms: { crypto: "Crypto Brand", agency: "Agency", fiverr: "Fiverr", amazon: "Amazon Seller" },
  },
  blog: {
    title: "Blog",
    readMore: "Read more",
    viewAll: "View all posts",
    pageSub: "Video, motion and content: how we think, what we make and what we learn.",
    back: "Back to Blog",
    englishNote: "",
  },
  cta: {
    title: "Ready to make something great?",
    sub: "Let's build something your audience won't forget.",
    button: "Work with us",
    copyright: "© 2026 Afolayan O. Jason. Some work shown belongs to our clients and their partners.",
  },  footer: {
    tagline: "Video, motion and social content for brands, from script to launch.",
    explore: "Explore",
    services: "Services",
    contact: "Contact",
    home: "Home",
    work: "Projects",
    about: "About",
    blog: "Blog",
    startProject: "Start a project",
    email: "Email",
    terms: "Terms of Service",
    privacy: "Privacy Policy",
  },
  clients: { title: "Brands we have made content for" },
  legal: { englishNote: "" },

  quote: {
    steps: [
      {
        key: "service",
        title: "What do you need?",
        options: [
          { value: "Launch & Promo Video", label: "Launch & Promo Video" },
          { value: "AI UGC Ads", slug: "ai-ugc", label: "AI UGC ads" },
          { value: "Short-Form & Ads", label: "Short-Form & Ads" },
          { value: "Stories & Long-Form", label: "Stories & Long-Form" },
          { value: "Writing & Marketing Content", label: "Writing & Marketing Content" },
          { value: "Something Else", label: "Something Else" },
        ],
      },
      {
        key: "scope",
        title: "What's the scope?",
        options: [
          { value: "Just one video", label: "Just one video" },
          { value: "A few videos", label: "A few videos" },
          { value: "Ongoing monthly content", label: "Ongoing monthly content" },
        ],
      },
      {
        key: "timeline",
        title: "When do you need it?",
        options: [
          { value: "ASAP, it's urgent", label: "ASAP, it's urgent" },
          { value: "2–4 weeks", label: "2–4 weeks" },
          { value: "I'm flexible", label: "I'm flexible" },
        ],
      },
      {
        key: "budget",
        title: "What's your budget range?",
        subtitle: "Helps us tailor the right package. No commitment.",
        options: [
          { value: "Under $100", label: "Under $100" },
          { value: "$100–400", label: "$100–400" },
          { value: "$400+", label: "$400+" },
          { value: "Not sure yet, let's discuss", label: "Not sure yet, let's discuss" },
        ],
      },
    ],
    final: { title: "Where should we send your quote?", sub: "We'll get back to you within 24 hours." },
    name: "Name",
    email: "Email",
    notes: "Anything else we should know?",
    optional: "(optional)",
    namePh: "Your name",
    notesPh: "Project details, references, deadlines...",
    send: "Send my quote request",
    sending: "Sending...",
    fallback: "If the form does not go through, email",
    stepOf: "Step {n} of {total}",
    back: "Back",
    thanksTitle: "Thanks. Your request has been sent.",
    thanksSub: "We'll review your answers and get back to you within 24 hours.",
    errFill: "Please fill in your name and email.",
    errEmail: "Please enter a valid email address.",
    errSend: "Could not send your request. Please try again or email olasubomiafolayan@gmail.com.",
  },
  about: {
    role: "Motion Designer",
    text:
      "We're led by Jason, a motion designer whose core work is video: launch videos, short-form content and long-form stories. We also write blog posts, social media posts and marketing copy to go with them. We work with founders, ecommerce brands and creative teams who want visuals that don't just look good. They convert.",
    skillsTitle: "Tools & Skills",
    stats: [{ label: "Years Experience" }, { label: "Projects Delivered" }, { label: "Star Rated" }, { label: "Global Clients" }],
    cta: "Let's Work Together",
  },
  notFound: { title: "Oops! Page not found", home: "Return to Home" },
};

export default en;
