import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { UtensilsCrossed, Leaf, Heart, Clock, CheckCircle, ArrowRight, Apple, Wheat, Coffee, Sun } from "lucide-react";

const mealTimes = [
  { title: "Breakfast", time: "7:00 - 8:15 AM", icon: Coffee, description: "Start the day with a nutritious breakfast including hot and cold options" },
  { title: "Lunch", time: "12:30 - 1:30 PM", icon: Sun, description: "A hearty midday meal with fresh ingredients and varied choices" },
  { title: "Dinner", time: "5:30 - 6:30 PM", icon: UtensilsCrossed, description: "Evening meals bringing the community together" },
];

const dietaryOptions = [
  {
    title: "Allergy-Safe Options",
    description: "We take allergies seriously and can accommodate a wide range of dietary restrictions with clearly labelled alternatives.",
    icon: Heart,
  },
  {
    title: "Vegetarian & Vegan",
    description: "Delicious meat-free options are available at every meal, with dedicated plant-based choices for vegans.",
    icon: Leaf,
  },
  {
    title: "Halal",
    description: "Halal meat and meals are available for Muslim students, prepared according to Islamic dietary laws.",
    icon: CheckCircle,
  },
  {
    title: "Medical Diets",
    description: "We work with parents and healthcare professionals to accommodate specific medical dietary requirements.",
    icon: Heart,
  },
];

const menuHighlights = [
  "Fresh, locally sourced ingredients where possible",
  "Varied weekly menus to keep meals interesting",
  "Daily fruit and healthy snack options",
  "Traditional British favourites",
  "International cuisine reflecting our diverse community",
  "Freshly baked bread and pastries",
  "Seasonal specials and themed food events",
  "Salad bar available at lunch and dinner",
];

const specialProvisions = [
  { title: "Ramadan Support", description: "Special arrangements for Muslim students during Ramadan, including early breakfast and late evening meals" },
  { title: "Birthday Celebrations", description: "Special treats for students on their birthdays, making the day memorable" },
  { title: "Themed Dinners", description: "Regular themed evenings celebrating different cultures and cuisines from around the world" },
  { title: "Weekend BBQs", description: "Outdoor cooking events in the warmer months, bringing the community together" },
];

const MealsPage = () => {
  return (
    <>
      <Helmet>
        <title>Meals | Lime House School</title>
        <meta name="description" content="Meals at Lime House School - Fresh, nutritious food with options for all dietary requirements." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Meals%20Banner.png"
              alt="Meals at Lime House School"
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
                <UtensilsCrossed className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h1 className="text-4xl md:text-6xl font-display text-cream mb-4">
                  Meals at Lime House
                </h1>
                <p className="text-xl md:text-2xl font-body text-cream max-w-3xl mx-auto">
                  Fresh, nutritious food for growing minds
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
                Nourishing Body & Mind
              </h2>
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                Good nutrition is essential for learning and wellbeing. Our dedicated catering team prepares 
                fresh, nutritious meals every day, using quality ingredients to fuel our students' academic 
                and extracurricular activities. Mealtimes are also important social occasions, bringing our 
                boarding community together.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Meal Times */}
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
                Daily Meal Times
              </h2>
              <p className="text-lg font-body text-muted-foreground">
                Three wholesome meals served daily
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {mealTimes.map((meal, index) => (
                <motion.div
                  key={meal.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="bg-cream rounded-2xl overflow-hidden shadow-lg text-center"
                >
                  <div className="bg-secondary p-6">
                    <meal.icon className="w-12 h-12 text-white mx-auto mb-2" />
                    <h3 className="text-2xl font-display text-white">{meal.title}</h3>
                    <p className="text-white/80 font-body">{meal.time}</p>
                  </div>
                  <div className="p-6">
                    <p className="font-body text-muted-foreground">{meal.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Menu Highlights */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Apple className="w-10 h-10 text-secondary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">
                  Fresh & Nutritious
                </h2>
                <div className="grid grid-cols-1 gap-3">
                  {menuHighlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="font-body text-cream/90">{highlight}</span>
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Meals%20Fresh%20Food.png"
                  alt="Fresh Food"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Dietary Options */}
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
                Catering for All
              </h2>
              <p className="text-lg font-body text-muted-foreground max-w-3xl mx-auto">
                We understand that every student has different dietary needs. Our kitchen team is experienced 
                in catering for a wide range of requirements.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {dietaryOptions.map((option, index) => (
                <motion.div
                  key={option.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <option.icon className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-primary mb-2">{option.title}</h3>
                      <p className="font-body text-sm text-muted-foreground">{option.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Special Provisions */}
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Meals%20Page%20Special%20Ocassions.jpeg"
                  alt="Special Occasions"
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
                  Special Occasions
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Food is more than just nutrition — it's a way to celebrate and bring people together. 
                  We mark special occasions with themed meals and celebrations.
                </p>
                <div className="space-y-4">
                  {specialProvisions.map((provision, index) => (
                    <motion.div
                      key={provision.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="bg-cream rounded-lg p-4"
                    >
                      <h4 className="font-display text-primary mb-1">{provision.title}</h4>
                      <p className="font-body text-sm text-muted-foreground">{provision.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Dining Experience */}
        <section className="py-16 md:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Wheat className="w-10 h-10 text-primary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  A Social Experience
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Our dining hall is a warm and welcoming space where students and staff come together. 
                  Mealtimes are an opportunity to socialise, build friendships, and develop good table 
                  manners in a relaxed, family-style setting.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <p className="font-body text-muted-foreground">Regular meal times create routine and community</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <p className="font-body text-muted-foreground">Staff eat alongside students, building relationships</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <p className="font-body text-muted-foreground">Comfortable dining environment</p>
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Meals%20Page%20Dining%20Hall.webp"
                  alt="Dining Hall"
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
                Experience Our Hospitality
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join us for lunch during your visit to experience our warm, welcoming dining atmosphere
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/admissions"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-cream font-display rounded-full hover:bg-primary/90 transition-colors"
                >
                  Book a Visit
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

export default MealsPage;
