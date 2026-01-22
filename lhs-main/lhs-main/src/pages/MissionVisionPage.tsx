import { Helmet } from "react-helmet-async";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { 
  Target, 
  Globe, 
  Shield, 
  Heart, 
  Diamond, 
  Users, 
  Lightbulb, 
  Clock, 
  Award,
  Handshake,
  BookOpen,
  Star
} from "lucide-react";

const MissionVisionPage = () => {
  return (
    <>
      <Helmet>
        <title>Mission & Vision | Lime House School</title>
        <meta name="description" content="Our mission is to inspire every student to achieve excellence academically, socially, and personally within a supportive, inclusive environment." />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SideActions />
        <HeroSection />
        <MissionVisionSection />
        <CoreValuesIntro />
        <IntegritySection />
        <CompassionSection />
        <ExcellenceSection />
        <CTASection />
        <Footer />
      </main>
    </>
  );
};

function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden" style={{ aspectRatio: '21/9' }}>
      <motion.img
        src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Our%20Mission%20Vision%20Title.JPG"
        alt="Mission & Vision"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/40" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <span className="text-secondary text-lg md:text-xl font-body tracking-wide">Integrity</span>
            <span className="text-cream/60">•</span>
            <span className="text-secondary text-lg md:text-xl font-body tracking-wide">Compassion</span>
            <span className="text-cream/60">•</span>
            <span className="text-secondary text-lg md:text-xl font-body tracking-wide">Excellence</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-cream font-display text-4xl md:text-6xl"
          >
            Mission & Vision
          </motion.h1>
        </div>
      </div>
    </section>
  );
}

function MissionVisionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-cream">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl p-8 md:p-10 shadow-card relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary to-secondary/50" />
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center">
                <Target className="w-7 h-7 text-secondary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-display text-primary">Our Mission</h2>
            </div>
            <p className="text-muted-foreground font-body text-lg leading-relaxed">
              To inspire every student to achieve excellence academically, socially, and personally 
              within a supportive, inclusive environment that values each individual's strengths 
              and aspirations.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 md:p-10 shadow-card relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary/50" />
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                <Globe className="w-7 h-7 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-display text-primary">Our Vision</h2>
            </div>
            <p className="text-muted-foreground font-body text-lg leading-relaxed">
              To be a school where every learner is known, valued, and supported to thrive — 
              developing into confident global citizens who make a positive difference to the world.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CoreValuesIntro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 bg-primary">
      <div className="container max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-cream/60 text-sm tracking-[0.2em] uppercase font-body mb-4">The Foundation of Our Community</p>
          <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">Our Core Values</h2>
          <p className="text-cream/80 font-body text-lg max-w-2xl mx-auto">
            At Lime House School, our values of Integrity, Compassion, and Excellence guide everything we do — 
            from how we teach and learn to how we treat one another.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center gap-8 mt-10"
        >
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-3">
              <Shield className="w-8 h-8 text-secondary" />
            </div>
            <span className="text-cream font-display text-lg">Integrity</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-3">
              <Heart className="w-8 h-8 text-secondary" />
            </div>
            <span className="text-cream font-display text-lg">Compassion</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-3">
              <Diamond className="w-8 h-8 text-secondary" />
            </div>
            <span className="text-cream font-display text-lg">Excellence</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function IntegritySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const traits = [
    { icon: Star, title: "Initiative", description: "Students take ownership of their goals and work independently to achieve them." },
    { icon: Handshake, title: "Truthfulness", description: "Trust is built on honesty — a cornerstone of our school values." },
    { icon: Users, title: "Culture", description: "Students contribute to a respectful, encouraging school environment." },
    { icon: BookOpen, title: "Engagement", description: "Active involvement builds confidence, connection, and learning." },
    { icon: Shield, title: "Resilience", description: "Pupils learn to face challenges calmly and bounce back stronger." },
    { icon: Heart, title: "Service", description: "Thoughtful actions and support towards others strengthen our community spirit." },
  ];

  return (
    <section ref={ref} className="py-20 bg-stone-50">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center">
                <Shield className="w-7 h-7 text-cream" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display text-primary">Integrity</h2>
            </div>
            <p className="text-xl text-muted-foreground font-body leading-relaxed mb-8">
              Integrity means doing the right thing, being honest, dependable, and true to one's values 
              — even when no one is watching. Our students lead by example through their words and actions.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {traits.map((trait, index) => (
                <motion.div
                  key={trait.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="bg-white rounded-xl p-4 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <trait.icon className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-display text-primary font-semibold">{trait.title}</h3>
                      <p className="text-sm text-muted-foreground font-body">{trait.description}</p>
                    </div>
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
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-elegant">
              <img
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Our%20Mission%20Vision%20ICE.jpg"
                alt="Students demonstrating integrity"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-secondary text-secondary-foreground px-6 py-4 rounded-lg shadow-card">
              <p className="font-display text-xl font-semibold">⚖️</p>
              <p className="font-body text-sm">Doing the right thing</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CompassionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const traits = [
    { icon: Heart, title: "Empathy", description: "Every student is heard with openness and understanding." },
    { icon: Users, title: "Care", description: "Simple acts of support and encouragement strengthen our school community." },
    { icon: Handshake, title: "Support", description: "Students look out for one another and lend help when needed." },
    { icon: Star, title: "Encouragement", description: "We take pride in recognising and rejoicing in each other's achievements." },
    { icon: Globe, title: "Inclusion", description: "Every newcomer is greeted warmly and made to feel part of the family." },
    { icon: Award, title: "Respect", description: "Students assist and engage positively, showing appreciation for their teachers' efforts." },
  ];

  return (
    <section ref={ref} className="py-20 bg-cream">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-elegant">
              <img
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Compassion.png"
                alt="Students showing compassion"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground px-6 py-4 rounded-lg shadow-card">
              <p className="font-display text-xl font-semibold">💖</p>
              <p className="font-body text-sm">Caring for others</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center">
                <Heart className="w-7 h-7 text-secondary-foreground" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display text-primary">Compassion</h2>
            </div>
            <p className="text-xl text-muted-foreground font-body leading-relaxed mb-8">
              We encourage our students to care for others and foster a supportive community 
              built on empathy and respect. Kindness is at the heart of everything we do.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {traits.map((trait, index) => (
                <motion.div
                  key={trait.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="bg-white rounded-xl p-4 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <trait.icon className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-display text-primary font-semibold">{trait.title}</h3>
                      <p className="text-sm text-muted-foreground font-body">{trait.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ExcellenceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const traits = [
    { icon: Award, title: "Pride", description: "Students act as ambassadors of Lime House." },
    { icon: BookOpen, title: "Focus", description: "Each pupil approaches learning with attention, curiosity, and commitment." },
    { icon: Shield, title: "Determination", description: "We encourage persistence and courage to overcome challenges and reach ambitious goals." },
    { icon: Users, title: "Engagement", description: "Every voice matters — students share ideas and support peers in discussions." },
    { icon: Lightbulb, title: "Innovation", description: "Original thinking and imagination are celebrated in academics, arts, and beyond." },
    { icon: Star, title: "Commitment", description: "Consistent attendance reflects reliability and dedication to learning." },
    { icon: BookOpen, title: "Readiness", description: "Students take responsibility for their learning through thorough preparation and organisation." },
    { icon: Clock, title: "Discipline", description: "Being on time shows respect for others and readiness to learn." },
    { icon: Handshake, title: "Collaboration", description: "Working together builds confidence and collective success." },
    { icon: Award, title: "Leadership", description: "Students are encouraged to guide, question, and share insights thoughtfully." },
  ];

  return (
    <section ref={ref} className="py-20 bg-stone-50">
      <div className="container max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center">
              <Diamond className="w-7 h-7 text-secondary-foreground" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">Excellence</h2>
          <p className="text-xl text-muted-foreground font-body leading-relaxed max-w-3xl mx-auto">
            We believe in setting high expectations and celebrating achievements in every aspect of school life. 
            Excellence is not just about results — it's about effort, growth, and striving to be the best version of yourself.
          </p>
        </motion.div>

        {/* Image and Traits Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-elegant">
              <img
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Excellence.png"
                alt="Students demonstrating excellence"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-secondary text-secondary-foreground px-6 py-4 rounded-lg shadow-card">
              <p className="font-display text-xl font-semibold">💎</p>
              <p className="font-body text-sm">Striving for the best</p>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {traits.map((trait, index) => (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.05 * index }}
                className="bg-white rounded-xl p-5 shadow-sm hover:shadow-card transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <trait.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-display text-primary font-semibold mb-1">{trait.title}</h3>
                    <p className="text-xs text-muted-foreground font-body leading-relaxed">{trait.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-primary">
      <div className="container max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">
            Join Our Values-Driven Community
          </h2>
          <p className="text-lg text-cream/80 font-body mb-8 max-w-2xl mx-auto">
            At Lime House School, our values aren't just words on a page — they're lived every day by our students, 
            staff, and families. Come and see how we put Integrity, Compassion, and Excellence into action.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/admissions"
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-full font-body font-medium hover:bg-secondary/90 transition-colors"
            >
              Apply Now
            </a>
            <a
              href="https://www.limehouseschool.co.uk/virtualtour/index.htm"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 text-cream px-8 py-4 rounded-full font-body font-medium hover:bg-white/20 transition-colors"
            >
              Virtual Tour
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default MissionVisionPage;
