import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const SUBSTACK_URL = "https://thedevicefiles.substack.com";

const spotlightSchedule = [
  { month: "January", topic: "Cardiac Wearables" },
  { month: "February", topic: "Earables" },
  { month: "March", topic: "Women's Health and Wearables" },
];

const FollowHerInsightsSection = () => (
  <section id="insights" className="scroll-mt-20 py-16 md:py-20 bg-muted/40">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
          Follow Her Insights
        </h2>

        <div className="space-y-8">
          {/* Step 1: The Device Files */}
          <div className="flex gap-6 rounded-lg border border-border bg-card p-6 md:p-8">
            <div className="text-4xl font-bold text-primary shrink-0 leading-none">1</div>
            <div className="flex-grow">
              <h3 className="text-2xl font-bold text-foreground mb-2">The Device Files</h3>
              <p className="text-muted-foreground mb-5">
                The weekly long-form article on wearables, AI health, and the line into
                regulated medical products, read by leaders across all of the top wearable
                companies, as well as the investor and startup communities in the United
                States and abroad.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
                >
                  <a href={`${SUBSTACK_URL}/subscribe`} target="_blank" rel="noopener noreferrer">
                    Subscribe
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">
                    Explore recent articles
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Step 2: Convergence */}
          <div className="flex gap-6 rounded-lg border border-border bg-card p-6 md:p-8">
            <div className="text-4xl font-bold text-primary shrink-0 leading-none">2</div>
            <div className="flex-grow">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Convergence, the weekly newsletter
              </h3>
              <p className="text-muted-foreground mb-5">
                Everything at the convergence of consumer tech, AI, and medtech, in one weekly
                email: top headlines, policy updates, FDA authorizations and warning letters,
                company news, funding, and who's hiring.
              </p>
              <iframe
                src="https://devicefilesconvergence.substack.com/embed"
                width="100%"
                height="110"
                style={{ border: "1px solid rgba(0,0,0,0.1)", background: "white", borderRadius: "8px" }}
                frameBorder="0"
                scrolling="no"
                title="Convergence Newsletter Subscription"
              />
              <p className="text-xs text-muted-foreground mt-2">Free. Unsubscribe anytime.</p>
            </div>
          </div>

          {/* Step 3: Monthly Spotlights */}
          <div className="flex gap-6 rounded-lg border border-border bg-card p-6 md:p-8">
            <div className="text-4xl font-bold text-primary shrink-0 leading-none">3</div>
            <div className="flex-grow">
              <h3 className="text-2xl font-bold text-foreground mb-2">Monthly Spotlights</h3>
              <p className="text-muted-foreground mb-5">
                Kicking off in January 2027: each month, a deep dive into one area of health
                tech, with a free industry report and a live roundtable with the people moving
                the market.
              </p>
              <div className="mb-6 space-y-2">
                {spotlightSchedule.map((item) => (
                  <div key={item.month} className="flex items-baseline gap-3">
                    <span className="w-24 shrink-0 text-sm font-semibold uppercase tracking-wider text-primary">
                      {item.month}
                    </span>
                    <span className="text-foreground">{item.topic}</span>
                  </div>
                ))}
                <p className="text-sm text-muted-foreground pl-[6.75rem]">
                  More to come each month.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
                >
                  <a href="/spotlight#report">
                    Get January's report
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href="/spotlight#roundtable">Register for the roundtable</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FollowHerInsightsSection;
