import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Heart, Shield, Users, MessageCircle, ArrowRight, Brain, Smile, Phone } from "lucide-react";

const wellbeingPillars = [
  {
    title: "Mental Health Support",
    description: "Access to trained counsellors, regular check-ins, and a culture that encourages open conversation about mental health.",
    icon: Brain,
  },
  {
    title: "Emotional Wellbeing",
    description: "A supportive community where every student feels valued, heard, and encouraged to express their feelings.",
    icon: Heart,
  },
  {
    title: "Physical Health",
    description: "Active lifestyle promotion through sports, outdoor activities, and education about healthy habits.",
    icon: Smile,
  },
  {
    title: "Pastoral Care",
    description: "Dedicated house parents and tutors who know each student personally and provide individualised support.",
    icon: Shield,
  },
];

const faqs = [
  {
    question: "How does Lime House support students who are struggling?",
    answer: "We have a dedicated pastoral team, trained counsellors, and a culture of open communication. Students can talk to any member of staff, and we provide regular check-ins to ensure no one falls through the cracks.",
  },
  {
    question: "Are there quiet spaces for students who need time alone?",
    answer: "Yes, we have designated quiet areas and common rooms where students can relax, reflect, and recharge away from the busier parts of school life.",
  },
  {
    question: "How do you promote positive mental health?",
    answer: "Through PSHE lessons, assemblies, wellbeing activities, and a whole-school approach that normalises talking about mental health and seeking support when needed.",
  },
  {
    question: "What happens if a student is homesick?",
    answer: "Our experienced boarding team is skilled at helping students settle in. We maintain close communication with parents and provide extra support during the transition period.",
  },
];

const StudentWellbeingPage = () => {
  return (
    <>
      <Helmet>
        <title>Student Wellbeing | Life at Lime House | Lime House School</title>
        <meta name="description" content="Mental, emotional, and physical health support for every pupil at Lime House School." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/student%20wellbeing%20banner.png"
              alt="Student Wellbeing"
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
                  Student Wellbeing
                </h1>
                <p className="text-xl md:text-2xl font-body text-white max-w-3xl mx-auto">
                  Mental, emotional, and physical health support for every pupil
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
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                At Lime House, student wellbeing is at the heart of everything we do. We believe that 
                happy, healthy students are better learners, better friends, and better prepared for 
                life. Our whole-school approach ensures that every student feels safe, supported, and 
                valued as part of our community.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Wellbeing Pillars */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <Shield className="w-10 h-10 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Our Approach to Wellbeing
              </h2>
              <p className="text-lg font-body text-muted-foreground max-w-3xl mx-auto">
                We take a holistic approach to student wellbeing, supporting every aspect of a young person's health.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {wellbeingPillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-5 p-6 bg-cream rounded-xl"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <pillar.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-primary mb-2">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Support Network */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Users className="w-10 h-10 text-secondary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">
                  Our Support Network
                </h2>
                <p className="font-body text-cream/90 leading-relaxed mb-4">
                  Every student has a network of adults they can turn to. Form tutors, house parents, 
                  subject teachers, and our dedicated pastoral team all work together to ensure no 
                  student faces challenges alone.
                </p>
                <p className="font-body text-cream/90 leading-relaxed mb-4">
                  We also have trained mental health first aiders and access to professional counselling 
                  services when needed. Regular training ensures all staff are equipped to support 
                  students effectively.
                </p>
                <div className="flex items-center gap-3 mt-6">
                  <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-cream/80 text-sm">24/7 Support Line</p>
                    <p className="text-cream font-display">+44 (0) 1onal7684 72410</p>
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Student%20Wellbeing%20Our%20Initiatives.jpg"
                  alt="Support Network"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Wellbeing Initiatives */}
        <section className="py-16 md:py-20 bg-cream">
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Mental%20WellBeing.JPEG"
                  alt="Wellbeing Initiatives"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Smile className="w-10 h-10 text-primary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  Wellbeing Initiatives
                </h2>
                <div className="space-y-4">
                  {[
                    "Regular wellbeing assemblies and workshops",
                    "Mindfulness and yoga sessions",
                    "Peer support and buddy programmes",
                    "Anti-bullying ambassadors",
                    "Mental Health Awareness Week activities",
                    "Outdoor and nature-based activities",
                  ].map((initiative, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-2 h-2 rounded-full bg-secondary" />
                      <span className="font-body text-muted-foreground">{initiative}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <MessageCircle className="w-10 h-10 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-cream rounded-xl p-6"
                >
                  <h3 className="font-display text-lg text-primary mb-3">
                    {faq.question}
                  </h3>
                  <p className="font-body text-muted-foreground text-sm">
                    {faq.answer}
                  </p>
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
                Your Wellbeing Matters
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join a school where every student is supported to thrive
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
                  to="/boarding/pastoral-care"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  Explore Pastoral Care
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

export default StudentWellbeingPage;
