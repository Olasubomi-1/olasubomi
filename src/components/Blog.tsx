import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { insightPosts, localizePost } from "@/data/insights";
import { useDict, useLang, useLocalePath } from "@/i18n";


export default function Blog() {
  const { blog } = useDict();
  const lp = useLocalePath();
  const { lang } = useLang();
  const posts = insightPosts.map((raw) => localizePost(raw, lang)).map((p) => ({ slug: p.slug, title: p.title, description: p.excerpt, cover: p.cover, coverAlt: p.coverAlt }));
  return (
    <section id="blog" className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">{blog.title}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link to={lp(`/blog/${post.slug}`)} className="glass border border-border/30 rounded-2xl overflow-hidden h-full flex flex-col transition-colors duration-300 hover:border-primary/25 group cursor-pointer">
                {post.cover && (
                  <div className="aspect-[16/10] overflow-hidden bg-muted/30">
                    <img
                      src={post.cover}
                      alt={post.coverAlt ?? post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-land)] group-hover:scale-[1.04]"
                    />
                  </div>
                )}
                <div className="p-7 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold tracking-tight mb-3 group-hover:text-primary transition-colors text-start">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow text-start">
                  {post.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-primary text-sm font-medium">
                  {blog.readMore}
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to={lp("/blog")}
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            {blog.viewAll}
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
