import { Helmet } from "react-helmet-async";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Quote, GraduationCap, Heart, Globe, Shield } from "lucide-react";

const HeadTeacherPage = () => {
  return (
    <>
      <Helmet>
        <title>Welcome from the Head Teacher | Lime House School</title>
        <meta name="description" content="A welcome message from Mr Michael John Smith, Head Teacher of Lime House School." />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SideActions />
        <HeroSection />
        <MessageSection />
        <ValuesSection />
        <CTASection />
        <Footer />
      </main>
    </>
  );
};

function HeroSection() {
  return (
    <section className="relative w-full min-h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden">
      <motion.img
        src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/welcome.png"
        alt="Head Teacher"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/40" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center px-4 sm:px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-cream/80 text-xs sm:text-sm tracking-[0.3em] uppercase font-body mb-3 md:mb-4"
          >
            A Message From Our Head
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-cream font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Welcome to Lime House
          </motion.h1>
        </div>
      </div>
    </section>
  );
}

function MessageSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-12 md:py-16 lg:py-20 bg-cream">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Head Teacher Photo & Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <div className="sticky top-24">
              <div className="relative">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-elegant">
                  <img
                    src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Head%20Teacher.jpg"
                    alt="Mr Michael John Smith - Head Teacher"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-secondary text-secondary-foreground px-6 py-4 rounded-lg shadow-card">
                  <p className="font-display text-lg font-semibold">Mr Michael John Smith</p>
                  <p className="font-body text-sm opacity-90">Head Teacher</p>
                </div>
              </div>
              
              <div className="mt-12 bg-white rounded-xl p-6 shadow-card">
                <p className="font-body text-sm text-muted-foreground mb-2">Qualifications</p>
                <p className="font-display text-primary">B. Phil (Exeter), Cert. Ed</p>
              </div>
            </div>
          </motion.div>

          {/* Message Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 space-y-8"
          >
            <div className="flex items-start gap-4">
              <Quote className="w-12 h-12 text-secondary flex-shrink-0 rotate-180" />
              <p className="text-2xl md:text-3xl font-display text-primary leading-relaxed italic">
                Lime House is a school of outstanding potential, its vibrancy and tolerance reflected in each of its pupils.
              </p>
            </div>

            <div className="space-y-6 text-muted-foreground font-body leading-relaxed text-lg italic">
              <p>
                Lime House School was founded in 1899 and has enjoyed the beautiful grounds of its present 
                location near Carlisle since 1946. It genuinely offers the best of both worlds: a rural 
                environment with ease of access to the city centre, areas of outstanding natural beauty 
                and good transport links to the UK's major airports.
              </p>

              <p>
                A fully independent, co-educational boarding and day school, Lime House provides a quality, 
                affordable education for pupils from seven to eighteen years of age.
              </p>

              <p>
                As headteacher, I am committed to ensuring every pupil receives the best possible academic 
                experience while also developing into a responsible and caring global citizen. Together with 
                the dedicated staff, the high standards already established in the school will be further 
                enhanced for the benefit of the whole school community.
              </p>

              <p>
                Student safeguarding and personal development will always be central to the school's aims 
                and procedures. The curriculum encourages breadth of academic achievement, reflected in the 
                excellent external exam results of pupils year on year.
              </p>

              <p>
                We provide support and guidance to ensure that every student has a curriculum that matches 
                their future aspirations and develops the skills and passions they have. Super-curricular 
                opportunities develop skills of teambuilding, leadership, empathy and, crucially, kindness 
                and respect for others.
              </p>

              <div className="bg-primary/5 rounded-xl p-6 border-l-4 border-secondary">
                <p className="text-primary font-display text-xl leading-relaxed">
                  Our values of excellence, integrity and compassion are there for all to see through our 
                  daily interactions and commitment to one another.
                </p>
              </div>

              <p>
                Come and visit us to experience the Lime House way for yourselves; we are ready to welcome you!
              </p>
            </div>

            <div className="pt-6 border-t border-primary/10">
              <p className="font-display text-xl text-primary">Mr Michael John Smith</p>
              <p className="font-body text-muted-foreground">B. Phil (Exeter), Cert. Ed</p>
              <p className="font-body text-secondary font-medium mt-1">Head Teacher, Lime House School</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ValuesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    {
      icon: GraduationCap,
      title: "Academic Excellence",
      description: "Encouraging breadth of academic achievement with excellent external exam results year on year."
    },
    {
      icon: Shield,
      title: "Safeguarding",
      description: "Student safeguarding and personal development are central to our aims and procedures."
    },
    {
      icon: Heart,
      title: "Kindness & Respect",
      description: "Developing skills of teambuilding, leadership, empathy, kindness and respect for others."
    },
    {
      icon: Globe,
      title: "Global Citizens",
      description: "Developing responsible and caring global citizens ready to make a positive difference."
    },
  ];

  return (
    <section ref={ref} className="py-12 md:py-16 lg:py-20 bg-primary">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-cream/60 text-sm tracking-[0.2em] uppercase font-body mb-4">What We Stand For</p>
          <h2 className="text-3xl md:text-4xl font-display text-cream">
            Our Core Commitments
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/15 transition-colors"
            >
              <div className="w-14 h-14 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <value.icon className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="font-display text-lg text-cream mb-2">{value.title}</h3>
              <p className="text-cream/70 font-body text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-12 md:py-16 lg:py-20 bg-stone-50">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
            Experience the Lime House Way
          </h2>
          <p className="text-lg text-muted-foreground font-body mb-8 max-w-2xl mx-auto">
            We invite you to visit our campus, meet our community, and discover what makes Lime House School truly special.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/admissions"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-body font-medium hover:bg-primary/90 transition-colors"
            >
              Book a Visit
            </a>
            <a
              href="https://www.limehouseschool.co.uk/virtualtour/index.htm"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-full font-body font-medium hover:bg-secondary/90 transition-colors"
            >
              Virtual Tour
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeadTeacherPage;
