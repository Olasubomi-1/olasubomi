import React from 'react';
import { cn } from '@/lib/utils';

// One brand in the marquee. Give `src` for a real logo file; leave it out and
// the brand name is shown as a wordmark until a logo file is added.
export interface Logo {
  name: string;
  src?: string;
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
                  {logo.src ? (
                    <img
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      className="relative max-h-[55%] max-w-[75%] w-auto object-contain brightness-0 opacity-75 dark:invert transition-all duration-500 group-hover:opacity-100 group-hover:invert"
                    />
                  ) : (
                    <span className="relative px-3 text-center text-lg font-bold tracking-tight text-foreground/75 transition-colors duration-500 group-hover:text-white">
                      {logo.name}
                    </span>
                  )}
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
