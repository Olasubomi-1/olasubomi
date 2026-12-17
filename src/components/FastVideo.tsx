import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster?: string;
  className?: string;
  /** Load straight away instead of waiting until the card is near the screen. */
  eager?: boolean;
};

/**
 * Muted looping card video that starts at once: the poster shows from the first paint,
 * the file starts downloading just before the card scrolls into view, and it pauses
 * when it leaves the screen so off-screen cards do not eat bandwidth.
 */
export default function FastVideo({ src, poster, className, eager }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const play = () => {
      if (reduce) return;
      v.play().catch(() => undefined);
    };
    if (!("IntersectionObserver" in window)) {
      v.preload = "auto";
      play();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.preload = "auto";
          play();
        } else {
          v.pause();
        }
      },
      { rootMargin: "400px 400px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "metadata"}
      disablePictureInPicture
      className={className}
    />
  );
}
