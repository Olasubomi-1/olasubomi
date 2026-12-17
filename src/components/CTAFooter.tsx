import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Footer7 } from "@/components/ui/footer-7";
import { useDict, useLocalePath } from "@/i18n";

export default function CTAFooter() {
  const { cta, footer, services, about } = useDict();
  const lp = useLocalePath();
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
              {cta.title}
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              {cta.sub}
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
              <Link to={lp("/quote")} className="animate-[pulse_3s_ease-in-out_infinite]">{cta.button}</Link>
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

      </div>
      <Footer7
        logo={{ url: lp("/"), alt: "Afolayan O. Jason", title: "Afolayan O. Jason", subtitle: about.role }}
        description={footer.tagline}
        sections={[
          {
            title: footer.explore,
            links: [
              { name: footer.home, href: lp("/") },
              { name: footer.work, href: `${lp("/")}#work` },
              { name: footer.about, href: lp("/about") },
              { name: footer.blog, href: lp("/blog") },
            ],
          },
          { title: footer.services, links: services.items.map((it) => ({ name: it.name, href: lp("/quote") })) },
          {
            title: footer.contact,
            links: [
              { name: footer.startProject, href: lp("/quote") },
              { name: footer.email, href: "mailto:olasubomiafolayan@gmail.com" },
              { name: "LinkedIn", href: "https://www.linkedin.com/in/olasubomi-afolayan001/" },
            ],
          },
        ]}
        socialLinks={[
          { icon: <Mail className="h-4 w-4" />, href: "mailto:olasubomiafolayan@gmail.com", label: footer.email },
          { icon: <Linkedin className="h-4 w-4" />, href: "https://www.linkedin.com/in/olasubomi-afolayan001/", label: "LinkedIn" },
        ]}
        copyright={cta.copyright}
        legalLinks={[
          { name: footer.terms, href: lp("/terms") },
          { name: footer.privacy, href: lp("/privacy") },
        ]}
      />
    </footer>
  );
}
