import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Newspaper, Calendar, Trophy, GraduationCap, Award, ArrowRight, Clock, MapPin, ExternalLink, Bell } from "lucide-react";

const newsArticles = [
  {
    id: 1,
    title: "Angelica Achieves Gold in Cambridge Chemistry Challenge",
    excerpt: "A huge congratulations to Angelica (Anan Liu) for achieving a Gold Award in the Cambridge Chemistry Challenge 2025 — placing her among the top 10% of students across the UK!",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Anan%20Liu.JPEG",
    category: "Academic Excellence",
    date: "November 2024",
    featured: true,
  },
  {
    id: 2,
    title: "Neave Wins Youth Rider of the Year Award",
    excerpt: "Congratulations to Neave who has won a Youth Championship in Horse Riding and was awarded the prestigious Youth Rider of the Year Award.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Neave.jpg",
    category: "Sports Achievement",
    date: "October 2024",
    featured: false,
  },
  {
    id: 3,
    title: "Ellie and Jess Shine at Wythenshawe Dance Festival",
    excerpt: "A huge well done to our talented students, Ellie and Jess, for their incredible performances! Ellie achieved 2nd place in Modern Solo and Jess earned 3rd place.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Ellie%20and%20Jess.PNG",
    category: "Creative Arts",
    date: "September 2024",
    featured: false,
  },
  {
    id: 4,
    title: "Mateo Claims Table Tennis Championship",
    excerpt: "Year 11 student Mateo claimed victory at the Cumbria Schools Table Tennis competition and will represent Cumbria and LHS in the National Finals in Wolverhampton.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Table%20Tennis.JPG",
    category: "Sports Achievement",
    date: "October 2024",
    featured: false,
  },
  {
    id: 5,
    title: "Neave Excels at Petplan Area Festivals",
    excerpt: "Well done to Neave who qualified for the Petplan Area Festivals and was placed 8th out of 35 riders — the youngest competitor in the field!",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Rider.jpg",
    category: "Sports Achievement",
    date: "August 2024",
    featured: false,
  },
  {
    id: 6,
    title: "UKMT Maths Challenge Success",
    excerpt: "Six A-level students achieved outstanding results in the UKMT Senior Maths Challenge with 2 Bronze, 1 Silver and 3 Gold awards. Three students qualify for further rounds.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Celebrating%20Achievement%20Title.jpg",
    category: "Academic Excellence",
    date: "November 2024",
    featured: false,
  },
];

const upcomingEvents = [
  {
    title: "Christmas Carol Concert",
    date: "18 December 2024",
    time: "7:00 PM",
    location: "School Chapel",
    description: "Join us for a festive evening of traditional carols and performances.",
  },
  {
    title: "Spring Term Begins",
    date: "6 January 2025",
    time: "8:30 AM",
    location: "Main Campus",
    description: "Welcome back all students for the start of Spring Term.",
  },
  {
    title: "Open Day",
    date: "25 January 2025",
    time: "10:00 AM - 2:00 PM",
    location: "Main Campus",
    description: "Discover Lime House School. Tours, presentations and Q&A sessions.",
  },
  {
    title: "Half Term Break",
    date: "17-21 February 2025",
    time: "All day",
    location: "N/A",
    description: "Half term holiday for all students.",
  },
];

const quickLinks = [
  { title: "Term Dates", href: "/admissions/term-dates", icon: Calendar },
  { title: "School Stories", href: "/life-at-lime-house/stories", icon: Trophy },
  { title: "Academic Results", href: "/academics/results", icon: GraduationCap },
  { title: "Policies", href: "/about/policies", icon: ExternalLink },
];

const NewsEventsPage = () => {
  const featuredArticle = newsArticles.find(a => a.featured);
  const otherArticles = newsArticles.filter(a => !a.featured);

  return (
    <>
      <Helmet>
        <title>News & Events | Lime House School</title>
        <meta name="description" content="Stay up to date with the latest news, achievements, and upcoming events at Lime House School." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Celebrating%20Achievement%20Title.jpg"
              alt="News and Events"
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
                <Newspaper className="w-10 h-10 sm:w-12 sm:h-12 text-secondary mx-auto mb-3 md:mb-4" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  News & Events
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-white max-w-3xl mx-auto">
                  Celebrating achievements and keeping you informed
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Article */}
        {featuredArticle && (
          <section className="py-12 md:py-16 lg:py-20 bg-cream">
            <div className="container max-w-6xl mx-auto px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-white text-sm font-display rounded-full mb-4">
                  <Bell className="w-4 h-4" />
                  Featured Story
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center"
              >
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover aspect-[4/3]"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-display rounded-full">
                      {featuredArticle.category}
                    </span>
                    <span className="text-sm text-muted-foreground font-body">
                      {featuredArticle.date}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-lg font-body text-muted-foreground mb-6 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                  <p className="font-body text-muted-foreground">
                    Set by Cambridge University chemists, this national competition pushes students to think 
                    like real scientists, and Angelica's outstanding result is a testament to her exceptional 
                    talent, curiosity, and dedication.
                  </p>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Latest News */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <Trophy className="w-10 h-10 text-secondary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Latest News
              </h2>
              <p className="text-lg font-body text-muted-foreground max-w-3xl mx-auto">
                Stay updated with achievements and stories from across our school community
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {otherArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-cream rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-secondary text-white text-xs font-display rounded-full">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-xs text-muted-foreground font-body mb-2 block">
                      {article.date}
                    </span>
                    <h3 className="font-display text-lg text-primary mb-3 group-hover:text-secondary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center mt-12"
            >
              <Link
                to="/life-at-lime-house/stories"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-cream font-display rounded-full hover:bg-primary/90 transition-colors"
              >
                View All Stories
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="py-12 md:py-16 lg:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <Calendar className="w-10 h-10 text-secondary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-cream mb-4">
                Upcoming Events
              </h2>
              <p className="text-lg font-body text-cream/80 max-w-3xl mx-auto">
                Mark your calendars for these important dates
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/15 transition-colors"
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-16 h-16 bg-secondary rounded-xl flex flex-col items-center justify-center text-white">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-xl text-cream mb-2">
                        {event.title}
                      </h3>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-cream/70 font-body mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {event.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {event.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {event.location}
                        </span>
                      </div>
                      <p className="text-sm font-body text-cream/80">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center mt-10"
            >
              <Link
                to="/admissions/term-dates"
                className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
              >
                View Full Calendar
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-5xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Quick Links
              </h2>
              <p className="text-lg font-body text-muted-foreground">
                Find what you're looking for
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickLinks.map((link, index) => (
                <motion.div
                  key={link.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="h-full"
                >
                  <Link
                    to={link.href}
                    className="flex items-center gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md hover:bg-primary hover:text-cream group transition-all duration-300 h-full min-h-[80px]"
                  >
                    <link.icon className="w-8 h-8 text-secondary group-hover:text-cream transition-colors flex-shrink-0" />
                    <span className="font-display text-primary group-hover:text-cream transition-colors">
                      {link.title}
                    </span>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-cream transition-colors flex-shrink-0" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-8 md:p-12 text-center"
            >
              <Award className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-cream mb-4">
                Stay Connected
              </h2>
              <p className="text-lg font-body text-cream/90 mb-8 max-w-2xl mx-auto">
                Subscribe to our newsletter to receive the latest news, events, and updates 
                from Lime House School directly in your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3 rounded-full font-body text-primary focus:outline-none focus:ring-2 focus:ring-secondary"
                />
                <button className="px-8 py-3 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors whitespace-nowrap">
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-cream/60 mt-4 font-body">
                By subscribing, you agree to receive communications from Lime House School.
              </p>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default NewsEventsPage;
