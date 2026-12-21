import Land from "@/components/Land";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ArrowUpRight, Play } from "lucide-react";
import FastVideo from "@/components/FastVideo";
import { useDict } from "@/i18n";

import visualIdentityCard from "@/assets/videos/visual-identity-720.mp4";
import visualIdentityFull from "@/assets/videos/visual-identity-1080.mp4";
import visualIdentityPoster from "@/assets/videos/visual-identity.webp";
import productAnimationCard from "@/assets/videos/product-animation-720.mp4";
import productAnimationPoster from "@/assets/videos/product-animation.webp";
import sunbruLogoIntroCard from "@/assets/videos/sunbru-logo-intro-720.mp4";
import sunbruLogoIntroFull from "@/assets/videos/sunbru-logo-intro-1080.mp4";
import sunbruLogoIntroPoster from "@/assets/videos/sunbru-logo-intro.webp";
import whatsgamePromoCard from "@/assets/videos/whatsgame-promo-720.mp4";
import whatsgamePromoFull from "@/assets/videos/whatsgame-promo-1080.mp4";
import whatsgamePromoPoster from "@/assets/videos/whatsgame-promo.webp";
import threeDProductVideoCard from "@/assets/videos/3d-product-video-720.mp4";
import threeDProductVideoPoster from "@/assets/videos/3d-product-video.webp";
import threeDPerfumeAnimationCard from "@/assets/videos/3d-perfume-animation-720.mp4";
import threeDPerfumeAnimationPoster from "@/assets/videos/3d-perfume-animation.webp";
import caterinoEnCard from "@/assets/videos/caterino-en-720.mp4";
import caterinoEnFull from "@/assets/videos/caterino-en-1080.mp4";
import caterinoEnPoster from "@/assets/videos/caterino-en.webp";
import caterinoDeCard from "@/assets/videos/caterino-de-720.mp4";
import caterinoDeFull from "@/assets/videos/caterino-de-1080.mp4";
import caterinoDePoster from "@/assets/videos/caterino-de.webp";
import compayaCard from "@/assets/videos/compaya-720.mp4";
import compayaFull from "@/assets/videos/compaya-1080.mp4";
import compayaPoster from "@/assets/videos/compaya.webp";
import connectCard from "@/assets/videos/connect-720.mp4";
import connectFull from "@/assets/videos/connect-1080.mp4";
import connectPoster from "@/assets/videos/connect.webp";
import fondaysCard from "@/assets/videos/fondays-720.mp4";
import fondaysFull from "@/assets/videos/fondays-1080.mp4";
import fondaysPoster from "@/assets/videos/fondays.webp";
import tadosCard from "@/assets/videos/tados-720.mp4";
import tadosFull from "@/assets/videos/tados-1080.mp4";
import tadosPoster from "@/assets/videos/tados.webp";
import purefiCard from "@/assets/videos/purefi-720.mp4";
import purefiFull from "@/assets/videos/purefi-1080.mp4";
import purefiPoster from "@/assets/videos/purefi.webp";
import auditEp01Card from "@/assets/videos/audit-ep01-720.mp4";
import auditEp01Full from "@/assets/videos/audit-ep01-full.mp4";
import auditEp01Poster from "@/assets/videos/audit-ep01.webp";
import renderAuroe from "@/assets/3d-render-auroe.jpg";

import project4 from "@/assets/project-4.jpg";

type Asset = {
  id: number;
  title: string;
  iframe?: string;
  video?: string;
  full?: string;
  poster?: string;
  image?: string;
};

type Category = {
  id: string;
  title: string;
  assets: Asset[];
};

const categories: Category[] = [
  {
    id: "motion-visuals",
    title: "Motion Visuals",
    assets: [
      { id: 25, video: caterinoEnCard, full: caterinoEnFull, poster: caterinoEnPoster, title: "Caterino Ad (English)" },
      { id: 26, video: caterinoDeCard, full: caterinoDeFull, poster: caterinoDePoster, title: "Caterino Ad (German)" },
      { id: 31, video: tadosCard, full: tadosFull, poster: tadosPoster, title: "Tados Smart Locks" },
      { id: 24, video: purefiCard, full: purefiFull, poster: purefiPoster, title: "PureFi Launch" },
      { id: 28, video: compayaCard, full: compayaFull, poster: compayaPoster, title: "Compaya Promo" },
      { id: 29, video: connectCard, full: connectFull, poster: connectPoster, title: "Connect Promo" },
      { id: 30, video: fondaysCard, full: fondaysFull, poster: fondaysPoster, title: "FonDays Promo" },
      { id: 1, video: visualIdentityCard, full: visualIdentityFull, poster: visualIdentityPoster, title: "SaaS Video" },
      { id: 2, video: productAnimationCard, full: productAnimationCard, poster: productAnimationPoster, title: "App Promo" },
      { id: 3, video: sunbruLogoIntroCard, full: sunbruLogoIntroFull, poster: sunbruLogoIntroPoster, title: "Logo Intro" },
      { id: 21, video: whatsgamePromoCard, full: whatsgamePromoFull, poster: whatsgamePromoPoster, title: "Promo Videos" },
      { id: 22, iframe: "https://www.youtube.com/embed/u1imsQsZoZ8?autoplay=1&mute=1&loop=1&playlist=u1imsQsZoZ8&playsinline=1", title: "Bread Ad" },
      { id: 23, iframe: "https://www.youtube.com/embed/DuvhryPBhcQ?autoplay=1&mute=1&loop=1&playlist=DuvhryPBhcQ&playsinline=1", title: "MyCharrg Launch" },
    ],
  },
  {
    id: "long-form",
    title: "Long Form Videos",
    assets: [
      { id: 27, video: auditEp01Card, full: auditEp01Full, poster: auditEp01Poster, title: "Audit Your Ambition, Episode 1" },
      { id: 4, iframe: "https://www.youtube.com/embed/fXwg7ZSMxqA?autoplay=1&mute=1&loop=1&playlist=fXwg7ZSMxqA", title: "YouTube Video" },
      { id: 5, iframe: "https://www.youtube.com/embed/uVEQ29X9NGA?autoplay=1&mute=1&loop=1&playlist=uVEQ29X9NGA", title: "Interviews" },
      { id: 17, iframe: "https://www.youtube.com/embed/PfD3rVuf624?autoplay=1&mute=1&loop=1&playlist=PfD3rVuf624", title: "Vlog" },
    ],
  },
  {
    id: "short-form",
    title: "Short Form Content",
    assets: [
      { id: 6, iframe: "https://www.youtube.com/embed/Cb6wH9OwO8M?autoplay=1&mute=1&loop=1&playlist=Cb6wH9OwO8M", title: "Instagram Stories" },
      { id: 7, iframe: "https://www.youtube.com/embed/JkaPTTuwDl0?start=8&autoplay=1&mute=1&loop=1&playlist=JkaPTTuwDl0", title: "YouTube Shorts" },
      { id: 8, iframe: "https://www.youtube.com/embed/JkaPTTuwDl0?autoplay=1&mute=1&loop=1&playlist=JkaPTTuwDl0", title: "TikTok Campaign" },
      { id: 9, iframe: "https://www.youtube.com/embed/lwFjc0pI70g?autoplay=1&mute=1&loop=1&playlist=lwFjc0pI70g", title: "Social Media Reels" },
    ],
  },
  {
    id: "3d-renders",
    title: "3D Product Renders",
    assets: [
      { id: 13, image: project4, title: "3D Product Render 04" },
      { id: 18, image: renderAuroe, title: "Auroe Product Render" },
      { id: 19, video: threeDProductVideoCard, full: threeDProductVideoCard, poster: threeDProductVideoPoster, title: "3D Product Animation" },
      { id: 20, video: threeDPerfumeAnimationCard, full: threeDPerfumeAnimationCard, poster: threeDPerfumeAnimationPoster, title: "3D Perfume Animation" },
    ],
  },
];


/* ── Projects: big autoplaying tiles, each opens its video full screen ── */

// Self-hosted videos only for now (YouTube pieces come back later).
const allVideos = categories.flatMap((c) => c.assets).filter((a) => a.video);
const byId = (id: number) => allVideos.find((a) => a.id === id);
/** Strongest pieces, shown big. Everything else goes in "More work". */
const FEATURED = [31, 24, 28, 25, 27, 20, 29, 30, 26, 1];
const featured = FEATURED.map(byId).filter(Boolean) as Asset[];
/** Everything not featured above, from every category, mixed: one from each category in turn. */
const moreAll: Asset[] = (() => {
  const lists = categories.map((c) => c.assets.filter((a) => !FEATURED.includes(a.id)));
  const out: Asset[] = [];
  for (let i = 0; lists.some((l) => i < l.length); i++) lists.forEach((l) => l[i] && out.push(l[i]));
  return out;
})();

const ytId = (src: string) => src.match(/embed\/([\w-]{11})/)?.[1] ?? "";

function Tile({ asset, watch, onOpen, eager, className = "" }: { asset: Asset; watch: string; onOpen: (a: Asset, from: DOMRect) => void; eager?: boolean; className?: string }) {
  return (
    <div className={`group ${className}`}>
      <button
        type="button"
        onClick={(e) => onOpen(asset, e.currentTarget.getBoundingClientRect())}
        aria-label={`${watch}: ${asset.title}`}
        className="step-trail relative block w-full aspect-video overflow-hidden rounded-3xl border border-border/30 bg-card text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {asset.video ? (
          <FastVideo src={asset.video} poster={asset.poster} eager={eager} className="absolute inset-0 h-full w-full object-cover" />
        ) : asset.image ? (
          <img src={asset.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        ) : asset.iframe ? (
          <>
            {/* YouTube pieces show their thumbnail; the player loads only when opened, so the page stays fast. */}
            <img src={`https://i.ytimg.com/vi/${ytId(asset.iframe)}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md">
                <Play className="ms-0.5 h-6 w-6 fill-current" />
              </span>
            </span>
          </>
        ) : null}
        <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-full border border-white/25 bg-black/45 px-5 py-3 text-sm font-medium text-white shadow-lg backdrop-blur-md md:inset-x-4 md:bottom-4">
          <span className="truncate">{asset.title}</span>
          <span className="flex shrink-0 items-center gap-1.5">
            {!asset.image && watch}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-[var(--dur-base)] ease-[var(--ease-land)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </span>
      </button>
    </div>
  );
}

export default function LayerOfProof() {
  const { work } = useDict();
  const [open, setOpenState] = useState<Asset | null>(null);
  const [from, setFrom] = useState<DOMRect | null>(null);
  const setOpen = (a: Asset | null, rect?: DOMRect) => {
    setFrom(rect ?? null);
    setOpenState(a);
  };

  return (
    <section id="work" className="py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <Land className="max-w-3xl mb-10 md:mb-14">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">{work.title}</h2>
          <p className="text-muted-foreground text-base md:text-lg">{work.sub}</p>
        </Land>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {featured.map((a, i) => (
            <Tile key={a.id} asset={a} watch={work.watch} onOpen={(a, r) => setOpen(a, r)} eager={i < 2} />
          ))}
        </div>

        <div className="mt-16 md:mt-20">
          <h3 className="mb-6 text-2xl md:text-3xl font-bold tracking-tight">{work.more}</h3>
          <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 scrollbar-hide">
            {moreAll.map((a) => (
              <Tile key={a.id} asset={a} watch={work.watch} onOpen={(a, r) => setOpen(a, r)} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]" />
            ))}
          </div>
        </div>
      </div>

      <Player asset={open} from={from} onClose={() => setOpen(null)} />
    </section>
  );
}

/**
 * Full-screen player that grows out of the tile you clicked: it starts at the tile's
 * size and position and zooms slowly up to full size, then shrinks back on close.
 */
function Player({ asset, from, onClose }: { asset: Asset | null; from: DOMRect | null; onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const isOpen = !!asset;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // Start transform: map the final centred box back onto the clicked tile.
  const start = (() => {
    if (!from || reduce || typeof window === "undefined") return { opacity: 0, scale: 0.96, x: 0, y: 0 };
    const W = Math.min(window.innerWidth * 0.96, 1152);
    const H = window.innerHeight * 0.9;
    return {
      opacity: 0.4,
      scale: Math.max(from.width / W, from.height / H),
      x: from.left + from.width / 2 - window.innerWidth / 2,
      y: from.top + from.height / 2 - window.innerHeight / 2,
    };
  })();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <AnimatePresence>
      {asset && (
        <motion.div
          key="player"
          className="fixed inset-0 z-[100] flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={asset.title}
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.5 }}
          />
          <motion.div
            className="relative flex h-[90vh] w-[96vw] max-w-6xl items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black"
            initial={start}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={start}
            transition={{ duration: reduce ? 0 : 0.75, ease }}
          >
            {asset.video && (
              <video src={asset.full ?? asset.video} poster={asset.poster} autoPlay controls playsInline preload="auto" className="max-h-full max-w-full" />
            )}
            {asset.image && <img src={asset.image} alt={asset.title} className="max-h-full max-w-full object-contain" />}
            {asset.iframe && (
              <iframe
                src={`https://www.youtube.com/embed/${ytId(asset.iframe)}?autoplay=1&rel=0`}
                title={asset.title}
                className="h-full w-full"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                style={{ border: "none" }}
              />
            )}
            <button
              onClick={onClose}
              aria-label="Close"
              autoFocus
              className="absolute top-4 end-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
