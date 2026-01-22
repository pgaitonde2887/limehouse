import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const academicAreas = [
  {
    title: "Primary",
    subtitle: "Building Bright Foundations for Lifelong Learning",
    description: "Our Primary Department provides a nurturing environment where curiosity, creativity, and confidence flourish.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Explore%20our%20campus%20Primary.png",
    ages: "Ages 7-11",
    href: "/academics/primary",
  },
  {
    title: "Senior",
    subtitle: "Empowering Minds. Inspiring Futures.",
    description: "A stimulating academic environment designed to challenge, engage, and inspire students through excellent teaching.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Explore%20our%20campus%20Senior.png",
    ages: "Ages 11-16",
    href: "/academics/senior",
  },
  {
    title: "Sixth Form",
    subtitle: "Ambition. Independence. University Success.",
    description: "The opportunity to specialise, excel, and prepare confidently for university and life beyond.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Explore%20Our%20Campus%206th%20Form.png",
    ages: "Ages 16-18",
    href: "/academics/sixth-form",
  },
  {
    title: "Boarding",
    subtitle: "A Home Away From Home",
    description: "A vibrant, supportive community where students thrive academically, socially, and personally.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Explore%20our%20campus%20Boarding.png",
    ages: "Full & Weekly",
    href: "/boarding",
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
        className="text-center mb-8 md:mb-16 px-4 sm:px-6 container max-w-7xl mx-auto py-12 md:py-16 lg:py-24 text-cream"
      >
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-display text-cream mb-4">
          Explore Our Campus
        </h2>
        <p className="text-cream/90 font-body text-lg max-w-2xl mx-auto">
          From Primary to Sixth Form, discover how we nurture excellence at every stage of education.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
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
              {/* Dark gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
                <span className="inline-block bg-secondary text-secondary-foreground text-xs font-body font-semibold px-2 sm:px-3 py-1 rounded-full mb-2 sm:mb-3">
                  {area.ages}
                </span>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-display text-cream mb-1 sm:mb-2 drop-shadow-lg">
                  {area.title}
                </h3>
                <p className="text-cream/90 font-body text-sm mb-4 drop-shadow-md">
                  {area.subtitle}
                </p>
                <Link
                  to={area.href}
                  className="inline-flex items-center gap-2 text-secondary font-body font-medium text-sm group-hover:gap-4 transition-all duration-300 drop-shadow-md"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
    </section>
  );
};

export default AcademicsSection;
