import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { GraduationCap, BookOpen, Award, Globe, Users, Sparkles, ArrowRight, CheckCircle } from "lucide-react";

const subjects = [
  "Accounting", "Biology", "Business Studies", "Chemistry", "Economics",
  "Fine Art", "Food Science and Nutrition", "Further Mathematics", "History",
  "ICT", "Mathematics", "Media Studies", "Physics", "Psychology", "Sport", "IELTS"
];

const highlights = [
  { title: "Extended Project Qualification (EPQ)", description: "Independent research developing higher-level thinking, analytical, and presentation skills valued by universities" },
  { title: "Duke of Edinburgh's Award", description: "Building resilience, teamwork, and leadership through outdoor adventure and community service" },
  { title: "LAMDA Public Speaking", description: "Enhancing confidence and communication skills through formal certification (from September 2025)" },
  { title: "Physical Education & Games", description: "Weekly double period offering varied sport options each term to promote wellbeing and teamwork" },
];

const whyJoin = [
  { title: "Academic Excellence", description: "Small class sizes, expert subject specialists, and tailored pathways", icon: Award },
  { title: "University Focused", description: "Proven success in placements at leading UK and global universities", icon: GraduationCap },
  { title: "Personal Growth", description: "Opportunities for leadership, creativity, and self-discovery", icon: Sparkles },
  { title: "Supportive Community", description: "A close-knit environment where every student is known and valued", icon: Users },
  { title: "Global Outlook", description: "International students thrive through EAL and IELTS support programmes", icon: Globe },
];

const SixthFormPage = () => {
  return (
    <>
      <Helmet>
        <title>Sixth Form | Lime House School</title>
        <meta name="description" content="Sixth Form at Lime House (Ages 16-18) - Ambition, independence, and university success through A-Level programmes and personal development." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/sixthformheader.png"
              alt="Sixth Form at Lime House"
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
                <p className="text-lg md:text-xl font-body text-secondary mb-2">Ages 16–18+</p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  Sixth Form
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-cream">
                  Ambition. Independence. University Success.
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
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed mb-6">
                The Sixth Form at Lime House School offers students the opportunity to specialise, excel, 
                and prepare confidently for university and life beyond. Combining a rigorous academic curriculum 
                with strong personal guidance, our Sixth Form provides the ideal environment for young adults 
                to thrive both intellectually and emotionally.
              </p>
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                Students are encouraged to develop independence, leadership, and ambition — supported by expert 
                teachers who inspire a lifelong love of learning and help each student reach their highest potential.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Academic Pathways */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                  <BookOpen className="w-8 h-8 text-secondary" />
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-primary">Academic Pathways</h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  Lime House offers a broad and flexible choice of A Level and equivalent subjects, ensuring 
                  every student can tailor their academic journey to their strengths and career aspirations.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Students typically select three subjects, with some opting for four based on ability and future plans. 
                  Subjects are studied over two years, and the school aims to run any course that is viable based on student interest.
                </p>
                <h3 className="font-display text-lg text-primary mb-3">Subjects Offered</h3>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((subject, index) => (
                    <motion.span
                      key={subject}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.03 }}
                      className="px-3 py-1 bg-primary/10 rounded-full font-body text-sm text-primary"
                    >
                      {subject}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="rounded-xl md:rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Academic%20Pathways%206th%20Form.png"
                  alt="Academic Pathways"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Beyond the Classroom */}
        <section className="py-12 md:py-16 lg:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 md:mb-12"
            >
              <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-secondary mx-auto mb-3 md:mb-4" />
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-cream mb-3 md:mb-4">
                Beyond the Classroom
              </h2>
              <p className="text-lg font-body text-cream/80 max-w-3xl mx-auto">
                Developing Leadership, Character, and Confidence
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/10 rounded-xl p-6"
                >
                  <h3 className="font-display text-lg text-cream mb-2">{item.title}</h3>
                  <p className="font-body text-cream/80 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 bg-white/10 rounded-xl p-8"
            >
              <h3 className="font-display text-xl text-cream mb-4">
                Independent Learning & University Preparation
              </h3>
              <p className="font-body text-cream/90 leading-relaxed mb-4">
                The Sixth Form Study Area offers a dedicated space for focused, self-directed learning. 
                Students benefit from academic mentoring, university preparation sessions, and masterclass 
                presentations that encourage intellectual curiosity and deeper subject understanding.
              </p>
              <p className="font-body text-cream/90 leading-relaxed">
                Pupils are guided through UCAS applications, personal statement writing, and career planning 
                to ensure smooth progression into top UK and international universities.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Why Join Section */}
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Sixth%20Form%20why%20join%20lhs%201.jpg"
                  alt="Why Join Lime House Sixth Form"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  Why Join Lime House Sixth Form?
                </h2>
                <div className="space-y-4">
                  {whyJoin.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-display text-primary">{item.title}</h3>
                        <p className="font-body text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Second Image */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-2xl font-display text-primary mb-4">
                  Your Future Starts Here
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  Sixth Form life at Lime House extends well beyond academic study. Students are encouraged 
                  to take part in leadership opportunities, community service, and enrichment programmes 
                  that nurture responsibility and teamwork.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Students also take part in the PSHE programme, which provides guidance on mental health, 
                  wellbeing, relationships, and preparing for adult life.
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Your%20Future%20Starts%20Here%206th%20Form.png"
                  alt="Sixth Form Life"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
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
                Take the Next Step
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join our Sixth Form and prepare for success at top universities worldwide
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
                  to="/academics/university-destinations"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  View University Destinations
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

export default SixthFormPage;
