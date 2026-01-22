import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Sun, GraduationCap, Home, Heart, Globe, Calendar, ArrowRight, Users, CheckCircle, Tent, BookOpen, Compass, Mountain } from "lucide-react";

const programmes = [
  {
    title: "Campers",
    subtitle: "Program leans towards English Language, Creative and arts, skill building, personality development, Outdoor Adventure & Cultural learnings",
    description: "Dynamic English lessons paired with exciting cultural trips and fun, hands-on activities. Perfect for students who want to boost confidence, build their profile, and enjoy a refreshing break in an international setting while experiencing the best of British culture.",
    inclusions: [
      "Multi Sports",
      "Outdoor Adventure",
      "Creative Arts",
      "Personality Development",
      "Team-building Activities",
      "Interpersonal Skills",
      "Fun night activities",
      "British Boarding Experience",
      "Local Excursions",
    ],
    duration: "7 days (1 Week)",
    ages: "11 – 18",
    price: "1,850",
    icon: Tent,
    color: "bg-primary",
  },
  {
    title: "Learners",
    subtitle: "A taste of the British curriculum with lessons and projects in core subjects. It blends theoretical learning with practical experiences as the students visit prestigious Universities and experience it first-hand. Ideal for students considering full-time study in the UK.",
    description: "For ambitious learners aiming for top global universities, our Pre-University Immersion Program blends academic preparation, UCAS guidance, and real university experiences.",
    inclusions: [
      "Campers program + 3 days of university visit",
      "Day visits to leading UK universities (Russell Group and the likes)",
      "Full-day immersion at top UK universities, including campus tours, workshops and lectures",
      "Subject-specific tasters across STEM, Creative/Performing Arts, Law, Humanities, Medicine/Life Sciences and Business",
      "Direct interaction with admissions officers, current students, and faculties",
      "Mentoring by experienced UK academics",
      "Personal statement and interview workshops",
      "Explore career paths or ascertain your choices",
      "Choose the university of your liking from the available university partners",
      "Guidance for UCAS, personal statements, and university interviews",
      "Certificate of Completion from Lime House School",
    ],
    duration: "10 days",
    ages: "11 – 18",
    price: "2,450",
    icon: BookOpen,
    color: "bg-secondary",
  },
  {
    title: "Explorers",
    subtitle: "A complete two-week, power-packed summer program that offers a holistic experience, making it possibly the best summer ever.",
    description: "A unique blend of learning, career exploration, British boarding life, and authentic cultural experiences as you explore the heart of England.",
    inclusions: [
      "Learners Program + 4 Days London Tour",
      "London Excursions",
      "Visit iconic landmarks",
      "Explore the rich history",
      "Immerse yourself in the vibrant culture of this incredibly iconic city",
      "Must-see attractions and sightseeing",
      "Shopping option",
    ],
    duration: "14 days (2 Weeks)",
    ages: "11 – 18",
    price: "2,950",
    icon: Compass,
    color: "bg-primary",
  },
];

const features = [
  {
    title: "Full Boarding Experience",
    description: "Live on campus and experience the warmth of our boarding community",
    icon: Home,
  },
  {
    title: "Pastoral Care",
    description: "24/7 support from experienced staff who prioritise student wellbeing",
    icon: Heart,
  },
  {
    title: "Cultural Experiences",
    description: "Weekend trips to historic cities, castles, and Lake District adventures",
    icon: Globe,
  },
  {
    title: "International Friends",
    description: "Make friends from around the world and build global connections",
    icon: Users,
  },
  {
    title: "University Immersion",
    description: "Full-day immersion at top UK universities, including campus tours, workshops and lectures",
    icon: GraduationCap,
  },
  {
    title: "Outdoor Adventure Activities",
    description: "Enhance your endurance by hiking, climbing, kayaking, other team sports and challenges. Build resilience and make unforgettable memories.",
    icon: Mountain,
  },
];

const InternationalSummerSchoolPage = () => {
  return (
    <>
      <Helmet>
        <title>International Summer School | Lime House School</title>
        <meta name="description" content="Experience British education and culture at Lime House International Summer School. Programmes for ages 8-17." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Banner%20%20Image%20for%20ISS.png"
              alt="International Summer School"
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
                <Sun className="w-10 h-10 sm:w-12 sm:h-12 text-secondary mx-auto mb-3 sm:mb-4" />
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-display text-cream mb-3 sm:mb-4">
                  International Summer School
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-white max-w-4xl mx-auto">
                  A Timeless British Education, Reimagined for Summer in the heart of Cumbria.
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
                Every summer, Lime House opens its doors to students from across the world, inviting them to experience the enduring values of a British boarding education brought to life through a vibrant summer program. Blending academic enrichment with outdoor adventure and authentic British culture, our International Summer School offers a safe and nurturing environment where young people learn with confidence, grow in character, and form friendships that last a lifetime. Set amidst the inspiring landscapes of Cumbria and the Lake District, students enjoy a truly unforgettable summer experience, both within and beyond the classroom.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Programmes */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <GraduationCap className="w-10 h-10 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Our Program
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {programmes.map((programme, index) => (
                <motion.div
                  key={programme.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-cream rounded-2xl overflow-hidden shadow-lg flex flex-col h-full"
                >
                  {/* Header */}
                  <div className={`${programme.color} px-6 py-5`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <programme.icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="font-display text-2xl text-white">
                        {programme.title}
                      </h3>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    {/* Upper text area - fixed height for alignment */}
                    <div className="h-64 mb-6">
                      {/* Subtitle */}
                      <p className="font-body text-sm text-muted-foreground italic mb-4 leading-relaxed">
                        {programme.subtitle}
                      </p>
                      
                      {/* Description */}
                      <p className="font-body text-sm text-muted-foreground italic leading-relaxed">
                        {programme.description}
                      </p>
                    </div>
                    
                    {/* Inclusions - takes remaining space */}
                    <div className="flex-1 mb-5">
                      <p className="font-display text-sm text-primary mb-4 tracking-wide">INCLUSIONS:</p>
                      <ul className="space-y-2">
                        {programme.inclusions.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  
                    {/* Footer - always at bottom */}
                    <div className="bg-primary/5 rounded-xl p-4 mt-auto">
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Duration</p>
                          <p className="font-display text-sm text-primary">{programme.duration}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Age</p>
                          <p className="font-display text-sm text-primary">{programme.ages}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Price</p>
                          <p className="font-display text-lg text-primary">£{programme.price}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Features */}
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
                The Lime House Summer Experience
              </h2>
              <p className="text-lg font-body text-cream/90 max-w-3xl mx-auto">
                More than just lessons, our summer school is a complete experience
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20"
                >
                  <div className="w-14 h-14 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="font-display text-lg text-cream mb-2">
                    {feature.title}
                  </h3>
                  <p className="font-body text-sm text-cream/80">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Typical Day / Week */}
        <section className="py-16 md:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Calendar className="w-10 h-10 text-primary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  A Typical Week
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Our carefully planned schedule balances structured learning with fun activities and 
                  free time. Every day offers new experiences and opportunities.
                </p>
                <div className="space-y-3">
                  {[
                    "Morning lessons and workshops",
                    "Afternoon activities and sports",
                    "Evening entertainment and social time",
                    "Weekend excursions and adventures",
                    "Regular reflection and celebration events",
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="font-body text-muted-foreground">{item}</span>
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/ISS%20Our%20Summer%20Programme.jpg"
                  alt="Typical Week"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Excursions */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <Globe className="w-10 h-10 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Excursions & Cultural Experiences
              </h2>
              <p className="text-lg font-body text-muted-foreground max-w-3xl mx-auto">
                Discover the best of Britain with our exciting excursion programme
              </p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  title: "Lake District Adventures",
                  description: "Hiking, kayaking, and exploring England's most beautiful national park",
                  image: "ISS%20Cultural.jpg",
                },
                {
                  title: "Historic Cities",
                  description: "Visits to Edinburgh, York, and other cultural destinations",
                  image: "Historic%20cities.png",
                },
                {
                  title: "Castles & Heritage",
                  description: "Explore ancient castles and learn about British history",
                  image: "Heritage%20and%20Castle.JPG",
                },
                {
                  title: "Shop, Explore & Experience",
                  description: "From iconic high streets to local boutiques, shopping trips during Summer School offer students a fun, social way to unwind, explore new styles, and take-home memories that last beyond the summer.",
                  image: "Shopping.png",
                },
              ].map((excursion, index) => (
                <motion.div
                  key={excursion.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-xl overflow-hidden shadow-lg group flex flex-col h-full"
                >
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={`https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/${excursion.image}`}
                      alt={excursion.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 bg-cream flex-1">
                    <h3 className="font-display text-lg text-primary mb-2">
                      {excursion.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground">
                      {excursion.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Dates & Pricing */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <Calendar className="w-10 h-10 text-secondary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-cream mb-4">
                Summer 2026 Dates
              </h2>
            </motion.div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display text-xl text-cream mb-4">Session Dates</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="text-cream/80">Session 1</span>
                      <span className="text-cream font-display">Tue, 28 Apr - Mon, 4 May 2026</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="text-cream/80">Session 2</span>
                      <span className="text-cream font-display">Tue, 12 May - Mon, 18 May 2026</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="text-cream/80">Session 3</span>
                      <span className="text-cream font-display">Tue, 26 May - Mon, 2 Jun 2026</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="text-cream/80">Session 4</span>
                      <span className="text-cream font-display">Tue, 9 Jun - Mon, 15 Jun 2026</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-cream/80">Session 5</span>
                      <span className="text-cream font-display">Tue, 23 Jun - Mon, 29 Jun 2026</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-xl text-cream mb-4">What's Included</h3>
                  <ul className="space-y-2">
                    {[
                      "Full board accommodation",
                      "All lessons and activities",
                      "Excursions and trips",
                      "Airport transfers",
                      "24/7 pastoral care",
                      "Local travel",
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-cream/80">
                        <CheckCircle className="w-4 h-4 text-secondary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How to Apply */}
        <section className="py-16 md:py-20 bg-cream">
          <div className="container max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                How to Apply
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Spaces fill quickly, so we encourage early applications. Contact our admissions team 
                to request a brochure, discuss programme options, or begin your application.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://app.zilter.io/forms/31a43d9cb6c44a9c88479cbff6dfd52d/be2d8ce8-d0c5-4a90-ae55-a2cd18c7d7cf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-cream font-display rounded-full hover:bg-primary/90 transition-colors"
                >
                  Enquire Now
                  <ArrowRight className="w-5 h-5" />
                </a>
                <Link
                  to="/admissions"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  Full-Time Admissions
                </Link>
              </div>
              <p className="mt-8 text-sm text-muted-foreground">
                Email: summerschool@limehouseschool.co.uk | Tel: +44 (0) 1onal7684 72410
              </p>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default InternationalSummerSchoolPage;
