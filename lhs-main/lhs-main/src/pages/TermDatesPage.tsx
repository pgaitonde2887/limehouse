import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Calendar, ArrowRight, Sun, Snowflake, Leaf } from "lucide-react";

const termDates2026_2027 = {
  michaelmas: {
    title: "Michaelmas Term 2026",
    icon: Leaf,
    color: "bg-orange-500",
    dates: [
      { event: "Boarders Return", date: "Sunday 6th September" },
      { event: "Day Pupils Return", date: "Monday 7th September" },
      { event: "Half Term", date: "Friday 23rd October" },
      { event: "Boarders Return", date: "Sunday 1st November" },
      { event: "Day Pupils Return", date: "Monday 2nd November" },
      { event: "Term Ends", date: "Friday 11th December" },
    ],
  },
  lent: {
    title: "Lent Term 2027",
    icon: Snowflake,
    color: "bg-blue-500",
    dates: [
      { event: "Boarders Return", date: "Sunday 10th January" },
      { event: "Day Pupils Return", date: "Monday 11th January" },
      { event: "Half Term", date: "Friday 12th February" },
      { event: "Boarders Return", date: "Sunday 21st February" },
      { event: "Day Pupils Return", date: "Monday 22nd February" },
      { event: "Term Ends", date: "Friday 19th March" },
    ],
  },
  summer: {
    title: "Summer Term 2027",
    icon: Sun,
    color: "bg-yellow-500",
    dates: [
      { event: "Boarders Return", date: "Sunday 11th April" },
      { event: "Day Pupils Return", date: "Monday 12th April" },
      { event: "Half Term", date: "Friday 28th May" },
      { event: "Boarders Return", date: "Sunday 6th June" },
      { event: "Day Pupils Return", date: "Monday 7th June" },
      { event: "Term Ends", date: "Friday 2nd July" },
    ],
  },
};

const termDates2025_2026 = {
  michaelmas: {
    title: "Michaelmas Term 2025",
    dates: [
      { event: "Boarders Return", date: "Sunday 7th September" },
      { event: "Day Students Return", date: "Monday 8th September" },
      { event: "Half Term", date: "Friday 24th October" },
      { event: "Boarders Return", date: "Sunday 2nd November" },
      { event: "Day Students Return", date: "Monday 3rd November" },
      { event: "Term Ends", date: "Friday 12th December" },
    ],
  },
  lent: {
    title: "Lent Term 2026",
    dates: [
      { event: "Boarders Return", date: "Sunday 11th January" },
      { event: "Day Students Return", date: "Monday 12th January" },
      { event: "Half Term", date: "Friday 13th February" },
      { event: "Boarders Return", date: "Sunday 22nd February" },
      { event: "Day Students Return", date: "Monday 23rd February" },
      { event: "Term Ends", date: "Friday 27th March" },
    ],
  },
  summer: {
    title: "Summer Term 2026",
    dates: [
      { event: "Boarders Return", date: "Sunday 19th April" },
      { event: "Day Students Return", date: "Monday 20th April" },
      { event: "Half Term", date: "Friday 22nd May" },
      { event: "Boarders Return", date: "Sunday 31st May" },
      { event: "Day Students Return", date: "Monday 1st June" },
      { event: "Term Ends", date: "Friday 3rd July" },
    ],
  },
};

const TermDatesPage = () => {
  return (
    <>
      <Helmet>
        <title>Term Dates | Lime House School</title>
        <meta name="description" content="Term Dates at Lime House School - Academic calendar for 2025-2026 and 2026-2027." />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SideActions />

        {/* Hero Section */}
        <section className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden bg-primary">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <Calendar className="w-12 h-12 sm:w-16 sm:h-16 text-secondary mx-auto mb-4 md:mb-6" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  Term Dates
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-cream/90 max-w-3xl mx-auto">
                  Academic Calendar
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2026-2027 Term Dates */}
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
                Term Dates 2026–2027
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {Object.values(termDates2026_2027).map((term, index) => (
                <motion.div
                  key={term.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-lg"
                >
                  <div className={`${term.color} p-6 text-center`}>
                    <term.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white mx-auto mb-2" />
                    <h3 className="text-xl font-display text-white">{term.title}</h3>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      {term.dates.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                          <span className="font-body text-sm text-muted-foreground">{item.event}</span>
                          <span className="font-display text-sm text-primary">{item.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 2025-2026 Term Dates */}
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
                Term Dates 2025–2026
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {Object.values(termDates2025_2026).map((term, index) => (
                <motion.div
                  key={term.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-cream rounded-2xl overflow-hidden shadow-lg"
                >
                  <div className="bg-primary p-6 text-center">
                    <h3 className="text-xl font-display text-cream">{term.title}</h3>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      {term.dates.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-0">
                          <span className="font-body text-sm text-muted-foreground">{item.event}</span>
                          <span className="font-display text-sm text-primary">{item.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Important Notes */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
            >
              <h3 className="text-2xl font-display text-cream mb-4 text-center">Important Information</h3>
              <p className="font-body text-cream/90 leading-relaxed">
                The Friday of each Half-Term and End of Term is travelling day and students can leave school 
                from 4.15pm on the Thursday before each Half-Term and End of Term. Requests to leave earlier 
                are at the discretion of the Headteacher. Evening Activities will not be on the Thursdays 
                prior to Half-Term and the End of Term. There will also be no school minibus runs to school 
                on these Fridays. Day Pupils are still welcome to come to school until 4.15pm on the Fridays 
                of Half-term and until 12pm on the Fridays at the End of Term.
              </p>
            </motion.div>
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
                Ready to Join Us?
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Start your application today or contact us for more information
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
                  View Fees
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

export default TermDatesPage;
