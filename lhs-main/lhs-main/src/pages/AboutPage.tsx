import { Helmet } from "react-helmet-async";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Target, Eye, Heart, Award, Shield, Globe, Users, BookOpen } from "lucide-react";

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Lime House School</title>
        <meta name="description" content="Learn about Lime House School's heritage, values, and commitment to academic excellence since 1899." />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SideActions />
        <AboutHero />
        <AboutIntro />
        <OurAims />
        <AccreditedSection />
        <SafeEnvironment />
        <Footer />
      </main>
    </>
  );
};

function AboutHero() {
  return (
    <section className="relative w-full overflow-hidden" style={{ aspectRatio: '21/9' }}>
      <motion.img
        src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/AboutUSTitle.png"
        alt="About Lime House School"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-cream/80 text-sm tracking-[0.3em] uppercase font-body mb-4"
          >
            Est. 1899
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-cream font-display text-5xl md:text-7xl"
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-cream/90 text-lg md:text-xl font-body mt-6 max-w-2xl mx-auto"
          >
            A caring, expanding and successful school valued by parents, pupils and staff.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function AboutIntro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-cream">
      <div className="container max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-primary/60 text-sm tracking-[0.2em] uppercase font-body mb-4">Our Philosophy</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-primary leading-tight mb-8">
            Education is more than a pursuit of grades — it is the discovery of self.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed max-w-3xl mx-auto">
            Since 1899, our purpose has remained constant: to unlock potential, nurture character, 
            and inspire every learner to strive for excellence in all they do. Education at Lime House 
            is a journey — one filled with curiosity, creativity, and courage.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function OurAims() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const aims = [
    {
      icon: Heart,
      title: "Warm & Inclusive",
      description: "To provide a warm, inclusive environment where every pupil feels safe, valued, and inspired to achieve."
    },
    {
      icon: BookOpen,
      title: "Academic Excellence",
      description: "To promote academic excellence and intellectual curiosity through personalised teaching and a rich, engaging curriculum."
    },
    {
      icon: Shield,
      title: "Character Development",
      description: "To develop a strong sense of integrity, empathy, and resilience, preparing students for life beyond the classroom."
    },
    {
      icon: Award,
      title: "Enrichment & Leadership",
      description: "To offer a wide range of enrichment, leadership, and cultural opportunities, helping students discover passions and purpose."
    },
    {
      icon: Globe,
      title: "Lifelong Learning",
      description: "To cultivate confidence, independence, and a lifelong love of learning, so every Lime House pupil leaves ready to make a meaningful mark on the world."
    }
  ];

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary/60 text-sm tracking-[0.2em] uppercase font-body mb-4">What We Stand For</p>
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">Our Aims</h2>
            <div className="space-y-6">
              {aims.map((aim, index) => (
                <motion.div
                  key={aim.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                    <aim.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-primary mb-1">{aim.title}</h3>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed">{aim.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-card">
              <img
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/About%20Us%20Our%20Aim.jpg"
                alt="Students at Lime House School"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground px-8 py-6 rounded-lg shadow-elegant">
              <p className="font-display text-3xl font-semibold">125+</p>
              <p className="font-body text-sm opacity-90">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AccreditedSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: Award, label: "Fully Independent" },
    { icon: Shield, label: "ISA Associated" },
    { icon: Users, label: "CReSTeD Registered" },
    { icon: Heart, label: "Scholarships Available" },
  ];

  return (
    <section ref={ref} className="py-24 bg-primary text-primary-foreground">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="aspect-video rounded-2xl overflow-hidden">
              <img
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/OurStatus.png"
                alt="Lime House School building"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <p className="text-cream/60 text-sm tracking-[0.2em] uppercase font-body mb-4">Our Status</p>
            <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">
              Accredited, Independent & Proudly Inclusive
            </h2>
            <p className="text-cream/80 font-body text-lg leading-relaxed mb-8">
              Lime House School is a fully independent, co-educational day and boarding school 
              located in the north of Cumbria, near the Lake District and close to the Scottish border. 
              We offer a private education for students aged 7 to 18, supporting both day students and 
              full boarders in a welcoming, inclusive environment.
            </p>
            <p className="text-cream/80 font-body leading-relaxed mb-8">
              Our school is a medium-sized community, which means every student is known and valued. 
              Whether they are with us during the day or living on campus, all students benefit from 
              the care and attention of a close-knit team of staff who are passionate about seeing them succeed.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3"
                >
                  <feature.icon className="w-5 h-5 text-secondary" />
                  <span className="font-body text-sm text-cream">{feature.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SafeEnvironment() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    { title: "Respect", subtitle: "Rights & Responsibilities" },
    { title: "Integrity", subtitle: "Honesty & Trust" },
    { title: "Compassion", subtitle: "Kindness & Empathy" },
    { title: "Excellence", subtitle: "Striving for the Best" },
  ];

  return (
    <section ref={ref} className="py-24 bg-stone-50">
      <div className="container max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary/60 text-sm tracking-[0.2em] uppercase font-body mb-4">Our Community</p>
          <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
            Where Every Child Feels Safe, Valued & Inspired
          </h2>
          <p className="text-lg text-muted-foreground font-body leading-relaxed max-w-3xl mx-auto">
            Our core values guide daily life. We champion kindness, perseverance, independence, and generosity. 
            At Lime House, we care deeply about each individual student. Our friendly community helps students 
            feel seen, supported, and empowered to do their best.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 text-center shadow-card hover:shadow-elegant transition-shadow duration-300"
            >
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="font-display text-xl text-primary mb-1">{value.title}</h3>
              <p className="text-muted-foreground font-body text-sm">{value.subtitle}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-6"
        >
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-primary font-display text-2xl md:text-3xl mb-4">
              A Stunning Location
            </h3>
            <p className="text-muted-foreground font-body leading-relaxed">
              Our stunning location on the edge of the Lake District National Park offers more than just 
              natural beauty; it provides daily opportunities for students to connect with the outdoors, 
              grow in confidence, and enjoy a healthy, balanced lifestyle.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden">
            <img
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/About%20Us%20Where%20every%20child.JPEG"
              alt="Students enjoying outdoor activities"
              className="w-full h-[400px] object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutPage;
