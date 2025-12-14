import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import primaryImage from "@/assets/primary-classroom.jpg";
import seniorImage from "@/assets/senior-science.jpg";
import sixthFormImage from "@/assets/sixth-form.jpg";
import boardingImage from "@/assets/boarding-house.jpg";

const academicAreas = [
  {
    title: "Primary",
    subtitle: "Building Bright Foundations for Lifelong Learning",
    description: "Our Primary Department provides a nurturing environment where curiosity, creativity, and confidence flourish.",
    image: primaryImage,
    ages: "Ages 7-11",
  },
  {
    title: "Senior",
    subtitle: "Empowering Minds. Inspiring Futures.",
    description: "A stimulating academic environment designed to challenge, engage, and inspire students through excellent teaching.",
    image: seniorImage,
    ages: "Ages 11-16",
  },
  {
    title: "Sixth Form",
    subtitle: "Ambition. Independence. University Success.",
    description: "The opportunity to specialise, excel, and prepare confidently for university and life beyond.",
    image: sixthFormImage,
    ages: "Ages 16-18",
  },
  {
    title: "Boarding",
    subtitle: "A Home Away From Home",
    description: "A vibrant, supportive community where students thrive academically, socially, and personally.",
    image: boardingImage,
    ages: "Full & Weekly",
  },
];

const AcademicsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} id="academics" className="py-0 bg-primary">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 px-6 container max-w-7xl mx-auto py-16 md:py-24 text-cream"
      >
        <h2 className="text-3xl md:text-5xl font-display text-cream mb-4">
          Explore Our Campus
        </h2>
        <p className="text-cream/90 font-body text-lg max-w-2xl mx-auto">
          From Primary to Sixth Form, discover how we nurture excellence at every stage of education.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-0">
        {academicAreas.map((area, index) => (
          <motion.div
            key={area.title}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            className="group relative overflow-hidden bg-card transition-shadow duration-500"
          >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={area.image}
                  alt={`${area.title} at Lime House School`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="inline-block bg-secondary text-secondary-foreground text-xs font-body font-semibold px-3 py-1 rounded-full mb-3">
                  {area.ages}
                </span>
                <h3 className="text-2xl md:text-3xl font-display text-cream mb-2">
                  {area.title}
                </h3>
                <p className="text-cream/80 font-body text-sm mb-4">
                  {area.subtitle}
                </p>
                <a
                  href={`#${area.title.toLowerCase()}`}
                  className="inline-flex items-center gap-2 text-secondary font-body font-medium text-sm group-hover:gap-4 transition-all duration-300"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
    </section>
  );
};

export default AcademicsSection;
