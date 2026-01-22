import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { BookOpen, Target, Heart, TrendingUp, Star, Users, Handshake, ArrowRight, CheckCircle } from "lucide-react";

const subjects = [
  "English", "Mathematics", "Science", "History", "Geography", 
  "Design & Technology", "PE & Swimming", "Music", "Art & Craft", 
  "Computing", "German", "Food Technology"
];

const aims = [
  "Encourage every child to reach their full academic and personal potential",
  "Foster a love of learning and curiosity that lasts a lifetime",
  "Develop strong foundations in literacy, numeracy, and digital skills",
  "Inspire creativity, independent thinking, and teamwork",
  "Promote moral values — respect, fairness, and empathy — in daily life",
  "Help children understand their place in society and the wider world",
  "Build confidence, resilience, and high self-esteem in every pupil"
];

const whyChoose = [
  { title: "Small Classes, Big Opportunities", description: "Individual attention in a caring environment", icon: Users },
  { title: "Holistic Learning", description: "Academic, creative, and moral education balanced beautifully", icon: Heart },
  { title: "Expert Teachers", description: "Passionate educators supported by Senior School specialists", icon: Star },
  { title: "Supportive Community", description: "Every child known, every achievement celebrated", icon: Handshake },
  { title: "Outstanding Preparation", description: "Seamless transition to Senior School and beyond", icon: TrendingUp },
];

const PrimarySchoolPage = () => {
  return (
    <>
      <Helmet>
        <title>Primary School | Lime House School</title>
        <meta name="description" content="The Primary School at Lime House (Ages 7-11) - Building bright foundations for lifelong learning in a nurturing environment." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/primaryheader.png"
              alt="Primary School at Lime House"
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
                <p className="text-lg md:text-xl font-body text-secondary mb-2">Ages 7–11</p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  Primary School
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-cream">
                  Building Bright Foundations for Lifelong Learning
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
                At Lime House School, our Primary Department provides a nurturing and stimulating environment 
                where curiosity, creativity, and confidence flourish. Our curriculum blends the best of British 
                academic tradition with a modern, personalised approach — ensuring that each child learns, grows, 
                and thrives both academically and personally.
              </p>
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                Small class sizes, caring teachers, and a vibrant boarding and day community help every pupil 
                feel valued, supported, and inspired to do their best.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Our Aims Section */}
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
                  <Target className="w-8 h-8 text-secondary" />
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-primary">Our Aims</h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Our primary curriculum is carefully planned to promote learning, personal growth, and moral development. 
                  In addition to meeting the full requirements of the National Curriculum, we offer a wide range of 
                  enrichment opportunities that help children discover and develop their passions.
                </p>
                <ul className="space-y-3">
                  {aims.map((aim, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="font-body text-muted-foreground">{aim}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="rounded-xl md:rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Primary%20School%20Our%20Aim.JPG"
                  alt="Our aims at Primary School"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Curriculum Overview */}
        <section className="py-12 md:py-16 lg:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-xl md:rounded-2xl overflow-hidden shadow-xl order-2 md:order-1"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Primary%20School%20Curriculum%20Overview.JPG"
                  alt="Curriculum Overview"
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
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                  <BookOpen className="w-8 h-8 text-secondary" />
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-cream">Curriculum Overview</h2>
                </div>
                <p className="font-body text-cream/90 leading-relaxed mb-6">
                  Our broad and balanced curriculum offers a well-rounded educational experience 
                  that nurtures both intellect and imagination.
                </p>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((subject, index) => (
                    <motion.span
                      key={subject}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="px-4 py-2 bg-cream/10 rounded-full font-body text-sm text-cream border border-cream/30"
                    >
                      {subject}
                    </motion.span>
                  ))}
                </div>
                <p className="font-body text-cream/80 text-sm mt-6">
                  Specialist teachers from the Senior School deliver lessons in Games, Music, Food Technology, 
                  and Languages, enriching learning and providing a smooth transition to higher levels.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Moral & Personal Education */}
        <section className="py-16 md:py-20 bg-cream">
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
                  <h2 className="text-3xl md:text-4xl font-display text-primary">Moral & Personal Education</h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Moral education is central to life at Lime House. Through Christianity, World Religions, 
                  and Personal Search, pupils explore values such as honesty, respect, and kindness.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  PSHE and Citizenship are interwoven throughout the curriculum, helping children to:
                </p>
                <ul className="space-y-2">
                  {[
                    "Develop confidence and a sense of responsibility",
                    "Understand healthy lifestyles and positive relationships",
                    "Value equality and respect for all",
                    "Prepare to play an active role as thoughtful, compassionate citizens"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="font-body text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Primary%20School%20Moral%20%26%20Personal%20Education.jpg"
                  alt="Moral and Personal Education"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Assessment & Progress */}
        <section className="py-16 md:py-20 bg-white">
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Primary%20School%20Assessment%20Progress.JPEG"
                  alt="Assessment and Progress"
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
                  <TrendingUp className="w-8 h-8 text-secondary" />
                  <h2 className="text-3xl md:text-4xl font-display text-primary">Assessment & Progress</h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Children's progress is monitored continuously through teacher observation, formal assessment, 
                  and regular feedback.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Key Stage 2 assessments are completed at the end of Year 6, ensuring every child is ready 
                  for the academic and personal challenges of Senior School. Transition to Lime House Senior School 
                  is carefully managed, with staff and parents working together to ensure a smooth, confident progression.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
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
                Why Choose Lime House Primary?
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
              {whyChoose.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md text-center"
                >
                  <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="font-display text-lg text-primary mb-2">{item.title}</h3>
                  <p className="font-body text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Support & Partnership */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white/10 rounded-2xl p-8"
              >
                <Users className="w-10 h-10 text-secondary mb-4" />
                <h3 className="text-2xl font-display text-cream mb-4">Additional Support</h3>
                <p className="font-body text-cream/90 leading-relaxed mb-4">
                  Learning at Lime House extends beyond the classroom. Evening prep sessions, supervised by 
                  subject specialists, encourage independence and good study habits.
                </p>
                <p className="font-body text-cream/90 leading-relaxed">
                  Our Learning Support Department, accredited by CReSTeD and inspected by the Independent Schools 
                  Inspectorate, provides tailored assistance for pupils with specific learning needs — ensuring 
                  that every child receives the encouragement and tools to succeed.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white/10 rounded-2xl p-8"
              >
                <Handshake className="w-10 h-10 text-secondary mb-4" />
                <h3 className="text-2xl font-display text-cream mb-4">A Partnership with Parents</h3>
                <p className="font-body text-cream/90 leading-relaxed">
                  We believe that education thrives on collaboration. At Lime House, parents are our partners — 
                  working together to support every child's academic progress and personal growth. Through open 
                  communication, regular feedback, and shared goals, we create a community where every learner 
                  is truly known and valued.
                </p>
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
                Begin Your Child's Journey
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Discover how Lime House Primary can nurture your child's potential and set them on a path to success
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
                  to="/academics"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  Explore All Academics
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

export default PrimarySchoolPage;
