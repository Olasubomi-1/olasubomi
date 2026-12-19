import Land from "@/components/Land";
import { useState, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { X, Search, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import FastVideo from "@/components/FastVideo";
import { useDict, useLang } from "@/i18n";
import { LANG_INFO } from "@/i18n/config";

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


/* ── Video/Iframe Slider ── */
function CategorySlider({ category, index }: { category: Category; index: number }) {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLang();
  const autoplay = useMemo(
    () => prefersReducedMotion ? [] : [Autoplay({ delay: 4000 + index * 1000, stopOnInteraction: true, stopOnMouseEnter: true })],
    [index, prefersReducedMotion]
  );
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: true, direction: LANG_INFO[lang].dir },
    autoplay
  );
  const [expandedMedia, setExpandedMedia] = useState<{ src: string; type: "video" | "iframe" } | null>(null);
  const [unmutedVideos, setUnmutedVideos] = useState<Record<number, boolean>>({});

  const getIframeSrc = (asset: Asset) => {
    if (!asset.iframe || !unmutedVideos[asset.id]) return asset.iframe;
    return asset.iframe.replace("mute=1", "mute=0");
  };

  const handleClick = (asset: Asset) => {
    if (asset.video) setExpandedMedia({ src: asset.full ?? asset.video, type: "video" });
    else if (asset.iframe) setExpandedMedia({ src: asset.iframe, type: "iframe" });
  };

  return (
    <>
      <Land>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {category.assets.map((asset, i) => (
            <div
              key={asset.id}
              className="group flex-[0_0_80%] sm:flex-[0_0_55%] md:flex-[0_0_42%] lg:flex-[0_0_32%] min-w-0 ps-6"
            >
              <div className="step-trail relative overflow-hidden rounded-2xl border border-border/30" role="group" aria-label={asset.title}>
                <div className="aspect-[4/5] overflow-hidden bg-card">
                  {asset.iframe ? (
                    <iframe
                      src={getIframeSrc(asset)}
                      className="w-full h-full object-cover pointer-events-none"
                      title={asset.title}
                      loading="lazy"
                      allow="autoplay; encrypted-media"
                      allowFullScreen
                      style={{ border: "none" }}
                    />
                  ) : asset.video ? (
                    <FastVideo src={asset.video} poster={asset.poster} eager={i < 3} className="w-full h-full object-cover" />
                  ) : null}
                </div>
                {asset.iframe && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    aria-label={unmutedVideos[asset.id] ? `Mute ${asset.title}` : `Unmute ${asset.title}`}
                    title={unmutedVideos[asset.id] ? "Mute video" : "Unmute video"}
                    className="absolute end-3 top-3 z-20 h-9 w-9 rounded-full border border-border/40 bg-background/80 backdrop-blur-sm"
                    onClick={(event) => {
                      event.stopPropagation();
                      setUnmutedVideos((current) => ({ ...current, [asset.id]: !current[asset.id] }));
                    }}
                  >
                    {unmutedVideos[asset.id] ? <Volume2 /> : <VolumeX />}
                  </Button>
                )}
                <button
                  type="button"
                  aria-label={`Open ${asset.title}`}
                  onClick={() => handleClick(asset)}
                  className="absolute inset-0 z-10 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                />
              </div>
              <p className="mt-3 text-sm font-medium text-foreground">{asset.title}</p>
            </div>
          ))}
        </div>
      </div>
      </Land>

      <Dialog open={!!expandedMedia} onOpenChange={() => setExpandedMedia(null)}>
        <DialogContent className="max-w-5xl w-[95vw] h-[90vh] p-0 bg-background/95 backdrop-blur-xl border-border/30">
          <button
            onClick={() => setExpandedMedia(null)}
            className="absolute top-4 end-4 z-50 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border/30 flex items-center justify-center hover:bg-card transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-full h-full flex items-center justify-center p-6">
            {expandedMedia?.type === "video" && (
              <video src={expandedMedia.src} autoPlay loop controls playsInline preload="auto" className="max-w-full max-h-full rounded-xl" />
            )}
            {expandedMedia?.type === "iframe" && (
              <iframe
                src={expandedMedia.src.replace("mute=1", "mute=0")}
                className="w-full h-full rounded-xl"
                allow="autoplay; encrypted-media"
                allowFullScreen
                style={{ border: "none" }}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ── Image/Video Gallery with lightbox ── */
function ImageGallery({ category }: { category: Category }) {
  const prefersReducedMotion = useReducedMotion();
  const [lightbox, setLightbox] = useState<{ src: string; type: "image" | "video" } | null>(null);

  const handleClick = (asset: Asset) => {
    if (asset.video) {
      setLightbox({ src: asset.full ?? asset.video, type: "video" });
    } else if (asset.image) {
      setLightbox({ src: asset.image, type: "image" });
    }
  };

  return (
    <>
      <div className="flex overflow-x-auto pb-4 pt-2 scrollbar-hide">
        {category.assets.map((asset) => (
          <motion.div
            key={asset.id}
            role="button"
            tabIndex={0}
            aria-label={`View ${asset.title}`}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handleClick(asset);
              }
            }}
            className="flex-shrink-0 w-[280px] md:w-[320px] ps-6 first:ps-0 group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            onClick={() => handleClick(asset)}
          >
            <div className="step-trail relative overflow-hidden rounded-2xl border border-border/30">
              <div className="aspect-square overflow-hidden bg-card">
                {asset.video ? (
                  <FastVideo
                    src={asset.video}
                    poster={asset.poster}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={asset.image}
                    alt={asset.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Search className="w-6 h-6 text-foreground" />
              </div>
            </div>
            <p className="mt-3 text-sm font-medium text-foreground">{asset.title}</p>
          </motion.div>
        ))}
      </div>

      <Dialog open={!!lightbox} onOpenChange={() => setLightbox(null)}>
        <DialogContent className="max-w-4xl w-[95vw] p-0 bg-background/95 backdrop-blur-xl border-border/30">
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 end-4 z-50 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border/30 flex items-center justify-center hover:bg-card transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="p-6 flex items-center justify-center">
            {lightbox?.type === "image" && (
              <img src={lightbox.src} alt="" className="w-full h-auto rounded-xl" />
            )}
            {lightbox?.type === "video" && (
              <video src={lightbox.src} autoPlay loop controls playsInline className="max-w-full max-h-[80vh] rounded-xl" />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ── Main Section ── */
export default function LayerOfProof() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState(0);
  const { work } = useDict();
  const tabLabels = work.tabs;

  return (
    <section id="work" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/[0.05] rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <Land className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">{work.title}</h2>
          <p className="text-muted-foreground text-base md:text-lg">
            {work.sub}
          </p>
        </Land>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-12" role="tablist" aria-label={work.tabsLabel}>
          {tabLabels.map((label, i) => (
            <button
              key={label}
              role="tab"
              id={`portfolio-tab-${i}`}
              aria-selected={activeTab === i}
              aria-controls="portfolio-panel"
              onClick={() => setActiveTab(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === i
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "border border-border/40 text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <motion.div
          id="portfolio-panel"
          role="tabpanel"
          aria-labelledby={`portfolio-tab-${activeTab}`}
          tabIndex={0}
          key={activeTab}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {activeTab === 3 ? (
            <ImageGallery category={categories[3]} />
          ) : (
            <CategorySlider category={categories[activeTab]} index={activeTab} />
          )}
        </motion.div>
      </div>
    </section>
  );
}
