import Land from "@/components/Land";
import { Star } from "lucide-react";
import { useDict, useLang } from "@/i18n";

const reviewsEn = [
  {
    platform: "crypto",
    stars: 5,
    review: "Clean work, fast delivery. Exactly what we needed.",
    client: "TAWK CRYPTO",
  },
  {
    platform: "agency",
    stars: 5,
    review: "Professional and easy to work with. The quality speaks for itself.",
    client: "VODEE STUDIO",
  },
  {
    platform: "fiverr",
    stars: 5,
    review: "Solid communication throughout. Delivered ahead of schedule with no revisions needed.",
    client: "Daniel Hartmann",
  },
  {
    platform: "amazon",
    stars: 5,
    review: "High-quality visuals and quick turnaround. Will definitely work together again.",
    client: "Marcus Weber",
  },
];

export default function SocialProofWall() {
  const { proof } = useDict();
  const { lang } = useLang();
  const reviews = reviewsEn;
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-[-10%] w-[500px] h-[500px] bg-primary/[0.04] rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <Land className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            {proof.title}
          </h2>
          {lang !== "en" && <p className="text-muted-foreground text-sm">{proof.caption}</p>}
        </Land>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl">
          {reviews.map((review, index) => (
            <div key={index}>
              <div className="glass border border-border/30 rounded-2xl p-7 h-full flex flex-col transition-colors duration-300 hover:border-primary/15">
                {/* Platform badge */}
                <span className="inline-flex self-start items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium tracking-wide mb-4">
                  {proof.platforms[review.platform as keyof typeof proof.platforms]}
                </span>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.stars }).map((_, i) => (
                    <span key={i}>
                      <Star className="w-4 h-4 fill-primary text-primary" />
                    </span>
                  ))}
                </div>

                {/* Review */}
                <p lang="en" dir="ltr" className="text-foreground/80 text-sm leading-relaxed mb-6 flex-grow text-start">
                  "{review.review}"
                </p>

                <div className="divider-gradient mb-4" />

                <p className="text-foreground font-semibold text-sm tracking-wide">
                  {review.client}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
