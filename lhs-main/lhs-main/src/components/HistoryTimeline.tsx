import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const historyEvents = [
  {
    year: "1865",
    title: "The Earliest Records",
    description:
      "Historic reports reveal the school's origins trace back over 150 years of educational heritage.",
  },
  {
    year: "1899",
    title: "Formal Establishment",
    description: "Lime House School was formally established in Wetheral, near Carlisle.",
  },
  {
    year: "1947",
    title: "The Move to Hawksdale",
    description: "The school relocated to Hawksdale, near the village of Dalston.",
  },
  {
    year: "1960",
    title: "A New Era of Inclusion",
    description:
      "Introduction of O Levels and A Levels, becoming one of the region's early co-educational schools.",
  },
  {
    year: "2024",
    title: "A New Chapter",
    description:
      "Mr. Michael Smith appointed as Headteacher, continuing Lime House's proud tradition of excellence.",
  },
];

const AUTO_ADVANCE_MS = 7000;

const HistoryTimeline = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (isPaused) return;
    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % historyEvents.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  useEffect(() => {
    const targetButton = buttonsRef.current[activeIndex];
    targetButton?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeIndex]);

  const goToIndex = (index: number) => {
    setActiveIndex((index + historyEvents.length) % historyEvents.length);
  };

  const handleArrowKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToIndex(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToIndex(activeIndex - 1);
    }
  };

  return (
    <div
      className="space-y-6 md:space-y-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="relative" onKeyDown={handleArrowKey} aria-label="Lime House School history timeline" role="group">
        <button
          type="button"
          className="absolute left-0 top-1/2 -translate-y-1/2 flex w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 items-center justify-center rounded-full border border-primary-foreground/30 text-primary-foreground/80 hover:text-secondary hover:border-secondary transition-colors z-10"
          onClick={() => goToIndex(activeIndex - 1)}
          aria-label="View previous milestone"
        >
          <span className="text-sm sm:text-base">&#8592;</span>
        </button>
        <button
          type="button"
          className="absolute right-0 top-1/2 -translate-y-1/2 flex w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 items-center justify-center rounded-full border border-primary-foreground/30 text-primary-foreground/80 hover:text-secondary hover:border-secondary transition-colors z-10"
          onClick={() => goToIndex(activeIndex + 1)}
          aria-label="View next milestone"
        >
          <span className="text-sm sm:text-base">&#8594;</span>
        </button>

        <div className="overflow-x-auto no-scrollbar px-10 sm:px-12 md:px-16">
          <div className="relative w-full min-w-[320px] sm:min-w-[520px] py-6 sm:py-8">
            <div className="absolute inset-x-6 top-1/2 h-px bg-primary-foreground/30" aria-hidden="true" />
            <div className="flex w-full items-center justify-between gap-2 sm:gap-4 md:gap-8">
              {historyEvents.map((event, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={event.year}
                    ref={(el) => (buttonsRef.current[index] = el)}
                    type="button"
                    onClick={() => goToIndex(index)}
                    className="relative z-10 flex flex-1 flex-col items-center gap-2 sm:gap-3 text-center focus:outline-none"
                    aria-selected={isActive}
                    aria-label={`${event.year}: ${event.title}`}
                  >
                    <span
                      className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                        isActive ? "bg-secondary scale-125" : "bg-primary-foreground/50"
                      }`}
                    />
                    <span
                      className={`text-xs sm:text-sm md:text-base font-display tracking-[0.2em] sm:tracking-[0.3em] uppercase transition-colors duration-300 ${
                        isActive ? "text-secondary" : "text-primary-foreground/70"
                      }`}
                    >
                      {event.year}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.article
          key={historyEvents[activeIndex].year}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-xl sm:rounded-3xl p-5 sm:p-6 md:p-8 lg:p-10"
          aria-live="polite"
        >
          <p className="text-secondary font-display tracking-[0.3em] sm:tracking-[0.4em] text-xs mb-3 sm:mb-4 uppercase">
            {historyEvents[activeIndex].year}
          </p>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-display mb-3 sm:mb-4">
            {historyEvents[activeIndex].title}
          </h3>
          <p className="text-primary-foreground/80 font-body text-sm sm:text-base leading-relaxed">
            {historyEvents[activeIndex].description}
          </p>
        </motion.article>
      </AnimatePresence>
    </div>
  );
};

export default HistoryTimeline;
