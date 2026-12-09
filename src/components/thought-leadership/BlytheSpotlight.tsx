import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Mic2 } from "lucide-react";
import InquiryDialog from "@/components/InquiryDialog";
import blytheMain from "@/assets/blythe-quantified-self-stage.jpg";
import lsiPanel from "@/assets/blythe-lsi-panel.jpg";
import medtechWorld from "@/assets/blythe-medtech-world.jpg";
import medtechInnovator from "@/assets/blythe-medtech-innovator.jpg";

const SPEAKING_INQUIRY = "mailto:blythe.karow@gmail.com?subject=Speaking%20Engagement%20Inquiry";

const gallery = [
  { src: lsiPanel, alt: "Blythe Karow on a panel at LSI USA" },
  { src: medtechWorld, alt: "Blythe Karow speaking at MedTech World" },
  { src: medtechInnovator, alt: "Blythe Karow at MedTech Innovator" },
];

const BlytheSpotlight = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.12 });

  return (
    <section id="the-voice" ref={ref} className="py-16 md:py-20 bg-background overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Main stage photo */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-[55%] h-[55%] bg-primary hidden lg:block" />
              <img
                src={blytheMain}
                alt="Blythe Karow speaking on stage"
                className="relative z-10 w-full max-w-md mx-auto shadow-2xl object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-3">
              The voice behind The Device Files
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
              Blythe Karow
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Beyond publishing The Device Files each week, Blythe is a sought-after speaker and panelist,
              featured on stages across Europe and the US. Look for her this year at LSI, MedTech World, MedTech
              Innovator, AdvaMed, Medica, and CES. Thousands follow her weekly, and companies and conferences
              bring her in to speak, moderate, and host.
            </p>
            <InquiryDialog
              formType="Speaking Inquiry"
              title="Book Blythe to Speak"
              description="Tell me about your event and I'll be in touch."
              messageLabel="About your event"
              messagePlaceholder="Event, date, audience, topic..."
              trigger={
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-all duration-200 text-base font-semibold px-8 py-4 rounded-md"
                >
                  <Mic2 className="mr-2 h-5 w-5" />
                  Book Blythe to Speak
                </Button>
              }
            />
            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground/70 mb-3">
                As featured in
              </p>
              <div className="flex items-center gap-6 opacity-50">
                <a href="https://www.barrons.com/articles/oura-ipo-cancels-stock-ring-5cdadb9a" target="_blank" rel="noopener noreferrer" className="font-serif text-lg text-foreground hover:opacity-70" aria-label="Barron's">Barron&rsquo;s</a>
                <a href="https://www.jmir.org/2026/1/e101881" target="_blank" rel="noopener noreferrer" className="font-semibold text-lg text-foreground hover:opacity-70" aria-label="JMIR">JMIR</a>
                <a href="https://blythekarow.substack.com/" target="_blank" rel="noopener noreferrer" className="font-serif italic text-lg text-foreground hover:opacity-70" aria-label="The Device Files">The Device Files</a>
              </div>
            </div>
          </div>
        </div>

        {/* Conference gallery */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-6xl mx-auto mt-12 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {gallery.map((g, i) => (
            <div key={i} className="overflow-hidden shadow-lg">
              <img
                src={g.src}
                alt={g.alt}
                className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlytheSpotlight;
