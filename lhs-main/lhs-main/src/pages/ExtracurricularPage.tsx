import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Sparkles, Clock, BookOpen, Users, ArrowRight, Star } from "lucide-react";

const activities = [
  "Netball Club",
  "Football Training",
  "Chess Club",
  "Yoga & Mindfulness",
  "Drama Club",
  "Art & Craft Workshop",
  "Coding Club",
  "Debate Society",
  "Book Club",
  "Environmental Club",
  "Photography Club",
  "Music Ensemble",
  "Science Club",
  "Creative Writing",
  "Gardening Club",
  "Film Club",
];

const ExtracurricularPage = () => {
  return (
    <>
      <Helmet>
        <title>Extracurricular Activities | Life at Lime House | Lime House School</title>
        <meta name="description" content="Clubs, challenges, and adventures beyond the classroom at Lime House School." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/EC%20Banner.png"
              alt="Extracurricular Activities"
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
                <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-secondary mx-auto mb-3 md:mb-4" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  Extracurricular Activities
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-white max-w-3xl mx-auto">
                  Clubs, challenges, and adventures beyond the classroom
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
                At Lime House, we believe that learning happens everywhere. Our wide range of extracurricular 
                activities helps students discover new interests, develop skills, and build lasting friendships 
                outside of lessons. Whether it's sport, creativity, leadership, or adventure, there's something 
                for everyone.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Activities Grid */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Star className="w-10 h-10 text-primary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  Activities We Offer
                </h2>
                <p className="font-body text-muted-foreground mb-6">
                  Each term brings a packed schedule of clubs and activities. Students can explore new 
                  interests or deepen existing passions across a wide range of options.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {activities.map((activity, index) => (
                    <motion.div
                      key={activity}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.03 }}
                      className="flex items-center gap-2 p-2 bg-cream/50 rounded-lg"
                    >
                      <div className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
                      <span className="font-body text-sm text-primary">{activity}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Gardening.JPEG"
                    alt="Extracurricular Activities"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Evenings & Weekends */}
        <section className="py-12 md:py-16 lg:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/EA%20Evening.jpg"
                  alt="Evenings and Weekends"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Clock className="w-10 h-10 text-secondary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">
                  Evenings & Weekends
                </h2>
                <p className="font-body text-cream/90 leading-relaxed mb-4">
                  For boarders, evenings and weekends are full of opportunities. From movie nights and 
                  pizza evenings to trips to local attractions and outdoor adventures, there's never a 
                  dull moment at Lime House.
                </p>
                <p className="font-body text-cream/90 leading-relaxed">
                  Weekend activities include trips to shopping centres, cinema outings, bowling, visits 
                  to theme parks, beach trips, and much more, ensuring students have a balanced and 
                  enjoyable experience.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Learning Beyond the Classroom */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <BookOpen className="w-10 h-10 text-primary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  Learning Beyond the Classroom
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  Our extracurricular programme is designed to develop the whole child. Activities build 
                  confidence, teamwork, resilience, and leadership skills that complement academic learning.
                </p>
                <div className="space-y-3">
                  {[
                    "Build confidence through performance and presentation",
                    "Develop teamwork and communication skills",
                    "Explore creativity and problem-solving",
                    "Foster leadership and initiative",
                    "Create lasting friendships and memories",
                  ].map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-secondary" />
                      </div>
                      <span className="font-body text-muted-foreground">{benefit}</span>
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Learning%20Beyond%20Classroom.JPG"
                  alt="Learning Beyond the Classroom"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Duke of Edinburgh Highlight */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-cream rounded-2xl p-8 md:p-12"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <Users className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-2xl md:text-3xl font-display text-primary mb-4">
                    Duke of Edinburgh Award
                  </h3>
                  <p className="font-body text-muted-foreground leading-relaxed mb-6">
                    One of our flagship programmes, the Duke of Edinburgh Award challenges students 
                    to volunteer, develop physical skills, learn new abilities, and complete an 
                    expedition. It's a life-changing experience available to all students.
                  </p>
                  <Link
                    to="/life-at-lime-house/duke-of-edinburgh"
                    className="inline-flex items-center gap-2 text-primary font-display hover:text-secondary transition-colors"
                  >
                    Learn more about DofE
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <img
                    src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/doe.jpg"
                    alt="Duke of Edinburgh"
                    className="w-full h-full object-cover aspect-[4/3]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Discover Your Passion
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join us and explore the many opportunities beyond the classroom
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
                  to="/life-at-lime-house/music-arts"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  Explore Music & Arts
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

export default ExtracurricularPage;
