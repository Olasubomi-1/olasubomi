import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { createBelt, stepBelt, type BeltConfig } from "@/lib/ribbonBelt";
import perfume from "@/assets/ribbon/perfume.jpg";
import sunbru from "@/assets/ribbon/sunbru.jpg";
import render from "@/assets/ribbon/render.jpg";
import identity from "@/assets/ribbon/identity.jpg";
import promoB from "@/assets/ribbon/promo-b.jpg";
import product from "@/assets/ribbon/product.jpg";
import promo from "@/assets/ribbon/promo.jpg";

const frames = [perfume, sunbru, render, identity, promoB, product, promo];
const order = [0, 1, 2, 3, 4, 5, 6, 3, 0, 5, 1, 4, 2, 6, 3, 0];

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
  const ref = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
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

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      last = 0;
    });
    io.observe(el);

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
    }

    return () => {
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
            className="absolute left-0 top-0 overflow-hidden shadow-[0_18px_50px_-20px_hsl(var(--foreground)/0.45)] will-change-transform"
            style={{
              width: BASE.cardW,
              height: BASE.cardH,
              borderRadius: BASE.cardW / 2,
              transformOrigin: "0 0",
              visibility: "hidden",
            }}
          >
            <img
              src={frames[order[i % order.length]]}
              alt=""
              loading={i < 8 ? "eager" : "lazy"}
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="hero-veil pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-16 text-center md:pt-0">
        <h1 className="rise-in max-w-[900px] text-balance text-[42px] font-semibold leading-[1.05] tracking-[-0.045em] text-foreground md:text-[76px] md:leading-[1.03]">
          From script to launch, we make content that gets seen.
        </h1>
        <p
          className="rise-in mt-5 max-w-[560px] text-[17px] leading-snug tracking-[-0.01em] text-foreground/70 md:mt-6 md:text-[24px] md:text-muted-foreground"
          style={{ animationDelay: "0.15s" }}
        >
          Video, motion and social content for brands.
        </p>
        <div
          className="rise-in mt-8 flex flex-col items-center gap-4 md:mt-10 md:flex-row md:gap-8"
          style={{ animationDelay: "0.3s" }}
        >
          <Link
            to="/quote"
            className="inline-flex h-11 items-center rounded-full bg-primary px-7 text-[15px] font-medium text-primary-foreground transition-colors duration-300 hover:bg-primary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Work With Us
          </Link>
          <a
            href="#work"
            className="group inline-flex items-center gap-1 text-[17px] font-medium text-primary transition-colors duration-300 hover:text-primary/80"
          >
            See the work
            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
