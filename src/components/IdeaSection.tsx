import { useEffect, useRef, useState } from "react";

const LINE_ONE = "Attention is the new currency.";
const LINE_TWO = " We make videos that earn it.";
const FULL = LINE_ONE + LINE_TWO;

export default function IdeaSection() {
  const ref = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCount(FULL.length);
      return;
    }

    let interval: number | undefined;
    const run = () => {
      if (started.current) return;
      started.current = true;
      // If typing ever stalls, show the whole line 4s after it starts.
      window.setTimeout(() => {
        if (interval) window.clearInterval(interval);
        setCount(FULL.length);
      }, 4000);
      let n = 0;
      interval = window.setInterval(() => {
        n += 1;
        setCount(n);
        if (n >= FULL.length) window.clearInterval(interval);
      }, 38);
    };

    // Safety net: if the section is never observed, still show the full text.
    const fallback = window.setTimeout(() => {
      if (interval) window.clearInterval(interval);
      started.current = true;
      setCount(FULL.length);
    }, 12000);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
      if (interval) window.clearInterval(interval);
    };
  }, []);

  const shown = FULL.slice(0, count);
  const first = shown.slice(0, LINE_ONE.length);
  const second = shown.slice(LINE_ONE.length);
  const typing = count < FULL.length;

  return (
    <section
      ref={ref}
      id="idea"
      className="border-t border-border/40 bg-background px-6 py-20 text-center md:py-28"
    >
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary/80">[01] The idea</p>

      <div className="relative mx-auto mt-6 max-w-[980px]">
        {/* Invisible full copy reserves the space so nothing jumps while typing. */}
        <p
          aria-hidden="true"
          className="invisible text-balance text-[34px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[60px]"
        >
          {LINE_ONE}
          {LINE_TWO}
        </p>
        <p
          className="absolute inset-0 text-balance text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-foreground md:text-[60px]"
          aria-label={FULL}
        >
          <span aria-hidden="true">
            {first}
            <span className="text-muted-foreground">{second}</span>
            {typing && (
              <span className="ml-1 inline-block h-[0.8em] w-[3px] translate-y-[0.08em] animate-pulse bg-primary align-baseline" />
            )}
          </span>
        </p>
      </div>
    </section>
  );
}
