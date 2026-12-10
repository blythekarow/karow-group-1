import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, CalendarDays } from "lucide-react";

const SpotlightPromoSection = () => (
  <section className="py-16 md:py-20 bg-accent">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-background mb-4">
          The Spotlight
        </h2>
        <p className="text-lg text-background/80 max-w-3xl mb-10">
          Every month, The Device Files puts one area of health tech in the spotlight with a
          free industry report and a live roundtable. January 2027: cardiac wearables.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-background/20 bg-background/5 p-6 md:p-8">
            <div className="flex items-start gap-3 mb-4">
              <FileText className="h-5 w-5 text-primary mt-1 shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-background mb-1">
                  This month's industry report
                </h3>
                <p className="text-background/80">
                  The Spotlight: Cardiac Wearables. 58 market-moving events, the companies and
                  people moving the market, and the outlook for 2027. 49 pages, free.
                </p>
              </div>
            </div>
            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
            >
              <a href="/spotlight#report">
                Get the report
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
          <div className="rounded-lg border border-background/20 bg-background/5 p-6 md:p-8">
            <div className="flex items-start gap-3 mb-4">
              <CalendarDays className="h-5 w-5 text-primary mt-1 shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-background mb-1">
                  The live roundtable
                </h3>
                <p className="text-background/80">
                  Thursday, January 28, 12 PM ET. Hosted by Blythe Karow. Join top industry
                  voices in cardiac wearables. Live Q&A.
                </p>
              </div>
            </div>
            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
            >
              <a href="/spotlight#roundtable">
                Register for the roundtable
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default SpotlightPromoSection;
