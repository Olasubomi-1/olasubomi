import { Check, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LANGS, LANG_INFO, type Lang } from "@/i18n/config";
import { useDict, useLang, useSwitchPath } from "@/i18n";

/** Desktop: small menu. Each option is a real link, so every language page can be found and crawled. */
export function LanguageMenu() {
  const { lang } = useLang();
  const dict = useDict();
  const switchPath = useSwitchPath();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={dict.nav.language}
        className="flex h-9 items-center gap-1.5 rounded-full border border-foreground/15 bg-card/70 px-3 text-sm text-foreground backdrop-blur-xl transition-colors hover:bg-foreground/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <Globe className="h-4 w-4" />
        <span>{LANG_INFO[lang].short}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[10rem]">
        {LANGS.map((l: Lang) => (
          <DropdownMenuItem key={l} asChild>
            <Link to={switchPath(l)} hrefLang={l} lang={l} dir={LANG_INFO[l].dir} className="flex w-full items-center justify-between gap-6">
              <span>{LANG_INFO[l].native}</span>
              {l === lang && <Check className="h-4 w-4" />}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Phone: all four languages in one row inside the menu panel. */
export function LanguageRow({ onPick }: { onPick?: () => void }) {
  const { lang } = useLang();
  const switchPath = useSwitchPath();
  return (
    <div className="mt-8 grid grid-cols-4 gap-2">
      {LANGS.map((l: Lang) => (
        <Link
          key={l}
          to={switchPath(l)}
          hrefLang={l}
          lang={l}
          dir={LANG_INFO[l].dir}
          onClick={onPick}
          aria-current={l === lang ? "true" : undefined}
          className={`rounded-full border px-2 py-2 text-center text-[13px] transition-colors ${
            l === lang ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground"
          }`}
        >
          {LANG_INFO[l].native}
        </Link>
      ))}
    </div>
  );
}
