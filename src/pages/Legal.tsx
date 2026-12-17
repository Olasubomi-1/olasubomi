import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import CTAFooter from "@/components/CTAFooter";
import { useDict, useLang, useLocalePath } from "@/i18n";

const UPDATED = "17 December 2026";
const EMAIL = "olasubomiafolayan@gmail.com";

type Section = { title: string; body: (string | string[])[] };

const TERMS: Section[] = [
  {
    title: "Who we are",
    body: [
      "This website is run by Afolayan O. Jason (\"we\", \"us\"), a freelance motion designer and content creator based in Nigeria. By using this site you agree to these terms. If you do not agree, please do not use the site.",
    ],
  },
  {
    title: "Work shown on this site",
    body: [
      "Much of the video and design work on this site was made for clients. We show it to illustrate our skills and the kind of work we do.",
      "We do not own all of the videos, images, logos, brand names or music that appear on this site. Some belong to our clients, some to other creators, and some to third parties whose material appears inside the work. Those rights stay with their owners.",
      "Showing a piece here does not mean the owner endorses us or this site, and it does not transfer any rights to you. Please do not download, copy, re-upload or reuse any of the work without permission from its owner.",
      "If you own something shown here and want it credited differently or removed, email us at " + EMAIL + " and we will act on it promptly.",
    ],
  },
  {
    title: "Our own content",
    body: [
      "The site's design, text and the work we own are protected by copyright. You may share links to our pages. You may not copy or reuse our content for commercial purposes without written permission.",
    ],
  },
  {
    title: "Quotes and projects",
    body: [
      "Sending a quote request or an email does not create a contract. Any project starts only once we both agree in writing on scope, price, timeline and payment. Those agreed terms then apply to that project.",
    ],
  },
  {
    title: "Links and embedded content",
    body: [
      "Some videos are played through YouTube, and we link to other sites such as LinkedIn. We are not responsible for those services or their content. Their own terms and privacy policies apply when you use them.",
    ],
  },
  {
    title: "No guarantees",
    body: [
      "We try to keep the site accurate and working, but it is provided \"as is\". We do not promise it will always be available or error-free, and we are not liable for any loss that comes from using it, as far as the law allows.",
    ],
  },
  {
    title: "Changes and law",
    body: [
      "We may update these terms. The date at the top shows the latest version. These terms are governed by the laws of the Federal Republic of Nigeria.",
    ],
  },
];

const PRIVACY: Section[] = [
  {
    title: "The short version",
    body: [
      "We collect only what you choose to send us. We do not use analytics or advertising trackers, we do not sell your information, and we do not keep a database of visitors.",
    ],
  },
  {
    title: "What we collect",
    body: [
      [
        "Quote form: your name, email address, the service, scope, timeline and budget you pick, and any notes you write.",
        "Email: anything you send us directly at " + EMAIL + ".",
        "Your theme choice: the site remembers whether you picked light or dark mode. This is saved only in your own browser and never sent to us.",
      ],
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use your details only to reply to you, prepare a quote, and work on a project if you hire us. We do not add you to a mailing list or share your details for marketing.",
    ],
  },
  {
    title: "Services that handle your data",
    body: [
      [
        "Lovable hosts this website.",
        "Supabase runs the small function that receives the quote form.",
        "Resend delivers the quote form to our inbox as an email.",
        "Google (Gmail) stores those emails in our inbox.",
        "YouTube plays some of the videos. When you play one, YouTube may set cookies and collect data under Google's own privacy policy.",
      ],
      "These providers may process data outside Nigeria.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "Quote requests and emails stay in our inbox for as long as we need them to work with you and keep basic business records. You can ask us to delete them at any time.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "You can ask to see the information we hold about you, correct it, or have it deleted. Email " + EMAIL + " and we will respond within a reasonable time. We handle personal data in line with the Nigeria Data Protection Act 2023.",
    ],
  },
  {
    title: "Changes",
    body: ["If this policy changes, we will update the date at the top of this page."],
  },
];

function LegalPage({ kind }: { kind: "terms" | "privacy" }) {
  const isTerms = kind === "terms";
  const title = isTerms ? "Terms of Service" : "Privacy Policy";
  const sections = isTerms ? TERMS : PRIVACY;

  const { legal } = useDict();
  const { lang } = useLang();
  const lp = useLocalePath();

  useEffect(() => {
    document.title = `${title} | Afolayan O. Jason`;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto max-w-3xl px-6 pt-32 pb-16 md:pt-40">
        {lang !== "en" && <p className="mb-6 text-sm text-muted-foreground">{legal.englishNote}</p>}
        <div lang="en" dir="ltr" className="text-start">
        <h1 className="text-4xl font-semibold tracking-[-0.03em] md:text-6xl">{title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated {UPDATED}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          See also our{" "}
          <Link to={lp(isTerms ? "/privacy" : "/terms")} className="text-primary hover:underline">
            {isTerms ? "Privacy Policy" : "Terms of Service"}
          </Link>
          .
        </p>
        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl font-semibold tracking-[-0.01em] md:text-2xl">{s.title}</h2>
              <div className="mt-3 space-y-3 text-[16px] leading-relaxed text-muted-foreground">
                {s.body.map((b, i) =>
                  Array.isArray(b) ? (
                    <ul key={i} className="list-disc space-y-2 ps-5">
                      {b.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i}>{b}</p>
                  )
                )}
              </div>
            </section>
          ))}
        </div>
        </div>
      </main>
      <CTAFooter />
    </div>
  );
}

export const TermsPage = () => <LegalPage kind="terms" />;
export const PrivacyPage = () => <LegalPage kind="privacy" />;
