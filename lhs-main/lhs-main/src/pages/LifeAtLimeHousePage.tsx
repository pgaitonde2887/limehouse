import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Heart, Users, Music, Trophy, Mountain, BookOpen, ArrowRight, Sparkles } from "lucide-react";

const lifeAreas = [
  {
    title: "Student Wellbeing",
    description: "Mental, emotional, and physical health support for every pupil",
    link: "/life-at-lime-house/student-wellbeing",
    icon: Heart,
  },
  {
    title: "Sports",
    description: "Active, competitive, and inclusive sporting opportunities",
    link: "/life-at-lime-house/sport",
    icon: Trophy,
  },
  {
    title: "Extracurricular Activities",
    description: "Clubs, challenges, and adventures beyond the classroom",
    link: "/life-at-lime-house/extracurricular",
    icon: Sparkles,
  },
  {
    title: "Music & Creative Arts",
    description: "Express creativity through music, art, and drama",
    link: "/life-at-lime-house/music-arts",
    icon: Music,
  },
  {
    title: "Duke of Edinburgh",
    description: "Challenge, growth, and achievement for life",
    link: "/life-at-lime-house/duke-of-edinburgh",
    icon: Mountain,
  },
  {
    title: "School Stories",
    description: "Celebrating achievements and inspiring journeys",
    link: "/life-at-lime-house/stories",
    icon: BookOpen,
  },
];

const LifeAtLimeHousePage = () => {
  return (
    <>
      <Helmet>
        <title>Life at Lime House | Lime House School</title>
        <meta name="description" content="Life at Lime House School - Vibrant, balanced, and full of opportunity." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Life%20at%20LHS%20Title.jpg"
              alt="Life at Lime House"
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
                  Life at Lime House
                </h1>
                <p className="text-xl md:text-2xl font-body text-white max-w-3xl mx-auto">
                  Vibrant, balanced, and full of opportunity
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
                At Lime House School, life is vibrant, balanced, and full of opportunity. From engaging lessons 
                to creative clubs and outdoor adventures, every day encourages curiosity, confidence, and connection. 
                Our close-knit community ensures that every student feels valued, supported, and inspired both 
                in and beyond the classroom.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Co-curricular Activities */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Users className="w-10 h-10 text-primary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  Co-curricular Activities
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Learning at Lime House goes far beyond the classroom. Students can explore a wide range of 
                  co-curricular activities from sports and music to debate, art, service, and adventure. These 
                  experiences build teamwork, creativity, and leadership while helping students discover new 
                  passions and develop real-world skills.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Cocurricular.JPG"
                    alt="Co-curricular Activities"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Residential Life */}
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/residential%20life.png"
                  alt="Residential Life"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Heart className="w-10 h-10 text-secondary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">
                  Residential Life
                </h2>
                <p className="font-body text-cream/90 leading-relaxed">
                  Boarding at Lime House is a true home-from-home experience. Our welcoming community, 
                  comfortable accommodation, and caring staff create a safe, family-style environment 
                  where students can grow in independence and friendship. Evenings and weekends are filled 
                  with activities, trips, and shared memories that make life at Lime House truly special.
                </p>
                <Link
                  to="/boarding"
                  className="inline-flex items-center gap-2 text-secondary font-display mt-6 hover:underline"
                >
                  Explore Boarding
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Discover More */}
        <section className="py-16 md:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Discover More
              </h2>
              <p className="text-lg font-body text-muted-foreground max-w-3xl mx-auto">
                There's always more to experience at Lime House School. Explore how we nurture the whole child 
                through every opportunity — reflecting our belief in helping students learn, grow, and thrive — for life.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lifeAreas.map((area, index) => (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    to={area.link}
                    className="group flex flex-col h-full p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                      <area.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-display text-xl text-primary mb-2 group-hover:text-secondary transition-colors">
                      {area.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground flex-1">
                      {area.description}
                    </p>
                    <div className="flex items-center gap-2 text-primary group-hover:text-secondary mt-4 transition-colors">
                      <span className="font-display text-sm">Learn more</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Full Image Section */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
              <img
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Life%20at%20LHS%20Discover%20more.jpg"
                alt="Discover More at Lime House"
                className="w-full h-full object-cover aspect-[21/9]"
              />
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
                Experience Life at Lime House
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Visit us to see our vibrant community in action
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
                  to="/boarding"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  Explore Boarding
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

export default LifeAtLimeHousePage;
