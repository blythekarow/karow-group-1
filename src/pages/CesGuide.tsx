import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadSignupForm from "@/components/LeadSignupForm";
import { Button } from "@/components/ui/button";
import headshot from "@/assets/blythe-headshot-new.png";
import dinnerInvite from "@/assets/ces-dinner-invite.jpg";
import InterestedInMore from "@/components/InterestedInMore";

const WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/26739173/46f615q/";

const CesGuide = () => {
  const [submitted, setSubmitted] = useState(false);

  // Direct link to the dinner invitation: /ces#dinner
  useEffect(() => {
    if (window.location.hash === "#dinner") {
      setSubmitted(true);
      window.setTimeout(() => {
        document.getElementById("dinner")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          {!submitted ? (
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                The Device Files CES Health Tech Guide
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Where the health tech is at CES 2027, how to get around the Venetian, and the
                after-hours events worth getting into. CES runs January 6 to 9, 2027.
              </p>
              <div className="flex items-center gap-3 mb-10">
                <img
                  src={headshot}
                  alt="Blythe Karow"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <span className="font-medium text-foreground">By Blythe Karow</span>
              </div>
              <div className="rounded-lg border border-border bg-card p-6 md:p-8">
                <LeadSignupForm
                  source="ces-guide"
                  buttonLabel="Get the free guide"
                  onSuccess={() => {
                    setSubmitted(true);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Your guide is on its way.
              </h1>
              <p className="text-lg text-muted-foreground mb-12">
                The CES Health Tech Guide is being sent to your email now. If it has not
                arrived in a few minutes, check your spam folder.
              </p>

              <div id="dinner" className="scroll-mt-28 rounded-lg border border-border bg-card overflow-hidden">
                <img
                  src={dinnerInvite}
                  alt="The Device Files Thought Leadership Series dinner invitation, CES 2027"
                  className="w-full object-cover"
                />
                <div className="p-6 md:p-8">
                  <p className="text-lg text-foreground mb-6">
                    The Device Files Thought Leadership Series dinner, Wednesday, January 6, 7 PM,
                    at Chica in Las Vegas. A private, invite-only dinner on wearables and the
                    future of remote patient monitoring, with thought leaders across regulatory,
                    healthcare, and tech.
                  </p>
                  <Button asChild>
                    <a href="https://luma.com/7f7bs6sf?tk=s05Ytv" target="_blank" rel="noopener noreferrer">Request an invite</a>
                  </Button>
                </div>
              </div>

              <InterestedInMore />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CesGuide;
