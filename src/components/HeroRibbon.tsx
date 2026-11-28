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

type Card = { src: string; style: React.CSSProperties };

function buildCards(W: number, H: number): Card[] {
  const mobile = W < 700;
  const N = mobile ? 12 : 16;
  const cw = mobile ? 110 : 210;
  const ch = mobile ? 150 : 280;
  const cards: Card[] = [];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const x = -cw * 0.4 + t * (W + cw * 0.6);
    const base = mobile ? H * (1.0 - t * 0.3) : H * (0.78 - t * 0.52);
    const wave = Math.sin(t * Math.PI * 2.4) * H * (mobile ? 0.04 : 0.09);
    const y = base + wave - ch / 2;
    const ry = 64 * Math.sin(i * 0.95 + 0.4);
    const rz = -16 + Math.cos(t * Math.PI * 2.4) * 10;
    const rx = 10 * Math.sin(i * 0.6);
    const z = Math.cos(i * 0.95 + 0.4) * 70;
    cards.push({
      src: frames[order[i % order.length]],
      style: {
        width: cw,
        height: ch,
        transform: `translate3d(${x}px,${y}px,${z}px) rotateZ(${rz}deg) rotateY(${ry}deg) rotateX(${rx}deg)`,
        zIndex: Math.round(100 + z),
      },
    });
  }
  return cards;
}

export default function HeroRibbon() {
  const ref = useRef<HTMLElement>(null);
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setCards(buildCards(el.clientWidth, el.clientHeight));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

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
        <div className="ribbon-float absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          {cards.map((c, i) => (
            <div
              key={i}
              className="absolute left-0 top-0 overflow-hidden rounded-[18px] bg-card shadow-[0_18px_50px_rgba(0,0,0,0.45)] ring-1 ring-foreground/10"
              style={c.style}
            >
              <img
                src={c.src}
                alt=""
                loading={i < 6 ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="hero-veil pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 flex h-full flex-col items-center justify-start px-6 pt-32 text-center md:justify-center md:pt-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground md:text-[13px] md:tracking-[0.2em]">
          Video &amp; content for brands
        </p>
        <h1 className="mt-5 max-w-[960px] text-balance bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-[42px] font-bold leading-[1.04] tracking-[-0.035em] text-transparent md:text-[80px] md:leading-[1.02]">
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
