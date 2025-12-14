import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Introduction = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-cream">
      <div className="container max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl lg:text-5xl font-display text-primary leading-tight mb-8"
        >
          A Traditional British Boarding School with Top 20 Academic Results.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed"
        >
          Since 1899, Lime House School has inspired excellence from Primary to Sixth Form 
          offering a warm, inclusive community where every student is supported to achieve 
          their full potential.
        </motion.p>
      </div>
    </section>
  );
};

export default Introduction;
