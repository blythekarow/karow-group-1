import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

// Link target swaps to Erica's Commercialization Institute site when it exists.
const INSTITUTE_URL = "/institute";

const InstituteSection = () => (
  <section className="py-16 md:py-20 bg-muted/40">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-4">
          From The Karow Advisory Group
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          The Commercialization Institute
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mb-8">
          Coming soon.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
        >
          <a href={INSTITUTE_URL}>
            Visit the Commercialization Institute
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </Button>
      </div>
    </div>
  </section>
);

export default InstituteSection;
