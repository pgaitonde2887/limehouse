import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { GraduationCap, Globe, MapPin, Users, TrendingUp, Award, ArrowRight, CheckCircle, Building } from "lucide-react";

const approach = [
  { title: "Personalised UCAS Guidance", description: "Every Sixth Form student works closely with a UCAS Tutor, receiving step-by-step support with university selection, personal statements, references, and interview preparation.", icon: Users },
  { title: "Subject & Career Pathway Advice", description: "We guide students in choosing the most appropriate A Level or CTEC subjects to align with their chosen degree courses and professional ambitions.", icon: TrendingUp },
  { title: "Russell Group & Global University Access", description: "Entrance to Russell Group institutions remains consistently strong, with Lime House pupils frequently securing places at their first-choice universities.", icon: Award },
  { title: "University Immersion & Profile Building", description: "Students benefit from university immersion visits, guest lectures, and career seminars, gaining valuable insights into higher education expectations.", icon: Building },
];

const destinations2025 = {
  business: ["University of Warwick - UK", "Aberystwyth University - UK", "Concordia University, Montreal - Canada", "Westcliff University, California - USA", "Kingston University - UK", "University of Liverpool - UK"],
  stem: ["University of Bristol - UK", "Loughborough University - UK"],
  arts: ["Instituto Marangoni Paris - France", "Royal Holloway, University of London - UK", "Nottingham Trent University - UK"],
};

const ukUniversities = ["Aberdeen", "Bath", "Bournemouth", "Bristol", "Brunel", "Coventry", "Durham", "Hertfordshire", "Heriot-Watt", "Lancaster", "Leicester", "Liverpool", "Manchester", "Northumbria", "Nottingham Trent", "Royal Holloway", "Teesside", "Westminster", "Aberystwyth"];

const stats = [
  { number: "70+", label: "universities worldwide (2010-2022)" },
  { number: "100%", label: "university acceptance rate" },
];

const UniversityDestinationsPage = () => {
  return (
    <>
      <Helmet>
        <title>Pathways to Prestigious Universities | Lime House School</title>
        <meta name="description" content="Pathways to Prestigious Universities at Lime House School - Preparing ambitious minds for global success at top UK and international universities." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Banners%20Pathways%20to%20Prestigious%20University.png"
              alt="University Destinations"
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
                <GraduationCap className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h1 className="text-4xl md:text-6xl font-display text-cream mb-4">
                  Pathways to Prestigious Universities
                </h1>
                <p className="text-xl md:text-2xl font-body text-cream">
                  Preparing Ambitious Minds for Global Success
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
                At Lime House School, our goal is simple — to help every student progress confidently to the 
                university or career pathway that best matches their aspirations, interests, and abilities. 
                Through dedicated mentoring, expert academic guidance, and strong links with leading institutions, 
                we ensure that pupils are fully prepared for entry to top universities in the UK and around the world.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Statistics */}
        <section className="py-12 bg-primary">
          <div className="container max-w-5xl mx-auto px-6">
            <div className="flex justify-center gap-16 md:gap-24">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-display text-secondary mb-2">{stat.number}</div>
                  <div className="font-body text-cream/80">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Approach */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-8">
                  Our Approach to University Preparation
                </h2>
                <div className="space-y-6">
                  {approach.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-display text-primary mb-1">{item.title}</h3>
                        <p className="font-body text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/University%20Preparation.jpg"
                  alt="Our Approach"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Top Universities Image */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-2xl overflow-hidden shadow-xl bg-white"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Logos%20University.png"
                  alt="Top Universities"
                  className="w-full h-auto object-contain"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">
                  Where Our Alumni Study
                </h2>
                <p className="font-body text-cream/90 leading-relaxed">
                  At Lime House School, we take immense pride in the outstanding achievements of our students. 
                  Each year, our students secure places at some of the world's most prestigious universities. 
                  It's a reflection of their hard work, determination, and the personalised guidance and support they received.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Subject Distribution */}
        <section className="pt-16 md:pt-20 pb-0 bg-cream">
          <div className="w-full px-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 px-6"
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Subject Distribution
              </h2>
              <p className="text-lg font-body text-muted-foreground">
                Our alumni pursue diverse academic disciplines at leading universities worldwide
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full"
            >
              <img
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/subjectdistribution.png"
                alt="Subject Distribution"
                className="w-full"
              />
            </motion.div>
          </div>
        </section>

        {/* Global Pathways */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-8 h-8 text-secondary" />
                  <h2 className="text-3xl md:text-4xl font-display text-cream">Global Pathways, Lifelong Impact</h2>
                </div>
                <p className="font-body text-cream/90 leading-relaxed mb-6">
                  Lime House students graduate as confident, independent learners ready to embrace the challenges 
                  of higher education and beyond. With an ethos rooted in ambition, integrity, and international 
                  understanding, we prepare our pupils not only for university but for life as global citizens and future leaders.
                </p>
                <div className="bg-white/10 rounded-xl p-6">
                  <h3 className="font-display text-cream mb-2">For more information, contact:</h3>
                  <p className="font-body text-cream/80">✉️ admissions@limehouseschool.co.uk</p>
                  <p className="font-body text-cream/80">☎️ 01228 710225</p>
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/global%20pathways%20life%20long%20impact.jpg"
                  alt="Global Pathways"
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
                Your Future Awaits
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join Lime House and take the first step towards your dream university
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
                  to="/academics/sixth-form"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  Explore Sixth Form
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

export default UniversityDestinationsPage;
