import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Clock, Sun, Coffee, Moon, Calendar, MapPin, Users, Heart, ArrowRight, Sunrise, Sunset, Star } from "lucide-react";

const dailySchedule = [
  {
    title: "Morning",
    icon: Sunrise,
    time: "6:30 AM - 8:30 AM",
    activities: ["Wake up and get ready", "Healthy breakfast in the dining hall", "Prepare for lessons"],
    color: "bg-secondary",
  },
  {
    title: "Afternoon",
    icon: Sun,
    time: "12:30 PM - 4:00 PM",
    activities: ["Lunch with friends", "Afternoon lessons", "Clubs and activities", "Sports and outdoor time"],
    color: "bg-primary",
  },
  {
    title: "Evening",
    icon: Sunset,
    time: "4:00 PM - 9:00 PM",
    activities: ["Homework and study sessions", "Dinner in the dining hall", "Free time and socialising", "Evening activities"],
    color: "bg-secondary",
  },
  {
    title: "Night",
    icon: Moon,
    time: "9:00 PM onwards",
    activities: ["Wind down and relax", "Quiet time in houses", "Prepare for bed", "Lights out (age appropriate)"],
    color: "bg-primary",
  },
];

const activities = [
  "Alton Towers",
  "Edinburgh",
  "Glasgow",
  "Bowling",
  "Ice Skating",
  "Football",
  "Rugby",
  "Cricket",
  "Swimming",
  "Hiking in the Lake District",
  "Movie nights",
  "Arts and crafts",
  "Music practice",
  "Drama club",
  "Board games",
];

const weekendActivities = [
  { title: "Day Trips", description: "Regular excursions to nearby cities, attractions, and natural landmarks", icon: MapPin },
  { title: "Sports Events", description: "Inter-house competitions, matches against other schools, and recreational games", icon: Star },
  { title: "Cultural Activities", description: "Theatre visits, museum trips, and cultural celebrations", icon: Calendar },
  { title: "Social Events", description: "BBQs, movie nights, themed parties, and seasonal celebrations", icon: Users },
];

const BoardingLifePage = () => {
  return (
    <>
      <Helmet>
        <title>Boarding Life | Lime House School</title>
        <meta name="description" content="Experience a day in the life of a boarder at Lime House School - structured routines, exciting activities, and a supportive community." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Bording%20Life%20Banner%20Image.jpg"
              alt="Boarding Life at Lime House School"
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
                <Calendar className="w-10 h-10 sm:w-12 sm:h-12 text-secondary mx-auto mb-3 md:mb-4" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  Boarding Life
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-cream max-w-3xl mx-auto">
                  A day in the life of a Lime House boarder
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
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                A Day in the Life
              </h2>
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                Life as a boarder at Lime House School is structured yet full of variety. From morning 
                routines to evening activities, every day brings opportunities for learning, growth, 
                friendship, and fun. Our balanced approach ensures students develop independence while 
                feeling supported every step of the way.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Daily Schedule */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Daily Routine
              </h2>
              <p className="text-lg font-body text-muted-foreground">
                A structured day balancing academics, activities, and rest
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {dailySchedule.map((period, index) => (
                <motion.div
                  key={period.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-cream rounded-xl md:rounded-2xl overflow-hidden shadow-lg h-full"
                >
                  <div className={`${period.color} p-6 text-center`}>
                    <period.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white mx-auto mb-2" />
                    <h3 className="text-xl font-display text-white">{period.title}</h3>
                    <p className="text-sm text-white/80 font-body">{period.time}</p>
                  </div>
                  <div className="p-5">
                    <ul className="space-y-2">
                      {period.activities.map((activity, aIndex) => (
                        <li key={aIndex} className="flex items-start gap-2 text-sm">
                          <Clock className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                          <span className="font-body text-muted-foreground">{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Activities & Excursions */}
        <section className="py-12 md:py-16 lg:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-cream mb-4 md:mb-6">
                  Activities & Excursions
                </h2>
                <p className="font-body text-cream/80 leading-relaxed mb-6">
                  Boarders enjoy a wide range of activities and trips throughout the year. From adventure 
                  sports to cultural outings, there's always something exciting to look forward to.
                </p>
                <div className="flex flex-wrap gap-2">
                  {activities.map((activity, index) => (
                    <motion.span
                      key={activity}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.03 }}
                      className="px-4 py-2 bg-white/10 backdrop-blur-sm text-cream font-body text-sm rounded-full"
                    >
                      {activity}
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Boarding%20Life%20Activity%20%26%20Excursions.jpeg"
                  alt="Activities and Excursions"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Weekend Activities */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 md:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-primary mb-3 md:mb-4">
                Weekends & Beyond
              </h2>
              <p className="text-lg font-body text-muted-foreground">
                Full boarders enjoy action-packed weekends
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {weekendActivities.map((activity, index) => (
                <motion.div
                  key={activity.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md text-center h-full"
                >
                  <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <activity.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="font-display text-lg text-primary mb-2">{activity.title}</h3>
                  <p className="font-body text-sm text-muted-foreground">{activity.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Home Team */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Boarding%20Life%20Home%20Team.jpeg"
                  alt="Home Team"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-primary mb-4 md:mb-6">
                  Our Home Team
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Our dedicated boarding staff create a warm, supportive environment where every student 
                  feels at home. From House Parents to Gap Year Assistants, each member of our team is 
                  committed to ensuring boarders thrive.
                </p>
                <div className="bg-cream rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <Heart className="w-8 h-8 text-secondary flex-shrink-0" />
                    <div>
                      <h3 className="font-display text-lg text-primary mb-2">Family Atmosphere</h3>
                      <p className="font-body text-sm text-muted-foreground">
                        Staff and students form close bonds, celebrating successes together and providing 
                        support during challenges. Our boarding community truly feels like an extended family.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Evening Programme */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-primary mb-4 md:mb-6">
                  Evening Programme
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  After dinner, boarders have access to a varied evening programme. This includes supervised 
                  prep time for homework and revision, as well as recreational activities.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Coffee className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-display text-primary">Study Support</h4>
                      <p className="font-body text-sm text-muted-foreground">Supervised prep sessions with staff available to help</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-display text-primary">Social Time</h4>
                      <p className="font-body text-sm text-muted-foreground">Games, TV, and time to relax with friends</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-display text-primary">Extra Activities</h4>
                      <p className="font-body text-sm text-muted-foreground">Sports, arts, music practice, and more</p>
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Boarding%20Life%20Evening%20Program.JPEG"
                  alt="Evening Programme"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Experience Life as a Boarder
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Visit us to see boarding life in action and meet our wonderful community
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
                  Learn About Pastoral Care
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

export default BoardingLifePage;
