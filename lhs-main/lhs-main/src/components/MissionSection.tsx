import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import RotatingValuesWheel, { RotatingValuesWheelValue } from "@/components/RotatingValuesWheel";

const values: RotatingValuesWheelValue[] = [
  {
    id: "integrity",
    title: "Integrity",
    description:
      "Doing the right thing, being honest, dependable, and true to one's values even when no one is watching.",
    color: "#163262",
  },
  {
    id: "compassion",
    title: "Compassion",
    description: "Caring for others and fostering a supportive community built on empathy and respect.",
    color: "hsl(var(--gold))",
  },
  {
    id: "excellence",
    title: "Excellence",
    description: "Setting high expectations and celebrating achievements in every aspect of school life.",
    color: "#ffffff",
    labelColor: "#365374",
  },
];

const MissionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 md:py-24 lg:py-32 bg-primary text-cream">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:pt-12 text-center lg:text-left"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display mb-6 md:mb-8 text-cream">Mission & Vision</h2>
            
            <div className="space-y-6 md:space-y-8 mt-2 md:mt-4">
              <div>
                <h3 className="text-lg md:text-xl font-display text-gold mb-2 md:mb-3">Our Mission</h3>
                <p className="font-body text-cream/90 leading-relaxed">
                  To inspire every student to achieve excellence in their learning and personal growth, 
                  within a community that values kindness, curiosity, and integrity.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg md:text-xl font-display text-gold mb-2 md:mb-3">Our Vision</h3>
                <p className="font-body text-cream/90 leading-relaxed">
                  To be a school where every learner is known, valued, and supported to thrive — 
                  developing into confident global citizens who make a positive difference to the world.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center justify-center mt-4 lg:mt-0"
          >
            <div className="w-full max-w-[280px] sm:max-w-[320px] md:max-w-[400px] lg:max-w-none">
              <RotatingValuesWheel values={values} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
