import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const INSTITUTE_URL = "https://commercializationinstitute.kit.com";

const InstituteSection = () => (
  <section className="py-16 md:py-20 bg-muted/40">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-4">
          From The Karow Advisory Group
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          The Commercialization Institute
        </h2>
        <p className="text-xl text-foreground font-medium mb-4">
          A 12-week guided cohort for companies launching in the US.
        </p>
        <p className="text-lg text-muted-foreground mb-4 max-w-3xl">
          If you are bringing a device to the US and are unsure of your go-to-market strategy,
          regulatory pathway, or your commercial viability, this is a structured way to do it
          with expert guidance, at a fraction of the cost of a consulting engagement.
        </p>
        <p className="text-lg text-muted-foreground mb-4 max-w-3xl">
          Experts Blythe Karow and Erica Breese lead live sessions every other week, and your
          team completes assignments in between along with a cohort of your peers. You finish
          with confidence in your commercial viability and a US market entry business plan
          with financials you can share with your board and investors.
        </p>
        <p className="text-lg font-semibold text-foreground mb-8">
          Early bird pricing is $6,000 through January 3, then $7,500.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
        >
          <a href={INSTITUTE_URL} target="_blank" rel="noopener noreferrer">
            Visit the Commercialization Institute
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </Button>
      </div>
    </div>
  </section>
);

export default InstituteSection;
