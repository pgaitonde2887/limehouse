import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { GraduationCap, BookOpen, Brain, Globe, Heart, Award, ArrowRight, CheckCircle, ChevronDown, ExternalLink } from "lucide-react";
import { useState } from "react";

const ks3Subjects = {
  core: [
    { name: "English", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/English7_9_2023.pdf" },
    { name: "Mathematics", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Mathematics7_9.pdf" },
    { name: "Science", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Science7_9.pdf" },
  ],
  additional: [
    { name: "Art", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Art7_9v2.pdf" },
    { name: "ICT", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/ICT7_9.pdf" },
    { name: "Drama", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Drama7_9v2.pdf" },
    { name: "Food & Nutrition", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Food7-9.pdf" },
    { name: "Forest School", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/ForestSchool7_9.pdf" },
    { name: "Geography", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Geography7-9.pdf" },
    { name: "History", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/History7-9.pdf" },
    { name: "French", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/French7_9.pdf" },
    { name: "Spanish", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Spanish7_9.pdf" },
    { name: "Music", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Music7_9.pdf" },
    { name: "PE and Games", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/PE7_9.pdf" },
    { name: "Religious Education", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/RE7-9.pdf" },
  ]
};

const ks4Core = [
  { name: "English Language", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/English10_11_2023.pdf" },
  { name: "English Literature", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/English10_11_2023.pdf" },
  { name: "English as a Second Language", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/E2L10_11.pdf" },
  { name: "Mathematics (Higher)", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/MathsH10_11.pdf" },
  { name: "Mathematics (Foundation)", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/MathsF10_11.pdf" },
  { name: "Science", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Science10-11.pdf" },
];

const ks4OptionsBookletUrl = "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/GCSE%20OPTIONS%202025-26.pdf";

const ks4Options = [
  { name: "Business Studies", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Business10_11.pdf" },
  { name: "Creative iMedia (ICT)", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/ICT10_11.pdf" },
  { name: "Drama", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Drama10_11v2.pdf" },
  { name: "Fine Art", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/ART10_11.pdf" },
  { name: "Food & Nutrition", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Food10_11.pdf" },
  { name: "French", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/French10_11v2.pdf" },
  { name: "Geography", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Geography10_11.pdf" },
  { name: "History", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/History10_11.pdf" },
  { name: "Music", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Music10_11.pdf" },
  { name: "Performing Arts", url: null },
  { name: "Spanish", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Spanish10_11v2.pdf" },
  { name: "Sports Studies", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Sport10_11.pdf" },
  { name: "Statistics", url: "https://www.limehouseschool.co.uk/uploads/Curriculum%20documents/Statistics10_11.pdf" },
];

const whyChoose = [
  { title: "Academic Excellence", description: "A curriculum that blends rigour, creativity, and relevance", icon: Award },
  { title: "Dedicated Teachers", description: "Subject specialists passionate about student growth", icon: GraduationCap },
  { title: "Individualised Pathways", description: "Flexible subject options tailored to interests and goals", icon: BookOpen },
  { title: "Global Outlook", description: "EAL and international programmes for the wider world", icon: Globe },
  { title: "Strong Transition", description: "Clear progression from KS3 through GCSEs to Sixth Form", icon: ArrowRight },
];

const SeniorSchoolPage = () => {
  const [expandedSection, setExpandedSection] = useState<string | null>("ks3");

  return (
    <>
      <Helmet>
        <title>Senior School | Lime House School</title>
        <meta name="description" content="Senior School at Lime House (Ages 11-16) - Empowering minds and inspiring futures through excellent teaching and a rigorous curriculum." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Senior%20School%20Banner%20Image.png"
              alt="Senior School at Lime House"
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
                <p className="text-lg md:text-xl font-body text-secondary mb-2">Ages 11–16</p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  Senior School
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-cream">
                  Empowering Minds. Inspiring Futures.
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
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed mb-6">
                The Senior School at Lime House provides a stimulating and rigorous academic environment designed 
                to challenge, engage, and inspire students. Through excellent teaching and a carefully structured 
                curriculum, we nurture independent thinkers who develop confidence, curiosity, and a lifelong love of learning.
              </p>
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                Our aim is to ensure every pupil leaves Lime House with strong academic foundations, personal resilience, 
                and the skills to excel in Higher Education and future careers.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Academic Life */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                  <BookOpen className="w-8 h-8 text-secondary" />
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-primary">Academic Life</h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  The Senior School years form a vital bridge between primary learning and advanced, specialised study. 
                  From Year 7 to Year 13, students are taught by subject specialists who combine expert knowledge 
                  with engaging, practical teaching.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  We provide a broad and balanced curriculum at Key Stage 3 (Years 7–9), which develops into a 
                  more tailored and specialised programme at Key Stage 4 (Years 10–11) and Sixth Form (Years 12–13).
                </p>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Academic independence, critical thinking, and intellectual curiosity are central to every lesson. 
                  Pupils are encouraged to explore ideas, challenge themselves, and take responsibility for their learning.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="rounded-xl md:rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Senior%20School%20Academic%20Life.JPG"
                  alt="Academic Life"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Key Stages Accordion */}
        <section className="py-12 md:py-16 lg:py-20 bg-primary">
          <div className="container max-w-5xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 md:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-cream mb-3 md:mb-4">
                Our Curriculum
              </h2>
              <p className="text-lg font-body text-cream/80">
                Click to explore each Key Stage
              </p>
            </motion.div>

            {/* KS3 Accordion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <button
                onClick={() => setExpandedSection(expandedSection === "ks3" ? null : "ks3")}
                className="w-full flex items-center justify-between p-6 bg-white rounded-xl shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                    <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-display text-primary">Key Stage 3 (Years 7–9)</h3>
                    <p className="font-body text-muted-foreground">Laying the Foundation for GCSE Success</p>
                  </div>
                </div>
                <ChevronDown className={`w-6 h-6 text-primary transition-transform ${expandedSection === "ks3" ? "rotate-180" : ""}`} />
              </button>
              {expandedSection === "ks3" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white rounded-b-xl px-6 pb-6 -mt-2 pt-4 shadow-lg"
                >
                  <p className="font-body text-muted-foreground mb-6">
                    At Key Stage 3, students experience a broad curriculum designed to develop their knowledge, 
                    creativity, and problem-solving skills.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-display text-primary mb-3">Core Subjects</h4>
                      <div className="flex flex-wrap gap-2">
                        {ks3Subjects.core.map(subject => (
                          <a 
                            key={subject.name} 
                            href={subject.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 rounded-full text-sm font-body transition-colors cursor-pointer"
                          >
                            {subject.name}
                          </a>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-display text-primary mb-3">Additional Subjects</h4>
                      <div className="flex flex-wrap gap-2">
                        {ks3Subjects.additional.map(subject => (
                          <a 
                            key={subject.name} 
                            href={subject.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-full text-sm font-body transition-colors cursor-pointer"
                          >
                            {subject.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="font-body text-muted-foreground text-sm mt-4 italic">
                    Each subject is taught by experienced specialists who aim to spark a passion for learning 
                    and prepare pupils for informed subject choices at GCSE.
                  </p>
                </motion.div>
              )}
            </motion.div>

            {/* KS4 Accordion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <button
                onClick={() => setExpandedSection(expandedSection === "ks4" ? null : "ks4")}
                className="w-full flex items-center justify-between p-6 bg-white rounded-xl shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-display text-primary">Key Stage 4 (Years 10–11)</h3>
                    <p className="font-body text-muted-foreground">Focused Learning, Broader Horizons</p>
                  </div>
                </div>
                <ChevronDown className={`w-6 h-6 text-primary transition-transform ${expandedSection === "ks4" ? "rotate-180" : ""}`} />
              </button>
              {expandedSection === "ks4" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white rounded-b-xl px-6 pb-6 -mt-2 pt-4 shadow-lg"
                >
                  <p className="font-body text-muted-foreground mb-6">
                    At Key Stage 4, pupils begin their GCSE and IGCSE journey. They continue to study compulsory 
                    core subjects and select additional subjects tailored to their interests and future goals.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-display text-primary mb-3">Core Curriculum</h4>
                      <div className="flex flex-wrap gap-2">
                        {ks4Core.map(subject => (
                          <a 
                            key={subject.name} 
                            href={subject.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-full text-sm font-body transition-colors cursor-pointer"
                          >
                            {subject.name}
                          </a>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-display text-primary mb-3">
                        Optional Subjects (3 choices) - <a href={ks4OptionsBookletUrl} target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">Options Booklet</a>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {ks4Options.map(subject => (
                          subject.url ? (
                            <a 
                              key={subject.name} 
                              href={subject.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-100 text-purple-700 hover:bg-purple-200 rounded-full text-sm font-body transition-colors cursor-pointer"
                            >
                              {subject.name}
                            </a>
                          ) : (
                            <span key={subject.name} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-body">
                              {subject.name}
                            </span>
                          )
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="font-body text-muted-foreground text-sm mt-4 italic">
                    Our flexible subject pathways allow pupils to develop strengths in both academic and creative 
                    disciplines, ensuring well-rounded preparation for Sixth Form and university study.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>

        {/* EAL Support Section */}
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/English%20EAL.png"
                  alt="EAL Support"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-8 h-8 text-secondary" />
                  <h2 className="text-3xl md:text-4xl font-display text-primary">English as an Additional Language (EAL) Support</h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  We recognise that some pupils may require additional English support. Our EAL programme 
                  offers targeted teaching integrated into English, MFL, and other lessons until students 
                  achieve the proficiency needed for independent study.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  Our specialist EAL teachers work closely with classroom teachers to ensure international 
                  students receive the support they need to thrive academically and socially. Small group 
                  sessions and one-to-one support are available where needed.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 font-body text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    Integrated support within mainstream classes
                  </li>
                  <li className="flex items-center gap-2 font-body text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    Small group and one-to-one sessions
                  </li>
                  <li className="flex items-center gap-2 font-body text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    IELTS preparation for Sixth Form students
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* PSHE Programme Section */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Heart className="w-8 h-8 text-secondary" />
                  <h2 className="text-3xl md:text-4xl font-display text-primary">Personal, Social and Health Education (PSHE)</h2>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  All pupils participate in a structured PSHE programme designed to promote wellbeing, 
                  moral understanding, and life skills. Topics include citizenship, healthy lifestyles, 
                  relationships, and digital responsibility.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  Our PSHE curriculum is carefully planned to support students' personal development 
                  at each stage of their education, helping them become confident, responsible, and 
                  caring members of society.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 font-body text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    Age-appropriate relationships and health education
                  </li>
                  <li className="flex items-center gap-2 font-body text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    Digital citizenship and online safety
                  </li>
                  <li className="flex items-center gap-2 font-body text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    Mental health awareness and wellbeing strategies
                  </li>
                </ul>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Senior%20School%20PSHE.jpg"
                  alt="PSHE Programme"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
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
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Senior%20School%20Why%20choose.jpg"
                  alt="Why Choose Lime House Senior School"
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
                  Why Choose Lime House Senior School?
                </h2>
                <div className="space-y-4">
                  {whyChoose.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-display text-primary">{item.title}</h3>
                        <p className="font-body text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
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
                Ready to Excel?
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join a community where academic excellence meets personal growth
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
                  to="/academics/sixth-form"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  Explore Sixth Form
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

export default SeniorSchoolPage;
