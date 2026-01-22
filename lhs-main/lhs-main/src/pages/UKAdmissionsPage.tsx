import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { MapPin, FileText, CheckCircle, ArrowRight, Mail, Phone, Globe } from "lucide-react";

const applicationSteps = [
  { step: 1, title: "Visit the School", description: "We encourage families to visit and experience Lime House first-hand. To arrange a personal tour, please email our Admissions Office." },
  { step: 2, title: "Application Form & Documents", description: "Each child requires a separate application form with supporting documents." },
  { step: 3, title: "Review & Interview", description: "Applications are reviewed by the Admissions Team and an interview will be arranged with the Headteacher or Director of Studies." },
  { step: 4, title: "Assessment", description: "From Year 4 upwards, applicants complete an academic assessment (CAT4 or GL Assessment) to determine placement." },
  { step: 5, title: "Registration & Confirmation", description: "Once accepted, families pay registration fees. A place is confirmed upon receipt of all fees and documents." },
];

const requiredDocuments = [
  "Passport or ID (child and parents)",
  "Birth certificate (English translation if necessary)",
  "Visa (if applicable)",
  "Previous school reports (current and past academic year)",
  "Educational psychologist/medical reports (if applicable)",
  "Two recent passport-size photographs",
];

const UKAdmissionsPage = () => {
  return (
    <>
      <Helmet>
        <title>UK Admissions | Lime House School</title>
        <meta name="description" content="UK Admissions at Lime House School - A welcoming and inclusive environment for students across the United Kingdom." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/UK%20Admissions%20Title.jpg"
              alt="UK Admissions"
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
                <MapPin className="w-10 h-10 sm:w-12 sm:h-12 text-secondary mx-auto mb-3 md:mb-4" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  UK Admissions
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-white max-w-3xl mx-auto">
                  Welcome to Lime House School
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
                Lime House School offers a welcoming and inclusive environment for students across the United Kingdom 
                who are looking for a high-quality British education with strong academic and pastoral support and 
                a wealth of extracurricular opportunities. Placement is based on age, previous school reports, and, 
                for Year 4 and above, results from our academic assessment.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Application Process */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 md:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-primary mb-3 md:mb-4">
                Application Process
              </h2>
              <p className="text-lg font-body text-muted-foreground">
                Step-by-step guide to joining Lime House
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
              <div className="space-y-6">
                {applicationSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex gap-4 bg-cream rounded-xl p-5"
                  >
                    <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-display text-xl">{step.step}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-primary mb-1">{step.title}</h3>
                      <p className="font-body text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="rounded-xl md:rounded-2xl overflow-hidden shadow-xl sticky top-24"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/UK%20Admissions%20Application%20Process.jpg"
                  alt="Application Process"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Required Documents */}
        <section className="py-12 md:py-16 lg:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <FileText className="w-10 h-10 text-secondary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">
                  Required Documents
                </h2>
                <div className="space-y-3">
                  {requiredDocuments.map((doc, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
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
                  <p className="font-body text-cream/80 text-sm">
                    <strong>Registration Fee:</strong> £150 + VAT<br />
                    <strong>CAS & Administration:</strong> £200 + VAT
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                  <h3 className="font-display text-xl text-cream mb-4">Flexible Boarding Available</h3>
                  <p className="font-body text-cream/80 mb-6">
                    We also offer flexible boarding facilities to accommodate different family needs and schedules.
                  </p>
                  <Link
                    to="/boarding/options"
                    className="inline-flex items-center gap-2 text-secondary font-display hover:underline"
                  >
                    Learn about boarding options
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Enquire Now */}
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/UK%20Admissions%20Enquire%20Now.JPEG"
                  alt="Enquire Now"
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
                  Enquire Now
                </h2>
                <p className="font-body text-muted-foreground mb-6">
                  We would be delighted to welcome you and your family to Lime House School. Please contact 
                  our Admissions Secretary to arrange a personal visit or discuss your child's application.
                </p>
                <div className="bg-white rounded-xl p-6 shadow-md space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-secondary" />
                    <span className="font-body text-muted-foreground">Holm Hill, Dalston, Cumbria CA5 7BX</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-secondary" />
                    <span className="font-body text-muted-foreground">+44 (0) 1228 710225</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-secondary" />
                    <span className="font-body text-muted-foreground">admissions@limehouseschool.co.uk</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-secondary" />
                    <span className="font-body text-muted-foreground">www.limehouseschool.co.uk</span>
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
                Start Your Journey
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Contact us today to arrange a visit or discuss your child's application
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
                  to="/admissions/scholarships-fees"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  View Fees & Scholarships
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

export default UKAdmissionsPage;
