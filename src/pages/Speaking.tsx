import usePageSEO from "@/hooks/use-page-seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InquiryDialog from "@/components/InquiryDialog";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight } from "lucide-react";
import stagePhoto from "@/assets/blythe-quantified-self-stage.jpg";
import chairPhoto from "@/assets/blythe-isi-stage.jpg";
import medtechWorldPhoto from "@/assets/blythe-medtech-world-engaged.jpg";

const talks = [
  {
    series: "The Blurring Point",
    title: "Are You Sure You're Not a Medical Device?",
    pitch:
      "Consumer products can enter regulated healthcare before their teams recognize the implications.",
    takeaway:
      "Recognize when intended use or claims change the nature of the business.",
    bestFor: "Consumer technology, wearables, AI health, and product teams.",
  },
  {
    series: "Crossing the Line",
    title: "When Playing It Safe Becomes the Riskier Bet",
    pitch:
      "Remaining in wellness is not always the safest commercial choice. The wellness and regulated paths carry different costs, risks, and opportunities.",
    takeaway:
      "Evaluate both paths against evidence requirements, risk, and commercial potential.",
    bestFor: "Executives, founders, investors, and product strategy teams.",
  },
  {
    series: "The Convergence Effect",
    title: "Why the Next Healthcare Giant Might Not Be a Healthcare Company",
    pitch:
      "As industries converge, businesses outside traditional healthcare can become competitors, partners, or market leaders.",
    takeaway: "Reconsider where future competition and growth may come from.",
    bestFor: "Major keynotes, innovation summits, and cross-industry conferences.",
  },
  {
    series: "The Business of Blurred Lines",
    title: "The Healthcare Business You Didn't Know You Had",
    pitch:
      "Companies may already have technology, data, or customer relationships that could support a healthcare business. The decision is whether and how to pursue it.",
    takeaway:
      "Identify healthcare opportunities within an existing product portfolio and assess their viability.",
    bestFor: "CEOs, corporate strategy, innovation, business development, and investors.",
  },
  {
    series: "Beyond the Biosignal",
    title: "Why More Health Data Doesn't Mean More Value",
    pitch:
      "Collecting health information does not automatically lead to clinical impact or a viable business.",
    takeaway: "Distinguish technical capability from clinical and commercial value.",
    bestFor: "Wearables, connected health, AI, and remote monitoring audiences.",
  },
];

const requestDialog = (trigger: React.ReactNode) => (
  <InquiryDialog
    trigger={trigger}
    formType="Speaking Inquiry"
    title="Request Blythe to Speak"
    description="Include your event date, location, audience profile, and format."
    messageLabel="Event details"
    messagePlaceholder="Event date, location, audience, and format..."
  />
);

const Speaking = () => {
  usePageSEO({
    title: "Book Blythe Karow to Speak | The Karow Advisory Group",
    description:
      "Keynotes, panels, and workshops on the business of technology becoming healthcare, from Blythe Karow, publisher of The Device Files.",
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero, house style: full image with gradient fade */}
      <section className="relative min-h-[80vh] flex pt-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={stagePhoto}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-accent via-accent/70 via-50% to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-6 flex items-center">
          <div className="max-w-3xl py-12">
            <div className="animate-fade-in-up flex">
              <div className="w-1 bg-primary mr-6 flex-shrink-0 self-stretch" />
              <div>
                <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-4">
                  Keynotes . Panels . Fireside Chats
                </p>
                <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-background leading-tight mb-6">
                  Blythe Karow: <span className="text-primary">The Business of Technology</span>{" "}
                  Becoming Healthcare
                </h1>
                <p className="text-lg md:text-xl text-background/80 mb-8 max-w-xl">
                  The lines between consumer tech, AI, and regulated medical products are
                  blurring. The rules are not. Blythe speaks on what that means for the
                  companies crossing, from 25 years and 35+ products in regulated devices,
                  and from publishing The Device Files.
                </p>
                {requestDialog(
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-all duration-200 text-base font-semibold px-8 py-4 rounded-md"
                  >
                    Request Blythe to Speak
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature talks: accordion beside photo */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Signature talks
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-3xl">
            Five talks, one thesis: convergence creates opportunity, and strategy determines
            who captures it. Each is tailored to the room and can run as a keynote, panel,
            workshop, or fireside.
          </p>
          <div className="grid gap-10 lg:grid-cols-2 items-start">
            <Accordion type="single" collapsible className="w-full">
              {talks.map((talk) => (
                <AccordionItem key={talk.title} value={talk.title}>
                  <AccordionTrigger className="text-left">
                    <div>
                      <p className="text-xs uppercase tracking-[2px] text-primary font-semibold mb-1">
                        {talk.series}
                      </p>
                      <span className="text-lg font-semibold text-foreground">
                        {talk.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground mb-3">{talk.pitch}</p>
                    <p className="text-foreground mb-2">
                      <span className="font-semibold">The takeaway: </span>
                      {talk.takeaway}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-semibold text-foreground">Best for: </span>
                      {talk.bestFor}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="relative hidden lg:block">
              <div className="absolute -top-6 -left-6 w-[55%] h-[55%] bg-primary" />
              <img
                src={medtechWorldPhoto}
                alt="Blythe Karow speaking at MedTech World"
                className="relative z-10 w-full shadow-2xl object-cover rounded-lg"
              />
            </div>
          </div>
          <p className="text-muted-foreground mt-8">
            For international audiences, Blythe also speaks on entering the US market: America
            is not just another market. Talks are regularly tailored or built fresh for a
            specific room.
          </p>
        </div>
      </section>

      {/* Blythe in action */}
      <section className="py-16 md:py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-background mb-10">
            Blythe in action
          </h2>
          <div className="grid gap-6 md:grid-cols-3 items-start">
            {/* Video embeds replace these stills once the recordings are gathered */}
            <img src={stagePhoto} alt="Blythe Karow keynote" className="w-full rounded-lg object-cover aspect-video" />
            <img src={medtechWorldPhoto} alt="Blythe Karow at MedTech World" className="w-full rounded-lg object-cover aspect-video" />
            <img src={chairPhoto} alt="Blythe Karow on a conference panel" className="w-full rounded-lg object-cover aspect-video" />
          </div>
          <p className="text-background/80 mt-6">
            Recent stages include LSI, MedTech World, MedTech Malta, and ISI, alongside The
            Device Files Thought Leadership Series dinners at major conferences.
          </p>
        </div>
      </section>

      {/* Everything you need to say yes */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">
            Everything you need to say yes
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-6 md:p-8">
              <h3 className="text-xl font-semibold text-foreground mb-2">Speaker one-sheet</h3>
              <p className="text-muted-foreground mb-5">
                Bio, talks, and headshots in one PDF, available on request.
              </p>
              {requestDialog(
                <Button variant="outline">Request the one-sheet</Button>
              )}
            </div>
            <div className="rounded-lg border border-border bg-card p-6 md:p-8">
              <h3 className="text-xl font-semibold text-foreground mb-2">Booking inquiries</h3>
              <p className="text-muted-foreground mb-5">
                Include your event date, location, audience profile, and format, and you will
                hear back from Blythe directly.
              </p>
              {requestDialog(
                <Button className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground">
                  Request Blythe to Speak
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-background mb-4">
            Bring the convergence conversation to your stage
          </h2>
          <p className="text-lg text-background/80 mb-8">
            Keynote, panel, workshop, or fireside, tailored to your room.
          </p>
          {requestDialog(
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
            >
              Request Blythe to Speak
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Speaking;
