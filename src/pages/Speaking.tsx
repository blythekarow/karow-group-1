import usePageSEO from "@/hooks/use-page-seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InquiryDialog from "@/components/InquiryDialog";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import stagePhoto from "@/assets/blythe-quantified-self-stage.jpg";
import chairPhoto from "@/assets/blythe-isi-stage.jpg";
import medtechWorldPhoto from "@/assets/blythe-medtech-world-engaged.jpg";

const talks = [
  {
    number: "01",
    series: "The Blurring Point",
    title: "Are You Sure You're Not a Medical Device?",
    pitch:
      "Consumer products can enter regulated healthcare before their teams recognize the implications.",
    takeaway:
      "Recognize when intended use or claims change the nature of the business.",
    bestFor: "Consumer technology, wearables, AI health, and product teams.",
  },
  {
    number: "02",
    series: "Crossing the Line",
    title: "When Playing It Safe Becomes the Riskier Bet",
    pitch:
      "Remaining in wellness is not always the safest commercial choice. The wellness and regulated paths carry different costs, risks, and opportunities.",
    takeaway:
      "Evaluate both paths against evidence requirements, risk, and commercial potential.",
    bestFor: "Executives, founders, investors, and product strategy teams.",
  },
  {
    number: "03",
    series: "The Convergence Effect",
    title: "Why the Next Healthcare Giant Might Not Be a Healthcare Company",
    pitch:
      "As industries converge, businesses outside traditional healthcare can become competitors, partners, or market leaders.",
    takeaway: "Reconsider where future competition and growth may come from.",
    bestFor: "Major keynotes, innovation summits, and cross-industry conferences.",
  },
  {
    number: "04",
    series: "The Business of Blurred Lines",
    title: "The Healthcare Business You Didn't Know You Had",
    pitch:
      "Companies may already have technology, data, or customer relationships that could support a healthcare business. The decision is whether and how to pursue it.",
    takeaway:
      "Identify healthcare opportunities within an existing product portfolio and assess their viability.",
    bestFor: "CEOs, corporate strategy, innovation, business development, and investors.",
  },
  {
    number: "05",
    series: "Beyond the Biosignal",
    title: "Why More Health Data Doesn't Mean More Value",
    pitch:
      "Collecting health information does not automatically lead to clinical impact or a viable business.",
    takeaway: "Distinguish technical capability from clinical and commercial value.",
    bestFor: "Wearables, connected health, AI, and remote monitoring audiences.",
  },
];

const formats = [
  "Keynotes",
  "Panels & Fireside Chats",
  "Workshops",
  "Investor & Demo Day Sessions",
  "Corporate Strategy Sessions",
];

const audiences = [
  "Consumer Tech & Wearable Teams",
  "Founders & Executives",
  "Investors",
  "Corporate Innovation Teams",
  "Conference & Summit Organizers",
];

const Speaking = () => {
  usePageSEO({
    title: "Book Blythe Karow to Speak | The Karow Advisory Group",
    description:
      "Keynotes, panels, and workshops on the business of technology becoming healthcare, from Blythe Karow, publisher of The Device Files.",
  });

  const bookButton = (label: string) => (
    <InquiryDialog
      trigger={
        <Button
          size="lg"
          className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
        >
          {label}
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      }
      formType="Speaking Inquiry"
      title="Request Blythe to Speak"
      description="Include your event date, location, audience profile, and format."
      messageLabel="Event details"
      messagePlaceholder="Event date, location, audience, and format..."
    />
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pb-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-5 items-center">
            <div className="lg:col-span-3">
              <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-4">
                Keynotes . Panels . Fireside Chats
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-background leading-tight mb-4">
                Blythe Karow
              </h1>
              <p className="text-xl md:text-2xl text-background mb-3 font-medium">
                The business of technology becoming healthcare.
              </p>
              <p className="text-lg text-background/80 mb-8 max-w-xl">
                The lines between consumer tech, AI, and regulated medical products are
                blurring. The rules are not. Blythe speaks on what that means for the
                companies crossing, from 25 years and 35+ products in regulated devices, and
                from publishing The Device Files, read by leaders across all of the top
                wearable companies.
              </p>
              {bookButton("Request Blythe to Speak")}
            </div>
            <div className="lg:col-span-2">
              <img
                src={stagePhoto}
                alt="Blythe Karow speaking on stage"
                className="w-full rounded-lg shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Signature talks */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Signature talks
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
            Five talks, one thesis: convergence creates opportunity, and strategy determines
            who captures it. Each is tailored to the room and can run as a keynote, panel,
            workshop, or fireside.
          </p>
          <div className="space-y-8">
            {talks.map((talk) => (
              <div key={talk.number} className="flex gap-6 rounded-lg border border-border bg-card p-6 md:p-8">
                <div className="text-4xl font-bold text-primary/40 shrink-0 leading-none hidden sm:block">
                  {talk.number}
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-1">
                    {talk.series}
                  </p>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{talk.title}</h3>
                  <p className="text-muted-foreground mb-4">{talk.pitch}</p>
                  <p className="text-foreground mb-2">
                    <span className="font-semibold">The takeaway: </span>
                    {talk.takeaway}
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">Best for: </span>
                    {talk.bestFor}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground mt-8">
            For international audiences, Blythe also speaks on entering the US market: America
            is not just another market. Talks are regularly tailored or built fresh for a
            specific room.
          </p>
        </div>
      </section>

      {/* On stage */}
      <section className="py-16 md:py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-background mb-10">
            On stages across the US and Europe
          </h2>
          <div className="grid gap-6 md:grid-cols-3 items-start">
            <img src={stagePhoto} alt="Blythe Karow keynote" className="w-full rounded-lg object-cover" />
            <img src={medtechWorldPhoto} alt="Blythe Karow at MedTech World" className="w-full rounded-lg object-cover" />
            <img src={chairPhoto} alt="Blythe Karow on a conference panel" className="w-full rounded-lg object-cover aspect-[4/3]" />
          </div>
          <p className="text-background/80 mt-6">
            Recent stages include LSI, MedTech World, MedTech Malta, and ISI, alongside The
            Device Files Thought Leadership Series dinners at major conferences.
          </p>
        </div>
      </section>

      {/* Formats and audiences */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Formats</h2>
              <ul className="space-y-3">
                {formats.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-lg text-muted-foreground">
                    <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Audiences</h2>
              <ul className="space-y-3">
                {audiences.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-lg text-muted-foreground">
                    <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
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
            Include your event date, location, audience profile, and format in the request.
          </p>
          {bookButton("Request Blythe to Speak")}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Speaking;
