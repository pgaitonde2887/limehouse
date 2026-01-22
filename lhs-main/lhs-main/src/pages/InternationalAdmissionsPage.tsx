import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Globe, FileText, CheckCircle, ArrowRight, Mail, Phone, Plane, Users, BookOpen, Shield } from "lucide-react";

const entryFeatures = [
  { title: "Entry Age", description: "Students from age 7 - 18+", icon: Users },
  { title: "Visa Support", description: "We offer CAS documentation and support with UK study visas", icon: Shield },
  { title: "English Support", description: "English for Academic Purposes (EAP) available if required", icon: BookOpen },
  { title: "Flexible Enrolment", description: "Mid-year entry may be available based on availability", icon: Plane },
];

const fees = [
  { item: "Boarding Juniors (Y5–6)", amount: "£10,750 + VAT per term" },
  { item: "Boarding Seniors", amount: "£11,750 + VAT per term" },
  { item: "Laundry", amount: "£350 + VAT per term" },
  { item: "Activities", amount: "£100 + VAT per term" },
  { item: "Registration Fee", amount: "£150 + VAT" },
  { item: "Deposit (International)", amount: "£1,000 + VAT" },
  { item: "CAS & Admin", amount: "£200 + VAT" },
];

const applicationSteps = [
  { step: 1, title: "Visit the School Website", description: "Visit www.limehouseschool.co.uk and fill the online form. Email the form to admissions@limehouseschool.co.uk with scanned copies of supporting documents." },
  { step: 2, title: "Application Form & Documents", description: "Each child requires a separate application form with passport, birth certificate, visa, school reports, medical reports (if applicable), and photographs." },
  { step: 3, title: "Review & Interview", description: "Applications are reviewed by the Admissions Team and an online interview will be arranged with the Headteacher or Director of Studies." },
  { step: 4, title: "Assessment", description: "From Year 4 upwards, applicants complete an academic assessment (CAT4 or GL Assessment) to determine placement and EAP support needs." },
  { step: 5, title: "Registration & Confirmation", description: "Once accepted, pay registration and acceptance fees. Apply for the visa process. A place is confirmed upon receipt of all fees and documents." },
];

const visaPoints = [
  "30 points – Confirmation of Acceptance for Studies (CAS) from a licensed sponsor, offering an unconditional place on an approved course.",
  "10 points – Proof of sufficient funds to cover tuition fees and living costs for up to one year.",
];

const InternationalAdmissionsPage = () => {
  return (
    <>
      <Helmet>
        <title>International Admissions | Lime House School</title>
        <meta name="description" content="International Admissions at Lime House School - A British Education with a Global Perspective." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/international%20Admissions%20Banner.png"
              alt="International Admissions"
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
                <Globe className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h1 className="text-4xl md:text-6xl font-display text-cream mb-4">
                  International Admissions
                </h1>
                <p className="text-xl md:text-2xl font-body text-white max-w-3xl mx-auto">
                  A British Education with a Global Perspective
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
              className="text-center mb-12"
            >
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                We welcome international students from over 15 countries, providing a rich, multicultural 
                learning environment. Our admissions process for overseas families is supportive, clear, 
                and personalised.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {entryFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md text-center"
                >
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-display text-primary mb-2">{feature.title}</h3>
                  <p className="font-body text-sm text-muted-foreground">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* International Fees */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  International Fees (2025/26)
                </h2>
                <div className="space-y-3">
                  {fees.map((fee, index) => (
                    <motion.div
                      key={fee.item}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="flex justify-between items-center py-3 border-b border-gray-200"
                    >
                      <span className="font-body text-muted-foreground">{fee.item}</span>
                      <span className="font-display text-primary">{fee.amount}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <Mail className="w-5 h-5 text-secondary" />
                  <span className="font-body text-muted-foreground">Contact our Admissions Team: admissions@limehouseschool.co.uk</span>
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/International%20Admissions%20Fee.jpg"
                  alt="International Fees"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Application Process */}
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
                Application Process
              </h2>
              <p className="text-lg font-body text-cream/80">
                Step-by-step guide for international applicants
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="space-y-4">
                {applicationSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-display">{step.step}</span>
                      </div>
                      <div>
                        <h3 className="font-display text-cream mb-1">{step.title}</h3>
                        <p className="font-body text-sm text-cream/80">{step.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl sticky top-24"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/International%20Admissions%20Application%20Process.JPG"
                  alt="Application Process"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Visa Guidance */}
        <section className="py-16 md:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <Plane className="w-10 h-10 text-primary mb-4 mx-auto" />
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                Visa Guidance
              </h2>
              <p className="font-body text-muted-foreground max-w-3xl mx-auto">
                Students from outside the European Economic Area (EEA) or Switzerland who wish to study 
                in the United Kingdom must be sponsored by a licensed educational institution. 
                <strong> Lime House School is proud to hold a Tier 4 sponsor's licence.</strong>
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <div className="bg-white rounded-xl p-6 shadow-md h-full">
                  <h3 className="font-display text-lg text-primary mb-4">Tier 4 (Child Student) Visa Requirements</h3>
                  <p className="font-body text-sm text-muted-foreground mb-4">
                    To qualify as a Child Student under Tier 4, applicants must score 40 points:
                  </p>
                  <div className="space-y-3">
                    {visaPoints.map((point, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                        <span className="font-body text-sm text-muted-foreground">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="bg-primary rounded-xl p-6 h-full">
                  <h3 className="font-display text-lg text-cream mb-4">Visa Application Procedure</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-secondary font-display text-sm">1</span>
                      </div>
                      <p className="font-body text-cream/90 text-sm">
                        Accept your place at Lime House School and pay the registration and deposit fees.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-secondary font-display text-sm">2</span>
                      </div>
                      <p className="font-body text-cream/90 text-sm">
                        After completing all required documents, the school will issue an official confirmation 
                        letter including your CAS number, course details, and study dates.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-secondary font-display text-sm">3</span>
                      </div>
                      <p className="font-body text-cream/90 text-sm">
                        Apply for your UK visa using this CAS letter.
                      </p>
                    </div>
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
                Begin Your International Journey
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Contact our admissions team for help with international applications
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
                <div className="flex items-center justify-center gap-3">
                  <Mail className="w-5 h-5 text-secondary" />
                  <span className="font-body text-muted-foreground">admissions@limehouseschool.co.uk</span>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <Phone className="w-5 h-5 text-secondary" />
                  <span className="font-body text-muted-foreground">+44 (0)1228 710225</span>
                </div>
              </div>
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

export default InternationalAdmissionsPage;
