import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Walk3r motion system: one signature entrance.
 * An element "lands" like a step: it drops in from slightly above,
 * settles with a tiny overshoot, and stops. Used only for section
 * headlines, work cards and key calls to action. Everything else is
 * simply visible.
 */
export const EASE_LAND = [0.22, 1, 0.36, 1] as const;
export const DUR = { quick: 0.15, base: 0.3, land: 0.45 } as const;

type Props = { children: ReactNode; className?: string; delay?: number; id?: string };

export default function Land({ children, className, delay = 0, id }: Props) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className} id={id}>{children}</div>;
  return (
    <motion.div
      id={id}
      className={className}
      initial={{ opacity: 0, y: -22 }}
      whileInView={{ opacity: 1, y: [-22, 3, 0] }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -8% 0px" }}
      transition={{
        delay,
        y: { duration: DUR.land, times: [0, 0.72, 1], ease: EASE_LAND },
        opacity: { duration: DUR.land * 0.5, ease: "easeOut" },
      }}
    >
      {children}
    </motion.div>
  );
}
