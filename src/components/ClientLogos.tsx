import { MarqueeLogoScroller, type Logo } from "@/components/ui/marquee-logo-scroller";
import ksaLogo from "@/assets/logos/ksa.png";
import rimsaLogo from "@/assets/logos/rimsa.png";

// Brands we've made videos for. To swap a wordmark for a real logo, put the
// file in src/assets/logos/, import it above and set `src` on that brand.
const blue = { from: "#668CFF", via: "#1F4BFF", to: "#0A2A99" };
const deep = { from: "#5B7BFF", via: "#2C49C8", to: "#10205E" };

const brands: Logo[] = [
  { name: "Knowledge Space Academy", src: ksaLogo, gradient: blue },
  { name: "RIMSA", src: rimsaLogo, gradient: deep },
  { name: "PIXEOFY", gradient: blue },
  { name: "Caterino", gradient: deep },
  { name: "Compaya", gradient: blue },
  { name: "Connect", gradient: deep },
  { name: "FonDays", gradient: blue },
  { name: "Sunbru", gradient: deep },
  { name: "WhatsGame", gradient: blue },
  { name: "MyCharrg", gradient: deep },
  { name: "PureFi", gradient: blue },
  { name: "Auroe", gradient: deep },
  { name: "Tados", gradient: blue },
  { name: "Tawk Crypto", gradient: deep },
  { name: "Vodee Studio", gradient: blue },
];

export default function ClientLogos() {
  return (
    <div className="pb-24 md:pb-32">
      <MarqueeLogoScroller
        title="Brands we've made videos for"
        description="Launch films, ads, logo intros and course videos for founders, studios and growing brands."
        logos={brands}
        speed="normal"
      />
    </div>
  );
}
