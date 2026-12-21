import Land from "@/components/Land";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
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
const FEATURED = [31, 24, 28, 25, 29, 30, 26, 1];
const featured = FEATURED.map(byId).filter(Boolean) as Asset[];
/** Everything not featured above, every format: own videos first, then YouTube pieces and stills. */
const moreAll = categories.flatMap((c) => c.assets).filter((a) => !FEATURED.includes(a.id)).sort((a, b) => Number(!!b.video) - Number(!!a.video));

const ytId = (src: string) => src.match(/embed\/([\w-]{11})/)?.[1] ?? "";

function Tile({ asset, watch, onOpen, eager, className = "" }: { asset: Asset; watch: string; onOpen: (a: Asset) => void; eager?: boolean; className?: string }) {
  return (
    <div className={`group ${className}`}>
      <button
        type="button"
        onClick={() => onOpen(asset)}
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
  const [open, setOpen] = useState<Asset | null>(null);
  const [filter, setFilter] = useState(-1); // -1 = all
  const chips = [work.all, ...work.tabs];

  return (
    <section id="work" className="py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <Land className="max-w-3xl mb-10 md:mb-14">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">{work.title}</h2>
          <p className="text-muted-foreground text-base md:text-lg">{work.sub}</p>
        </Land>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {featured.map((a, i) => (
            <Tile key={a.id} asset={a} watch={work.watch} onOpen={setOpen} eager={i < 2} />
          ))}
        </div>

        <div className="mt-16 md:mt-24">
          <h3 className="mb-5 text-2xl md:text-4xl font-bold tracking-tight">{work.more}</h3>
          <div className="mb-8 flex flex-wrap gap-2.5" role="group" aria-label={work.tabsLabel}>
            {chips.map((label, i) => {
              const value = i - 1;
              const active = filter === value;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(value)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-[var(--dur-quick)] ${
                    active ? "bg-foreground text-background" : "border border-border/60 text-muted-foreground hover:text-foreground hover:border-foreground/40"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(filter < 0 ? moreAll : categories[filter].assets).map((a) => (
              <Tile key={`${filter}-${a.id}`} asset={a} watch={work.watch} onOpen={setOpen} />
            ))}
          </div>
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={() => setOpen(null)}>
        <DialogContent className="max-w-6xl w-[96vw] h-[90vh] p-0 bg-background/95 backdrop-blur-xl border-border/30">
          <DialogTitle className="sr-only">{open?.title}</DialogTitle>
          <button
            onClick={() => setOpen(null)}
            aria-label="Close"
            className="absolute top-4 end-4 z-50 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border/30 flex items-center justify-center hover:bg-card transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-full h-full flex items-center justify-center p-4 md:p-6">
            {open?.video && (
              <video src={open.full ?? open.video} autoPlay controls playsInline preload="auto" className="max-w-full max-h-full rounded-xl" />
            )}
            {open?.image && <img src={open.image} alt={open.title} className="max-w-full max-h-full rounded-xl object-contain" />}
            {open?.iframe && (
              <iframe
                src={`https://www.youtube.com/embed/${ytId(open.iframe)}?autoplay=1&rel=0`}
                title={open.title}
                className="w-full h-full rounded-xl"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                style={{ border: "none" }}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
