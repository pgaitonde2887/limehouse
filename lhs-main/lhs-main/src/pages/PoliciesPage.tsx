import { Helmet } from "react-helmet-async";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { 
  FileText, 
  Download, 
  Mail, 
  Phone, 
  MapPin,
  Shield,
  Users,
  Heart,
  BookOpen,
  Lock,
  AlertTriangle,
  Laptop,
  Building,
  GraduationCap,
  Home,
  ExternalLink
} from "lucide-react";

const PoliciesPage = () => {
  return (
    <>
      <Helmet>
        <title>School Policies | Lime House School</title>
        <meta name="description" content="Access Lime House School policies including safeguarding, admissions, curriculum, and more." />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SideActions />
        <HeroSection />
        <IntroSection />
        <PoliciesListSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
};

function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden" style={{ aspectRatio: '21/9' }}>
      <motion.img
        src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/schoolpoliciesbook.png"
        alt="School Policies"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/40" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-cream/80 text-sm tracking-[0.3em] uppercase font-body mb-4"
          >
            Transparency & Accountability
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-cream font-display text-4xl md:text-6xl"
          >
            School Policies
          </motion.h1>
        </div>
      </div>
    </section>
  );
}

function IntroSection() {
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
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText className="w-8 h-8 text-cream" />
          </div>
          <p className="text-lg text-cream/90 font-body leading-relaxed mb-6">
            On this page, you will find a list of Lime House School policies, available to view and download for your reference. 
            These policies outline our commitment to providing a safe, supportive, and high-quality educational environment.
          </p>
          <a
            href="https://www.limehouseschool.co.uk/policies"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-secondary font-body font-medium hover:underline"
          >
            <Download className="w-5 h-5" />
            Access our complete Policies Index
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function PoliciesListSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const policies = [
    { 
      name: "Admissions Policy", 
      icon: GraduationCap, 
      description: "Guidelines for student enrollment and entry requirements",
      url: "https://www.limehouseschool.co.uk/policies/admissions-policy"
    },
    { 
      name: "Aims of the School", 
      icon: BookOpen, 
      description: "Our educational objectives and guiding principles",
      url: "https://www.limehouseschool.co.uk/policies/aims-of-the-school"
    },
    { 
      name: "Anti-Bullying Policy", 
      icon: Shield, 
      description: "Measures to prevent and address bullying behaviour",
      url: "https://www.limehouseschool.co.uk/policies/anti-bullying-policy"
    },
    { 
      name: "Behaviour Policy", 
      icon: Users, 
      description: "Expectations and standards for student conduct",
      url: "https://www.limehouseschool.co.uk/policies/behaviour-policy"
    },
    { 
      name: "Child Protection (Safeguarding) Policy", 
      icon: Heart, 
      description: "Protecting the welfare and safety of all children",
      url: "https://www.limehouseschool.co.uk/policies/safeguarding-policy"
    },
    { 
      name: "Complaints Procedure Policy", 
      icon: FileText, 
      description: "How to raise and resolve concerns or complaints",
      url: "https://www.limehouseschool.co.uk/policies/complaints-procedure"
    },
    { 
      name: "Curriculum Policy", 
      icon: BookOpen, 
      description: "Our approach to teaching and learning",
      url: "https://www.limehouseschool.co.uk/policies/curriculum-policy"
    },
    { 
      name: "Cyberbullying Policy", 
      icon: Laptop, 
      description: "Addressing online harassment and digital safety",
      url: "https://www.limehouseschool.co.uk/policies/cyberbullying-policy"
    },
    { 
      name: "Data Protection (GDPR) Policy", 
      icon: Lock, 
      description: "How we handle and protect personal data",
      url: "https://www.limehouseschool.co.uk/policies/gdpr-policy"
    },
    { 
      name: "First Aid and Medication Policy", 
      icon: Heart, 
      description: "Medical care and medication administration",
      url: "https://www.limehouseschool.co.uk/policies/first-aid-policy"
    },
    { 
      name: "Health and Safety Policy", 
      icon: Shield, 
      description: "Ensuring a safe environment for all",
      url: "https://www.limehouseschool.co.uk/policies/health-safety-policy"
    },
    { 
      name: "Online Safety Policy", 
      icon: Laptop, 
      description: "Safe use of technology and the internet",
      url: "https://www.limehouseschool.co.uk/policies/online-safety-policy"
    },
    { 
      name: "EAL Provision and Policy", 
      icon: Users, 
      description: "Support for pupils with English as a second language",
      url: "https://www.limehouseschool.co.uk/policies/eal-policy"
    },
    { 
      name: "EHCP Policy", 
      icon: GraduationCap, 
      description: "Support for pupils with Education Health Care Plans",
      url: "https://www.limehouseschool.co.uk/policies/ehcp-policy"
    },
    { 
      name: "Recruitment Policy", 
      icon: Users, 
      description: "Fair and safe recruitment of staff",
      url: "https://www.limehouseschool.co.uk/policies/recruitment-policy"
    },
    { 
      name: "RSE Policy", 
      icon: Heart, 
      description: "Relationships and Sex Education curriculum",
      url: "https://www.limehouseschool.co.uk/policies/rse-policy"
    },
    { 
      name: "Remote Learning Policy", 
      icon: Laptop, 
      description: "Guidelines for online and distance learning",
      url: "https://www.limehouseschool.co.uk/policies/remote-learning-policy"
    },
    { 
      name: "Boarding Principles", 
      icon: Home, 
      description: "Statement of boarding principles and practice",
      url: "https://www.limehouseschool.co.uk/policies/boarding-principles"
    },
    { 
      name: "Website Privacy Policy", 
      icon: Lock, 
      description: "How we use cookies and protect your privacy online",
      url: "https://www.limehouseschool.co.uk/policies/privacy-policy"
    },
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
          <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">School Policies</h2>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto">
            Click on any policy below to view or download. All policies are regularly reviewed 
            and updated to ensure compliance with current regulations.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {policies.map((policy, index) => (
            <motion.a
              key={policy.name}
              href={policy.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.03 * index }}
              className="group bg-white rounded-xl p-5 shadow-sm hover:shadow-card transition-all hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/20 transition-colors">
                  <policy.icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-primary font-semibold mb-1 group-hover:text-secondary transition-colors">
                    {policy.name}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body leading-relaxed">
                    {policy.description}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground/50 group-hover:text-secondary transition-colors flex-shrink-0" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-secondary">
      <div className="container max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-display text-white mb-4">Need More Information?</h2>
          <p className="text-white/80 font-body">
            If you experience any difficulties downloading a document or require additional information, 
            please contact the Main School Office.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid sm:grid-cols-3 gap-6"
        >
          <a
            href="mailto:office@limehouseschool.co.uk"
            className="bg-white rounded-xl p-6 text-center hover:shadow-card transition-all"
          >
            <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <p className="text-primary/60 text-sm font-body mb-1">Email Us</p>
            <p className="text-primary font-body text-sm">office@limehouseschool.co.uk</p>
          </a>

          <a
            href="tel:+441228710225"
            className="bg-white rounded-xl p-6 text-center hover:shadow-card transition-all"
          >
            <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <p className="text-primary/60 text-sm font-body mb-1">Call Us</p>
            <p className="text-primary font-body text-sm">+44 01228 710225</p>
          </a>

          <div className="bg-white rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <p className="text-primary/60 text-sm font-body mb-1">Visit Us</p>
            <p className="text-primary font-body text-sm">Holm Hill, Dalston, Carlisle, CA5 7BX</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default PoliciesPage;
