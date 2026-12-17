import React from "react";
import { Link } from "react-router-dom";

interface FooterLink {
  name: string;
  href: string;
}

interface Footer7Props {
  logo?: {
    url: string;
    src?: string;
    alt: string;
    title: string;
    subtitle?: string;
  };
  sections?: Array<{ title: string; links: FooterLink[] }>;
  description?: string;
  socialLinks?: Array<{ icon: React.ReactElement; href: string; label: string }>;
  copyright?: string;
  legalLinks?: FooterLink[];
}

/** Internal paths use the router so pages switch without a reload; everything else is a normal link. */
function SmartLink({ href, children, className, ...rest }: { href: string; children: React.ReactNode; className?: string; "aria-label"?: string }) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  if (external) {
    return (
      <a href={href} className={className} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

export const Footer7 = ({
  logo = { url: "/", alt: "logo", title: "Brand" },
  sections = [],
  description = "",
  socialLinks = [],
  copyright = "",
  legalLinks = [],
}: Footer7Props) => {
  return (
    <section className="pt-20 pb-4 md:pt-24">
      <div className="container mx-auto px-6">
        <div className="flex w-full flex-col justify-between gap-12 lg:flex-row lg:items-start lg:text-left">
          <div className="flex w-full flex-col justify-between gap-6 lg:max-w-sm lg:items-start">
            <SmartLink href={logo.url} className="flex items-center gap-3 transition-opacity hover:opacity-80">
              {logo.src && <img src={logo.src} alt={logo.alt} title={logo.title} className="h-8" />}
              <span>
                <span className="block text-xl font-semibold tracking-[-0.02em] text-foreground">{logo.title}</span>
                {logo.subtitle && <span className="block text-sm text-muted-foreground">{logo.subtitle}</span>}
              </span>
            </SmartLink>
            {description && <p className="max-w-[34ch] text-sm leading-relaxed text-muted-foreground">{description}</p>}
            {socialLinks.length > 0 && (
              <ul className="flex items-center gap-2 text-muted-foreground">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <SmartLink
                      href={social.href}
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-card/70 transition-colors hover:text-primary"
                    >
                      {social.icon}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="grid w-full grid-cols-2 gap-8 md:grid-cols-3 lg:gap-16">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="mb-4 text-sm font-semibold text-foreground">{section.title}</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <SmartLink href={link.href} className="transition-colors hover:text-primary">
                        {link.name}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-border/40 py-8 text-xs text-muted-foreground md:flex-row md:items-center md:text-left">
          <p className="order-2 md:order-1">{copyright}</p>
          <ul className="order-1 flex flex-wrap gap-x-6 gap-y-2 md:order-2">
            {legalLinks.map((link) => (
              <li key={link.name}>
                <SmartLink href={link.href} className="transition-colors hover:text-primary">
                  {link.name}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
