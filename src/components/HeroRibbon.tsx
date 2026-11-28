import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import perfume from "@/assets/ribbon/perfume.jpg";
import sunbru from "@/assets/ribbon/sunbru.jpg";
import render from "@/assets/ribbon/render.jpg";
import identity from "@/assets/ribbon/identity.jpg";
import promoB from "@/assets/ribbon/promo-b.jpg";
import product from "@/assets/ribbon/product.jpg";
import promo from "@/assets/ribbon/promo.jpg";

const frames = [perfume, sunbru, render, identity, promoB, product, promo];
const order = [0, 1, 2, 3, 4, 5, 6, 3, 0, 5, 1, 4, 2, 6, 3, 0];

const FLOW_SECONDS = 42; // time for the chain to travel one full lap
const SPIN_SECONDS = 16; // time for one full turn of every card
const TWIST_DEG = 520; // extra twist along the length of the chain

// Card size and count depend on the screen. Neighbours are spaced at least one
// card width apart, so a spinning card can never cut through the next one.
function layoutFor(W: number) {
  const mobile = W < 700;
  const cw = mobile ? 90 : 180;
  const ch = mobile ? 122 : 240;
  const span = W + cw * 2.4;
  const n = Math.max(4, Math.floor(span / (cw * 1.15)));
  return { mobile, cw, ch, n };
}

export default function HeroRibbon() {
  const ref = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [layout, setLayout] = useState(() => layoutFor(1440));
  const { cw: CW, ch: CH, n: N } = layout;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = el.clientWidth;
    let H = el.clientHeight;
    let visible = true;
    let raf = 0;

    const onResize = () => {
      W = el.clientWidth;
      H = el.clientHeight;
      setLayout(layoutFor(W));
    };
    onResize();
    const ro = new ResizeObserver(onResize);
    ro.observe(el);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);

    const draw = (now: number) => {
      const { mobile: isMobile, cw, ch, n } = layoutFor(W);
      const secs = now / 1000;
      const flow = (secs / (isMobile ? FLOW_SECONDS * 1.4 : FLOW_SECONDS)) % 1;
      const spin = (secs / (isMobile ? SPIN_SECONDS * 1.3 : SPIN_SECONDS)) * 360;
      const x0 = -cw * 1.2;
      const span = W + cw * 2.4;

      // Height of the curve at a given x. The chain follows this wave.
      const yAt = (x: number) => {
        const p = (x + cw * 0.4) / (W + cw * 0.6);
        const base = isMobile ? H * (1.0 - p * 0.3) : H * (0.78 - p * 0.52);
        const wave = Math.sin(p * Math.PI * 2.4) * H * (isMobile ? 0.04 : 0.09);
        return base + wave;
      };

      for (let i = 0; i < n; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;
        const u = (i / n + flow) % 1;
        const x = x0 + u * span;
        const y = yAt(x) - ch / 2;
        const rz = (Math.atan2(yAt(x + 2) - yAt(x - 2), 4) * 180) / Math.PI;
        const ry = spin + u * TWIST_DEG;
        const rx = 8 * Math.sin(secs * 0.5 + u * 5);
        const z = Math.cos((ry * Math.PI) / 180) * 24;
        const edge = Math.min(u, 1 - u) / 0.05;
        card.style.opacity = String(Math.max(0, Math.min(1, edge)));
        card.style.zIndex = String(Math.round(100 + z));
        card.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateZ(${rz}deg) rotateY(${ry}deg) rotateX(${rx}deg)`;
      }
    };

    if (reduce) {
      draw(0);
    } else {
      const loop = (t: number) => {
        if (visible) draw(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [N]);

  return (
    <section
      ref={ref}
      className="hero-ribbon relative w-full overflow-hidden bg-background"
      style={{ minHeight: "min(860px, 100svh)", height: "min(860px, 100svh)" }}
      aria-label="Introduction"
    >
      <div
        className="absolute inset-0"
        style={{ perspective: "1300px", perspectiveOrigin: "50% 45%" }}
        aria-hidden="true"
      >
        <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          {Array.from({ length: N }).map((_, i) => (
            <div
              key={i}
              ref={(node) => {
                cardRefs.current[i] = node;
              }}
              className="absolute left-0 top-0 overflow-hidden rounded-[18px] bg-card shadow-[0_18px_50px_rgba(0,0,0,0.45)] ring-1 ring-foreground/10 will-change-transform"
              style={{
                transformStyle: "preserve-3d",
                width: CW,
                height: CH,
                opacity: 0,
              }}
            >
              <div
                className="absolute inset-0"
                style={{ transformStyle: "preserve-3d" }}
              >
                {[0, 180].map((deg) => (
                  <img
                    key={deg}
                    src={frames[order[i % order.length]]}
                    alt=""
                    loading={i < 6 ? "eager" : "lazy"}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: `rotateY(${deg}deg)`,
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-veil pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 flex h-full flex-col items-center justify-start px-6 pt-32 text-center md:justify-center md:pt-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground md:text-[13px] md:tracking-[0.2em]">
          Video &amp; content for brands
        </p>
        <h1 className="mt-5 max-w-[960px] text-balance bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-[42px] font-bold leading-[1.1] pb-[0.14em] tracking-[-0.035em] text-transparent md:text-[80px] md:leading-[1.06]">
          From script to launch, we make content that gets seen.
        </h1>
        <p className="mt-5 max-w-[620px] text-base leading-relaxed text-muted-foreground md:mt-6 md:text-[19px]">
          Video, motion and social content for brands.
        </p>
        <div className="mt-8 flex w-full max-w-[260px] flex-col gap-3 md:mt-9 md:w-auto md:max-w-none md:flex-row md:gap-4">
          <Button size="lg" className="rounded-xl px-7 text-sm font-semibold" asChild>
            <Link to="/quote">Work With Us</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-xl bg-background/30 px-7 text-sm font-semibold backdrop-blur"
            asChild
          >
            <Link to="/quote">Book a Call</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
