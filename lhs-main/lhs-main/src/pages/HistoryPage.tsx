import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

// Timeline data based on the document
const timelineEvents = [
  {
    year: "1865",
    title: "The Earliest Records",
    description: "Discovery of three historic Lime House School reports dated 1865 revealed that the school's origins trace back 34 years earlier than previously known. This finding marked over 150 years of educational heritage and community contribution.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Our%20History%201865.jpg",
  },
  {
    year: "1899",
    title: "Formal Establishment",
    description: "Lime House School was formally established in Wetheral, a small village five miles east of Carlisle. From its inception, the school aimed to bring out the best in every child through traditional academic excellence and strong moral values.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/1899%20History.png",
  },
  {
    year: "1947",
    title: "The Move to Hawksdale",
    description: "The school relocated to Hawksdale, near the village of Dalston. Operated as a preparatory school for boys aged up to 13 under the leadership of Mr. Lovelock. The traditions of strong academics and community spirit continued through the 1950s and early 1960s.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/1947%20History.png",
  },
  {
    year: "1960",
    title: "A New Era of Inclusion",
    description: "The arrival of Mr. P.J. Ingrams as Headmaster marked a period of transformation. He introduced O Levels and A Levels, and became the first to admit girls, making Lime House one of the region's early co-educational schools.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/1960%20History.png",
  },
  {
    year: "1977",
    title: "Growth and Rebuilding",
    description: "After a brief tenure by Mr. A. Templeton-Turner, the school was acquired by the owners of Riverston International (London). Mr. M. Lewis became Headmaster, guiding a period of steady growth.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/1977%20History.png",
  },
  {
    year: "1983",
    title: "Expansion and New Leadership",
    description: "Ownership transferred to three local businessmen led by Mr. W. Brotherton. With rising enrolment, the school expanded its boarding facilities, establishing Greensyke Farm for the Junior School and The Oaks (Dalston) for girls.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/1983%20History.png",
  },
  {
    year: "1998",
    title: "A Tradition of Growth",
    description: "The school was purchased by Mr. Nigel Rice (Headmaster 1983–2017), Mrs. Diane Rice (Senior Housemistress & Head of Learning Support), and Ms. Jackie Fisher (Bursar). Under their dedicated leadership, Lime House flourished into a family-oriented school.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/1998%20History.png",
  },
  {
    year: "2024",
    title: "A New Chapter",
    description: "Mr. Michael Smith appointed as Headteacher, continuing Lime House's proud tradition of academic excellence and innovation. The founding proprietors remain to guide and support the community with over 100 years of combined experience.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/OurHistory2024.png",
  },
];

export default function HistoryPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const scrollToIndex = useCallback((index: number) => {
    if (index < 0 || index >= timelineEvents.length) return;
    setActiveIndex(index);
  }, []);

  // Auto-play timeline
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= timelineEvents.length - 1) {
          return 0; // Loop back to start
        }
        return prev + 1;
      });
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Pause auto-play when user interacts
  const handleManualNavigation = (index: number) => {
    setIsAutoPlaying(false);
    scrollToIndex(index);
  };

  const activeEvent = timelineEvents[activeIndex];

  return (
    <>
      <Helmet>
        <title>Our History | Lime House School</title>
        <meta name="description" content="Discover the rich heritage of Lime House School, from its founding in 1865 to the present day." />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SideActions />

        {/* Hero */}
        <section className="relative w-full overflow-hidden" style={{ minHeight: '50vh' }}>
          <motion.img
            src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Our%20History%20Banner.png"
            alt="Our History"
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/40" />
          <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6">
            <div className="mx-auto max-w-4xl text-center">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-cream/80 text-xs sm:text-sm tracking-[0.3em] uppercase font-body mb-3 sm:mb-4"
              >
                Since 1865
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-cream font-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl"
              >
                Our History
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-cream/90 text-base sm:text-lg font-body mt-4 sm:mt-6"
              >
                A Legacy of Excellence and Character
              </motion.p>
            </div>
          </div>
        </section>

        {/* Horizontal Timeline */}
        <section className="bg-cream py-10 md:py-16 overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="font-display text-2xl sm:text-3xl text-primary text-center mb-8 md:mb-12">
              Our Journey Through Time
            </h2>

            {/* Timeline Navigation */}
            <div className="relative">
              {/* Timeline Track */}
              <div className="relative flex items-center justify-center mb-8">
                {/* Left Arrow */}
                <button
                  onClick={() => handleManualNavigation(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  className="absolute left-0 z-10 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors shadow-lg"
                  aria-label="Previous event"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                </button>

                {/* Timeline Line & Years */}
                <div className="relative w-full max-w-4xl mx-10 sm:mx-12 md:mx-16 px-2 sm:px-4 overflow-x-auto no-scrollbar">
                  {/* The line - positioned at center of dots area */}
                  <div className="absolute top-8 left-4 right-4 h-1 bg-primary/20" />
                  
                  {/* Progress line */}
                  <motion.div
                    className="absolute top-8 left-4 h-1 bg-secondary"
                    initial={{ width: "0%" }}
                    animate={{ width: `calc(${(activeIndex / (timelineEvents.length - 1)) * 100}%)` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />

                  {/* Year markers */}
                  <div className="relative flex justify-between items-start pt-6 pb-12">
                    {timelineEvents.map((event, index) => (
                      <motion.button
                        key={event.year}
                        onClick={() => handleManualNavigation(index)}
                        className="relative flex flex-col items-center group"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {/* Dot */}
                        <motion.div
                          className={`w-5 h-5 rounded-full border-4 transition-colors duration-300 ${
                            index <= activeIndex
                              ? "bg-secondary border-secondary"
                              : "bg-cream border-primary/30"
                          } ${index === activeIndex ? "ring-4 ring-secondary/30" : ""}`}
                          animate={{
                            scale: index === activeIndex ? 1.3 : 1,
                          }}
                          transition={{ duration: 0.3 }}
                        />
                        
                        {/* Year label */}
                        <motion.span
                          className={`mt-2 sm:mt-3 text-xs sm:text-sm font-display transition-colors duration-300 whitespace-nowrap ${
                            index === activeIndex
                              ? "text-primary font-bold"
                              : "text-muted-foreground"
                          }`}
                          animate={{
                            y: index === activeIndex ? -2 : 0,
                          }}
                        >
                          {event.year}
                        </motion.span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Right Arrow */}
                <button
                  onClick={() => handleManualNavigation(activeIndex + 1)}
                  disabled={activeIndex === timelineEvents.length - 1}
                  className="absolute right-0 z-10 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors shadow-lg"
                  aria-label="Next event"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                </button>
              </div>
            </div>

            {/* Event Content Card */}
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto mt-8 md:mt-12"
            >
              <div className={`bg-white rounded-xl sm:rounded-2xl shadow-card overflow-hidden min-h-[240px] sm:min-h-[280px] ${activeEvent.image ? "grid grid-cols-1 md:grid-cols-2 items-stretch" : "flex items-center justify-center"}`}>
                {activeEvent.image && (
                  <div className="aspect-video md:aspect-auto md:h-full">
                    <img
                      src={activeEvent.image}
                      alt={activeEvent.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className={`p-5 sm:p-6 md:p-8 flex flex-col justify-center ${!activeEvent.image ? "text-center max-w-2xl" : ""}`}>
                  <div className={`flex items-center gap-3 sm:gap-4 mb-2 sm:mb-3 ${!activeEvent.image ? "justify-center" : ""}`}>
                    <span className="text-3xl sm:text-4xl md:text-5xl font-display text-secondary">
                      {activeEvent.year}
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl md:text-2xl text-primary mb-2 sm:mb-3">
                    {activeEvent.title}
                  </h3>
                  <p className="text-muted-foreground font-body leading-relaxed text-sm sm:text-base">
                    {activeEvent.description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Dot Indicators & Play/Pause */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center hover:bg-secondary/90 transition-colors shadow-md"
                aria-label={isAutoPlaying ? "Pause auto-play" : "Resume auto-play"}
              >
                {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <div className="flex gap-2">
                {timelineEvents.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleManualNavigation(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "bg-secondary w-8"
                        : "bg-primary/20 hover:bg-primary/40 w-2.5"
                    }`}
                    aria-label={`Go to event ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Heritage Stats */}
        <section className="bg-secondary py-20">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                { value: "160+", label: "Years of Heritage" },
                { value: "1865", label: "Earliest Records" },
                { value: "125+", label: "Years at Current Site" },
                { value: "2024", label: "New Chapter Begins" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <p className="font-display text-5xl md:text-6xl text-secondary-foreground mb-2">
                    {stat.value}
                  </p>
                  <p className="font-body text-secondary-foreground/80">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
