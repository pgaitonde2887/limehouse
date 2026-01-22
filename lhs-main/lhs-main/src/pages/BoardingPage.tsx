import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Home, Users, Shield, Heart, Calendar, Phone, Mail, Globe, ArrowRight, CheckCircle } from "lucide-react";

const boardingOptions = [
  { title: "Separate Houses", description: "Boys and girls are accommodated separately, each guided by experienced House Parents", icon: Home },
  { title: "Modern Facilities", description: "Well-furnished rooms and inviting communal areas offer spaces for study, rest, and recreation", icon: Shield },
  { title: "24/7 Pastoral Care", description: "Staff are available at all times to provide supervision and support", icon: Heart },
];

const whyBoard = [
  "Inclusive Community",
  "Personalised Support",
  "Holistic Growth",
  "Diverse rich multicultural learning environment",
  "Small class size",
  "Safe, nurturing, and inclusive environment",
  "24/7 pastoral care and medical support",
  "Structured routine balancing academics and recreation",
  "Weekend trips, outdoor adventures, and cultural excursions",
  "Encouragement of tolerance, kindness, and self-discipline",
];

const boardingLinks = [
  { title: "Boarding Options", description: "Full, weekly, and flexible boarding", link: "/boarding/options", icon: Home },
  { title: "Boarding Life", description: "A day in the life of a boarder", link: "/boarding/life", icon: Calendar },
  { title: "Pastoral Care", description: "Support and wellbeing", link: "/boarding/pastoral-care", icon: Heart },
  { title: "Meals", description: "Nutritious dining experience", link: "/boarding/meals", icon: Users },
];

const BoardingPage = () => {
  return (
    <>
      <Helmet>
        <title>Boarding | Lime House School</title>
        <meta name="description" content="Boarding at Lime House School - A vibrant, supportive community where students thrive academically, socially, and personally." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Banner%20Image%20for%20Boarding.png"
              alt="Boarding at Lime House School"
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
                <Home className="w-10 h-10 sm:w-12 sm:h-12 text-secondary mx-auto mb-3 sm:mb-4" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 sm:mb-4">
                  Boarding at Lime House
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-cream max-w-3xl mx-auto">
                  More than just accommodation — it's a vibrant, supportive community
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
                At Lime House School, boarding is more than just accommodation — it's a vibrant, supportive 
                community where students thrive academically, socially, and personally. Our boarding experience 
                is designed to foster independence, resilience, and lifelong friendships in a safe and nurturing environment.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Boarding Options Overview */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 md:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-primary mb-3 md:mb-4">
                Our Boarding Houses
              </h2>
              <p className="text-base sm:text-lg font-body text-muted-foreground">
                Designed for comfort, safety, and a strong sense of belonging
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                {boardingOptions.map((option, index) => (
                  <motion.div
                    key={option.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4 bg-cream rounded-xl p-6"
                  >
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <option.icon className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-primary mb-1">{option.title}</h3>
                      <p className="font-body text-muted-foreground text-sm">{option.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Boarding%20Options.JPEG"
                  alt="Boarding Options"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Board at Lime House */}
        <section className="py-12 md:py-16 lg:py-20 bg-primary">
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/why%20board%20at%20LHS%201.png"
                  alt="Why Board at Lime House"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-cream mb-4 md:mb-6">
                  Why Board at Lime House?
                </h2>
                <div className="grid grid-cols-1 gap-3">
                  {whyBoard.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="font-body text-cream/90">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Flexible Boarding */}
        <section className="py-16 md:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  Flexible Boarding Options
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  We offer full, weekly, and flexible boarding to suit different family needs. Dedicated pastoral 
                  staff ensure every pupil receives continuous academic and emotional support. Our boarding values — 
                  tolerance, kindness, and personal discipline — create a community where every student can thrive.
                </p>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="font-display text-lg text-primary mb-4">Contact Us</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-secondary" />
                      <span className="font-body text-muted-foreground">+44 (0)1228 710225</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-secondary" />
                      <span className="font-body text-muted-foreground">admissions@limehouseschool.co.uk</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-secondary" />
                      <span className="font-body text-muted-foreground">www.limehouseschool.co.uk</span>
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Boarding%20Flexible.jpg"
                  alt="Flexible Boarding"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Explore More */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-5xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Explore Boarding Life
              </h2>
              <p className="text-lg font-body text-muted-foreground">
                Discover more about life as a boarder at Lime House
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {boardingLinks.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    to={item.link}
                    className="group flex items-center gap-4 p-6 bg-cream rounded-xl shadow-md hover:shadow-lg transition-all duration-300 h-full"
                  >
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                      <item.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-lg text-primary group-hover:text-secondary transition-colors">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-secondary group-hover:translate-x-1 transition-all" />
                  </Link>
                </motion.div>
              ))}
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
                Experience Boarding Life
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Arrange a visit to see our boarding facilities and meet our pastoral team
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
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  Book a Visit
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

export default BoardingPage;
