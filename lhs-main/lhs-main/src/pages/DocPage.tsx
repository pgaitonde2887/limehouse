import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import SiteSideActions from "@/components/SiteSideActions";
import SiteFooter from "@/components/SiteFooter";
import { siteContent, type ContentSection } from "@/content/siteContent.generated";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function getHeroImage(sections: ContentSection[]) {
  const top = sections.find((s) => s.id === "top");
  return top?.images?.[0] ?? sections.flatMap((s) => s.images).find(Boolean);
}

function getTopCopy(sections: ContentSection[]) {
  const top = sections.find((s) => s.id === "top");
  if (!top) return { eyebrow: "", blurb: "" };

  const copy = top.lines
    .filter((l) => l && !/^IMAGE URL:/i.test(l) && !/Hyperlink:/i.test(l) && !/^https?:\/\//i.test(l))
    .map((l) => l.trim());

  return {
    eyebrow: copy[0] ?? "",
    blurb: copy.slice(1, 3).join(" "),
  };
}

function extractUrls(input: string) {
  return input.match(/https?:\/\/\S+/gi) ?? [];
}

function parseCtas(lines: string[]) {
  const ctas: Array<{ label: string; url: string }> = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i].trim();
    if (!line) continue;

    if (/Hyperlink:/i.test(line)) {
      const url = extractUrls(line)[0];
      if (!url) continue;

      const before = line.split(/Hyperlink:/i)[0].trim();
      const prev = (lines[i - 1] ?? "").trim();
      const labelRaw = before || prev || "Open link";

      const label = labelRaw
        .replace(/Click\s+here/gi, "Open")
        .replace(/Click\s+HERE/gi, "Open")
        .replace(/\s+/g, " ")
        .trim();

      ctas.push({ label, url });
      continue;
    }

    // Raw URL lines (e.g. social links) - keep, but label by hostname.
    if (/^https?:\/\//i.test(line)) {
      try {
        const hostname = new URL(line).hostname;
        ctas.push({ label: hostname, url: line });
      } catch {
        // ignore
      }
    }
  }

  // De-dupe by URL
  const seen = new Set<string>();
  return ctas.filter((c) => {
    if (seen.has(c.url)) return false;
    seen.add(c.url);
    return true;
  });
}

function isProbablyListItem(line: string) {
  if (line.startsWith("•")) return true;
  if (/^[-–•]\s+/.test(line)) return true;
  // Heuristic: short, title-like line without trailing punctuation.
  if (line.length <= 52 && !/[.!?]$/.test(line) && !/:$/.test(line)) return true;
  return false;
}

function renderLines(lines: string[]) {
  const blocks: Array<{ type: "p" | "ul"; items: string[] }> = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();

    // Skip raw metadata-y lines we render elsewhere.
    if (/^IMAGE URL:/i.test(line)) {
      i += 1;
      continue;
    }

    // Headings that introduce lists ("We aim to:", "Subjects include:")
    if (/:$/.test(line) && i + 1 < lines.length && isProbablyListItem(lines[i + 1].trim())) {
      blocks.push({ type: "p", items: [line] });
      i += 1;
      const items: string[] = [];
      while (i < lines.length && isProbablyListItem(lines[i].trim())) {
        items.push(lines[i].replace(/^[-–•]\s+/, "").trim());
        i += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    // Collect consecutive list-ish lines.
    if (isProbablyListItem(line)) {
      const items: string[] = [];
      while (i < lines.length && isProbablyListItem(lines[i].trim())) {
        items.push(lines[i].replace(/^[-–•]\s+/, "").trim());
        i += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    blocks.push({ type: "p", items: [line] });
    i += 1;
  }

  return blocks.map((b, idx) => {
    if (b.type === "ul") {
      return (
        <ul key={idx} className="list-disc space-y-2 pl-6 text-muted-foreground">
          {b.items.map((it) => (
            <li key={it} className="leading-relaxed">
              {it}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p key={idx} className="leading-relaxed text-muted-foreground">
        {b.items[0]}
      </p>
    );
  });
}

export default function DocPage({ pageKey }: { pageKey: string }) {
  const page = siteContent[pageKey];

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

  const heroImage = getHeroImage(page.sections);
  const topCopy = getTopCopy(page.sections);

  return (
    <>
      <Helmet>
        <title>{page.title} | Lime House School</title>
        <meta name="description" content={`${page.title} at Lime House School.`} />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SiteSideActions />

        {/* Hero */}
        <section className="relative h-[55vh] w-full overflow-hidden">
          {heroImage ? (
            <img
              src={heroImage}
              alt={page.title}
              className="h-full w-full object-cover"
              loading="lazy"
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
              {topCopy.eyebrow && (
                <p className="mt-4 text-sm font-body tracking-widest text-cream/80 uppercase">
                  {topCopy.eyebrow}
                </p>
              )}
              {topCopy.blurb && (
                <p className="mt-4 text-pretty font-body text-lg text-cream/85 md:text-xl">
                  {topCopy.blurb}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="bg-background py-16">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="space-y-8">
              {page.sections
                .filter((s) => s.id !== "top")
                .filter((s) => !(s.id === "footer" && s.lines.length <= 1))
                .map((section) => {
                  const title =
                    section.lines.find(
                      (l) =>
                        l &&
                        !/^IMAGE URL:/i.test(l) &&
                        !/Hyperlink:/i.test(l) &&
                        !/^https?:\/\//i.test(l)
                    ) ?? section.heading;

                  const bodyLines = section.lines.filter(
                    (l) =>
                      l &&
                      l !== title &&
                      !/^IMAGE URL:/i.test(l) &&
                      !/Hyperlink:/i.test(l) &&
                      !/^https?:\/\//i.test(l)
                  );

                  const images = section.images ?? [];
                  const ctas = parseCtas(section.lines);
                  const mainImage = images[0];
                  const extraImages = images.slice(1);

                  const isNote = section.id === "note";

                  return (
                    <Card
                      key={`${page.key}-${section.order}-${section.id}`}
                      className={
                        isNote
                          ? "border-secondary/40 bg-secondary/5 p-6 md:p-8"
                          : "p-6 md:p-10"
                      }
                    >
                      <div
                        className={
                          mainImage ? "grid gap-8 md:grid-cols-2 md:items-start" : "space-y-6"
                        }
                      >
                        <div className="space-y-5">
                          <h2 className="font-display text-2xl text-primary md:text-3xl">
                            {isNote ? "Notes" : title}
                          </h2>

                          <div className="space-y-4">{renderLines(bodyLines)}</div>

                          {ctas.length > 0 && (
                            <div className="flex flex-wrap gap-3 pt-2">
                              {ctas.map((c) => (
                                <a
                                  key={c.url}
                                  href={c.url}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <Button className="rounded-full" variant="secondary">
                                    {c.label}
                                  </Button>
                                </a>
                              ))}
                            </div>
                          )}
                        </div>

                        {mainImage && (
                          <div className="space-y-4">
                            <div className="overflow-hidden rounded-2xl bg-muted">
                              <img
                                src={mainImage}
                                alt={title}
                                className="h-72 w-full object-cover md:h-[420px]"
                                loading="lazy"
                              />
                            </div>

                            {extraImages.length > 0 && (
                              <div className="grid gap-4 sm:grid-cols-2">
                                {extraImages.slice(0, 4).map((src) => (
                                  <div key={src} className="overflow-hidden rounded-2xl bg-muted">
                                    <img
                                      src={src}
                                      alt={title}
                                      className="h-48 w-full object-cover"
                                      loading="lazy"
                                    />
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </Card>
                  );
                })}
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
