import { BLOG_ENABLED } from "@/i18n/config";
import LogoMark from "@/components/LogoMark";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LanguageMenu, LanguageRow } from "@/components/LanguageSwitcher";
import { stripLang, useDict, useLocalePath } from "@/i18n";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dict = useDict();
  const lp = useLocalePath();
  const restPath = stripLang(location.pathname).replace(/(.)\/$/, "$1");
  const isHome = restPath === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`${lp("/")}#${id}`);
    }
  };

  // Scroll to a hash target after navigating here from another page.
  useEffect(() => {
    if (isHome && location.hash) {
      const id = location.hash.slice(1);
      const t = window.setTimeout(
        () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
        100
      );
      return () => window.clearTimeout(t);
    }
  }, [isHome, location.hash]);

  const navLinks = [
    { name: dict.nav.home, type: "link" as const, to: "/" },
    { name: dict.nav.projects, type: "scroll" as const, id: "work" },
    { name: "AI UGC", type: "scroll" as const, id: "ai-ugc" },
    ...(BLOG_ENABLED ? [{ name: dict.nav.blog, type: "link" as const, to: "/blog" }] : []),
    { name: dict.nav.contact, type: "scroll" as const, id: "contact" },
  ];

  const linkClass =
    "text-sm font-normal text-muted-foreground hover:text-foreground transition-colors duration-300 tracking-normal";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 max-lg:border-b max-lg:border-border max-lg:bg-background ${
        isMobileMenuOpen ? "max-lg:h-[100svh] max-lg:overflow-y-auto" : ""
      } ${
        isScrolled ? "bg-card/90 backdrop-blur-lg border-b border-border lg:border-transparent lg:bg-transparent lg:backdrop-blur-none" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link
            to={lp("/")}
            className="flex items-center gap-2 md:gap-3 text-start hover:opacity-80 transition-opacity duration-300"
          >
            <LogoMark className="h-7 md:h-9 w-auto shrink-0 text-foreground" title="Afolayan O. Jason logo" />
            <span>
            <span className="block whitespace-nowrap text-base md:text-lg font-medium tracking-[-0.02em] text-foreground leading-tight">
              Afolayan O. Jason
            </span>
            <span className="block text-xs font-normal text-muted-foreground leading-tight">
              {dict.about.role}
            </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 rounded-full border border-foreground/15 bg-card/70 p-1.5 shadow-[0_10px_40px_-10px_hsl(var(--foreground)/0.35)] ring-1 ring-inset ring-background/40 backdrop-blur-xl lg:flex">
            {navLinks.map((link) => {
              const active = link.type === "link" && restPath === link.to;
              const cls = `whitespace-nowrap rounded-full px-3 xl:px-5 py-2 text-sm transition-colors duration-300 ${
                active
                  ? "bg-foreground/10 text-foreground"
                  : "text-muted-foreground hover:bg-foreground/[0.07] hover:text-foreground"
              }`;
              return link.type === "link" ? (
                <Link key={link.name} to={lp(link.to)} className={cls}>
                  {link.name}
                </Link>
              ) : (
                <button key={link.name} onClick={() => goToSection(link.id)} className={cls}>
                  {link.name}
                </button>
              );
            })}
            <Button variant="ink" size="sm" className="ms-1 h-9 px-5 text-sm font-medium" asChild>
              <Link to={lp("/quote")}>{dict.nav.workWithUs}</Link>
            </Button>
          </div>

          <div className="hidden items-center justify-end gap-4 lg:flex">
            <LanguageMenu />
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              aria-label={dict.nav.menu}
              className="text-foreground hover:bg-primary/10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-8 animate-fade-in border-t border-border pt-6">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) =>
                link.type === "link" ? (
                  <Link
                    key={link.name}
                    to={lp(link.to)}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="py-3 text-start text-2xl font-medium tracking-[-0.02em] text-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <button
                    key={link.name}
                    onClick={() => goToSection(link.id)}
                    className="py-3 text-start text-2xl font-medium tracking-[-0.02em] text-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </button>
                )
              )}
              <Button variant="ink" size="lg" className="mt-6 h-14 text-base font-medium" asChild>
                <Link to={lp("/quote")} onClick={() => setIsMobileMenuOpen(false)}>
                  {dict.nav.workWithUs}
                </Link>
              </Button>
              <LanguageRow onPick={() => setIsMobileMenuOpen(false)} />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
