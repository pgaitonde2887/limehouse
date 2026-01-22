import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useState } from "react";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
const primaryHeaderImage = "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/primaryheader.png";
import seniorImage from "@/assets/senior-science.jpg";
import sixthFormImage from "@/assets/sixth-form.jpg";

const tabs = [
  {
    id: "primary",
    label: "Primary (7-11)",
    title: "The Primary School at Lime House",
    subtitle: "Building Bright Foundations for Lifelong Learning",
    image: primaryHeaderImage,
    description: "At Lime House School, our Primary Department provides a nurturing and stimulating environment where curiosity, creativity, and confidence flourish. Our curriculum blends the best of British academic tradition with a modern, personalised approach.",
    subjects: ["English", "Mathematics", "Science", "History", "Geography", "Design & Technology", "PE & Swimming", "Music", "Art & Craft", "Computing", "German", "Food Technology"],
    features: [
      "Small classes with individual attention",
      "Holistic learning approach",
      "Expert teachers with specialist support",
      "Seamless transition to Senior School",
    ],
  },
  {
    id: "senior",
    label: "Senior (11-16)",
    title: "Senior School at Lime House",
    subtitle: "Empowering Minds. Inspiring Futures.",
    image: seniorImage,
    description: "The Senior School at Lime House provides a stimulating and rigorous academic environment designed to challenge, engage, and inspire students. Through excellent teaching and a carefully structured curriculum, we nurture independent thinkers.",
    subjects: ["English", "Mathematics", "Science", "Art", "ICT", "Drama", "Food & Nutrition", "Geography", "History", "French", "Spanish", "Music", "PE & Games", "Religious Education"],
    features: [
      "Subject specialist teachers",
      "GCSE and IGCSE pathways",
      "Strong transition to Sixth Form",
    ],
    eal: {
      title: "English as an Additional Language (EAL) Support",
      content: `Our EAL programme is designed to help students whose first language is not English to develop the language skills necessary for academic success and full participation in school life. Specialist teachers provide tailored support, small group and one-to-one lessons, and integration with mainstream classes.`
    },
    pshe: {
      title: "Personal, Social and Health Education (PSHE)",
      content: `PSHE is a vital part of the Senior School curriculum, supporting students' personal development, wellbeing, and preparation for adult life. Our programme covers topics such as relationships, health, citizenship, and digital literacy, delivered in a supportive and age-appropriate way.`
    },
  },
  {
    id: "sixthform",
    label: "Sixth Form (16-18)",
    title: "Sixth Form at Lime House",
    subtitle: "Ambition. Independence. University Success.",
    image: sixthFormImage,
    description: "The Sixth Form at Lime House School offers students the opportunity to specialise, excel, and prepare confidently for university and life beyond. Students are encouraged to develop independence, leadership, and ambition.",
    subjects: ["Accounting", "Biology", "Business Studies", "Chemistry", "Economics", "Fine Art", "Food Science", "Further Maths", "History", "ICT", "Mathematics", "Media Studies", "Physics", "Psychology", "Sport", "IELTS"],
    features: [
      "A-Level programmes",
      "Extended Project Qualification (EPQ)",
      "Duke of Edinburgh Award",
      "LAMDA Public Speaking",
    ],
  },
];

const Academics = () => {
  const [activeTab, setActiveTab] = useState("primary");
  const activeContent = tabs.find((t) => t.id === activeTab)!;

  return (
    <>
      <Helmet>
        <title>Academics | Lime House School</title>
        <meta name="description" content="Discover academic excellence at Lime House School - Primary, Senior and Sixth Form education with outstanding GCSE and A-Level results." />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <SideActions />

        {/* Hero */}
        <section className="relative h-[50vh] w-full overflow-hidden">
          <img src={activeContent.image} alt={activeContent.title} className="w-full h-full object-cover transition-all duration-700" />
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.h1
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display text-cream text-center"
            >
              Academics
            </motion.h1>
          </div>
        </section>

        {/* Tab Navigation */}
        <section className="bg-primary py-4 sticky top-0 z-30">
          <div className="container max-w-4xl mx-auto px-6">
            <div className="flex justify-center gap-2 md:gap-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 font-body text-sm md:text-base transition-all duration-300 rounded-full ${
                    activeTab === tab.id
                      ? "bg-secondary text-secondary-foreground"
                      : "text-primary-foreground/70 hover:text-primary-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-cream">
          <div className="container max-w-6xl mx-auto px-6">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-3">{activeContent.title}</h2>
                <p className="text-xl font-display text-secondary italic">{activeContent.subtitle}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-start">
                <div>
                  <p className="text-muted-foreground font-body leading-relaxed mb-8">
                    {activeContent.description}
                  </p>

                  <h3 className="font-display text-xl text-primary mb-4">Key Features</h3>
                  <ul className="space-y-3">
                    {activeContent.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 font-body text-muted-foreground">
                        <span className="w-2 h-2 bg-secondary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* EAL and PSHE sections for Senior School */}
                  {activeTab === "senior" && (
                    <>
                      <div className="mt-10">
                        <h3 className="font-display text-xl text-primary mb-2">{tabs[1].eal.title}</h3>
                        <p className="font-body text-muted-foreground leading-relaxed">{tabs[1].eal.content}</p>
                      </div>
                      <div className="mt-8">
                        <h3 className="font-display text-xl text-primary mb-2">{tabs[1].pshe.title}</h3>
                        <p className="font-body text-muted-foreground leading-relaxed">{tabs[1].pshe.content}</p>
                      </div>
                    </>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-xl text-primary mb-4">Subjects Offered</h3>
                  <div className="flex flex-wrap gap-2">
                    {activeContent.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="px-4 py-2 bg-background rounded-full font-body text-sm text-foreground border border-border"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Promise Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container max-w-3xl mx-auto px-6 text-center">
            <h3 className="text-2xl font-display mb-6 text-secondary">Our Promise</h3>
            <p className="font-body text-lg leading-relaxed text-primary-foreground/80">
              We believe in more than just exam results — we believe in educating the whole child. 
              Through personalised teaching, pastoral care, and a culture of excellence, Lime House School 
              nurtures learners who are curious, confident, and ready to make their mark on the world.
            </p>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default Academics;
