import { useState } from "react";
import LeadSignupForm from "@/components/LeadSignupForm";

// Draft copy: Blythe to confirm the description and cadence.
const ConvergenceNewsletterSection = () => {
  const [done, setDone] = useState(false);

  return (
    <section className="py-16 md:py-20 bg-muted/40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 items-start max-w-5xl mx-auto">
          <div>
            <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-4">
              The Convergence Newsletter
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Where consumer tech, AI, and regulated health meet.
            </h2>
            <p className="text-lg text-muted-foreground">
              A free newsletter from The Device Files on the companies working at the
              convergence: who is crossing the line into medical devices, who is steering
              around it, and what it means for the people building in wearables and AI health.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 md:p-8">
            {!done ? (
              <LeadSignupForm
                source="convergence-newsletter"
                buttonLabel="Sign up free"
                consentText="Free. You can unsubscribe at any time."
                onSuccess={() => setDone(true)}
              />
            ) : (
              <p className="text-lg text-foreground">
                You are signed up. The next issue of the Convergence newsletter will arrive by
                email.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConvergenceNewsletterSection;
