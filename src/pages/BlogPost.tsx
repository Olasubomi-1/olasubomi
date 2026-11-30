import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import { insightPosts } from "@/data/insights";
import { useDict, useLang, useLocalePath } from "@/i18n";

const BlogPost = () => {
  const { slug } = useParams();
  const post = insightPosts.find((p) => p.slug === slug);
  const { blog } = useDict();
  const { lang } = useLang();
  const lp = useLocalePath();

  if (!post) return <Navigate to={lp("/blog")} replace />;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <section className="pt-32 pb-24 md:pt-40">
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to={lp("/blog")}
              className="inline-flex items-center gap-2 text-primary text-sm mb-8 hover:underline"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" /> {blog.back}
            </Link>
            {lang !== "en" && <p className="mb-4 text-sm text-muted-foreground">{blog.englishNote}</p>}
            <div lang="en" dir="ltr" className="text-start">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              {post.title}
            </h1>
            <p className="text-muted-foreground text-sm mb-10">{post.readTime}</p>
            <div className="prose prose-invert max-w-none text-foreground/80 leading-relaxed space-y-5">
              {post.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;