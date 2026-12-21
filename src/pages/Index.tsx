import Navigation from "@/components/Navigation";
import HeroRibbon from "@/components/HeroRibbon";
import IdeaSection from "@/components/IdeaSection";
import LayerOfProof from "@/components/LayerOfProof";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";
import SocialProofWall from "@/components/SocialProofWall";
import ClientLogos from "@/components/ClientLogos";
import Blog from "@/components/Blog";
import { BLOG_ENABLED } from "@/i18n/config";
import CTAFooter from "@/components/CTAFooter";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroRibbon />
      <IdeaSection />
      <LayerOfProof />
      <ServicesSection />
      <ProcessSection />
      <SocialProofWall />
      <ClientLogos />
      {BLOG_ENABLED && <Blog />}
      <CTAFooter />
    </div>
  );
};

export default Index;
