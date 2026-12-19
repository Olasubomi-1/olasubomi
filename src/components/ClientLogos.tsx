import { useDict } from "@/i18n";
import caterino from "@/assets/logos/caterino.png";
import comparaya from "@/assets/logos/comparaya.png";
import connect from "@/assets/logos/connect.png";
import fondays from "@/assets/logos/fondays.png";
import tados from "@/assets/logos/tados.png";
import purefi from "@/assets/logos/purefi.png";
import muhiku from "@/assets/logos/muhiku.png";
import sunbru from "@/assets/logos/sunbru.png";
import whatsgaming from "@/assets/logos/whatsgaming.png";
import ksa from "@/assets/logos/ksa.png";
import rimsa from "@/assets/logos/rimsa.png";

// Heights are tuned per logo so wide wordmarks and stacked marks look the same visual size.
const LOGOS = [
  { name: "Caterino", src: caterino, h: "h-7 md:h-8" },
  { name: "SunBru", src: sunbru, h: "h-9 md:h-11" },
  { name: "Comparaya", src: comparaya, h: "h-12 md:h-14" },
  { name: "Tados", src: tados, h: "h-12 md:h-14" },
  { name: "PureFi", src: purefi, h: "h-6 md:h-7" },
  { name: "Connect", src: connect, h: "h-8 md:h-9" },
  { name: "WhatsGaming", src: whatsgaming, h: "h-9 md:h-10" },
  { name: "Fondays", src: fondays, h: "h-12 md:h-14" },
  { name: "Muhiku", src: muhiku, h: "h-6 md:h-7" },
  { name: "Knowledge Space Academy", src: ksa, h: "h-9 md:h-10" },
  { name: "RIMSA", src: rimsa, h: "h-10 md:h-12" },
];

/** Logos are white cut-outs: shown white in dark mode, turned black in light mode, all in one muted tone. */
function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-16 pe-16 md:gap-24 md:pe-24" aria-hidden={hidden || undefined}>
      {LOGOS.map((l) => (
        <li key={l.name} className="flex shrink-0 items-center">
          <img
            src={l.src}
            alt={hidden ? "" : l.name}
            loading="lazy"
            draggable={false}
            className={`${l.h} w-auto opacity-55 brightness-0 transition-opacity duration-300 hover:opacity-100 dark:brightness-100`}
          />
        </li>
      ))}
    </ul>
  );
}

export default function ClientLogos() {
  const { clients } = useDict();
  return (
    <section aria-labelledby="clients-title" className="py-16 md:py-24">
      <h2 id="clients-title" className="px-6 text-center text-sm font-medium text-muted-foreground">
        {clients.title}
      </h2>
      <div dir="ltr" className="group relative mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] md:mt-14">
        <div className="flex w-max animate-[logo-marquee_75s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
          <Row />
          <div className="motion-reduce:hidden">
            <Row hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
