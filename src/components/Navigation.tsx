import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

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
      navigate(`/#${id}`);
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
    { name: "Home", type: "link" as const, to: "/" },
    { name: "Projects", type: "scroll" as const, id: "work" },
    { name: "Blog", type: "link" as const, to: "/blog" },
    { name: "Contact", type: "scroll" as const, id: "contact" },
  ];

  const linkClass =
    "text-sm font-normal text-muted-foreground hover:text-foreground transition-colors duration-300 tracking-normal";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 max-md:border-b max-md:border-border max-md:bg-background ${
        isMobileMenuOpen ? "max-md:h-[100svh] max-md:overflow-y-auto" : ""
      } ${
        isScrolled ? "bg-card/90 backdrop-blur-lg border-b border-border md:border-transparent md:bg-transparent md:backdrop-blur-none" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
          <Link
            to="/"
            className="text-left hover:opacity-80 transition-opacity duration-300"
          >
            <span className="block text-lg font-medium tracking-[-0.02em] text-foreground leading-tight">
              Afolayan O. Jason
            </span>
            <span className="block text-xs font-normal text-muted-foreground leading-tight">
              Motion Designer
            </span>
          </Link>

          <div className="hidden items-center gap-1 rounded-full border border-foreground/15 bg-card/70 p-1.5 shadow-[0_10px_40px_-10px_hsl(var(--foreground)/0.35)] ring-1 ring-inset ring-background/40 backdrop-blur-xl md:flex">
            {navLinks.map((link) => {
              const active = link.type === "link" && location.pathname === link.to;
              const cls = `rounded-full px-5 py-2 text-sm transition-colors duration-300 ${
                active
                  ? "bg-foreground/10 text-foreground"
                  : "text-muted-foreground hover:bg-foreground/[0.07] hover:text-foreground"
              }`;
              return link.type === "link" ? (
                <Link key={link.name} to={link.to} className={cls}>
                  {link.name}
                </Link>
              ) : (
                <button key={link.name} onClick={() => goToSection(link.id)} className={cls}>
                  {link.name}
                </button>
              );
            })}
            <Button variant="ink" size="sm" className="ml-1 h-9 px-5 text-sm font-medium" asChild>
              <Link to="/quote">Work With Us</Link>
            </Button>
          </div>

          <div className="hidden justify-end md:flex">
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              className="text-foreground hover:bg-primary/10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-8 animate-fade-in border-t border-border pt-6">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) =>
                link.type === "link" ? (
                  <Link
                    key={link.name}
                    to={link.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="py-3 text-left text-2xl font-medium tracking-[-0.02em] text-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <button
                    key={link.name}
                    onClick={() => goToSection(link.id)}
                    className="py-3 text-left text-2xl font-medium tracking-[-0.02em] text-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </button>
                )
              )}
              <Button variant="ink" size="lg" className="mt-6 h-14 text-base font-medium" asChild>
                <Link to="/quote" onClick={() => setIsMobileMenuOpen(false)}>
                  Work With Us
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
