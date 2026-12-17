import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function CTAFooter() {
  return (
    <footer id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute bottom-0 right-[-10%] w-[500px] h-[500px] bg-primary/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, type: "spring", damping: 20 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
              Ready to Make Something Great?
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Let's build something your audience won't forget.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Button
              size="lg"
              className="rounded-full px-12 py-7 text-base font-semibold tracking-wide shadow-lg hover:shadow-glow hover-lift"
              asChild
            >
              <a href="/quote" className="animate-[pulse_3s_ease-in-out_infinite]">Work With Us</a>
            </Button>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <a
              href="mailto:olasubomiafolayan@gmail.com"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              <Mail className="w-4 h-4" />
              olasubomiafolayan@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/olasubomi-afolayan001/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </motion.div>
        </div>

        {/* Footer bar: same pill design as the top navigation */}
        <div className="mt-24 border-t border-border/40 pt-10">
          <div className="flex flex-col items-center gap-8 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6">
            <Link to="/" className="text-center transition-opacity duration-300 hover:opacity-80 md:text-start">
              <span className="block text-lg font-medium leading-tight tracking-[-0.02em] text-foreground">Afolayan O. Jason</span>
              <span className="block text-xs leading-tight text-muted-foreground">Motion Designer</span>
            </Link>

            <nav
              aria-label="Footer"
              className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-[28px] border border-foreground/15 bg-card/70 p-1.5 shadow-[0_10px_40px_-10px_hsl(var(--foreground)/0.35)] ring-1 ring-inset ring-background/40 backdrop-blur-xl md:flex-nowrap md:rounded-full"
            >
              {[
                { label: "Home", to: "/" },
                { label: "Projects", to: "/#work" },
                { label: "Blog", to: "/blog" },
                { label: "Terms", to: "/terms" },
                { label: "Privacy", to: "/privacy" },
              ].map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors duration-300 hover:bg-foreground/[0.07] hover:text-foreground md:px-5"
                >
                  {l.label}
                </Link>
              ))}
              <Button variant="ink" size="sm" className="ms-1 h-9 px-5 text-sm font-medium" asChild>
                <Link to="/quote">Work With Us</Link>
              </Button>
            </nav>

            <div className="flex items-center gap-2 md:justify-end">
              <a
                href="mailto:olasubomiafolayan@gmail.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-card/70 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/olasubomi-afolayan001/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-card/70 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <p className="mt-10 text-center text-xs tracking-wide text-muted-foreground">
            © 2026 Afolayan O. Jason. Some work shown belongs to our clients and their partners.
          </p>
        </div>
      </div>
    </footer>
  );
}
