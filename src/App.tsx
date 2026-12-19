import { Toaster } from "@/components/ui/toaster";
import { TermsPage, PrivacyPage } from "./pages/Legal";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import { ThemeProvider } from "@/hooks/use-theme";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AboutPage from "./pages/About";
import BlogPage from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import QuotePage from "./pages/Quote";
import { LangLayout } from "@/i18n";
import { LANGS, DEFAULT_LANG, BLOG_ENABLED } from "@/i18n/config";

const LegacyInsightRedirect = () => {
  const { slug } = useParams();
  const fixed = slug === "how-i-built-the-whatsgaming-fc-26-promo" ? "how-we-built-the-whatsgaming-fc-26-promo" : slug;
  return <Navigate to={`/blog/${fixed}`} replace />;
};

const pageRoutes = () => [
  <Route key="home" index element={<Index />} />,
  <Route key="about" path="about" element={<AboutPage />} />,
  <Route key="blog" path="blog" element={BLOG_ENABLED ? <BlogPage /> : <Navigate to="/" replace />} />,
  <Route key="post" path="blog/:slug" element={BLOG_ENABLED ? <BlogPost /> : <Navigate to="/" replace />} />,
  <Route key="quote" path="quote" element={<QuotePage />} />,
  <Route key="terms" path="terms" element={<TermsPage />} />,
  <Route key="privacy" path="privacy" element={<PrivacyPage />} />,
  <Route key="nf" path="*" element={<NotFound />} />,
];

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* English lives at the root; every other language sits under its own prefix. */}
            <Route element={<LangLayout lang={DEFAULT_LANG} />}>
              {pageRoutes()}
              <Route path="insights" element={<Navigate to="/blog" replace />} />
              <Route path="insights/:slug" element={<LegacyInsightRedirect />} />
            </Route>
            {LANGS.filter((l) => l !== DEFAULT_LANG).map((l) => (
              <Route key={l} path={l} element={<LangLayout lang={l} />}>
                {pageRoutes()}
              </Route>
            ))}
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
