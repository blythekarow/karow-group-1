import { ArrowRight } from "lucide-react";

const SUBSTACK_URL = "https://thedevicefiles.substack.com";

const InterestedInMore = () => (
  <div className="mt-16">
    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
      Interested in more?
    </h2>
    <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
      <a
        href={SUBSTACK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-lg border border-border bg-card p-8 transition-shadow hover:shadow-lg"
      >
        <h3 className="text-xl font-semibold text-foreground mb-2">The Device Files</h3>
        <p className="text-muted-foreground mb-4">
          The newsletter on wearables, AI health, and the line into regulated medical products.
        </p>
        <span className="inline-flex items-center gap-2 font-medium text-primary">
          Subscribe on Substack
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </a>
      <a
        href="https://commercializationinstitute.kit.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-lg border border-border bg-card p-8 transition-shadow hover:shadow-lg"
      >
        <h3 className="text-xl font-semibold text-foreground mb-2">
          The Commercialization Institute
        </h3>
        <p className="text-muted-foreground mb-4">
          From The Karow Advisory Group.
        </p>
        <span className="inline-flex items-center gap-2 font-medium text-primary">
          Visit the Institute
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </a>
    </div>
  </div>
);

export default InterestedInMore;
