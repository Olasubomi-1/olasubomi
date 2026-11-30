import { useEffect, useRef, useState } from "react";

// Screen readers get the plain words; the screen shows currency symbols in place of a few letters.
const PLAIN = "Attention is the new currency. We make videos that earn it.";
const LINE_ONE = "Attention i$ the new ¢urren¢y.";
const LINE_TWO = " We make videos that earn it.";
const FULL = LINE_ONE + LINE_TWO;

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
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setCount(FULL.length);
      return;
    }

    let interval: number | undefined;
    const run = () => {
      if (started.current) return;
      started.current = true;
      let n = 0;
      // One steady pace from the first letter to the last, no early jump to the end.
      interval = window.setInterval(() => {
        n += 1;
        setCount(n);
        if (n >= FULL.length) window.clearInterval(interval);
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
    };
  }, []);

  const shown = FULL.slice(0, count);
  const first = shown.slice(0, LINE_ONE.length);
  const second = shown.slice(LINE_ONE.length);
  const typing = count < FULL.length;
  const done = !typing;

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
          aria-label={PLAIN}
        >
          <span aria-hidden="true">
            <span className="bg-gradient-to-r from-primary to-sky-400 bg-clip-text pb-[0.1em] text-transparent">{first}</span>
            <span className="text-muted-foreground">{second}</span>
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
        <p className="mx-auto mt-8 max-w-[660px] text-base leading-relaxed text-muted-foreground md:mt-10 md:text-lg">
          {BODY}
        </p>

        <div className="mx-auto mt-14 grid max-w-[1000px] gap-10 border-t border-border pt-10 text-left md:mt-20 md:grid-cols-3 md:gap-12 md:pt-12">
          {points.map((p) => (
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
