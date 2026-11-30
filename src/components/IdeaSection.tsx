import { useEffect, useRef, useState } from "react";
import { useDict } from "@/i18n";

// While typing, the letters picked in each language file flicker through currency symbols, then settle back.
const SYMBOLS = ["$", "€", "£", "¥", "¢", "₦"];

export default function IdeaSection() {
  const { idea } = useDict();
  const LINE_ONE = idea.lineOne;
  const FULL = idea.lineOne + idea.lineTwo;
  const POSITIONS = idea.flicker;

  const ref = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);
  const [tick, setTick] = useState(0);
  const [settled, setSettled] = useState(0); // how many symbol letters have turned back to normal
  const started = useRef(false);

  useEffect(() => {
    // New language: start again from the first letter.
    started.current = false;
    setCount(0);
    setSettled(0);

    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setCount(FULL.length);
      setSettled(POSITIONS.length);
      return;
    }

    let interval: number | undefined;
    let flicker: number | undefined;
    let settle: number | undefined;
    const run = () => {
      if (started.current) return;
      started.current = true;
      let n = 0;
      if (POSITIONS.length) flicker = window.setInterval(() => setTick((t) => t + 1), 85);
      // One steady pace from the first letter to the last, no early jump to the end.
      interval = window.setInterval(() => {
        n += 1;
        setCount(n);
        if (n >= FULL.length) {
          window.clearInterval(interval);
          if (!POSITIONS.length) return;
          // Symbols turn back into letters one by one, in reading order.
          let k = 0;
          settle = window.setInterval(() => {
            k += 1;
            setSettled(k);
            if (k >= POSITIONS.length) {
              window.clearInterval(settle);
              window.clearInterval(flicker);
            }
          }, 220);
        }
      }, 42);
    };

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
      if (interval) window.clearInterval(interval);
      if (flicker) window.clearInterval(flicker);
      if (settle) window.clearInterval(settle);
    };
  }, [FULL, POSITIONS]);

  const shown = FULL.slice(0, count);
  const firstPlain = shown.slice(0, LINE_ONE.length);
  const first = firstPlain
    .split("")
    .map((ch, i) => {
      const slot = POSITIONS.indexOf(i);
      if (slot === -1 || slot < settled) return ch;
      return SYMBOLS[(tick + slot * 2) % SYMBOLS.length];
    })
    .join("");
  const second = shown.slice(LINE_ONE.length);
  const typing = count < FULL.length;
  const done = !typing;

  return (
    <section
      ref={ref}
      id="idea"
      className="border-t border-border/40 bg-background px-6 py-20 text-center md:py-28"
    >
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary/80"><span dir="ltr">[01]</span> {idea.label}</p>

      <div className="relative mx-auto mt-6 max-w-[980px]">
        {/* Invisible full copy reserves the space so nothing jumps while typing. */}
        <p
          aria-hidden="true"
          className="invisible text-balance text-[34px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[60px]"
        >
          {FULL}
        </p>
        <p
          className="absolute inset-0 text-balance text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-foreground md:text-[60px]"
          aria-label={FULL}
        >
          <span aria-hidden="true">
            <span className="bg-gradient-to-r from-primary to-sky-400 bg-clip-text pb-[0.1em] text-transparent">{first}</span>
            <span className="text-muted-foreground">{second}</span>
            {typing && (
              <span className="ms-1 inline-block h-[0.8em] w-[3px] translate-y-[0.08em] animate-pulse bg-primary align-baseline" />
            )}
          </span>
        </p>
      </div>

      <div
        className={`mx-auto transition-all duration-1000 ease-out ${
          done ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <p className="mx-auto mt-8 max-w-[660px] text-base leading-relaxed text-muted-foreground md:mt-10 md:text-lg">
          {idea.body}
        </p>

        <div className="mx-auto mt-14 grid max-w-[1000px] gap-10 border-t border-border pt-10 text-start md:mt-20 md:grid-cols-3 md:gap-12 md:pt-12">
          {idea.points.map((p) => (
            <div key={p.title}>
              <h3 className="text-lg font-semibold tracking-[-0.01em] text-foreground">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
