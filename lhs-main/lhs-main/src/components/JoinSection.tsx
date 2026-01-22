import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const JoinSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="join" className="py-16 md:py-24 lg:py-32 bg-cream">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display text-primary mb-4 md:mb-6">
            Join Us
          </h2>
          <p className="text-muted-foreground font-body text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-2xl mx-auto">
            Whether from the UK or overseas, every student finds a place to belong at Lime House School. 
            Discover a welcoming environment that blends British heritage with a global outlook — 
            from Primary to Sixth Form.
          </p>
          
          <motion.a
            href="https://www.limehouseschool.co.uk/admissions/registration-form"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-2 sm:gap-3 bg-secondary text-secondary-foreground px-6 sm:px-8 md:px-10 py-4 md:py-5 rounded-full font-body font-semibold text-base md:text-lg hover:bg-gold-light transition-colors duration-300 shadow-elegant"
          >
            Apply Now <ArrowRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default JoinSection;
