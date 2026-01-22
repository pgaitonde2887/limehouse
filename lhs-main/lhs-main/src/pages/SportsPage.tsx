import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Trophy, Users, MapPin, Medal, ArrowRight, CircleDot, Volleyball, Tennis, Waves, Timer, Dribbble, Target, TreePine } from "lucide-react";

// Sport icons mapping using available Lucide icons and custom SVGs
const sportsData = [
  { name: "Football", icon: "⚽" },
  { name: "Rugby", icon: "🏉" },
  { name: "Netball", icon: "🥅" },
  { name: "Cricket", icon: "🏏" },
  { name: "Tennis", icon: "🎾" },
  { name: "Forest School Activities", icon: "🌲" },
  { name: "Athletics", icon: "🏅" },
  { name: "Cross-country", icon: "🏃" },
  { name: "Basketball", icon: "🏀" },
  { name: "Badminton", icon: "🏸" },
  { name: "Table Tennis", icon: "🏓" },
  { name: "Hockey", icon: "🏑" },
];

const facilities = [
  {
    title: "Sports Hall",
    description: "Modern indoor facility for basketball, badminton, gymnastics, and more",
  },
  {
    title: "Playing Fields",
    description: "Extensive outdoor pitches for football, rugby, cricket, and athletics",
  },
  {
    title: "Tennis Courts",
    description: "All-weather courts available year-round for training and matches",
  },
  {
    title: "Forest Activities",
    description: "Forest School provides hands-on outdoor learning where students develop basic survival skills, confidence, teamwork, and wellbeing through exploration, climbing, creativity, and nature-based activities.",
  },
];

const SportsPage = () => {
  return (
    <>
      <Helmet>
        <title>Sports | Life at Lime House | Lime House School</title>
        <meta name="description" content="Active, competitive, and inclusive sporting opportunities at Lime House School." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Sports%20Banner%20New.png"
              alt="Sports at Lime House"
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
                <Trophy className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h1 className="text-4xl md:text-6xl font-display text-cream mb-4">
                  Sports
                </h1>
                <p className="text-xl md:text-2xl font-body text-white max-w-3xl mx-auto">
                  Active, competitive, and inclusive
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
                At Lime House, sport is for everyone. We believe in fostering physical fitness, teamwork, 
                resilience, and a love of activity, whatever your level. From timetabled PE lessons to 
                competitive fixtures, clubs, and leadership opportunities, sport is a key part of life 
                at Lime House.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Sports Offered */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <Medal className="w-10 h-10 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Sports We Offer
              </h2>
              <p className="text-lg font-body text-muted-foreground max-w-3xl mx-auto">
                Students can enjoy a wide range of sports, with opportunities for both recreational 
                participation and competitive excellence.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {sportsData.map((sport, index) => (
                <motion.div
                  key={sport.name}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group"
                >
                  <div className="bg-gradient-to-br from-primary/5 to-primary/10 hover:from-primary hover:to-primary/90 rounded-xl p-6 text-center transition-all duration-300 border border-primary/10 hover:border-primary hover:shadow-lg cursor-default h-full flex flex-col justify-center items-center">
                    <span className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                      {sport.icon}
                    </span>
                    <span className="font-display text-sm md:text-base text-primary group-hover:text-cream transition-colors duration-300">
                      {sport.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <MapPin className="w-10 h-10 text-secondary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-cream mb-4">
                Our Facilities
              </h2>
              <p className="text-lg font-body text-cream/90 max-w-3xl mx-auto">
                Lime House provides excellent facilities that support a wide range of sports and activities.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {facilities.map((facility, index) => (
                <motion.div
                  key={facility.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
                >
                  <h3 className="font-display text-xl text-cream mb-2">
                    {facility.title}
                  </h3>
                  <p className="font-body text-cream/80 text-sm">
                    {facility.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Competitive Sport */}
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Competitive%20Sports.JPEG"
                  alt="Competitive Sport"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Trophy className="w-10 h-10 text-primary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  Competitive Sport
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  We regularly compete against other schools in football, rugby, netball, athletics, 
                  and more. Fixtures provide valuable opportunities to develop sportsmanship, resilience, 
                  and pride in representing Lime House.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Students who show exceptional talent are supported with additional coaching and 
                  opportunities to progress to regional and national competitions.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Community Links */}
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
                  Community Links
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed">
                  We have strong links with local sports clubs and organisations, giving students 
                  opportunities to pursue their interests beyond the school day. From horse riding 
                  to golf, climbing to martial arts, our community connections help students explore 
                  a wide variety of sports and activities.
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/community%20links.png"
                  alt="Community Links"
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
                Get Active at Lime House
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join us and discover your sporting potential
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
                  to="/life-at-lime-house/extracurricular"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  Explore Extracurricular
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

export default SportsPage;
