import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadSignupForm, { LeadFormData } from "@/components/LeadSignupForm";
import { Button } from "@/components/ui/button";
import InterestedInMore from "@/components/InterestedInMore";
import { FileText, CalendarDays, ArrowRight } from "lucide-react";
import headshot from "@/assets/blythe-headshot-new.png";
import karowLogo from "@/assets/logo.png";
import vitalfriendLogo from "@/assets/vitalfriend-logo.png";

const DEVICE_FILES_LINK = "https://www.linkedin.com/company/the-device-files/";

// Add past issues here once there are any; the section only renders when this list has entries.
const pastSpotlights: {
  month: string;
  topic: string;
  description: string;
  reportUrl: string;
}[] = [];
// Past-issue report links go in the list above once issues exist.

const WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/26739173/46f615q/";

const Spotlight = () => {
  const [reportDone, setReportDone] = useState(false);
  const [reportLead, setReportLead] = useState<LeadFormData | null>(null);
  const [waitlistJoined, setWaitlistJoined] = useState(false);
  const [waitlistSubmitting, setWaitlistSubmitting] = useState(false);

  const joinWaitlist = async () => {
    if (!reportLead) return;
    setWaitlistSubmitting(true);
    try {
      const data = new URLSearchParams({
        formType: "publication-waitlist",
        name: reportLead.name,
        email: reportLead.email,
        company: reportLead.company,
        role: reportLead.role,
        convergence_newsletter: "yes",
      });
      await fetch(WEBHOOK_URL + "?" + data.toString(), { method: "GET", mode: "no-cors" });
      setWaitlistJoined(true);
    } finally {
      setWaitlistSubmitting(false);
    }
  };
  const [roundtableDone, setRoundtableDone] = useState(false);

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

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
              <div id="report" className="scroll-mt-28 rounded-lg border border-border bg-card p-6 md:p-8">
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
                      onSuccess={(lead) => {
                        setReportLead(lead);
                        setReportDone(true);
                      }}
                    />
                  </>
                ) : (
                  <>
                    <h2 className="text-xl font-semibold text-foreground mb-2">
                      Your report is on its way.
                    </h2>
                    <p className="text-muted-foreground">
                      The Spotlight: Cardiac Wearables is being sent to your email now. If it
                      has not arrived in a few minutes, check your spam folder.
                    </p>
                    <div className="mt-6 rounded-lg border border-primary/50 bg-primary/10 p-5">
                      {!waitlistJoined ? (
                        <>
                          <h3 className="font-semibold text-foreground mb-1">
                            One more thing.
                          </h3>
                          <p className="text-muted-foreground mb-4">
                            A new publication from The Device Files launches this summer.
                            Join the waitlist and you will be the first to know.
                          </p>
                          <Button onClick={joinWaitlist} disabled={waitlistSubmitting}>
                            {waitlistSubmitting ? "Joining..." : "Join the waitlist"}
                          </Button>
                        </>
                      ) : (
                        <p className="font-medium text-foreground">
                          You are on the waitlist. You will hear from us before the launch.
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Register for the roundtable */}
              <div id="roundtable" className="scroll-mt-28 rounded-lg border border-border bg-card p-6 md:p-8">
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
                <img
                  src={vitalfriendLogo}
                  alt="VitalFriend"
                  className="h-12 w-auto object-contain"
                />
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
