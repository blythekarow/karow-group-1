import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadSignupForm from "@/components/LeadSignupForm";
import InterestedInMore from "@/components/InterestedInMore";
import { Button } from "@/components/ui/button";
import { Download, FileText, CalendarDays, ArrowRight } from "lucide-react";
import headshot from "@/assets/blythe-headshot-new.png";

// Placeholder until the final report PDF is ready (January 1).
const REPORT_PDF_URL = "/downloads/the-spotlight-cardiac-wearables.pdf";

// Add a new entry at the top of this list each month.
const pastSpotlights: {
  month: string;
  topic: string;
  description: string;
  reportUrl: string;
}[] = [
  {
    month: "January 2027",
    topic: "Cardiac Wearables",
    description:
      "58 market-moving events, the companies and people moving the market, and the outlook for 2027.",
    reportUrl: REPORT_PDF_URL,
  },
];

const Spotlight = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            {!submitted ? (
              <>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  The Spotlight: Cardiac Wearables
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  58 market-moving events, the companies and people moving the market, and the
                  outlook for 2027.
                </p>
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={headshot}
                    alt="Blythe Karow"
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <span className="font-medium text-foreground">By Blythe Karow</span>
                </div>
                <p className="text-sm text-muted-foreground mb-8">
                  Presented by VitalFriend. Sponsored by The Karow Advisory Group.
                </p>
                <div className="space-y-3 mb-10">
                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <p className="text-foreground">Report: 49 pages, free.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CalendarDays className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <p className="text-foreground">
                      Live roundtable: Thursday, January 28, 12 PM ET. Hosted by Blythe Karow.
                      Join top industry voices in cardiac wearables. Live Q&A.
                    </p>
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-card p-6 md:p-8">
                  <LeadSignupForm
                    source="spotlight-cardiac-wearables"
                    buttonLabel="Get the free report"
                    onSuccess={() => {
                      setSubmitted(true);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  />
                </div>
              </>
            ) : (
              <>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Your report is ready.
                </h1>
                <Button asChild size="lg">
                  <a href={REPORT_PDF_URL} download>
                    <Download className="h-5 w-5 mr-2" />
                    Download The Spotlight: Cardiac Wearables
                  </a>
                </Button>
                <InterestedInMore />
              </>
            )}
          </div>

          <div className="max-w-3xl mx-auto mt-20 border-t border-border pt-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Past Spotlights
            </h2>
            <p className="text-muted-foreground mb-8">
              The Spotlight is a free monthly industry report from The Device Files. Each month
              covers one area.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {pastSpotlights.map((issue) => (
                <a
                  key={issue.month}
                  href={issue.reportUrl}
                  className="group block rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-lg"
                >
                  <p className="text-sm text-muted-foreground mb-1">{issue.month}</p>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{issue.topic}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{issue.description}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                    Read the report
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Spotlight;
