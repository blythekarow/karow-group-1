import usePageSEO from "@/hooks/use-page-seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InquiryDialog from "@/components/InquiryDialog";
import BlytheInActionSection from "@/components/thought-leadership/BlytheInActionSection";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, ChevronDown } from "lucide-react";
import stagePhoto from "@/assets/blythe-quantified-self-stage.jpg";
import insightsHero from "@/assets/insights-hero.jpg";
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
        <div className="absolute inset-0 bg-accent">
          <img
            src={stagePhoto}
            alt=""
            className="absolute top-20 bottom-0 right-0 w-[68%] object-cover"
            style={{ objectPosition: "center top" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, hsl(var(--accent)) 0%, hsl(var(--accent)) 38%, hsl(var(--accent) / 0.6) 62%, hsl(var(--accent) / 0) 100%)",
            }}
          />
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
                  Blythe Karow: The Business of{" "}
                  <span className="text-primary">Technology Becoming Healthcare</span>
                </h1>
                <p className="text-lg md:text-xl text-background/80 mb-8 max-w-xl">
                  The lines between consumer tech, AI, and regulated medical products are
                  blurring. The rules are not. Blythe speaks on what that means for the
                  companies crossing, from 25 years and 35+ products in regulated devices,
                  and from publishing The Device Files.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  {requestDialog(
                    <Button
                      size="lg"
                      className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-all duration-200 text-base font-semibold px-8 py-4 rounded-md"
                    >
                      Request Blythe to Speak
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  )}
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-2 border-background bg-background/10 text-background hover:bg-background/20 transition-all duration-200 text-base font-semibold px-8 py-4"
                  >
                    <a
                      href="/downloads/blythe-karow-speaker-one-sheet.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View the One-Sheet
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block">
          <ChevronDown className="h-8 w-8 text-background/60" />
        </div>
      </section>

      {/* Signature talks: accordion beside photo */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Signature talks
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-3xl">
            Every talk is tailored to the room. Founders, investors, product teams, or
            corporate leadership. Blythe is comfortable on stages as a keynote, panelist,
            workshop leader, or fireside.
          </p>
          <div className="grid gap-12 lg:grid-cols-5 items-start">
            <Accordion type="single" collapsible className="w-full lg:col-span-3">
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
            <div className="hidden lg:block lg:col-span-2 pt-2 pl-6">
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-[45%] h-[45%] bg-primary" />
                <img
                  src={medtechWorldPhoto}
                  alt="Blythe Karow on a conference panel"
                  className="relative z-10 w-full shadow-2xl object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
          <p className="text-muted-foreground mt-8">
            For international audiences, Blythe also speaks on entering the US market: America
            is not just another market. Talks are regularly tailored or built fresh for a
            specific room.
          </p>
        </div>
      </section>

      <BlytheInActionSection />

      {/* Proof points */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-5 items-center">
            <div className="lg:col-span-3">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Operator. Publisher. Engaging speaker.
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Blythe's perspective bridges worlds most speakers only know one side of:
                consumer tech, AI, and medtech; startup to Fortune 50; consumer and clinician
                facing products; the boardroom and the FDA meeting.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-primary shrink-0" />
                  <p className="text-foreground">
                    <span className="font-semibold">Proven operator: </span>25 years and 35+
                    products brought to market in regulated medical devices.
                  </p>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-primary shrink-0" />
                  <p className="text-foreground">
                    <span className="font-semibold">Both sides of the table: </span>
                    experience in Big MedTech, as the CEO of her own startup, and as a
                    consultant to wellness and wearables companies commercializing in the US.
                  </p>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-primary shrink-0" />
                  <p className="text-foreground">
                    <span className="font-semibold">The convergence beat: </span>publisher of
                    The Device Files, read by leaders across all of the top wearable
                    companies, as well as the investor and startup communities.
                  </p>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-primary shrink-0" />
                  <p className="text-foreground">
                    <span className="font-semibold">Rooms, not just stages: </span>host of The
                    Device Files Thought Leadership Series dinners at conferences across the
                    US and Europe.
                  </p>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-2">
              <img
                src={chairPhoto}
                alt="Blythe Karow on stage"
                className="w-full max-w-sm mx-auto rounded-lg shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Everything you need to say yes */}
      <section className="py-16 md:py-20 overflow-hidden relative bg-background">
        <div
          className="absolute inset-0 bg-cover"
          style={{ backgroundImage: `url(${insightsHero})`, backgroundPosition: "center top" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to right, hsl(var(--accent)) 0%, hsl(var(--accent) / 0) 100%)",
          }}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-background mb-10 text-center">
            Everything you need to say yes
          </h2>
          <div className="grid gap-6 md:grid-cols-2 items-stretch">
            <div className="flex flex-col bg-background/10 border border-primary/40 rounded-lg p-6 md:p-8 text-center">
              <h3 className="text-xl font-semibold text-background mb-2">Speaker one-sheet</h3>
              <p className="text-background/80 mb-6 flex-grow">
                Bio, talks, and headshots in one PDF.
              </p>
              <div>
                <Button
                  asChild
                  className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
                >
                  <a
                    href="/downloads/blythe-karow-speaker-one-sheet.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View the one-sheet
                  </a>
                </Button>
              </div>
            </div>
            <div className="flex flex-col bg-background/10 border border-primary/40 rounded-lg p-6 md:p-8 text-center">
              <h3 className="text-xl font-semibold text-background mb-2">Booking inquiries</h3>
              <p className="text-background/80 mb-6 flex-grow">
                Include your event date, location, audience profile, and format, and you will
                hear back from Blythe directly.
              </p>
              <div>
                {requestDialog(
                  <Button className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground">
                    Request Blythe to Speak
                  </Button>
                )}
              </div>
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
