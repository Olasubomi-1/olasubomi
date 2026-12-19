import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useDict, useLang, useLocalePath } from "@/i18n";
import { createBelt, stepBelt, type BeltConfig } from "@/lib/ribbonBelt";
// Each ribbon card plays a short loop of real work. Ten small clips (about 1 MB
// in total) are decoded once in hidden <video> elements and painted onto every
// card's canvas, so 80+ cards cost the same as ten videos.
const CLIP_NAMES = ["perfume", "sunbru", "render", "identity", "promo-b", "product", "promo", "caterino", "compaya", "connect"] as const;
const clipMp4 = import.meta.glob("@/assets/ribbon/*.mp4", { eager: true, import: "default" }) as Record<string, string>;
const clipJpg = import.meta.glob("@/assets/ribbon/*-p.jpg", { eager: true, import: "default" }) as Record<string, string>;
const pick = (m: Record<string, string>, name: string, ext: string) =>
  Object.entries(m).find(([k]) => k.endsWith(`/${name}${ext}`))?.[1] ?? "";
const CLIPS = CLIP_NAMES.map((n) => ({ video: pick(clipMp4, n, ".mp4"), poster: pick(clipJpg, n, "-p.jpg") }));
const order = [0, 1, 2, 3, 4, 7, 5, 6, 8, 9, 3, 0, 7, 5, 1, 8, 4, 2, 9, 6];
const CLIP_W = 186;
const CLIP_H = 500;

// Settings follow the reference belt (tall pill cards, half overlapping, each
// spinning in its own plane). Angle and camera are tuned for this layout.
const BASE = {
  scrollSpeed: -0.47, // negative: the chain drifts up and to the right
  spinDeg: -25,
  phaseStepDeg: -12.5,
  spacing: 73,
  cardW: 138,
  cardH: 370,
  angleDeg: 31, // mirrored from the reference so the chain rises to the right
  tiltYdeg: -35,
  camYawDeg: 17,
  camPitchDeg: -11,
  camRollDeg: 10,
  camDist: 4000,
  camFovDeg: 19,
  camTargetX: 0,
  camTargetY: 110,
  camTargetZ: 18,
};

function configFor(W: number): BeltConfig {
  const mobile = W < 700;
  return {
    ...BASE,
    count: mobile ? 44 : 83,
    camDist: mobile ? 5200 : BASE.camDist,
    camTargetY: mobile ? 90 : BASE.camTargetY,
  };
}

export default function HeroRibbon() {
  const dict = useDict();
  const { lang } = useLang();
  const lp = useLocalePath();
  const ref = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [count, setCount] = useState(() => configFor(1440).count);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = el.clientWidth;
    let H = el.clientHeight;
    let cfg = configFor(W);
    let belt = createBelt(cfg.count);
    let visible = true;
    let raf = 0;
    let last = 0;

    const onResize = () => {
      W = el.clientWidth;
      H = el.clientHeight;
      const next = configFor(W);
      if (next.count !== cfg.count) {
        belt = createBelt(next.count);
        setCount(next.count);
      }
      cfg = next;
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(el);

    const videos = () => videoRefs.current.filter(Boolean) as HTMLVideoElement[];
    const playAll = () => {
      if (reduce) return;
      videos().forEach((v) => v.play().catch(() => {}));
    };
    const pauseAll = () => videos().forEach((v) => v.pause());
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      last = 0;
      if (visible) playAll();
      else pauseAll();
    });
    io.observe(el);

    // Paint the current frame of each clip onto the cards that are on screen.
    let paintTick = 0;
    const paint = (frames: { visible: boolean }[]) => {
      paintTick = (paintTick + 1) % 2; // 30 fps is plenty for small cards
      if (paintTick) return;
      frames.forEach((f, idx) => {
        if (!f.visible) return;
        const c = canvasRefs.current[idx];
        const v = videoRefs.current[order[idx % order.length]];
        if (!c || !v || v.readyState < 2) return;
        const ctx = c.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(v, 0, 0, CLIP_W, CLIP_H);
        if (c.dataset.live !== "1") c.dataset.live = "1";
      });
    };

    const draw = (dt: number) => {
      const frames = stepBelt(belt, cfg, W, H, dt);
      // Back to front: farther cards first.
      const order = frames.map((f, i) => i).sort((a, b) => frames[b].depth - frames[a].depth);
      order.forEach((idx, rank) => {
        const node = cardRefs.current[idx];
        const f = frames[idx];
        if (!node) return;
        node.style.visibility = f.visible ? "visible" : "hidden";
        if (!f.visible) return;
        node.style.transform = f.matrix;
        node.style.opacity = String(f.opacity);
        node.style.zIndex = String(rank);
      });
      if (!reduce) paint(frames);
    };

    if (reduce) {
      cfg = { ...cfg, scrollSpeed: 0, spinDeg: 0 };
      requestAnimationFrame(() => draw(0));
    } else {
      const loop = (t: number) => {
        if (visible) {
          const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
          last = t;
          draw(dt);
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      playAll();
    }

    return () => {
      pauseAll();
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <section
      ref={ref}
      className="hero-ribbon relative h-[max(100svh,640px)] min-h-[max(100svh,640px)] w-full overflow-hidden bg-background md:h-[min(860px,100svh)] md:min-h-[min(860px,100svh)]"
      aria-label="Introduction"
    >
      <div className="absolute inset-0 z-0 isolate overflow-hidden" aria-hidden="true">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            ref={(node) => {
              cardRefs.current[i] = node;
            }}
            className="absolute left-0 top-0 overflow-hidden ring-1 ring-foreground/10 will-change-transform"
            style={{
              width: BASE.cardW,
              height: BASE.cardH,
              borderRadius: BASE.cardW / 2,
              transformOrigin: "0 0",
              visibility: "hidden",
            }}
          >
            <img
              src={CLIPS[order[i % order.length]].poster}
              alt=""
              loading={i < 8 ? "eager" : "lazy"}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <canvas
              ref={(node) => {
                canvasRefs.current[i] = node;
              }}
              width={CLIP_W}
              height={CLIP_H}
              className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 data-[live='1']:opacity-100"
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden opacity-0" aria-hidden="true">
        {CLIPS.map((c, i) => (
          <video
            key={c.video}
            ref={(node) => {
              videoRefs.current[i] = node;
            }}
            src={c.video}
            muted
            loop
            playsInline
            preload="auto"
          />
        ))}
      </div>

      <div className="hero-veil pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-16 text-center md:pt-0">
        <h1
          className={`rise-in max-w-[980px] text-balance font-medium tracking-[-0.045em] text-foreground ${
            lang === "de" || lang === "fr"
              ? "text-[36px] leading-[1.06] md:text-[64px] md:leading-[1.04]"
              : "text-[44px] leading-[1.04] md:text-[84px] md:leading-[1.02]"
          }`}
        >
          {dict.hero.title}
        </h1>
        <p
          className="rise-in mt-6 max-w-[520px] text-base leading-relaxed text-foreground/80 md:mt-8 md:text-lg"
          style={{ animationDelay: "0.15s" }}
        >
          {dict.hero.sub}
        </p>
        <div
          className="rise-in mt-9 flex w-full max-w-[260px] flex-col gap-3 md:mt-10 md:w-auto md:max-w-none md:flex-row md:gap-3"
          style={{ animationDelay: "0.3s" }}
        >
          <Button variant="ink" size="lg" className="h-12 px-8 text-sm font-medium" asChild>
            <Link to={lp("/quote")}>{dict.hero.primary}</Link>
          </Button>
          <Button variant="quiet" size="lg" className="h-12 bg-background/40 px-8 text-sm font-medium backdrop-blur" asChild>
            <a href="#work">{dict.hero.secondary}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
