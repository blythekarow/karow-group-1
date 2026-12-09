const ConvergenceNewsletterSection = () => (
  <section className="py-16 md:py-20 bg-muted/40">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid gap-10 lg:grid-cols-2 items-center max-w-5xl mx-auto">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Convergence, by The Device Files
          </h2>
          <p className="text-lg text-muted-foreground">
            Our weekly newsletter to stay up to date on U.S. news and policy at the
            intersection of consumer tech, AI, and medtech. Every issue brings the top
            headlines, policy moves, FDA authorizations and warning letters, company news,
            funding, and who's hiring.
          </p>
        </div>
        <div>
          <iframe
            src="https://devicefilesconvergence.substack.com/embed"
            width="100%"
            height="150"
            style={{ border: "1px solid rgba(0,0,0,0.1)", background: "white", borderRadius: "12px" }}
            frameBorder="0"
            scrolling="no"
            title="Convergence Newsletter Subscription"
          />
          <p className="text-sm text-muted-foreground mt-2">Free. Unsubscribe anytime.</p>
        </div>
      </div>
    </div>
  </section>
);

export default ConvergenceNewsletterSection;
