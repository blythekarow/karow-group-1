import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CONVERGENCE_URL = "https://devicefilesconvergence.substack.com";

const ConvergenceNewsletterSection = () => (
  <section className="py-16 md:py-20 bg-muted/40">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-4">
          Convergence
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          U.S. news and policy at the intersection of consumer tech, AI, and medtech.
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mb-8">
          A free weekly roundup from The Device Files: the companies to watch, the regulatory
          moves worth understanding, and the signals of where healthcare is headed. Top
          headlines, policy, FDA authorizations and warning letters, company news, funding,
          and who's hiring, in one email.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
        >
          <a href={`${CONVERGENCE_URL}/subscribe`} target="_blank" rel="noopener noreferrer">
            Subscribe to Convergence
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </Button>
      </div>
    </div>
  </section>
);

export default ConvergenceNewsletterSection;
