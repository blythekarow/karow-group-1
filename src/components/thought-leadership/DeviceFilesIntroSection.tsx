import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import deviceFilesLogo from "@/assets/device-files-logo.png";

const SUBSTACK_URL = "https://thedevicefiles.substack.com";

const DeviceFilesIntroSection = () => (
  <section className="py-16 md:py-20 bg-background">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid gap-10 lg:grid-cols-5 items-center max-w-5xl mx-auto">
        <div className="lg:col-span-1">
          <img
            src={deviceFilesLogo}
            alt="The Device Files"
            className="w-32 lg:w-full max-w-[160px] mx-auto"
          />
        </div>
        <div className="lg:col-span-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            The Device Files
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
            Blythe's publication on wearables, AI health, and the line into regulated medical
            products, read by leaders across all of the top wearable companies, as well as the
            investor and startup communities in the United States and abroad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
            >
              <a href={`${SUBSTACK_URL}/subscribe`} target="_blank" rel="noopener noreferrer">
                Subscribe to The Device Files
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">
                Explore recent articles
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default DeviceFilesIntroSection;
