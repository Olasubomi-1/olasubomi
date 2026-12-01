import { useEffect, useRef, useState } from "react";

const LINE_ONE = "Attention is the new currency.";
const LINE_TWO = " We make videos that earn it.";
const FULL = LINE_ONE + LINE_TWO;

// While typing, these letters flicker through currency symbols, then settle back to normal letters.
const SYMBOLS = ["$", "€", "£", "¥", "¢", "₦"];
const SYMBOL_POSITIONS: number[] = [
  LINE_ONE.indexOf("is") + 1,
  LINE_ONE.indexOf("currency"), // c
  LINE_ONE.indexOf("currency") + 4, // e
  LINE_ONE.indexOf("currency") + 6, // c
  LINE_ONE.indexOf("currency") + 7, // y
];

const BODY =
  "Every brand is fighting for the same few seconds. We build video that wins them: a clear idea in the first moment, motion that has a reason for every move, and sound that keeps people watching until the call to action. From the first script to the final cut, each choice is made to hold attention and move people to act.";

const points = [
  {
    title: "Story first",
    text: "We start with the script, not the effects. If the idea is clear, the motion has something to say.",
  },
  {
    title: "Made for the feed",
    text: "Cut for TikTok, Reels, Shorts and ads, and built to read on a phone with the sound off.",
  },
  {
    title: "Start to finish",
    text: "Script, motion, edit and delivery in one place, plus the blogs and posts to go with it, so nothing gets lost between steps.",
  },
];

export default function IdeaSection() {
  const ref = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);
  const [tick, setTick] = useState(0);
  const [settled, setSettled] = useState(0); // how many symbol letters have turned back to normal
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setCount(FULL.length);
      setSettled(SYMBOL_POSITIONS.length);
      return;
    }

    let interval: number | undefined;
    let flicker: number | undefined;
    let settle: number | undefined;
    const run = () => {
      if (started.current) return;
      started.current = true;
      let n = 0;
      // One steady pace from the first letter to the last, no early jump to the end.
      flicker = window.setInterval(() => setTick((t) => t + 1), 85);
      interval = window.setInterval(() => {
        n += 1;
        setCount(n);
        if (n >= FULL.length) {
          window.clearInterval(interval);
          // Symbols turn back into letters one by one, left to right.
          let k = 0;
          settle = window.setInterval(() => {
            k += 1;
            setSettled(k);
            if (k >= SYMBOL_POSITIONS.length) {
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
  }, []);

  const shown = FULL.slice(0, count);
  const firstPlain = shown.slice(0, LINE_ONE.length);
  const first = firstPlain
    .split("")
    .map((ch, i) => {
      const slot = SYMBOL_POSITIONS.indexOf(i);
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
      className="bg-background px-6 py-24 text-center md:py-40"
    >
      <div className="relative mx-auto max-w-[1040px]">
        {/* Invisible full copy reserves the space so nothing jumps while typing. */}
        <p
          aria-hidden="true"
          className="invisible text-balance text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] md:text-[68px] md:leading-[1.04]"
        >
          {LINE_ONE}
          {LINE_TWO}
        </p>
        <p
          className="absolute inset-0 text-balance text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-foreground md:text-[60px]"
          aria-label={FULL}
        >
          <span aria-hidden="true">
            <span className="bg-gradient-to-r from-primary to-sky-400 bg-clip-text pb-[0.1em] text-transparent">{first}</span>
            <span className="text-foreground/35">{second}</span>
            {typing && (
              <span className="ml-1 inline-block h-[0.8em] w-[3px] translate-y-[0.08em] animate-pulse bg-primary align-baseline" />
            )}
          </span>
        </p>
      </div>

      <div
        className={`mx-auto transition-all duration-1000 ease-out ${
          done ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <p className="mx-auto mt-10 max-w-[680px] text-[17px] leading-[1.6] tracking-[-0.01em] text-muted-foreground md:mt-14 md:text-[21px]">
          {BODY}
        </p>

        <div className="mx-auto mt-16 grid max-w-[1080px] gap-4 text-left md:mt-24 md:grid-cols-3 md:gap-5">
          {points.map((p) => (
            <div key={p.title} className="rounded-[28px] bg-secondary/70 p-8 md:min-h-[220px] md:p-10">
              <h3 className="text-[24px] font-semibold leading-tight tracking-[-0.03em] text-foreground md:text-[28px]">{p.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.55] tracking-[-0.005em] text-muted-foreground md:text-[17px]">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
