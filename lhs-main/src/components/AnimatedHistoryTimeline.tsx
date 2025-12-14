import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

interface TimelineEvent {
  year: string;
  title: string;
  description: string[];
  imageUrl?: string;
}

interface AnimatedHistoryTimelineProps {
  events: TimelineEvent[];
}

export default function AnimatedHistoryTimeline({ events }: AnimatedHistoryTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  return (
    <div ref={containerRef} className="relative py-20">
      {/* Animated Background Line */}
      <div className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-gradient-to-b from-transparent via-primary/20 to-transparent">
        <motion.div
          className="absolute top-0 left-0 right-0 bg-gradient-to-b from-primary via-secondary to-primary"
          style={{
            scaleY: scrollYProgress,
            transformOrigin: "top",
          }}
        />
      </div>

      {/* Timeline Events */}
      <div className="space-y-32">
        {events.map((event, index) => (
          <TimelineEventCard
            key={event.year}
            event={event}
            index={index}
            isLeft={index % 2 === 0}
          />
        ))}
      </div>
    </div>
  );
}

interface TimelineEventCardProps {
  event: TimelineEvent;
  index: number;
  isLeft: boolean;
}

function TimelineEventCard({ event, index, isLeft }: TimelineEventCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  const [hasBeenViewed, setHasBeenViewed] = useState(false);

  useEffect(() => {
    if (isInView && !hasBeenViewed) {
      setHasBeenViewed(true);
    }
  }, [isInView, hasBeenViewed]);

  const cardVariants = {
    hidden: {
      opacity: 0,
      x: isLeft ? -100 : 100,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.2,
      },
    },
  };

  const dotVariants = {
    hidden: {
      scale: 0,
      opacity: 0,
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "backOut",
      },
    },
  };

  const yearVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.3,
      },
    },
  };

  return (
    <div
      ref={ref}
      className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${
        isLeft ? "" : "md:direction-rtl"
      }`}
    >
      {/* Content Card */}
      <motion.div
        className={`${isLeft ? "md:text-right" : "md:text-left"} ${
          !isLeft ? "md:order-2" : ""
        }`}
        variants={cardVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div
          className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-stone-50 p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-primary/10 ${
            isInView ? "border-primary/30" : ""
          }`}
          whileHover={{ scale: 1.02, y: -5 }}
          transition={{ duration: 0.3 }}
        >
          {/* Animated gradient overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            initial={false}
          />

          <div className="relative z-10">
            {/* Year Badge */}
            <motion.div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white font-display text-sm tracking-wider mb-4 ${
                isLeft ? "md:float-right md:ml-4" : "md:float-left md:mr-4"
              }`}
              whileHover={{ scale: 1.05 }}
              variants={yearVariants}
            >
              <span className="text-lg">📅</span>
              <span>{event.year}</span>
            </motion.div>

            {/* Title */}
            <h3 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4 clear-both">
              {event.title}
            </h3>

            {/* Description */}
            <div className="space-y-3">
              {event.description.map((paragraph, i) => (
                <motion.p
                  key={i}
                  className="text-muted-foreground leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Image */}
            {event.imageUrl && (
              <motion.div
                className="mt-6 overflow-hidden rounded-xl border border-primary/20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <motion.img
                  src={event.imageUrl}
                  alt={event.title}
                  className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </motion.div>
            )}
          </div>

          {/* Decorative corner accent */}
          <div
            className={`absolute ${
              isLeft ? "top-0 right-0" : "top-0 left-0"
            } w-20 h-20 bg-gradient-to-br from-secondary/20 to-transparent rounded-bl-full transition-all duration-500 group-hover:w-32 group-hover:h-32`}
          />
        </motion.div>
      </motion.div>

      {/* Center Dot and Connector */}
      <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <motion.div
          className="relative"
          variants={dotVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Outer pulse ring */}
          <motion.div
            className="absolute inset-0 -m-6 rounded-full bg-primary/20"
            animate={
              isInView
                ? {
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5],
                  }
                : {}
            }
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Main dot */}
          <motion.div
            className="relative w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary shadow-lg"
            animate={
              isInView
                ? {
                    scale: [1, 1.2, 1],
                  }
                : {}
            }
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="absolute inset-0 rounded-full bg-white blur-sm opacity-50" />
          </motion.div>

          {/* Connector line */}
          <motion.div
            className={`absolute top-1/2 -translate-y-1/2 h-px bg-gradient-to-r ${
              isLeft
                ? "left-6 right-auto bg-gradient-to-r from-primary/50 to-transparent"
                : "right-6 left-auto bg-gradient-to-l from-primary/50 to-transparent"
            } w-20`}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ transformOrigin: isLeft ? "left" : "right" }}
          />
        </motion.div>
      </div>

      {/* Mobile Center Indicator */}
      <div className="md:hidden flex justify-center my-4">
        <motion.div
          className="w-4 h-4 rounded-full bg-gradient-to-br from-primary to-secondary shadow-lg"
          variants={dotVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        />
      </div>
    </div>
  );
}
