import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadSignupForm from "@/components/LeadSignupForm";
import InterestedInMore from "@/components/InterestedInMore";
import { Button } from "@/components/ui/button";
import { Download, FileText, CalendarDays, ArrowRight } from "lucide-react";
import headshot from "@/assets/blythe-headshot-new.png";
import karowLogo from "@/assets/logo.png";

// Placeholder until the final report PDF is ready (January 1).
const REPORT_PDF_URL = "/downloads/the-spotlight-cardiac-wearables.pdf";
// Swap for The Device Files LinkedIn page address when Blythe sends it.
const DEVICE_FILES_LINK = "https://thedevicefiles.substack.com";

// Add past issues here once there are any; the section only renders when this list has entries.
const pastSpotlights: {
  month: string;
  topic: string;
  description: string;
  reportUrl: string;
}[] = [];

const Spotlight = () => {
  const [reportDone, setReportDone] = useState(false);
  const [roundtableDone, setRoundtableDone] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              The Spotlight: Cardiac Wearables
            </h1>
            <p className="text-lg text-muted-foreground mb-6 max-w-3xl">
              58 market-moving events, the companies and people moving the market, and the
              outlook for 2027. A free monthly industry report from{" "}
              <a
                href={DEVICE_FILES_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                The Device Files
              </a>
              .
            </p>
            <div className="flex items-center gap-3 mb-10">
              <img
                src={headshot}
                alt="Blythe Karow"
                className="h-12 w-12 rounded-full object-cover"
              />
              <span className="font-medium text-foreground">By Blythe Karow</span>
            </div>

            <div className="grid gap-8 lg:grid-cols-2 items-start">
              {/* Get the report */}
              <div className="rounded-lg border border-border bg-card p-6 md:p-8">
                {!reportDone ? (
                  <>
                    <div className="flex items-start gap-3 mb-6">
                      <FileText className="h-5 w-5 text-primary mt-1 shrink-0" />
                      <div>
                        <h2 className="text-xl font-semibold text-foreground">
                          Get the report
                        </h2>
                        <p className="text-muted-foreground">49 pages, free.</p>
                      </div>
                    </div>
                    <LeadSignupForm
                      source="spotlight-cardiac-wearables"
                      buttonLabel="Get the free report"
                      onSuccess={() => setReportDone(true)}
                    />
                  </>
                ) : (
                  <>
                    <h2 className="text-xl font-semibold text-foreground mb-4">
                      Your report is ready.
                    </h2>
                    <Button asChild>
                      <a href={REPORT_PDF_URL} download>
                        <Download className="h-5 w-5 mr-2" />
                        Download The Spotlight: Cardiac Wearables
                      </a>
                    </Button>
                  </>
                )}
              </div>

              {/* Register for the roundtable */}
              <div className="rounded-lg border border-border bg-card p-6 md:p-8">
                {!roundtableDone ? (
                  <>
                    <div className="flex items-start gap-3 mb-6">
                      <CalendarDays className="h-5 w-5 text-primary mt-1 shrink-0" />
                      <div>
                        <h2 className="text-xl font-semibold text-foreground">
                          Register for the live roundtable
                        </h2>
                        <p className="text-muted-foreground">
                          Thursday, January 28, 12 PM ET. Hosted by Blythe Karow. Join top
                          industry voices in cardiac wearables. Live Q&A.
                        </p>
                      </div>
                    </div>
                    <LeadSignupForm
                      source="spotlight-roundtable"
                      buttonLabel="Register for the roundtable"
                      onSuccess={() => setRoundtableDone(true)}
                    />
                  </>
                ) : (
                  <>
                    <h2 className="text-xl font-semibold text-foreground mb-2">
                      You are registered.
                    </h2>
                    <p className="text-muted-foreground">
                      The joining details for the roundtable will arrive by email before
                      Thursday, January 28.
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Sponsors */}
            <div className="mt-14">
              <p className="text-sm uppercase tracking-[2px] text-muted-foreground font-semibold mb-6">
                Sponsors
              </p>
              <div className="flex flex-wrap items-center gap-10">
                {/* Swap this tile for the VitalFriend logo when Blythe sends it. */}
                <div className="flex h-16 min-w-[180px] items-center justify-center rounded-md border border-border bg-card px-6 text-lg font-semibold text-foreground">
                  VitalFriend
                </div>
                <img
                  src={karowLogo}
                  alt="The Karow Advisory Group"
                  className="h-16 w-auto object-contain"
                />
              </div>
            </div>

            {reportDone && <InterestedInMore />}

            {pastSpotlights.length > 0 && (
              <div className="mt-20 border-t border-border pt-12">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Past Spotlights
                </h2>
                <p className="text-muted-foreground mb-8">
                  The Spotlight covers one area each month.
                </p>
                <div className="grid gap-6 sm:grid-cols-2">
                  {pastSpotlights.map((issue) => (
                    <a
                      key={issue.month}
                      href={issue.reportUrl}
                      className="group block rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-lg"
                    >
                      <p className="text-sm text-muted-foreground mb-1">{issue.month}</p>
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {issue.topic}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">{issue.description}</p>
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                        Read the report
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Spotlight;
