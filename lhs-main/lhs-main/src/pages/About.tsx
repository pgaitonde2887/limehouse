import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import HistoryTimeline from "@/components/HistoryTimeline";
import heroImage from "@/assets/hero-aerial.jpg";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      <Helmet>
        <title>About Us | Lime House School</title>
        <meta name="description" content="Learn about Lime House School's rich history since 1899, our ethos, and commitment to academic excellence in the Cumbrian countryside." />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SideActions />

        {/* Hero */}
        <section className="relative h-[60vh] w-full overflow-hidden">
          <img src={heroImage} alt="Lime House School" className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-display text-cream text-center"
            >
              About Us
            </motion.h1>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-20 bg-cream">
          <div className="container max-w-4xl mx-auto px-6 text-center">
            <p className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed">
              At Lime House School, we believe that education is more than a pursuit of grades — it is the discovery of self. 
              Since 1899, our purpose has remained constant: to unlock potential, nurture character, and inspire every learner 
              to strive for excellence in all they do.
            </p>
          </div>
        </section>

        {/* Ethos & Heritage */}
        <section ref={ref} className="py-20 bg-background">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-display text-primary mb-6">Our Heritage</h2>
                <p className="text-muted-foreground font-body leading-relaxed mb-4">
                  Founded in 1899, Lime House School stands among the UK's most respected traditional boarding schools. 
                  Nestled in the beautiful countryside near the Lake District, our heritage reflects over a century of 
                  academic excellence, character development, and community spirit.
                </p>
                <p className="text-muted-foreground font-body leading-relaxed">
                  From our earliest days, we have remained true to one purpose — to educate the whole child: mind, body, and character.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="text-3xl font-display text-primary mb-6">Our Ethos</h2>
                <p className="text-muted-foreground font-body leading-relaxed mb-4">
                  At Lime House School, we believe that education is not just about achievement but about belonging and becoming. 
                  Every pupil is known personally, valued deeply, and encouraged to reach their full potential.
                </p>
                <p className="text-muted-foreground font-body leading-relaxed">
                  We are small enough to care and ambitious enough to excel, providing a safe, inclusive community where 
                  individuality is celebrated and excellence is nurtured.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* History Timeline */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container max-w-4xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-display text-center mb-16">Our History</h2>
            <HistoryTimeline />
          </div>
        </section>

        {/* Headteacher Message */}
        <section className="py-20 bg-cream">
          <div className="container max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-display text-primary text-center mb-10">Welcome from the Headteacher</h2>
            <blockquote className="text-muted-foreground font-body leading-relaxed text-lg italic border-l-4 border-secondary pl-6">
              "Lime House is a school of outstanding potential, its vibrancy and tolerance reflected in each of its pupils. 
              Our values of excellence, integrity and compassion are there for all to see through our daily interactions 
              and commitment to one another. Come and visit us to experience the Lime House way for yourselves; we are ready to welcome you!"
            </blockquote>
            <p className="mt-6 font-display text-primary text-right">
              Mr Michael John Smith B. Phil (Exeter), Cert. Ed
              <br />
              <span className="text-sm text-muted-foreground font-body">Headteacher</span>
            </p>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default About;
