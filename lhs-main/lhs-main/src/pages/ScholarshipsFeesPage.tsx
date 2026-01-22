import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Award, GraduationCap, PoundSterling, Mail, ArrowRight, CheckCircle, Users, Bus } from "lucide-react";

const dayFees = [
  { item: "Juniors (Years 3, 4, 5 & 6)", amount: "£4,000 + VAT per term" },
  { item: "Senior School", amount: "£4,950 + VAT per term" },
  { item: "Learning Support", amount: "£400 + VAT per term" },
  { item: "Activities", amount: "£100 + VAT per term" },
];

const boardingFees = [
  { item: "Juniors (Years 5 & 6)", amount: "£10,750 + VAT per term" },
  { item: "Senior School", amount: "£11,750 + VAT per term" },
  { item: "Laundry", amount: "£350 + VAT per term" },
  { item: "Activities", amount: "£100 + VAT per term" },
];

const otherFees = [
  { item: "Registration Fee", amount: "£150 + VAT" },
  { item: "Deposit (International Students)", amount: "£1,000 + VAT" },
  { item: "CAS and Administration", amount: "£200 + VAT" },
];

const scholarshipTypes = [
  { title: "Academic Scholarships", description: "For students demonstrating exceptional academic ability and potential", icon: GraduationCap },
  { title: "Sports Scholarships", description: "For students with outstanding sporting achievement and commitment", icon: Award },
  { title: "Music Scholarships", description: "For talented musicians showing dedication and skill", icon: Award },
  { title: "Means-Tested Bursaries", description: "Financial assistance based on individual family circumstances", icon: PoundSterling },
];

const ScholarshipsFeesPage = () => {
  return (
    <>
      <Helmet>
        <title>Scholarships & Fees | Lime House School</title>
        <meta name="description" content="Scholarships & Fees at Lime House School - Supporting Talent and Opportunity with affordable fees." />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SideActions />

        {/* Hero Section */}
        <section className="relative min-h-[50vh] md:h-[60vh] lg:h-[70vh] w-full overflow-hidden bg-primary">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <Award className="w-12 h-12 sm:w-16 sm:h-16 text-secondary mx-auto mb-4 md:mb-6" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  Scholarships & Fees
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-cream/90 max-w-3xl mx-auto">
                  Supporting Talent and Opportunity
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Scholarships & Bursaries */}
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
                Scholarships & Bursaries
              </h2>
              <p className="text-lg font-body text-muted-foreground max-w-3xl mx-auto">
                Lime House offers a limited number of means-tested bursaries and scholarships to students 
                who show academic promise and align with the values of the school.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {scholarshipTypes.map((type, index) => (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md text-center h-full"
                >
                  <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <type.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="font-display text-lg text-primary mb-2">{type.title}</h3>
                  <p className="font-body text-sm text-muted-foreground">{type.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 bg-white rounded-xl p-6 shadow-md text-center"
            >
              <p className="font-body text-muted-foreground mb-4">
                All applications are handled confidentially and with compassion. Contact the Bursar, 
                Ms Jackie Fisher, for more information.
              </p>
              <div className="flex items-center justify-center gap-3">
                <Mail className="w-5 h-5 text-secondary" />
                <span className="font-body text-primary">office@limehouseschool.co.uk</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Fee Structure */}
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
                Fee Structure 2025/26
              </h2>
              <p className="text-lg font-body text-muted-foreground max-w-3xl mx-auto">
                Lime House School fees are some of the most affordable in the UK and we are well known 
                for offering excellent value for money.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Day Students */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-cream rounded-2xl overflow-hidden"
              >
                <div className="bg-primary p-6">
                  <div className="flex items-center gap-3">
                    <Users className="w-8 h-8 text-secondary" />
                    <h3 className="text-2xl font-display text-cream">Day Students</h3>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {dayFees.map((fee, index) => (
                      <div key={index} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                        <span className="font-body text-muted-foreground">{fee.item}</span>
                        <span className="font-display text-primary">{fee.amount}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex items-start gap-3 p-4 bg-white rounded-lg">
                    <Bus className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                    <p className="font-body text-sm text-muted-foreground">
                      A bus service is available — please contact the office for details.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Boarding Students */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-cream rounded-2xl overflow-hidden"
              >
                <div className="bg-secondary p-6">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-8 h-8 text-white" />
                    <h3 className="text-2xl font-display text-white">Boarding Students</h3>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {boardingFees.map((fee, index) => (
                      <div key={index} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                        <span className="font-body text-muted-foreground">{fee.item}</span>
                        <span className="font-display text-primary">{fee.amount}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex items-start gap-3 p-4 bg-white rounded-lg">
                    <CheckCircle className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                    <p className="font-body text-sm text-muted-foreground">
                      Weekly boarding is available upon request as is flexi-boarding.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Other Fees */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display text-cream mb-4">
                Additional Fees
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
            >
              <div className="space-y-4">
                {otherFees.map((fee, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-white/20 last:border-0">
                    <span className="font-body text-cream/90">{fee.item}</span>
                    <span className="font-display text-secondary">{fee.amount}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-16 md:py-20 bg-cream">
          <div className="container max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Enquiries
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Enquiries regarding scholarships, means-tested bursaries and sibling discounts should be 
                addressed to the Bursar, Ms Jackie Fisher. All requests will be dealt with sympathetically.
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
                  to="/admissions/term-dates"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  View Term Dates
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

export default ScholarshipsFeesPage;
