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
import baselInvite from "@/assets/basel-dinner-invite.jpg";

const DEVICE_FILES_LINK = "https://www.linkedin.com/company/the-device-files/";

// Add past issues here once there are any; the section only renders when this list has entries.
const pastSpotlights: {
  month: string;
  topic: string;
  description: string;
  reportUrl: string;
}[] = [];
// Past-issue report links go in the list above once issues exist.

const Spotlight = () => {
  const [reportDone, setReportDone] = useState(false);
  const [reportLead, setReportLead] = useState<LeadFormData | null>(null);
  const [waitlistJoined, setWaitlistJoined] = useState(false);
  const [waitlistSubmitting, setWaitlistSubmitting] = useState(false);
  const [webinarJoined, setWebinarJoined] = useState(false);
  const [webinarSubmitting, setWebinarSubmitting] = useState(false);

  const registerForRoundtable = async () => {
    if (!reportLead) return;
    setWebinarSubmitting(true);
    try {
      const data = new URLSearchParams({
        formType: "spotlight-roundtable",
        name: reportLead.name,
        email: reportLead.email,
        company: reportLead.company,
        role: reportLead.role,
        convergence_newsletter: "yes",
      });
      await fetch("/api/lead?hook=main&" + data.toString(), { method: "GET" });
      setWebinarJoined(true);
    } finally {
      setWebinarSubmitting(false);
    }
  };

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
      await fetch("/api/lead?hook=main&" + data.toString(), { method: "GET" });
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
                      hook="spotlight"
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
                    <p className="text-muted-foreground mb-2">
                      The Spotlight: Cardiac Wearables is being sent to your email now. If it
                      has not arrived in a few minutes, check your spam folder.
                    </p>
                    <div className="mb-6 rounded-lg border border-primary/50 bg-primary/10 p-6">
                      <h3 className="text-lg font-semibold text-foreground mb-1">
                        Join the live roundtable.
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Thursday, January 28, 12 PM ET. Hosted by Blythe Karow, with top
                        industry voices in cardiac wearables and live Q&amp;A.
                      </p>
                      {!webinarJoined ? (
                        <Button onClick={registerForRoundtable} disabled={webinarSubmitting}>
                          {webinarSubmitting ? "Registering..." : "Register for the roundtable"}
                        </Button>
                      ) : (
                        <p className="font-medium text-foreground">
                          You are registered. The joining details will arrive by email before
                          Thursday, January 28.
                        </p>
                      )}
                    </div>
                    <div className="mb-6 rounded-lg border border-border bg-card overflow-hidden">
                      <img
                        src={baselInvite}
                        alt="The Device Files Thought Leadership Dinner invitation, Health.Tech Basel 2027"
                        className="w-full object-cover"
                      />
                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-foreground mb-1">
                          Going to Health.Tech Basel?
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          Join us for The Device Files Thought Leadership Dinner, Wednesday,
                          March 3, 6:30 PM, at Hotel Krafft on the Rhine. Private and invite
                          only.
                        </p>
                        <Button asChild>
                          <a href="https://luma.com/41fvb3c8" target="_blank" rel="noopener noreferrer">
                            Request an invite
                          </a>
                        </Button>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-6">
                      Every monthly spotlight is powered by WISE-R business intelligence.
                    </p>
                    <div className="rounded-lg border border-primary/50 bg-primary/10 p-6">
                      <h3 className="text-lg font-semibold text-foreground mb-1">
                        Expert policy analysis, powered by advanced business intelligence
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        A members-only weekly briefing that tracks FDA, CMS, and other federal
                        policy changes for healthtech companies and investors.
                      </p>
                      <p className="text-muted-foreground mb-4">
                        The Karow Advisory Group is partnering with the WISE-R intelligence
                        platform, used by groups like the U.S. Department of Defense and the
                        Milken Institute, to provide you the perfect combination of niche
                        policy insights powered by a world-leading business intelligence
                        platform.
                      </p>
                      <p className="font-semibold text-foreground mb-3">
                        Policy updates built for commercial decisions.
                      </p>
                      <p className="font-medium text-foreground mb-2">What you get</p>
                      <ul className="list-disc pl-5 text-muted-foreground space-y-1 mb-4">
                        <li>Weekly updates on the policy changes that affect your company</li>
                        <li>
                          A plain-language read on each change, including who it affects and
                          how to respond
                        </li>
                        <li>Alerts when a proposed rule moves toward a final decision</li>
                      </ul>
                      <p className="text-muted-foreground mb-4">
                        Join the waitlist to get early access and founding subscriber pricing.
                      </p>
                      {!waitlistJoined ? (
                        <>
                          <Button onClick={joinWaitlist} disabled={waitlistSubmitting}>
                            {waitlistSubmitting ? "Joining..." : "Join the waitlist"}
                          </Button>
                          <p className="text-sm text-muted-foreground mt-2">
                            No payment now. We&apos;ll email you before launch.
                          </p>
                        </>
                      ) : (
                        <p className="font-medium text-foreground">
                          You are on the waitlist. We&apos;ll email you before launch.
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
