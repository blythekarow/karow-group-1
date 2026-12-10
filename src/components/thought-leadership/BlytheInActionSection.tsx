import { videosData as videos } from "@/components/thought-leadership/videosData";

const BlytheInActionSection = () => (
      <section className="py-16 md:py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-background mb-3">
            Blythe in action
          </h2>
          <p className="text-lg text-background/80 mb-10">
            Watch recent keynotes, panels, and conversations on wearables, AI health, and the
            line into regulated medical devices.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {videos.map((video) => (
              <a
                key={video.id}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-lg border border-background/20 bg-background/5 transition-transform hover:-translate-y-1"
              >
                <img
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt={video.title}
                  className="w-full aspect-video object-cover"
                />
                <div className="p-4">
                  <p className="text-xs uppercase tracking-[2px] text-primary font-semibold mb-1">
                    {video.source}
                  </p>
                  <p className="font-semibold text-background leading-snug">{video.title}</p>
                </div>
              </a>
            ))}
          </div>
          <p className="text-background/80 mt-8">
            Also listen:{" "}
            <a
              href="https://dcndx.com/podcast/technically-wellness-gray-zone-between-consumer-health-regulated-diagnostics/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Is This Technically Wellness? on Expert Insights from DCN Dx
            </a>
            .
          </p>
        </div>
      </section>
);

export default BlytheInActionSection;
