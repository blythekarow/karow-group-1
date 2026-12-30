import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadSignupForm, { LeadFormData } from "@/components/LeadSignupForm";
import { Button } from "@/components/ui/button";
import { FileText, ArrowRight } from "lucide-react";
import headshot from "@/assets/blythe-headshot-new.png";
import karowLogo from "@/assets/logo.png";
import vitalfriendLogo from "@/assets/vitalfriend-logo.png";
import reportPromo from "@/assets/spotlight-report-promo.jpg";
import kenNelson from "@/assets/panel-ken-nelson.jpg";
import scottDavie from "@/assets/panel-scott-davie.jpg";
import sherylNeelankavil from "@/assets/panel-sheryl-neelankavil.jpg";
import blytheKarowPanel from "@/assets/panel-blythe-karow.jpg";
import baselInvite from "@/assets/basel-dinner-invite.jpg";

const DEVICE_FILES_LINK = "https://www.linkedin.com/company/the-device-files/";

const ROUNDTABLE_REGISTER_URL =
  "https://us06web.zoom.us/webinar/register/WN_diVR1EJrSbm-pAOw1QryPg";

const panel = [
  {
    img: kenNelson,
    name: "Ken Nelson",
    role: "Panelist",
    title: "General Partner, HeartX Fund; Venture Partner, Star51 Capital",
    line: "Ken Nelson built the commercial teams behind three leading cardiac patch monitors, at BioTelemetry, iRhythm, and Bardy Diagnostics.",
  },
  {
    img: scottDavie,
    name: "Scott Davie",
    role: "Panelist",
    title: "Product Innovation Leader, Cardiac Devices and Wearables",
    line: "Scott Davie has more than 30 years of experience in cardiac device innovation, from pacing to heart failure to blood pressure.",
  },
  {
    img: sherylNeelankavil,
    name: "Dr. Sheryl Neelankavil",
    role: "Panelist",
    title: "Founder and CEO, Medical Solutions Consultants",
    line: "Dr. Sheryl Neelankavil leads Medical Solutions Consultants and has extensive experience using wearables for remote patient monitoring.",
  },
  {
    img: blytheKarowPanel,
    name: "Blythe Karow",
    role: "Host",
    title: "Founder and CEO, The Karow Advisory Group; Founder and Host, The Device Files",
    line: "Blythe Karow advises medtech, wearables, and AI health companies on commercialization and publishes The Device Files.",
  },
];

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

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    if (id === "thankyou") {
      setReportDone(true);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-3">
              A free monthly industry report from{" "}
              <a
                href={DEVICE_FILES_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground"
              >
                The Device Files
              </a>
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              The Spotlight: Cardiac Wearables
            </h1>
            <div className="flex items-center justify-center gap-3 mb-10">
              <img
                src={headshot}
                alt="Blythe Karow"
                className="h-12 w-12 rounded-full object-cover"
              />
              <span className="font-medium text-foreground">By Blythe Karow</span>
            </div>

            {!reportDone ? (
              <div id="report" className="scroll-mt-28 grid gap-8 md:grid-cols-2 items-center text-left">
                <img
                  src={reportPromo}
                  alt="The Spotlight: Cardiac Wearables report"
                  className="w-full rounded-lg shadow-lg"
                />
                <div className="rounded-lg border border-primary/50 bg-primary/10 p-6 md:p-8">
                  <div className="flex items-start gap-3 mb-6">
                    <FileText className="h-5 w-5 text-primary mt-1 shrink-0" />
                    <div>
                      <h2 className="text-xl font-semibold text-foreground">Get the report</h2>
                      <p className="text-muted-foreground">71 pages, free.</p>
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
                </div>
              </div>
            ) : null}
            {!reportDone ? (
              <p className="mt-6 text-muted-foreground">
                Also this month:{" "}
                <a
                  href="https://us06web.zoom.us/webinar/register/WN_diVR1EJrSbm-pAOw1QryPg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-medium hover:underline"
                >
                  register for the live roundtable
                </a>{" "}
                on January 28, or{" "}
                <a
                  href="https://luma.com/41fvb3c8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-medium hover:underline"
                >
                  request an invite to the Basel dinner
                </a>
                .
              </p>
            ) : (
              <div className="text-left">
                <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-2">
                  The report is being sent to your email now.
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  If it has not arrived in a few minutes, please check your spam folder.
                </p>
                <div className="mb-8 grid gap-6 md:grid-cols-2 items-start">
                  <div className="rounded-lg border border-primary/50 bg-primary/10 p-6 flex flex-col">
                    <p className="text-xs uppercase tracking-[2px] text-primary font-semibold mb-2">
                      The Device Files Spotlight live roundtable
                    </p>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      Cardiac wearables: what holds up in the clinic?
                    </h3>
                    <p className="text-muted-foreground mb-5">
                      Thursday, January 28, 2027, 12 PM ET. Free. Presented by VitalFriend,
                      and sponsored by The Karow Advisory Group.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mb-5">
                      {panel.map((person) => (
                        <div key={person.name}>
                          <img
                            src={person.img}
                            alt={person.name}
                            className="w-full rounded-md mb-2"
                          />
                          <p className="font-semibold text-foreground leading-tight">
                            {person.name}
                          </p>
                          <p className="text-xs text-primary font-semibold uppercase tracking-wide mb-1">
                            {person.role}
                          </p>
                          <p className="text-xs text-muted-foreground">{person.title}</p>
                        </div>
                      ))}
                    </div>
                    <Button asChild className="self-start">
                      <a href={ROUNDTABLE_REGISTER_URL} target="_blank" rel="noopener noreferrer">
                        Register for the roundtable
                      </a>
                    </Button>
                  </div>
                  <div className="rounded-lg border border-primary/50 bg-primary/10 overflow-hidden flex flex-col">
                    <img
                      src={baselInvite}
                      alt="The Device Files Thought Leadership Dinner invitation, Health.Tech Basel 2027"
                      className="w-full"
                    />
                    <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      We will be at Health.Tech Basel.
                    </h3>
                    <p className="text-muted-foreground mb-4 flex-1">
                      Join us for The Device Files Thought Leadership Dinner, Wednesday,
                      March 3, 6:30 PM, at Hotel Krafft on the Rhine. Private and invite
                      only.
                    </p>
                    <Button asChild className="self-start">
                      <a href="https://luma.com/41fvb3c8" target="_blank" rel="noopener noreferrer">
                        Request an invite
                      </a>
                    </Button>
                    </div>
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-card p-6">
                  <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-2">
                    Powered by WISE-R business intelligence
                  </p>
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
                    Milken Institute, to provide you the perfect combination of niche policy
                    insights powered by a world-leading business intelligence platform.
                  </p>
                  <p className="font-semibold text-foreground mb-3">
                    Policy updates built for commercial decisions.
                  </p>
                  <p className="font-medium text-foreground mb-2">What you get</p>
                  <ul className="list-disc pl-5 text-muted-foreground space-y-1 mb-4">
                    <li>Weekly updates on the policy changes that affect your company</li>
                    <li>
                      A plain-language read on each change, including who it affects and how
                      to respond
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
              </div>
            )}

            <div className="mt-14">
              <p className="text-sm uppercase tracking-[2px] text-muted-foreground font-semibold mb-6">
                Sponsors
              </p>
              <div className="flex flex-wrap items-center justify-center gap-10">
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

            {pastSpotlights.length > 0 && (
              <div className="mt-20 border-t border-border pt-12 text-left">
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
