import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import Land from "@/components/Land";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useDict, useLocalePath } from "@/i18n";

function CoffeeDemo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let pausedByViewer = false;

    const update = () => {
      if (!inView || document.hidden) {
        if (!video.paused) video.pause();
      } else if (video.muted && !pausedByViewer && !reduced.matches) {
        video.play().catch(() => {
          // Native controls remain available if autoplay is blocked.
        });
      }
    };
    const onPause = () => {
      if (inView && !document.hidden) pausedByViewer = true;
    };
    const onPlay = () => { pausedByViewer = false; };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.5;
      update();
    }, { threshold: 0.5 });

    observer.observe(video);
    document.addEventListener("visibilitychange", update);
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
    };
  }, []);

  return (
    <video
      ref={ref}
      aria-labelledby="ai-ugc-title"
      className="aspect-[9/16] w-full max-w-[17rem] justify-self-center rounded-2xl bg-black object-contain shadow-xl ring-1 ring-foreground/10 md:col-start-2 md:row-start-1 md:row-span-3 md:max-w-[16rem] lg:max-w-[18rem]"
      width={720}
      height={1280}
      style={{ height: "auto" }}
      src="/media/ai-ugc/coffee.mp4"
      poster="/media/ai-ugc/coffee.webp"
      playsInline
      controls
      muted
      loop
      preload="none"
    >
      <track kind="captions" src="/media/ai-ugc/coffee.en.vtt" srcLang="en" label="English" />
    </video>
  );
}

export default function ServicesSection() {
  const { services } = useDict();
  const lp = useLocalePath();
  const ugc = services.items.find((item) => item.id === "ai-ugc");
  const capabilities = services.items.filter((item) => item !== ugc).map((c, i) => ({ ...c, tag: i === 0 ? services.tagMost : i === 3 ? services.tagAlso : undefined }));
  return (
    <section id="services" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute top-1/3 left-[-10%] w-[500px] h-[500px] bg-primary/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <Land className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">{services.title}</h2>
          <p className="text-muted-foreground text-base md:text-lg">
            {services.sub}
          </p>
        </Land>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {ugc && (
            <article
              id={ugc.id}
              aria-labelledby="ai-ugc-title"
              className="relative scroll-mt-28 overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 via-card to-card p-6 md:col-span-2 md:p-10"
            >
              <div className="grid items-center gap-5 md:grid-cols-[1fr_40%] md:grid-rows-[1fr_auto_1fr] md:gap-x-8 lg:gap-x-12 lg:ps-6">
                <h3 id="ai-ugc-title" className="text-3xl font-semibold tracking-tight md:self-end md:text-4xl lg:text-5xl">
                  {ugc.name}
                </h3>
                <CoffeeDemo />
                <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:text-lg">{ugc.statement}</p>
                <Button asChild variant="ink" className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal rounded-full px-6 py-3 text-center md:self-start">
                  <Link to={lp("/quote?service=ai-ugc")}>
                    {ugc.cta}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 rtl:rotate-180" />
                  </Link>
                </Button>
              </div>
            </article>
          )}
          {capabilities.map((capability) => (
            <div
              key={capability.name}
              className="glass rounded-2xl p-8 border border-border/30 hover:border-primary/30 transition-colors duration-300"
            >
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <h3 className="text-xl font-semibold tracking-tight">{capability.name}</h3>
                {"tag" in capability && capability.tag && (
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-primary">
                    {capability.tag}
                  </span>
                )}
              </div>
              <div className="divider-gradient mb-4" />
              <p className="text-muted-foreground text-sm leading-relaxed">{capability.statement}</p>
            </div>
          ))}
        </div>

        <Land className="text-center mt-14">
          <Button
            size="lg"
            className="rounded-full px-10 py-6 text-sm font-semibold tracking-wide shadow-lg hover:shadow-glow"
            asChild
          >
            <Link to={lp("/quote")}>{services.cta}</Link>
          </Button>
        </Land>
      </div>
    </section>
  );
}
