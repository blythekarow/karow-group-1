import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import convergenceBanner from "@/assets/convergence-banner.jpg";

const SUBSTACK_URL = "https://thedevicefiles.substack.com";
const CONVERGENCE_URL = "https://devicefilesconvergence.substack.com";

const spotlightSchedule = [
  { month: "January", topic: "Cardiac Wearables" },
  { month: "February", topic: "Earables" },
  { month: "March", topic: "Women's Health and Wearables" },
];

const embedStyle = {
  border: "1px solid rgba(0,0,0,0.1)",
  background: "white",
  borderRadius: "8px",
} as const;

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
          <h2 className="text-3xl md:text-4xl font-bold text-background mb-12">
            Follow Her Insights
          </h2>

          <div className="space-y-8">
            {/* The Device Files */}
            <div className="grid md:grid-cols-2 rounded-lg border border-background/20 bg-background/5 overflow-hidden">
              {/* Brand image slot: swap in the Device Files brand shot */}
              <div className="flex items-center justify-center bg-background/10 min-h-[220px] text-background/50 text-sm">
                Device Files brand image
              </div>
              <div className="p-6 md:p-8">
                <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-2">
                  The Publication
                </p>
                <h3 className="text-2xl font-bold text-background mb-3">The Device Files</h3>
                <p className="text-background/80 mb-6">
                  The weekly long-form article on wearables, AI health, and the line into
                  regulated medical products, read by leaders across all of the top wearable
                  companies, as well as the investor and startup communities in the United
                  States and abroad.
                </p>
                <div className="text-center mb-3">
                  <Button asChild variant="outline" className="border-background/40 bg-transparent text-background hover:bg-background/10">
                    <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">
                      Explore recent articles
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
                <iframe
                  src={`${SUBSTACK_URL}/embed`}
                  width="100%"
                  height="110"
                  style={embedStyle}
                  frameBorder="0"
                  scrolling="no"
                  title="The Device Files Subscription"
                />
                <p className="text-xs text-background/70 mt-2">Free. Unsubscribe anytime.</p>
              </div>
            </div>

            {/* Convergence */}
            <div className="grid md:grid-cols-2 rounded-lg border border-background/20 bg-background/5 overflow-hidden">
              <img
                src={convergenceBanner}
                alt="Convergence, from The Device Files"
                className="h-full w-full object-cover min-h-[220px]"
              />
              <div className="p-6 md:p-8">
                <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-2">
                  The Weekly Newsletter
                </p>
                <h3 className="text-2xl font-bold text-background mb-3">Convergence</h3>
                <p className="text-background/80 mb-6">
                  Everything at the convergence of consumer tech, AI, and medtech, in one
                  weekly email: top headlines, policy updates, FDA authorizations and warning
                  letters, company news, funding, and who's hiring.
                </p>
                <div className="text-center mb-3">
                  <Button asChild variant="outline" className="border-background/40 bg-transparent text-background hover:bg-background/10">
                    <a href={CONVERGENCE_URL} target="_blank" rel="noopener noreferrer">
                      Read a recent issue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
                <iframe
                  src={`${CONVERGENCE_URL}/embed`}
                  width="100%"
                  height="110"
                  style={embedStyle}
                  frameBorder="0"
                  scrolling="no"
                  title="Convergence Newsletter Subscription"
                />
                <p className="text-xs text-background/70 mt-2">Free. Unsubscribe anytime.</p>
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
