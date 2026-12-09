import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const SpotlightPromoSection = () => (
  <section className="py-16 md:py-20 bg-accent">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-4">
          The Spotlight
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-background mb-4">
          One area of health tech, covered in depth, every month.
        </h2>
        <p className="text-lg text-background/80 max-w-3xl mb-8">
          The Spotlight is a free monthly industry report from The Device Files: the
          market-moving events, the companies and people moving the market, and the outlook
          ahead, with a live roundtable to go with it. January 2027 covers cardiac wearables.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
        >
          <a href="/spotlight">
            Get this month's Spotlight
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </Button>
      </div>
    </div>
  </section>
);

export default SpotlightPromoSection;
