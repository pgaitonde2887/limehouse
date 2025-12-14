import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import SiteSideActions from "@/components/SiteSideActions";
import SiteFooter from "@/components/SiteFooter";
import { siteContent } from "@/content/siteContent.generated";
import { Card } from "@/components/ui/card";
import AnimatedHistoryTimeline from "@/components/AnimatedHistoryTimeline";

// A more robust parser to create structured timeline events from the text lines.
function parseTimelineEvents(lines: string[]) {
  const events: { year: string; title: string; description: string[]; imageUrl?: string }[] = [];
  let currentEvent: { year: string; title: string; description: string[]; imageUrl?: string } | null = null;

  for (const line of lines) {
    const trimmedLine = line.trim();
    if (!trimmedLine) continue;

    // Match a year (like 1865 or 1960s) at the start of a line.
    const yearMatch = trimmedLine.match(/^((\d{4}s?)\s*–\s*)/);
    if (yearMatch) {
      if (currentEvent) {
        events.push(currentEvent);
      }
      const year = yearMatch[2];
      const title = trimmedLine.replace(yearMatch[1], "").trim();
      currentEvent = { year, title, description: [] };
      continue;
    }

    // Match image URLs
    const imageMatch = trimmedLine.match(/^IMAGE URL:\s*(https?:\/\/\S+)/i);
    if (imageMatch && currentEvent) {
      // Assign image to the current event being processed.
      currentEvent.imageUrl = imageMatch[1];
      continue;
    }

    if (currentEvent) {
      currentEvent.description.push(trimmedLine);
    }
  }

  if (currentEvent) {
    events.push(currentEvent);
  }

  return events;
}


export default function HistoryPage() {
  const page = siteContent["our-history"];

  if (!page) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="mx-auto max-w-3xl px-6 py-24">
          <h1 className="font-serif text-3xl text-primary">Page not found</h1>
        </div>
        <SiteFooter />
      </main>
    );
  }

  const heroSection = page.sections.find((s) => s.id === "top");
  const timelineSection = page.sections.find((s) => s.id === "section-1");
  const timelineEvents = timelineSection ? parseTimelineEvents(timelineSection.lines) : [];

  return (
    <>
      <Helmet>
        <title>{page.title} | Lime House School</title>
        <meta name="description" content={`The history of Lime House School, from its founding to the present day.`} />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SiteSideActions />

        {/* Hero */}
        <section className="relative h-[50vh] w-full overflow-hidden">
          {heroSection?.images?.[0] ? (
            <img
              src={heroSection.images[0]}
              alt={page.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-primary" />
          )}
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute inset-0 flex items-center justify-center px-6">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-balance text-center font-display text-4xl text-cream md:text-6xl">
                {page.title}
              </h1>
              <p className="mt-4 text-sm font-body tracking-widest text-cream/80 uppercase">
                A Legacy of Excellence and Character
              </p>
            </div>
          </div>
        </section>

        {/* Intro Content */}
        {heroSection && (
             <section className="bg-stone-50 py-16">
                <div className="container mx-auto max-w-5xl px-6">
                    <Card className="p-8 md:p-12 bg-white shadow-lg">
                        <h2 className="font-display text-3xl text-primary mb-4">{heroSection.lines[3]}</h2>
                        <p className="text-muted-foreground leading-relaxed mb-6">{heroSection.lines[4]}</p>
                        <h2 className="font-display text-3xl text-primary mb-4">{heroSection.lines[5]}</h2>
                         <p className="text-muted-foreground leading-relaxed">{heroSection.lines[6]}</p>
                    </Card>
                </div>
            </section>
        )}

        {/* Animated Timeline Content */}
        <section className="bg-gradient-to-b from-background via-stone-50 to-background py-16 overflow-hidden">
          <div className="container mx-auto max-w-7xl px-6">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl text-primary mb-4">
                Our Journey Through Time
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Discover the milestones that have shaped Lime House School into the institution it is today
              </p>
            </div>
            <AnimatedHistoryTimeline events={timelineEvents} />
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
