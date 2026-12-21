import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import Navigation from "@/components/Navigation";
import CTAFooter from "@/components/CTAFooter";
import { insightPosts, localizePost, POST_LABELS, type PostBlock } from "@/data/insights";
import { useDict, useLang, useLocalePath } from "@/i18n";

function Block({ block, lp, labels }: { block: PostBlock; lp: (p: string) => string; labels: (typeof POST_LABELS)[string] }) {
  switch (block.type) {
    case "h2":
      return <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground pt-8">{block.text}</h2>;
    case "h3":
      return <h3 className="text-lg md:text-xl font-semibold tracking-tight text-foreground pt-3">{block.text}</h3>;
    case "p":
      return <p>{block.text}</p>;
    case "list": {
      const L = block.ordered ? "ol" : "ul";
      return (
        <L className={`${block.ordered ? "list-decimal" : "list-disc"} ps-6 space-y-2 marker:text-primary`}>
          {block.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </L>
      );
    }
    case "img":
      return (
        <figure className="my-2">
          <img
            src={block.src}
            alt={block.alt}
            loading="lazy"
            decoding="async"
            width={1920}
            height={1080}
            className="w-full h-auto rounded-2xl border border-border/30"
          />
          {block.caption && <figcaption className="mt-3 text-sm text-muted-foreground">{block.caption}</figcaption>}
        </figure>
      );
    case "video": {
      const src = block.src;
      return (
        <figure className="my-2">
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-border/30 bg-muted/30">
            {src ? (
              <video
                src={src}
                poster={block.poster}
                controls
                playsInline
                preload="none"
                title={block.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <>
                {block.poster && <img src={block.poster} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-40" />}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-foreground">
                  <span className="w-14 h-14 rounded-full bg-background/80 border border-border/40 flex items-center justify-center">
                    <Play className="w-5 h-5 text-primary" />
                  </span>
                  <span className="text-sm font-medium bg-background/80 rounded-full px-3 py-1">{block.title}: video coming soon</span>
                </div>
              </>
            )}
          </div>
          {block.caption && <figcaption className="mt-3 text-sm text-muted-foreground">{block.caption}</figcaption>}
          {block.transcript && (
            <details className="mt-3 rounded-xl border border-border/30 bg-muted/20 px-4 py-3 text-sm">
              <summary className="cursor-pointer font-medium text-foreground">{labels.voiceover}</summary>
              {labels.voiceoverNote && <p className="mt-2 text-xs text-muted-foreground">{labels.voiceoverNote}</p>}
              <p lang="en" dir="ltr" className="mt-2 text-muted-foreground leading-relaxed text-start">{block.transcript}</p>
            </details>
          )}
        </figure>
      );
    }
    case "table":
      return (
        <div className="my-2 overflow-x-auto rounded-2xl border border-border/30">
          <table className="w-full text-sm md:text-base text-start">
            {block.caption && <caption className="caption-bottom pt-3 pb-1 text-sm text-muted-foreground">{block.caption}</caption>}
            <thead className="bg-muted/30">
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 text-start font-semibold text-foreground whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((r, i) => (
                <tr key={i} className="border-t border-border/30">
                  {r.map((c, j) => (
                    <td key={j} className={`px-4 py-3 align-top ${j === 0 ? "font-medium text-foreground whitespace-nowrap" : ""}`}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "facts":
      return (
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 rounded-2xl border border-border/30 bg-muted/20 p-6 my-2">
          {block.items.map((it) => (
            <div key={it.label}>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">{it.label}</dt>
              <dd className="text-foreground font-medium mt-1">{it.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "faq":
      return (
        <section aria-labelledby="faq" className="pt-8">
          <h2 id="faq" className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-5">
            {labels.faq}
          </h2>
          <div className="space-y-5">
            {block.items.map((it) => (
              <div key={it.q}>
                <h3 className="text-base md:text-lg font-semibold text-foreground">{it.q}</h3>
                <p className="mt-1">{it.a}</p>
              </div>
            ))}
          </div>
        </section>
      );
    case "cta":
      return (
        <div className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-8">
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">{block.title}</h2>
          <p className="mt-2">{block.text}</p>
          <Link
            to={lp(block.to)}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            {block.button} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      );
  }
}

const BlogPost = () => {
  const { slug } = useParams();
  const { blog } = useDict();
  const { lang } = useLang();
  const found = insightPosts.find((p) => p.slug === slug);
  const post = found ? localizePost(found, lang) : undefined;
  const labels = POST_LABELS[lang] ?? POST_LABELS.en;
  const lp = useLocalePath();

  if (!post) return <Navigate to={lp("/blog")} replace />;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <article className="pt-32 pb-24 md:pt-40">
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link to={lp("/blog")} className="inline-flex items-center gap-2 text-primary text-sm mb-8 hover:underline">
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" /> {blog.back}
            </Link>
            <div className="text-start">
              <p className="text-primary text-sm font-medium mb-3">{post.category}</p>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-balance">{post.title}</h1>
              <p className="text-muted-foreground text-sm mb-8">
                {post.published ? <time dateTime={post.published}>{post.date}</time> : post.date} · {post.readTime}
              </p>
              {post.cover && (
                <img
                  src={post.cover}
                  alt={post.coverAlt ?? post.title}
                  width={1200}
                  height={675}
                  fetchPriority="high"
                  className="w-full h-auto rounded-2xl border border-border/30 mb-10"
                />
              )}
              <div className="max-w-none text-foreground/80 text-base md:text-lg leading-relaxed space-y-5">
                {post.blocks
                  ? post.blocks.map((b, i) => <Block key={i} block={b} lp={lp} labels={labels} />)
                  : post.body.map((para, i) => <p key={i}>{para}</p>)}
              </div>
            </div>
          </motion.div>
        </div>
      </article>
      <CTAFooter />
    </div>
  );
};

export default BlogPost;
