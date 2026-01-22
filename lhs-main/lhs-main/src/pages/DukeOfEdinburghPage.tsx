import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Mountain, Heart, Activity, Compass, Award, ArrowRight } from "lucide-react";

const awardSections = [
  {
    title: "Volunteering",
    description: "Making a positive difference in the community through service projects and helping others.",
    icon: Heart,
    color: "bg-rose-500",
  },
  {
    title: "Physical",
    description: "Improving fitness and health through sport, dance, or any physical activity.",
    icon: Activity,
    color: "bg-green-500",
  },
  {
    title: "Skills",
    description: "Developing practical and social skills, from cooking to coding to playing an instrument.",
    icon: Award,
    color: "bg-blue-500",
  },
  {
    title: "Expedition",
    description: "Planning and completing a journey in the countryside, developing teamwork and resilience.",
    icon: Compass,
    color: "bg-amber-500",
  },
];

const levels = [
  {
    name: "Bronze",
    age: "Year 9+ (Age 14+)",
    duration: "6 months minimum",
    color: "bg-amber-700",
  },
  {
    name: "Silver",
    age: "Year 10+ (Age 15+)",
    duration: "12 months minimum",
    color: "bg-slate-400",
  },
  {
    name: "Gold",
    age: "Year 11+ (Age 16+)",
    duration: "18 months minimum",
    color: "bg-yellow-500",
  },
];

const DukeOfEdinburghPage = () => {
  return (
    <>
      <Helmet>
        <title>Duke of Edinburgh Award | Life at Lime House | Lime House School</title>
        <meta name="description" content="Challenge, growth, and achievement for life through the Duke of Edinburgh Award at Lime House School." />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SideActions />

        {/* Hero Section */}
        <section className="relative min-h-[50vh] md:h-[60vh] lg:h-[70vh] w-full overflow-hidden">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/doe%20banner.png"
              alt="Duke of Edinburgh Award"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <Mountain className="w-10 h-10 sm:w-12 sm:h-12 text-secondary mx-auto mb-3 md:mb-4" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  Duke of Edinburgh Award
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-cream max-w-3xl mx-auto">
                  Challenge, growth, and achievement for life
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-5xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                The Duke of Edinburgh Award (DofE) is one of our flagship programmes, offering students 
                a life-changing opportunity to develop skills, serve their community, get active, and 
                complete an expedition. At Lime House, we're proud to support students through every 
                level of the award, helping them build confidence, resilience, and a sense of achievement.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Four Sections */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                The Four Sections
              </h2>
              <p className="text-lg font-body text-muted-foreground max-w-3xl mx-auto">
                The DofE Award requires commitment across four key areas, each designed to develop 
                different aspects of a young person's character and abilities.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {awardSections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-cream rounded-xl p-6 text-center"
                >
                  <div className={`w-16 h-16 ${section.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <section.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-display text-xl text-primary mb-3">
                    {section.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground">
                    {section.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Award Levels */}
        <section className="py-12 md:py-16 lg:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <Award className="w-10 h-10 text-secondary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-cream mb-4">
                Award Levels
              </h2>
              <p className="text-lg font-body text-cream/90 max-w-3xl mx-auto">
                Students can progress through three levels, each with increasing challenges and time commitment.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {levels.map((level, index) => (
                <motion.div
                  key={level.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center"
                >
                  <div className={`w-20 h-20 ${level.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Award className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-display text-2xl text-cream mb-2">
                    {level.name}
                  </h3>
                  <p className="font-body text-cream/80 text-sm mb-1">
                    {level.age}
                  </p>
                  <p className="font-body text-cream/60 text-xs">
                    {level.duration}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Expedition */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Compass className="w-10 h-10 text-primary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  The Expedition
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  The expedition is often the most memorable part of the DofE experience. Students 
                  plan and complete a journey in the countryside, navigating with maps, camping 
                  overnight, and working as a team to achieve their goal.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Our staff provide training in navigation, campcraft, first aid, and expedition 
                  skills before students embark on practice and assessed expeditions in the 
                  beautiful Lake District and beyond.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/DOE%20Award.jpg"
                  alt="DofE Expedition"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why DofE */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Why Take Part?
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Build confidence and self-esteem",
                "Develop teamwork and leadership skills",
                "Gain a recognised award for your CV or university application",
                "Discover new interests and talents",
                "Make a positive difference in your community",
                "Create lasting memories and friendships",
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-cream rounded-xl"
                >
                  <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-3 h-3 bg-secondary rounded-full" />
                  </div>
                  <p className="font-body text-primary">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Image Gallery */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "DOE%20Title.jpg",
                "DOE%20Footer%20Image.jpeg",
                "DOE%20Participation.jpeg",
              ].map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-xl overflow-hidden shadow-lg"
                >
                  <img
                    src={`https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/${image}`}
                    alt={`DofE Activity ${index + 1}`}
                    className="w-full h-full object-cover aspect-[4/3]"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Start Your DofE Journey
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join Lime House and discover the adventure that awaits
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/admissions"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-cream font-display rounded-full hover:bg-primary/90 transition-colors"
                >
                  Apply Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/life-at-lime-house/extracurricular"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  More Activities
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default DukeOfEdinburghPage;
