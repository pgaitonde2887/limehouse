import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Award, TrendingUp, Star, ArrowRight, Trophy, Target, GraduationCap, Globe, Compass } from "lucide-react";

const results2025 = [
  { stat: "25%", label: "Grades at Level 7+", comparison: "vs UK 22%" },
  { stat: "72%", label: "Grades at Level 4+", comparison: "vs UK 67%" },
];

const yearlyResults = [
  {
    year: "2024",
    highlights: [
      "90% of GCSE grades were Level 4 or above (equivalent to A–C)",
      "64% of A Level and CTEC grades were Grade B or above",
      "Students secured places at Durham, Bath, Manchester, Bristol, Nottingham Trent, Royal Holloway, and international institutions"
    ],
    color: "bg-blue-500"
  },
  {
    year: "2023",
    highlights: [
      "80% of GCSE grades achieved Level 4 or above",
      "45% of A Level and CTEC grades were Grade B or above"
    ],
    color: "bg-emerald-500"
  },
  {
    year: "2022",
    highlights: [
      "53% of A Level grades were A–B* — exceptional for a small school",
      "34% of GCSE grades were 9–7 (A*–A)",
      "88% of GCSE grades were 9–4 (A*–C)",
      "Students progressed to study Biological Sciences, Astrophysics, Robotics, Criminology, Law, and Accounting"
    ],
    color: "bg-purple-500"
  },
];

const resultImages = [
  { year: "2025", url: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Result%20AY%202025.pdf", thumbnail: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/AY2025.png" },
  { year: "2024", url: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/AY%202024%20Lime%20House%20School%20Result.jpg", thumbnail: null },
  { year: "2023", url: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/AY%202023%20Lime%20House%20School%20Result.jpg", thumbnail: null },
];

const AcademicResultsPage = () => {
  return (
    <>
      <Helmet>
        <title>Academic Results | Lime House School</title>
        <meta name="description" content="Academic Excellence at Lime House School - Celebrating consistent success and bright futures with outstanding GCSE and A-Level results." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/academicexcellence.png"
              alt="Academic Excellence"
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
                <Award className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h1 className="text-4xl md:text-6xl font-display text-cream mb-4">
                  Academic Excellence
                </h1>
                <p className="text-xl md:text-2xl font-body text-cream">
                  Celebrating Consistent Success and Bright Futures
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
                At Lime House School, academic achievement is central to everything we do. Our dedicated teachers, 
                small class sizes, and personalised support ensure that every pupil has the opportunity to reach 
                their full potential.
              </p>
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                As a non-selective independent school, we take pride in helping every pupil — regardless of 
                starting point — to reach and often exceed their full potential. Our results reflect the dedication, 
                effort, and strong community spirit that define Lime House.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 2025 Results Highlight */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-5xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full mb-4">
                <Trophy className="w-5 h-5 text-white" />
                <span className="font-display text-white">2025 Results</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-display text-cream mb-4">
                GCSE Success at Lime House School!
              </h2>
              <p className="text-lg font-body text-cream/80">
                Our students' results have exceeded the UK average once again
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              {results2025.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="bg-white/10 rounded-2xl p-8 text-center"
                >
                  <div className="text-5xl md:text-6xl font-display text-secondary mb-2">{item.stat}</div>
                  <div className="font-body text-cream mb-2">{item.label}</div>
                  <div className="text-sm font-body text-cream/60">{item.comparison}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Historical Results */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Success over the years
              </h2>
              <p className="text-lg font-body text-muted-foreground">
                Inspiring Excellence, Achieving Ambition
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-2xl overflow-hidden shadow-xl max-w-3xl mx-auto"
            >
              <img
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Graph.png"
                alt="Academic Results Graph"
                className="w-full h-auto"
              />
            </motion.div>
          </div>
        </section>

        {/* GCSE & Sixth Form Outcomes */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display text-cream mb-4">
                GCSE & Sixth Form Outcomes
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {[
                {
                  icon: TrendingUp,
                  title: "Strong GCSE Success",
                  description: "Reliable academic progress across all year groups. 80–90% of students consistently achieve good GCSE passes (Level 4+)"
                },
                {
                  icon: Award,
                  title: "Improving Sixth Form Results",
                  description: "Nearly 67% of grades at B or above in 2024, demonstrating continuous improvement"
                },
                {
                  icon: Star,
                  title: "High Achievers Stretched",
                  description: "A significant number of pupils achieve top GCSE and A Level grades, supporting both confidence and ambition"
                },
                {
                  icon: GraduationCap,
                  title: "Excellent University Progression",
                  description: "Students progress to Oxford, Cambridge, St. Andrews, UCL, Imperial, LSE, Warwick, Bath, Manchester, Bristol, and international destinations"
                },
                {
                  icon: Compass,
                  title: "Wide Choice of Pathways",
                  description: "Degrees in Science, Engineering, Law, Technology, Finances, PR and Social Sciences, supported by strong academic guidance"
                }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-cream rounded-xl p-6 shadow-card hover:shadow-elegant transition-shadow duration-300 text-center"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="font-display text-lg text-primary mb-3">{item.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Ethos */}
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Results%20Success.JPG"
                  alt="Our Ethos"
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
                  <Target className="w-8 h-8 text-secondary" />
                  <h2 className="text-3xl md:text-4xl font-display text-primary">Our Ethos</h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Lime House believes that every student can succeed when supported by high expectations, 
                  expert teaching, and personalised care. Our small class sizes and strong academic guidance 
                  create a learning environment where confidence grows, ambition thrives, and achievement follows.
                </p>
                <p className="font-body text-primary font-medium italic">
                  Join our distinguished Sixth Form at Lime House School and create a future defined by pride, 
                  success, and opportunity.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Beyond the Grades */}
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
                  <TrendingUp className="w-8 h-8 text-secondary" />
                  <h2 className="text-3xl md:text-4xl font-display text-cream">Beyond the Grades</h2>
                </div>
                <p className="font-body text-cream/90 leading-relaxed mb-6">
                  These results reflect not just academic skill but the determination, creativity, and resilience 
                  of our pupils. With strong UCAS and career guidance, Lime House students continue their journeys 
                  to prestigious Russell Group and international universities, forging futures defined by success and purpose.
                </p>
                <p className="font-body text-secondary font-medium italic">
                  Come and join our illustrious Sixth Form at Lime House School and forge a legacy of achievement and pride!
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Beyond%20the%20Grades.png"
                  alt="Beyond the Grades"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Results Documents */}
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
                Examination Results
              </h2>
              <p className="text-lg font-body text-muted-foreground">
                View our detailed results by academic year
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {resultImages.map((item, index) => (
                <motion.a
                  key={item.year}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group block bg-cream rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.thumbnail || item.url}
                      alt={`${item.year} Results`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-display text-lg text-primary group-hover:text-secondary transition-colors">
                      AY {item.year} Results
                    </h3>
                    <p className="font-body text-sm text-muted-foreground">Click to view</p>
                  </div>
                </motion.a>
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
                Achieve Your Potential
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join a school where academic excellence is celebrated and every student is supported to succeed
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
                  University Destinations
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

export default AcademicResultsPage;
