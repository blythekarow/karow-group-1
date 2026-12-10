import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import convergenceBanner from "@/assets/convergence-banner.jpg";
import deviceFilesBrand from "@/assets/device-files-brand.jpg";

const SUBSTACK_URL = "https://thedevicefiles.substack.com";
const CONVERGENCE_URL = "https://devicefilesconvergence.substack.com";

const spotlightSchedule = [
  { month: "January", topic: "Cardiac Wearables" },
  { month: "February", topic: "Earables" },
  { month: "March", topic: "Women's Health and Wearables" },
];

const FollowHerInsightsSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.08 });

  return (
    <section id="insights" ref={ref} className="scroll-mt-20 py-16 md:py-20 bg-accent">
      <div className="container mx-auto px-4 md:px-6">
        <div
          className={`max-w-5xl mx-auto transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-background mb-8">
            Follow Her Insights
          </h2>

          {/* Featured: the CES guide */}
          <a
            href="/ces"
            className="mb-8 flex flex-col sm:flex-row sm:items-center gap-4 rounded-lg border border-primary/50 bg-primary/10 p-6 transition-colors hover:bg-primary/15"
          >
            <div className="flex-grow">
              <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-1">
                Free Guide
              </p>
              <p className="text-lg text-background font-semibold">
                The Device Files CES Health Tech Guide: where the health tech is at CES 2027,
                how to get around the Venetian, and the after-hours events worth getting into.
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-2 font-semibold text-primary">
              Get the guide
              <ArrowRight className="h-5 w-5" />
            </span>
          </a>

          <div className="space-y-8">
            {/* The Device Files */}
            <div className="grid md:grid-cols-2 rounded-lg border border-background/20 bg-background/5 overflow-hidden">
              <div
                className="flex items-center justify-center min-h-[220px] p-4"
                style={{ backgroundColor: "#ffffff" }}
              >
                <img
                  src={deviceFilesBrand}
                  alt="The Device Files"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col">
                <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-2">
                  The Publication
                </p>
                <h3 className="text-2xl font-bold text-background mb-3">The Device Files</h3>
                <p className="text-background/80 mb-6 flex-grow">
                  The weekly long-form article on wearables, AI health, and the line into
                  regulated medical products, read by leaders across all of the top wearable
                  companies, as well as the investor and startup communities in the United
                  States and abroad.
                </p>
                <div className="text-center">
                  <Button
                    asChild
                    className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
                  >
                    <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">
                      Take me to the publication
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Convergence */}
            <div className="grid md:grid-cols-2 rounded-lg border border-background/20 bg-background/5 overflow-hidden">
              <div
                className="flex items-center justify-center min-h-[220px] p-4"
                style={{ backgroundColor: "#01150f" }}
              >
                <img
                  src={convergenceBanner}
                  alt="Convergence, from The Device Files"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col">
                <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-2">
                  The Weekly Newsletter
                </p>
                <h3 className="text-2xl font-bold text-background mb-3">Convergence</h3>
                <p className="text-background/80 mb-6 flex-grow">
                  Everything at the convergence of consumer tech, AI, and medtech, in one
                  weekly email: top headlines, policy updates, FDA authorizations and warning
                  letters, company news, funding, and who's hiring.
                </p>
                <div className="text-center">
                  <Button
                    asChild
                    className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
                  >
                    <a href={CONVERGENCE_URL} target="_blank" rel="noopener noreferrer">
                      Take me to the publication
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Monthly Spotlights */}
            <div className="rounded-lg border border-background/20 bg-background/5 p-6 md:p-8">
              <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-2">
                Coming in January
              </p>
              <h3 className="text-2xl font-bold text-background mb-3">Monthly Spotlights</h3>
              <p className="text-background/80 mb-6">
                Each month, a deep dive into one area of health tech, with a{" "}
                <span className="font-semibold text-primary">free industry report</span> and a{" "}
                <span className="font-semibold text-primary">live roundtable</span> with the
                people moving the market.
              </p>
              <div className="space-y-2">
                {spotlightSchedule.map((item) => (
                  <div key={item.month} className="flex items-baseline gap-3">
                    <span className="w-24 shrink-0 text-sm font-semibold uppercase tracking-wider text-primary">
                      {item.month}
                    </span>
                    <span className="text-background">{item.topic}</span>
                  </div>
                ))}
                <p className="text-sm text-background/70 pl-[6.75rem]">
                  More to come each month.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FollowHerInsightsSection;
