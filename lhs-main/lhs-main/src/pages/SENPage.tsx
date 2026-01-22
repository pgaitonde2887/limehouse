import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Users, Heart, BookOpen, Award, FileText, Clock, ArrowRight, CheckCircle } from "lucide-react";

const supportServices = [
  "Identify and assess individual learning needs",
  "Develop and review Individual Educational Plans (IEPs)",
  "Provide one-to-one or small-group support where needed",
  "Work closely with teaching staff and parents to monitor progress"
];

const pathwaysSubjects = [
  "Mathematics", "English", "ASDAN", "Entry Level Science", "Citizenship", "Games", "ICT"
];

const examAccess = [
  "Additional time (up to 25%)",
  "Reader or scribe support",
  "Use of an amanuensis",
  "Special consideration in marking",
  "Additional coursework assistance"
];

const SENPage = () => {
  return (
    <>
      <Helmet>
        <title>SEN Support | Lime House School</title>
        <meta name="description" content="Small Classes and Individual Support at Lime House School - Every child deserves to reach their full potential with our specialist learning support." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/smallclasses.png"
              alt="SEN Support at Lime House"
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
                <Users className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h1 className="text-4xl md:text-6xl font-display text-cream mb-4">
                  Small Classes & Individual Support
                </h1>
                <p className="text-xl md:text-2xl font-body text-cream">
                  Every Child Deserves to Reach Their Full Potential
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
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed mb-6">
                At Lime House School, we believe that every child deserves to reach their full potential — 
                academically, socially, and personally. As a non-selective school, we welcome pupils of all 
                abilities and are proud of the progress every student makes, whatever their starting point.
              </p>
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                Our warm, inclusive community ensures that every child can thrive — whether they are aspiring 
                to Oxbridge or require specialist learning support.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Learning Support Section */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Heart className="w-8 h-8 text-secondary" />
                  <h2 className="text-3xl md:text-4xl font-display text-primary">Learning Support</h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Our Learning Support Department, led by Mrs Catherine Copley (SENCo), provides personalised 
                  assistance to ensure every pupil can access the full curriculum. Lime House is proud to be 
                  an accredited CReSTeD school, recognised for its expertise in supporting children with 
                  dyslexia and other learning differences.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  Our specialist staff are trained to:
                </p>
                <ul className="space-y-3">
                  {supportServices.map((service, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="font-body text-muted-foreground">{service}</span>
                    </motion.li>
                  ))}
                </ul>
                <p className="font-body text-muted-foreground leading-relaxed mt-6 text-sm italic">
                  Support strategies are flexible and may include in-class assistance, dedicated withdrawal sessions, 
                  or targeted intervention work. IEPs are reviewed regularly in consultation with parents to ensure 
                  consistent progress.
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/SEN%20cath.png"
                  alt="Mrs Catherine Copley - SENCo"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* SENCo Quote Card */}
        <section className="py-12 bg-primary">
          <div className="container max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/10 rounded-2xl p-8 text-center"
            >
              <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-10 h-10 text-secondary" />
              </div>
              <blockquote className="text-xl md:text-2xl font-display text-cream italic mb-4">
                "We believe every child can succeed when they are supported, understood, and inspired."
              </blockquote>
              <cite className="font-body text-cream/80">— Mrs Catherine Copley, SENCo</cite>
            </motion.div>
          </div>
        </section>

        {/* Pathways Programme */}
        <section className="py-16 md:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-2xl overflow-hidden shadow-xl order-2 md:order-1"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/SEN%20pathways.jpg"
                  alt="Pathways Programme"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="order-1 md:order-2"
              >
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="w-8 h-8 text-secondary" />
                  <h2 className="text-3xl md:text-4xl font-display text-primary">The Pathways Programme</h2>
                </div>
                <p className="font-body text-secondary text-sm mb-4">Key Stage 4</p>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  For pupils requiring significant support at Key Stage 4, Lime House offers a tailored Pathways 
                  Programme, designed to help every student achieve success in core subjects.
                </p>
                <h3 className="font-display text-lg text-primary mb-3">Subjects include:</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {pathwaysSubjects.map((subject) => (
                    <span key={subject} className="px-3 py-1 bg-primary/10 rounded-full font-body text-sm text-primary">
                      {subject}
                    </span>
                  ))}
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  Taught in very small groups, the programme allows for:
                </p>
                <ul className="space-y-2">
                  {[
                    "Personalised learning and close monitoring of progress",
                    "Individual targets set by subject teachers",
                    "Opportunities to incorporate a student's strengths into their studies"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="font-body text-muted-foreground text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Exam Access Arrangements */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="w-8 h-8 text-secondary" />
                  <h2 className="text-3xl md:text-4xl font-display text-primary">Examinations & Access Arrangements</h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  We ensure that students with specific learning needs receive appropriate exam access arrangements 
                  so that they are not at a disadvantage. These may include:
                </p>
                <ul className="space-y-3 mb-6">
                  {examAccess.map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="font-body text-muted-foreground">{item}</span>
                    </motion.li>
                  ))}
                </ul>
                <p className="font-body text-muted-foreground leading-relaxed">
                  The success of our students — including those with dyslexia who progress to higher education — 
                  reflects the strength and care within our Learning Support Unit.
                </p>
                <div className="mt-6 p-4 bg-secondary/10 rounded-xl">
                  <p className="font-body text-primary text-sm">
                    👉 Please find the <a href="#" className="text-secondary underline">CReSTeD Report</a>
                  </p>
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/SEN%20Examination%20Access.JPEG"
                  alt="Examination Access"
                  className="w-full h-auto object-contain"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* CReSTeD Badge Section */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Award className="w-16 h-16 text-secondary mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-display text-cream mb-4">
                CReSTeD Accredited School
              </h2>
              <p className="text-lg font-body text-cream/90 leading-relaxed max-w-2xl mx-auto">
                Lime House is proud to be an accredited CReSTeD school, recognised for our expertise in 
                supporting children with dyslexia and other specific learning differences. This accreditation 
                reflects our commitment to providing outstanding support for every learner.
              </p>
            </motion.div>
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
                Every Child Can Succeed
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Discover how our personalised support can help your child thrive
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

export default SENPage;
