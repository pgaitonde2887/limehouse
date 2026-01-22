import { Helmet } from "react-helmet-async";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { 
  FileCheck, 
  Download, 
  ExternalLink,
  Award,
  CheckCircle,
  Calendar,
  Shield,
  Users,
  Heart,
  GraduationCap,
  Star
} from "lucide-react";

const InspectionPage = () => {
  return (
    <>
      <Helmet>
        <title>Inspection Reports | Lime House School</title>
        <meta name="description" content="View Lime House School's inspection reports from the Independent Schools Inspectorate (ISI) and CReSTeD." />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SideActions />
        <HeroSection />
        <IntroSection />
        <ReportsSection />
        <StaffSection />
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
        src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/inspection.png"
        alt="Inspection Reports"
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
            Quality & Standards
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-cream font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Inspection Reports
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
    <section ref={ref} className="py-12 md:py-16 bg-primary">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileCheck className="w-8 h-8 text-secondary" />
          </div>
          <p className="text-lg text-cream/90 font-body leading-relaxed mb-6">
            As an independent school, Lime House is regulated and inspected by the 
            <span className="text-secondary font-semibold"> Independent Schools Inspectorate (ISI)</span>. 
            Our inspection reports demonstrate our commitment to providing the highest standards of education, 
            welfare, and safeguarding for all our pupils.
          </p>
          <a
            href="https://www.isi.net/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-secondary font-body font-medium hover:underline"
          >
            Learn more about ISI
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ReportsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const reports = [
    {
      title: "ISI School Inspection Report 2024",
      year: "2024",
      description: "Our most recent comprehensive inspection covering all aspects of school life.",
      badge: "Latest",
      url: "https://www.limehouseschool.co.uk/inspection/isi-2024"
    },
    {
      title: "ISI School Inspection Report 2021",
      year: "2021",
      description: "Focused compliance inspection during the pandemic period.",
      url: "https://www.limehouseschool.co.uk/inspection/isi-2021"
    },
    {
      title: "ISI School Inspection Report 2020",
      year: "2020",
      description: "Regulatory compliance inspection assessing key standards.",
      url: "https://www.limehouseschool.co.uk/inspection/isi-2020"
    },
    {
      title: "ISI School Inspection Report 2017",
      year: "2017",
      description: "Full educational quality and compliance inspection.",
      url: "https://www.limehouseschool.co.uk/inspection/isi-2017"
    },
    {
      title: "CReSTeD Inspection Report",
      year: "",
      description: "Specialist inspection for dyslexia and specific learning difficulties provision.",
      badge: "Specialist",
      url: "https://www.limehouseschool.co.uk/inspection/crested"
    },
  ];

  return (
    <section ref={ref} className="py-12 md:py-16 lg:py-20 bg-cream">
      <div className="container max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">School Inspection Reports</h2>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto">
            Access our inspection reports to learn about our standards, achievements, and areas of excellence 
            as assessed by independent inspectors.
          </p>
        </motion.div>

        <div className="space-y-4">
          {reports.map((report, index) => (
            <motion.a
              key={report.title}
              href={report.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group flex items-center gap-6 bg-white rounded-xl p-6 shadow-sm hover:shadow-card transition-all hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/20 transition-colors">
                {report.year ? (
                  <span className="font-display text-xl text-primary group-hover:text-secondary transition-colors">{report.year}</span>
                ) : (
                  <Award className="w-8 h-8 text-primary group-hover:text-secondary transition-colors" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-display text-lg text-primary group-hover:text-secondary transition-colors">
                    {report.title}
                  </h3>
                  {report.badge && (
                    <span className="px-2 py-0.5 bg-secondary/20 text-secondary text-xs font-body rounded-full">
                      {report.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground font-body">
                  {report.description}
                </p>
              </div>
              <div className="flex items-center gap-2 text-primary/50 group-hover:text-secondary transition-colors">
                <Download className="w-5 h-5" />
                <span className="text-sm font-body hidden sm:inline">View Report</span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Key Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6"
        >
          <div className="bg-white rounded-xl p-6 text-center shadow-sm">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-display text-primary mb-2">Fully Compliant</h3>
            <p className="text-sm text-muted-foreground font-body">Meeting all regulatory standards</p>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-sm">
            <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-display text-primary mb-2">Safeguarding</h3>
            <p className="text-sm text-muted-foreground font-body">Strong safeguarding practices</p>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display text-primary mb-2">Quality Education</h3>
            <p className="text-sm text-muted-foreground font-body">High educational standards</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StaffSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const staffValues = [
    { icon: GraduationCap, title: "Academic Excellence", description: "Dedicated to fostering the highest standards of learning" },
    { icon: Heart, title: "Nurturing Care", description: "Creating a supportive environment for every child" },
    { icon: Users, title: "Collaborative Spirit", description: "Working together to achieve shared goals" },
    { icon: Star, title: "Continuous Growth", description: "Investing in professional development" },
  ];

  return (
    <section ref={ref} className="py-12 md:py-16 lg:py-20 bg-stone-50">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-secondary text-sm tracking-[0.2em] uppercase font-body mb-4">The Heart of Our School</p>
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">Our Staff</h2>
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-8">
              At Lime House School, our staff is the heartbeat of our vibrant community. Committed to fostering 
              academic excellence and personal growth, each member brings unique talents and a shared passion 
              for nurturing our students.
            </p>
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-8">
              We believe in investing in our educators, ensuring they have the tools and support they need to 
              inspire and guide their students effectively. From dedicated teachers to supportive administrative 
              personnel, our team works collaboratively to create a nurturing environment where every child can thrive.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {staffValues.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-display text-primary text-sm font-semibold">{value.title}</h3>
                    <p className="text-xs text-muted-foreground font-body">{value.description}</p>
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
                src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/ourstaff.png"
                alt="Our dedicated staff"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-secondary text-secondary-foreground px-6 py-4 rounded-lg shadow-card">
              <p className="font-display text-2xl font-semibold">50+</p>
              <p className="font-body text-sm">Dedicated Staff</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-12 md:py-16 lg:py-20 bg-secondary">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-display text-white mb-6">
            See Our Standards in Action
          </h2>
          <p className="text-lg text-white/80 font-body mb-8 max-w-2xl mx-auto">
            Our inspection reports tell part of the story. Visit us to experience firsthand the quality 
            of education and care we provide at Lime House School.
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
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-body font-medium hover:bg-white/90 transition-colors"
            >
              Virtual Tour
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default InspectionPage;
