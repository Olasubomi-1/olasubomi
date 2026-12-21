import { Lightbulb, PenLine, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import Land from "@/components/Land";
import { useDict, useLocalePath } from "@/i18n";

const ICONS = [Lightbulb, PenLine, Rocket];

/** Three real steps of how a project runs: brief, storyboard and approval, build and deliver. */
export default function ProcessSection() {
  const { process } = useDict();
  const lp = useLocalePath();
  return (
    <section id="process" className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        <Land className="max-w-3xl mb-10 md:mb-14">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">{process.title}</h2>
          <p className="text-muted-foreground text-base md:text-lg mb-7">{process.sub}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-7">
              <a href={lp("/quote")}>{process.primary}</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-7">
              <a href="#work">{process.secondary}</a>
            </Button>
          </div>
        </Land>
        <ol className="grid gap-4 md:gap-5">
          {process.steps.map((step, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <li key={step.title} className="relative rounded-3xl border border-border/40 bg-card p-6 md:p-9">
                <span className="absolute top-5 end-5 flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-background text-sm font-semibold md:top-7 md:end-7">
                  {i + 1}
                </span>
                <Icon className="mb-5 h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="text-2xl md:text-4xl font-semibold tracking-tight pe-12">{step.title}</h3>
                <div className="my-5 h-px bg-border/60" />
                <p className="max-w-2xl text-muted-foreground md:text-lg">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
