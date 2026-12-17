import React from 'react';
import { cn } from '@/lib/utils';

// One brand in the marquee. `mono` (default true) shows the logo in one colour
// (black in light mode, white in dark mode); set it to false for app icons and
// other logos that only read in their own colours.
export interface Logo {
  name: string;
  src: string;
  mono?: boolean;
  gradient: {
    from: string;
    via: string;
    to: string;
  };
}

interface MarqueeLogoScrollerProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  logos: Logo[];
  speed?: 'normal' | 'slow' | 'fast';
}

/**
 * Infinitely scrolling logo marquee. Pauses on hover; each tile reveals a
 * gradient on hover. Logos are shown in one colour (black in light mode,
 * white in dark mode) so mixed brand colours sit together cleanly.
 */
const MarqueeLogoScroller = React.forwardRef<HTMLDivElement, MarqueeLogoScrollerProps>(
  ({ title, description, logos, speed = 'normal', className, ...props }, ref) => {
    const durationMap = {
      normal: '40s',
      slow: '80s',
      fast: '5s',
    };
    const animationDuration = durationMap[speed];

    return (
      <>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          @media (prefers-reduced-motion: reduce) {
            .marquee-track { animation: none !important; }
          }
        `}</style>

        <section
          ref={ref}
          aria-label={title}
          className={cn('w-full bg-background text-foreground overflow-hidden', className)}
          {...props}
        >
          {/* Header */}
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 lg:gap-8 pb-10 md:pb-12">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">{title}</h2>
              <p className="text-muted-foreground self-end lg:justify-self-end text-balance max-w-md">
                {description}
              </p>
            </div>
          </div>

          {/* Marquee */}
          <div
            className="w-full overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            }}
          >
            <div
              className="marquee-track flex w-max items-center gap-4 py-4 pr-4 hover:[animation-play-state:paused]"
              style={{ animation: `marquee ${animationDuration} linear infinite` }}
            >
              {/* Rendered twice for a seamless loop; the copy is hidden from screen readers */}
              {[...logos, ...logos].map((logo, index) => (
                <div
                  key={index}
                  aria-hidden={index >= logos.length}
                  className="group relative h-24 w-44 shrink-0 flex items-center justify-center rounded-2xl bg-secondary/70 border border-border/30 overflow-hidden"
                >
                  <div
                    style={
                      {
                        '--from': logo.gradient.from,
                        '--via': logo.gradient.via,
                        '--to': logo.gradient.to,
                      } as React.CSSProperties
                    }
                    className="absolute inset-0 scale-150 opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100 bg-gradient-to-br from-[var(--from)] via-[var(--via)] to-[var(--to)]"
                  />
                  <img
                    src={logo.src}
                    alt={logo.name}
                    loading="lazy"
                    className={cn(
                      'relative max-h-[60%] max-w-[75%] w-auto object-contain transition-all duration-500',
                      logo.mono === false
                        ? 'rounded-lg'
                        : 'brightness-0 opacity-75 dark:invert group-hover:opacity-100 group-hover:invert'
                    )}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  }
);

MarqueeLogoScroller.displayName = 'MarqueeLogoScroller';

export { MarqueeLogoScroller };
