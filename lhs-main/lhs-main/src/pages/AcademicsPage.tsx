import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { GraduationCap, BookOpen, Award, Users, ArrowRight, Sparkles } from "lucide-react";

const academicSections = [
  {
    id: "primary",
    title: "Primary School",
    ages: "Ages 7–11",
    description: "Building bright foundations for lifelong learning with nurturing environments where curiosity, creativity, and confidence flourish.",
    link: "/academics/primary",
    icon: BookOpen,
    color: "bg-primary",
  },
  {
    id: "senior",
    title: "Senior School",
    ages: "Ages 11–16",
    description: "Empowering minds and inspiring futures through excellent teaching and a carefully structured curriculum.",
    link: "/academics/senior",
    icon: GraduationCap,
    color: "bg-secondary",
  },
  {
    id: "sixthform",
    title: "Sixth Form",
    ages: "Ages 16–18",
    description: "Ambition, independence, and university success. Specialise, excel, and prepare confidently for university and life beyond.",
    link: "/academics/sixth-form",
    icon: Award,
    color: "bg-primary",
  },
];

const additionalLinks = [
  {
    title: "Academic Excellence",
    description: "Outstanding GCSE and A-Level results",
    link: "/academics/results",
    icon: Award,
  },
  {
    title: "University Destinations",
    description: "Where our students go next",
    link: "/academics/university-destinations",
    icon: GraduationCap,
  },
  {
    title: "SEN Support",
    description: "Special Educational Needs provision",
    link: "/academics/sen",
    icon: Users,
  },
];

const AcademicsPage = () => {
  return (
    <>
      <Helmet>
        <title>Academics | Lime House School</title>
        <meta name="description" content="Excellence through every stage of learning at Lime House School - Primary, Senior and Sixth Form education with outstanding results since 1899." />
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
            <div className="absolute inset-0">
              <img
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Academics%20Banner.png"
                alt="Academics at Lime House School"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="flex items-center justify-center gap-3 mb-3 sm:mb-4">
                  <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-secondary" />
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 sm:mb-4">
                  Academics
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl font-body text-cream/90">
                  Excellence Through Every Stage of Learning
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-5xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed mb-8">
                At Lime House School, education is a journey — one that begins with curiosity and grows into confidence, 
                independence, and success. Since 1899, we have been dedicated to providing an education that is both 
                academically rigorous and personally enriching, ensuring every student reaches their full potential 
                from Primary through Sixth Form.
              </p>
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                Our academic approach blends traditional British values with modern innovation, creating a learning 
                experience that challenges, inspires, and empowers. Small class sizes, specialist teaching, and 
                individualised guidance allow every pupil to be known, supported, and stretched to achieve their best.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Academic Stages Section */}
        <section className="py-12 md:py-16 lg:py-24 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 md:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-primary mb-3 md:mb-4">
                Our Academic Journey
              </h2>
              <p className="text-lg font-body text-muted-foreground">
                Three distinct stages of learning, each designed to nurture growth and academic excellence
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
              {academicSections.map((section, index) => (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                >
                  <Link
                    to={section.link}
                    className="group block bg-cream rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full"
                  >
                    <div className={`${section.color} p-6 text-white`}>
                      <section.icon className="w-12 h-12 mb-4" />
                      <h3 className="text-2xl font-display mb-1">{section.title}</h3>
                      <p className="text-white/90 font-body">{section.ages}</p>
                    </div>
                    <div className="p-6">
                      <p className="font-body text-muted-foreground mb-6 leading-relaxed">
                        {section.description}
                      </p>
                      <div className="flex items-center gap-2 text-primary font-display group-hover:text-secondary transition-colors">
                        Learn More
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Image Section - Left aligned */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-xl md:rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Academics%20Sections.jpg"
                  alt="Academic life at Lime House"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h3 className="text-2xl sm:text-3xl font-display text-primary mb-3 md:mb-4">
                  A Journey of Discovery
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  From the foundational years in Primary School to the specialised learning in Sixth Form, 
                  every stage at Lime House is designed to ignite curiosity and build confidence.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Our students benefit from small class sizes, dedicated teachers, and a curriculum 
                  that balances academic rigour with creative exploration.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Additional Resources */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-5xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 md:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-primary mb-3 md:mb-4">
                Explore More
              </h2>
              <p className="text-lg font-body text-muted-foreground">
                Discover our achievements, destinations, and support services
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {additionalLinks.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="h-full"
                >
                  <Link
                    to={item.link}
                    className="group flex items-start gap-4 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 h-full min-h-[140px]"
                  >
                    <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                      <item.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-lg text-primary group-hover:text-secondary transition-colors mb-1">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-1 group-hover:text-secondary group-hover:translate-x-1 transition-all" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Promise Section */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-xl overflow-hidden shadow-2xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Academics%20Our%20Promise.jpg"
                  alt="Our academic promise"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-8 h-8 text-secondary" />
                </div>
                <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">
                  Our Promise
                </h2>
                <p className="text-lg md:text-xl font-body text-cream/90 leading-relaxed">
                  We believe in more than just exam results — we believe in educating the whole child. 
                  Through personalised teaching, pastoral care, and a culture of excellence, Lime House School 
                  nurtures learners who are curious, confident, and ready to make their mark on the world.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-cream">
          <div className="container max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Begin Your Academic Journey
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Discover how Lime House School can help your child achieve their full academic potential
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
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary font-display rounded-full hover:bg-cream transition-colors"
                >
                  Learn About Us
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

export default AcademicsPage;
