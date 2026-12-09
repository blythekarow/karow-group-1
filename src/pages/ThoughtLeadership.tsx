import { useMemo } from "react";
import usePageSEO from "@/hooks/use-page-seo";
import Navbar from "@/components/Navbar";
import ThoughtLeadershipHero from "@/components/thought-leadership/ThoughtLeadershipHero";
import SummitSection from "@/components/thought-leadership/SummitSection";
import BlytheSpotlight from "@/components/thought-leadership/BlytheSpotlight";
import NewsletterSignup from "@/components/thought-leadership/NewsletterSignup";
import SpeakingSection from "@/components/thought-leadership/SpeakingSection";
import ConvergenceNewsletterSection from "@/components/thought-leadership/ConvergenceNewsletterSection";
import SpotlightPromoSection from "@/components/thought-leadership/SpotlightPromoSection";
import Footer from "@/components/Footer";

const ThoughtLeadership = () => {
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Insights & Thought Leadership",
    "description": "Articles, the Convergence newsletter, and The Spotlight monthly report from The Device Files, with speaking and the Thought Leadership Series.",
    "publisher": {
      "@type": "Organization",
      "name": "The Karow Advisory Group",
      "url": "https://thekarowgroup.com"
    }
  }), []);

  usePageSEO({
    title: "Insights & Thought Leadership | The Karow Advisory Group",
    description: "Articles, the Convergence newsletter, and The Spotlight monthly report from The Device Files, with speaking and the Thought Leadership Series.",
    jsonLd,
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <ThoughtLeadershipHero />
      <ConvergenceNewsletterSection />
      <SpotlightPromoSection />
      <BlytheSpotlight />
      <SpeakingSection />
      <SummitSection />
      <NewsletterSignup />
      <Footer />
    </div>
  );
};

export default ThoughtLeadership;
