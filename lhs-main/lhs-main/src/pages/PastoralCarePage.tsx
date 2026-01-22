import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Heart, Shield, Users, Clock, Stethoscope, Smile, BookOpen, Star, ArrowRight, CheckCircle, Phone } from "lucide-react";

const supportPillars = [
  {
    title: "24/7 Dedicated Support",
    description: "Our resident House Parents and duty staff are available round the clock, ensuring that every student has access to guidance and care whenever they need it.",
    icon: Clock,
  },
  {
    title: "On-Site Medical Care",
    description: "A school nurse and regular doctor visits ensure that all medical needs are promptly addressed. We maintain close contact with parents regarding any health concerns.",
    icon: Stethoscope,
  },
  {
    title: "Emotional Wellbeing",
    description: "Trained staff provide counselling and support for emotional challenges. We create a safe space where students can express themselves freely.",
    icon: Heart,
  },
  {
    title: "Academic Guidance",
    description: "Tutors and House Parents work together to support each student's academic journey, providing help with homework, revision, and study skills.",
    icon: BookOpen,
  },
];

const holisticFeatures = [
  "Individual attention for every boarder",
  "Regular one-to-one meetings with House Parents",
  "Open-door policy for students to share concerns",
  "Close communication with families",
  "Support for students from different cultural backgrounds",
  "Help with homesickness and settling in",
  "Celebration of individual achievements",
  "Focus on personal growth alongside academic success",
];

const characterValues = [
  { value: "Tolerance", description: "Respecting differences and embracing diversity" },
  { value: "Kindness", description: "Caring for one another and showing compassion" },
  { value: "Resilience", description: "Developing strength to overcome challenges" },
  { value: "Self-Discipline", description: "Learning responsibility and self-management" },
  { value: "Integrity", description: "Acting with honesty and strong moral principles" },
  { value: "Community", description: "Working together and supporting each other" },
];

const PastoralCarePage = () => {
  return (
    <>
      <Helmet>
        <title>Pastoral Care | Lime House School</title>
        <meta name="description" content="Pastoral Care at Lime House School - Dedicated support around the clock for every boarder's wellbeing and development." />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SideActions />

        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/pastoral%20banner.png"
              alt="Pastoral Care at Lime House School"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <Heart className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h1 className="text-4xl md:text-6xl font-display text-cream mb-4">
                  Pastoral Care
                </h1>
                <p className="text-xl md:text-2xl font-body text-cream max-w-3xl mx-auto">
                  Dedicated support around the clock
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-16 md:py-20 bg-cream">
          <div className="container max-w-5xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                Your Wellbeing, Our Priority
              </h2>
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                At Lime House School, pastoral care is at the heart of everything we do. We believe that 
                students can only achieve their full potential when they feel safe, supported, and valued. 
                Our comprehensive pastoral care programme ensures that every boarder receives the attention 
                and support they need to thrive.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Support Pillars */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                  Dedicated Support Around The Clock
                </h2>
                <p className="text-lg font-body text-muted-foreground">
                  Four pillars of care for every student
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Pastoral%20Care%20Dedicated%20Support.JPEG"
                  alt="Dedicated Support Around The Clock"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {supportPillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-cream rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <pillar.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-display text-primary mb-3">{pillar.title}</h3>
                      <p className="font-body text-muted-foreground leading-relaxed">{pillar.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Holistic & Caring Environment */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Pastoral%20Care%20A%20Holistic.JPEG"
                  alt="Holistic Care"
                  className="w-full h-full object-cover object-top aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Smile className="w-10 h-10 text-secondary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">
                  Holistic & Caring Environment
                </h2>
                <div className="grid grid-cols-1 gap-3">
                  {holisticFeatures.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="font-body text-cream/90">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Building Character */}
        <section className="py-16 md:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                  Building Character Through Community
                </h2>
                <p className="text-lg font-body text-muted-foreground">
                  Our pastoral care extends beyond support — we actively nurture the development of 
                  strong character and positive values in every student.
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Pastoral%20Care%20Building%20Character.JPG"
                  alt="Building Character Through Community"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {characterValues.map((item, index) => (
                <motion.div
                  key={item.value}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md text-center"
                >
                  <Star className="w-8 h-8 text-secondary mx-auto mb-3" />
                  <h3 className="font-display text-lg text-primary mb-2">{item.value}</h3>
                  <p className="font-body text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Safeguarding */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Shield className="w-10 h-10 text-primary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  Safeguarding & Safety
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  The safety and safeguarding of our students is our highest priority. All staff undergo 
                  comprehensive safeguarding training, and we maintain robust policies and procedures to 
                  ensure every child is protected.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <p className="font-body text-muted-foreground">Trained Designated Safeguarding Leads</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <p className="font-body text-muted-foreground">Regular staff training and updates</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <p className="font-body text-muted-foreground">Clear reporting procedures</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <p className="font-body text-muted-foreground">Age-appropriate online safety education</p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-cream rounded-2xl p-8"
              >
                <h3 className="font-display text-xl text-primary mb-4">Contact Our Pastoral Team</h3>
                <p className="font-body text-muted-foreground mb-6">
                  If you have any questions about our pastoral care provision or would like to discuss 
                  your child's needs, please don't hesitate to contact us.
                </p>
                <div className="flex items-center gap-3 mb-4">
                  <Phone className="w-5 h-5 text-secondary" />
                  <span className="font-body text-muted-foreground">+44 (0)1228 710225</span>
                </div>
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 text-primary font-display hover:text-secondary transition-colors"
                >
                  Get in touch
                  <ArrowRight className="w-4 h-4" />
                </Link>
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
                Experience Our Caring Community
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Visit us to meet our pastoral team and see firsthand how we support every student
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/admissions"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-cream font-display rounded-full hover:bg-primary/90 transition-colors"
                >
                  Book a Visit
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/boarding/meals"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  Learn About Meals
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

export default PastoralCarePage;
