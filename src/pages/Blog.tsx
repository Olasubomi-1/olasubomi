import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { Link } from "react-router-dom";
import { insightPosts, localizePost } from "@/data/insights";
import { useDict, useLang, useLocalePath } from "@/i18n";

const BlogPage = () => {
  const { blog } = useDict();
  const { lang } = useLang();
  const lp = useLocalePath();
  const posts = insightPosts.map((p) => localizePost(p, lang));
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{blog.title}</h1>
            <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
              {blog.pageSub}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-24 md:pb-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {posts.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Link
                  to={lp(`/blog/${post.slug}`)}
                  className="block glass rounded-2xl border border-border/30 overflow-hidden hover-lift transition-all duration-300 group"
                >
                  <div className="aspect-video bg-muted/30 overflow-hidden">
                    {post.cover && (
                      <img
                        src={post.cover}
                        alt={post.coverAlt ?? post.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="secondary" className="text-xs bg-primary/10 text-primary border-0">
                        {post.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{post.date}</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors text-start">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3 text-start">{post.excerpt}</p>
                    <span className="text-primary text-sm font-medium group-hover:translate-x-1 rtl:group-hover:-translate-x-1 inline-block transition-transform">
                      {blog.readMore} {lang === "he" ? "←" : "→"}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
