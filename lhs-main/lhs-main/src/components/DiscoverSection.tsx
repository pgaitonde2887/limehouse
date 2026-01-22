import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";

const DiscoverSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-primary mb-4 md:mb-6">
              Discover Our School
            </h2>
            <p className="text-muted-foreground font-body text-base md:text-lg leading-relaxed mb-6 md:mb-8">
              Nestled in the heart of the Cumbrian countryside, Lime House School offers a safe, 
              vibrant, and inspiring setting where learning and living come together. From historic 
              classrooms to modern boarding houses, every corner reflects warmth, tradition, and opportunity.
            </p>
            <a
              href="https://www.limehouseschool.co.uk/virtualtour/index.htm"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 sm:gap-3 bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-full font-body font-medium hover:bg-forest-light transition-colors duration-300 text-sm sm:text-base"
            >
              <Play className="w-5 h-5" />
              Virtual Tour
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-8 md:mt-0"
          >
            <div className="aspect-[4/3] rounded-xl md:rounded-2xl overflow-hidden shadow-card">
              <OptimizedImage
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/LHS%201.png"
                alt="Lime House School campus"
                className="w-full h-full"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-secondary text-secondary-foreground px-4 py-3 md:px-6 md:py-4 rounded-lg shadow-elegant">
              <p className="font-display text-xl md:text-2xl font-semibold">125+</p>
              <p className="font-body text-xs md:text-sm">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DiscoverSection;
