import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/about-hero.jpg";

const AboutHero = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className="relative min-h-[80vh] flex pt-16 overflow-hidden"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt=""
          className="w-full h-full object-cover object-[center_50%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-accent via-accent/70 via-50% to-transparent" />
      </div>

      {/* Content container */}
      <div className="relative z-10 container mx-auto px-6 flex items-center">
        <div className="max-w-3xl py-12">
          <div
            className={`flex transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Vertical accent line */}
            <div className="w-1 bg-primary mr-6 flex-shrink-0 self-stretch" />

            <div>
              {/* Eyebrow */}
              <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-4">
                About The Karow Advisory Group
              </p>

              {/* Main Headline */}
              <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-background leading-tight mb-6">
                We're Not a Large Firm.<br />
                We're the Right Firm.
              </h1>

              {/* Body Text */}
              <p className="text-base md:text-lg text-background/80 max-w-2xl leading-relaxed">
                The Karow Advisory Group works at the convergence of consumer tech, AI, and regulated medical products, helping companies find where the line into medical devices is, and when to cross it, before it gets expensive. Senior operators with real-world experience, and the boutique attention and strategic coordination that large firms can't offer.
              </p>
              <div className="mt-8">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
                >
                  <a
                    href="https://calendly.com/blythe-karow/new-client-introductory-meeting"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Let's Talk
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block">
        <ChevronDown className="h-8 w-8 text-background/50" />
      </div>
    </section>
  );
};

export default AboutHero;
