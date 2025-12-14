import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";

const DiscoverSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-background">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
              Discover Our School
            </h2>
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-8">
              Nestled in the heart of the Cumbrian countryside, Lime House School offers a safe, 
              vibrant, and inspiring setting where learning and living come together. From historic 
              classrooms to modern boarding houses, every corner reflects warmth, tradition, and opportunity.
            </p>
            <a
              href="https://www.limehouseschool.co.uk/virtualtour/index.htm"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full font-body font-medium hover:bg-forest-light transition-colors duration-300"
            >
              <Play className="w-5 h-5" />
              Virtual Tour
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-card">
              <img
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/LHS%201.png"
                alt="Lime House School campus"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-secondary text-secondary-foreground px-6 py-4 rounded-lg shadow-elegant">
              <p className="font-display text-2xl font-semibold">125+</p>
              <p className="font-body text-sm">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DiscoverSection;
