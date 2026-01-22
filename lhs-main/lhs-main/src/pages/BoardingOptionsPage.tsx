import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Home, Calendar, Clock, CheckCircle, Users, ArrowRight } from "lucide-react";

const boardingTypes = [
  {
    title: "Full Boarding",
    description: "Students live at school throughout the term, returning home during holidays and exeats. Full boarders become fully immersed in the school community.",
    features: ["Full term residence", "24/7 pastoral support", "Weekend activities included", "Complete immersion experience"],
    icon: Home,
  },
  {
    title: "Weekly Boarding",
    description: "Students stay Monday to Friday and return home at weekends. Ideal for families who want the boarding experience while maintaining weekend family time.",
    features: ["Monday to Friday residence", "Home at weekends", "Structured weekday routine", "Best of both worlds"],
    icon: Calendar,
  },
  {
    title: "Flexible Boarding",
    description: "A customisable option allowing students to board for specific nights as needed. Perfect for families with varying schedules.",
    features: ["Choose your nights", "Adaptable to family needs", "Trial boarding experience", "Occasional stays available"],
    icon: Clock,
  },
];

const boysHouses = [
  { name: "Rothley", description: "Junior boys boarding house with dedicated care for younger students" },
  { name: "Hawksdale", description: "Senior boys house fostering independence and leadership" },
  { name: "Lonsdale", description: "Welcoming house with strong community spirit" },
  { name: "Salkeld", description: "Spacious accommodation with modern amenities" },
  { name: "Seathwaite", description: "Close-knit house with excellent pastoral support" },
];

const girlsHouses = [
  { name: "The Cottage", description: "Charming and homely environment for girls of all ages" },
  { name: "Borrowdale", description: "Modern facilities with a warm, family atmosphere" },
];

const BoardingOptionsPage = () => {
  return (
    <>
      <Helmet>
        <title>Boarding Options | Lime House School</title>
        <meta name="description" content="Explore our boarding options at Lime House School - Full, Weekly, and Flexible boarding to suit every family's needs." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Boarding%20Options.JPEG"
              alt="Boarding Options at Lime House School"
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
                <Home className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h1 className="text-4xl md:text-6xl font-display text-cream mb-4">
                  Boarding Options
                </h1>
                <p className="text-xl md:text-2xl font-body text-cream max-w-3xl mx-auto">
                  Flexible choices to suit every family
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
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                Choose Your Option
              </h2>
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                At Lime House School, we understand that every family's circumstances are different. 
                That's why we offer a range of boarding options designed to provide flexibility while 
                ensuring every boarder receives the same high standard of care and support.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Boarding Types */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              {boardingTypes.map((type, index) => (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="bg-cream rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow h-full flex flex-col"
                >
                  <div className="bg-primary p-6 text-center">
                    <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <type.icon className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="text-2xl font-display text-cream">{type.title}</h3>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="font-body text-muted-foreground mb-6 flex-1">
                      {type.description}
                    </p>
                    <div className="space-y-3">
                      {type.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                          <span className="font-body text-sm text-primary">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Boarding Houses */}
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
                Our Boarding Houses
              </h2>
              <p className="text-lg font-body text-cream/80">
                Each house has its own unique character and dedicated House Parents
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-10 items-start">
              {/* Left Column - Image + Girls Houses */}
              <div className="space-y-8">
                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="rounded-2xl overflow-hidden shadow-xl"
                >
                  <img
                    src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Boarding%20House.png"
                    alt="Boarding Houses at Lime House School"
                    className="w-full h-64 object-cover"
                  />
                </motion.div>

                {/* Girls Houses */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-6 h-6 text-secondary" />
                    <h3 className="text-xl font-display text-cream">Girls' Houses</h3>
                  </div>
                  <div className="space-y-3">
                    {girlsHouses.map((house, index) => (
                      <motion.div
                        key={house.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-white/10 backdrop-blur-sm rounded-xl p-4"
                      >
                        <h4 className="font-display text-lg text-secondary mb-1">{house.name}</h4>
                        <p className="font-body text-sm text-cream/80">{house.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Right Column - Boys Houses */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-6 h-6 text-secondary" />
                  <h3 className="text-xl font-display text-cream">Boys' Houses</h3>
                </div>
                <div className="space-y-3">
                  {boysHouses.map((house, index) => (
                    <motion.div
                      key={house.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4"
                    >
                      <h4 className="font-display text-lg text-secondary mb-1">{house.name}</h4>
                      <p className="font-body text-sm text-cream/80">{house.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* House Parent Support */}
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Boarding%20Why%20at%20LHS.jpg"
                  alt="House Parent Support"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  Dedicated House Parents
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Each boarding house is led by experienced House Parents who live on-site and provide 
                  round-the-clock care. They create a warm, family-like atmosphere where students feel 
                  safe, supported, and valued.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <p className="font-body text-muted-foreground">Residential staff available 24/7</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <p className="font-body text-muted-foreground">Regular communication with parents</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <p className="font-body text-muted-foreground">Individual attention and pastoral care</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <p className="font-body text-muted-foreground">Guidance with studies and personal development</p>
                  </div>
                </div>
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
                Find the Right Fit
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Contact our admissions team to discuss which boarding option would work best for your family
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/admissions"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-cream font-display rounded-full hover:bg-primary/90 transition-colors"
                >
                  Enquire Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/boarding/life"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  Explore Boarding Life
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

export default BoardingOptionsPage;
