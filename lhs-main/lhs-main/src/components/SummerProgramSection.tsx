import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sun } from "lucide-react";
import { Link } from "react-router-dom";

const SummerProgramSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="relative overflow-hidden py-12 md:py-16 lg:py-24 bg-cream">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-foreground px-3 sm:px-4 py-2 rounded-full mb-4 md:mb-6">
              <Sun className="w-4 h-4" />
              <span className="text-xs sm:text-sm font-body font-medium">International Summer School</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display text-primary mb-4 md:mb-6">
              Summer Program
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed mb-4 md:mb-6">
              A summer that can create a pathway to their future.
            </p>
            
            <p className="text-muted-foreground font-body leading-relaxed mb-6 md:mb-8">
              Join students from around the world for an unforgettable summer experience at Lime House School. 
              Combine academic enrichment with adventure, cultural exchange, and lifelong friendships.
            </p>

            <Link
              to="/summer-school"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-full font-body font-medium hover:bg-primary/90 transition-all duration-300 group text-sm sm:text-base"
            >
              Discover More
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-xl md:rounded-2xl overflow-hidden shadow-card">
              <img
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Summer%20Program%20Home%20Page.png"
                alt="Summer Program students with certificates"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SummerProgramSection;
