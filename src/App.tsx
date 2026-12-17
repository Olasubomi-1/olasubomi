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

const LegacyInsightRedirect = () => {
  const { slug } = useParams();
  const fixed = slug === "how-i-built-the-whatsgaming-fc-26-promo" ? "how-we-built-the-whatsgaming-fc-26-promo" : slug;
  return <Navigate to={`/blog/${fixed}`} replace />;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/insights" element={<Navigate to="/blog" replace />} />
            <Route path="/insights/:slug" element={<LegacyInsightRedirect />} />
            <Route path="/quote" element={<QuotePage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
