import { MarqueeLogoScroller, type Logo } from "@/components/ui/marquee-logo-scroller";
import ksaLogo from "@/assets/logos/ksa.png";
import rimsaLogo from "@/assets/logos/rimsa.png";
import caterinoLogo from "@/assets/logos/caterino.png";
import comparayaLogo from "@/assets/logos/comparaya.png";
import connectLogo from "@/assets/logos/connect.png";
import fondaysLogo from "@/assets/logos/fondays.png";
import sunbruLogo from "@/assets/logos/sunbru.png";
import whatsgamingLogo from "@/assets/logos/whatsgaming.png";
import tadosLogo from "@/assets/logos/tados.png";

// Brands we've made videos for. To add one, put a transparent PNG or SVG in
// src/assets/logos/, import it above and add it to the list.
const blue = { from: "#668CFF", via: "#1F4BFF", to: "#0A2A99" };
const deep = { from: "#5B7BFF", via: "#2C49C8", to: "#10205E" };

const brands: Logo[] = [
  { name: "Knowledge Space Academy", src: ksaLogo, gradient: blue },
  { name: "Caterino", src: caterinoLogo, gradient: deep },
  { name: "SunBru", src: sunbruLogo, gradient: blue },
  { name: "Connect", src: connectLogo, gradient: deep },
  { name: "Fondays", src: fondaysLogo, gradient: blue },
  { name: "RIMSA", src: rimsaLogo, gradient: deep },
  { name: "WhatsGaming.net", src: whatsgamingLogo, gradient: blue },
  { name: "Tados", src: tadosLogo, gradient: deep },
  { name: "Comparaya", src: comparayaLogo, gradient: blue, mono: false },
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
