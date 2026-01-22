import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { GraduationCap, FileText, Calendar, Users, CheckCircle, ArrowRight, Mail, Phone, Globe, MapPin } from "lucide-react";

const applicationSteps = [
  { step: 1, title: "Application Form & Documents", description: "Each child requires a separate application form with supporting documents including passport, birth certificate, school reports, and photographs." },
  { step: 2, title: "Review & Interview", description: "A friendly interview with our Headteacher or Director of Studies helps us understand your child's personality, goals, and interests." },
  { step: 3, title: "Admission Assessment", description: "From Year 4 onwards, students complete an academic assessment (CAT4 or GL Assessment) to determine readiness and support needs." },
  { step: 4, title: "Registration & Confirmation", description: "Once accepted, families pay registration and acceptance fees. A place is confirmed upon receipt of all fees and documents." },
  { step: 5, title: "Visit The School (Recommended at the start of the journey)", description: "We encourage families to visit and experience Lime House first-hand. To arrange a personal tour, please email our Admissions Office." },
];

const requiredDocuments = [
  "Passport or ID (child and parents)",
  "Birth certificate (English translation if necessary)",
  "Visa (if applicable)",
  "Previous school reports (current and past academic year)",
  "Educational psychologist/medical reports (if applicable)",
  "Two recent passport-size photographs",
];

const admissionLinks = [
  { title: "UK Admissions", description: "Information for UK-based families", link: "/admissions/uk", icon: MapPin },
  { title: "International Admissions", description: "Support for overseas applications", link: "/admissions/international", icon: Globe },
  { title: "Scholarships & Fees", description: "Funding and fee information", link: "/admissions/scholarships-fees", icon: FileText },
  { title: "Term Dates", description: "Academic calendar", link: "/admissions/term-dates", icon: Calendar },
];

const AdmissionsPage = () => {
  return (
    <>
      <Helmet>
        <title>Admissions | Lime House School</title>
        <meta name="description" content="Apply to Lime House School - A warm welcome awaits students from across the UK and around the world." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/admissions%20banner.png"
              alt="Admissions at Lime House School"
              className="w-full h-full object-cover object-top"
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
                <GraduationCap className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h1 className="text-4xl md:text-6xl font-display text-cream mb-4">
                  Admissions
                </h1>
                <p className="text-xl md:text-2xl font-body text-white max-w-3xl mx-auto">
                  A Warm Welcome to Lime House School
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
                Lime House School is a British boarding and day school with a global outlook, proudly welcoming 
                students from across the UK and around the world. With a strong focus on individual support and 
                high academic standards, we offer a personalised admissions experience to ensure every student 
                is placed where they can thrive.
              </p>
            </motion.div>
          </div>
        </section>

        {/* How to Apply */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  How to Apply
                </h2>
                <p className="font-body text-muted-foreground mb-6">
                  We welcome applications from students aged 6 and above, of all nationalities and backgrounds. 
                  Applications are open for the current academic year and beyond.
                </p>
                <div className="space-y-4">
                  {applicationSteps.map((step, index) => (
                    <motion.div
                      key={step.step}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex gap-4"
                    >
                      <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-display text-lg">{step.step}</span>
                      </div>
                      <div>
                        <h3 className="font-display text-primary mb-1">{step.title}</h3>
                        <p className="font-body text-sm text-muted-foreground">{step.description}</p>
                      </div>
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/How%20to%20apply.png"
                  alt="Apply Now"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Required Documents */}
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/required%20document.png"
                  alt="Required Documents"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <FileText className="w-10 h-10 text-secondary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">
                  Required Documents
                </h2>
                <div className="space-y-3">
                  {requiredDocuments.map((doc, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="font-body text-cream/90">{doc}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
                  <p className="font-body text-sm text-cream/80">
                    UK-based families can submit original documents in person. International applicants may 
                    send high-quality scanned copies via email. Originals must be presented upon arrival in the UK.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Book a Visit */}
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
                  Book a Visit
                </h2>
                <p className="font-body text-muted-foreground mb-6">
                  We warmly welcome prospective students and their families to visit Lime House School. 
                  Visits can be arranged in two ways:
                </p>
                <div className="space-y-4 mb-6">
                  <div className="bg-white rounded-xl p-5 shadow-md">
                    <h3 className="font-display text-primary mb-2">Individual Tours</h3>
                    <p className="font-body text-sm text-muted-foreground">
                      Book a personal visit during term time to see the school in action, meet our teachers, 
                      and explore our facilities.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-5 shadow-md">
                    <h3 className="font-display text-primary mb-2">Open Days</h3>
                    <p className="font-body text-sm text-muted-foreground">
                      Join one of our Open Days to experience our welcoming community and hear from current 
                      pupils and staff.
                    </p>
                  </div>
                </div>
                <p className="font-body text-sm text-muted-foreground">
                  During your visit, you will have the opportunity to meet Mr Michael John Smith, Headteacher, 
                  and Ms Jacqueline Fisher, Director of Admissions.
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Admissions%20Book%20a%20Visit.jpg"
                  alt="Book a Visit"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Explore More */}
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
                Explore Admissions
              </h2>
              <p className="text-lg font-body text-muted-foreground">
                Find detailed information for your specific needs
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {admissionLinks.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    to={item.link}
                    className="group flex items-center gap-4 p-6 bg-cream rounded-xl shadow-md hover:shadow-lg transition-all duration-300 h-full"
                  >
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                      <item.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-lg text-primary group-hover:text-secondary transition-colors">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-secondary group-hover:translate-x-1 transition-all" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 md:py-20 bg-cream">
          <div className="container max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Ready to Apply?
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Contact our admissions team to start your journey with Lime House School
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
                <div className="flex items-center justify-center gap-3">
                  <Mail className="w-5 h-5 text-secondary" />
                  <span className="font-body text-muted-foreground">admissions@limehouseschool.co.uk</span>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <Phone className="w-5 h-5 text-secondary" />
                  <span className="font-body text-muted-foreground">+44 (0) 1228 710225</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/admissions/uk"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-cream font-display rounded-full hover:bg-primary/90 transition-colors"
                >
                  UK Admissions
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/admissions/international"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  International Admissions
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

export default AdmissionsPage;
