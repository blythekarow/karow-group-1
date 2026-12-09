import stagePhoto from "@/assets/blythe-isi-stage.jpg";

const ThoughtLeadershipHero = () => {
  return (
    <section className="relative pt-32 pb-16 md:pb-20 bg-accent overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-5 items-center">
          <div className="lg:col-span-3">
            <div className="flex">
              <div className="w-1 bg-primary mr-6 flex-shrink-0 self-stretch" />
              <div>
                <p className="text-sm uppercase tracking-[2px] text-primary font-semibold mb-4">
                  Insights
                </p>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-background leading-tight mb-6">
                  Blythe Karow
                </h1>
                <p className="text-lg md:text-xl text-background/80 mb-8 max-w-xl">
                  Writing and speaking on where consumer tech, AI, and wearables cross into
                  regulated health, and what it takes to cross well.
                </p>
                <div>
                  <p className="text-sm uppercase tracking-[2px] text-background/60 font-semibold mb-3">
                    As featured in
                  </p>
                  <div className="flex flex-wrap items-center gap-6">
                    <a
                      href="https://www.barrons.com/articles/oura-ipo-cancels-stock-ring-5cdadb9a"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-serif text-lg text-background hover:opacity-70"
                      aria-label="Barron's"
                    >
                      Barron&rsquo;s
                    </a>
                    <a
                      href="https://www.jmir.org/2026/1/e101881"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-lg text-background hover:opacity-70"
                      aria-label="JMIR"
                    >
                      JMIR
                    </a>
                    <a
                      href="https://thedevicefiles.substack.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-serif italic text-lg text-background hover:opacity-70"
                      aria-label="The Device Files"
                    >
                      The Device Files
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2">
            <img
              src={stagePhoto}
              alt="Blythe Karow speaking on stage"
              className="w-full max-w-sm mx-auto rounded-lg shadow-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThoughtLeadershipHero;
