import Land from "@/components/Land";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useDict, useLocalePath } from "@/i18n";

export default function ServicesSection() {
  const { services } = useDict();
  const lp = useLocalePath();
  const capabilities = services.items.map((c, i) => ({ ...c, tag: i === 0 ? services.tagMost : i === 3 ? services.tagAlso : undefined }));
  return (
    <section id="services" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute top-1/3 left-[-10%] w-[500px] h-[500px] bg-primary/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <Land className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">{services.title}</h2>
          <p className="text-muted-foreground text-base md:text-lg">
            {services.sub}
          </p>
        </Land>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {capabilities.map((capability, index) => (
            <div
              key={capability.name}
              className="glass rounded-2xl p-8 border border-border/30 hover:border-primary/30 transition-colors duration-300"
            >
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <h3 className="text-xl font-semibold tracking-tight">{capability.name}</h3>
                {"tag" in capability && capability.tag && (
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-primary">
                    {capability.tag}
                  </span>
                )}
              </div>
              <div className="divider-gradient mb-4" />
              <p className="text-muted-foreground text-sm leading-relaxed">{capability.statement}</p>
            </div>
          ))}
        </div>

        <Land className="text-center mt-14">
          <Button
            size="lg"
            className="rounded-full px-10 py-6 text-sm font-semibold tracking-wide shadow-lg hover:shadow-glow"
            asChild
          >
            <Link to={lp("/quote")}>{services.cta}</Link>
          </Button>
        </Land>
      </div>
    </section>
  );
}
