import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Music, Palette, MicVocal, Piano, ArrowRight, Star } from "lucide-react";

const instruments = [
  "Piano",
  "Guitar",
  "Violin",
  "Drums",
  "Flute",
  "Clarinet",
  "Saxophone",
  "Trumpet",
  "Singing",
  "Ukulele",
];

const MusicCreativeArtsPage = () => {
  return (
    <>
      <Helmet>
        <title>Music & Creative Arts | Life at Lime House | Lime House School</title>
        <meta name="description" content="Express creativity through music, art, and drama at Lime House School." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/music%20banner.png"
              alt="Music & Creative Arts"
              className="w-full h-full object-cover object-top"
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
                <Music className="w-10 h-10 sm:w-12 sm:h-12 text-secondary mx-auto mb-3 md:mb-4" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  Music & Creative Arts
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-white max-w-3xl mx-auto">
                  Express creativity through music, art, and drama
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
              <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                At Lime House, creativity is celebrated every day. Our vibrant Music and Arts programme 
                gives students the opportunity to explore their talents, express themselves, and build 
                confidence through performance, practice, and play. From first-time learners to accomplished 
                performers, there's space for everyone to shine.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Music Tuition */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Piano className="w-10 h-10 text-primary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  Music Tuition
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Students can take individual or group lessons in a wide range of instruments, 
                  taught by experienced peripatetic music teachers. Whether starting from scratch 
                  or preparing for graded exams, our music programme supports every stage of learning.
                </p>
                <div className="flex flex-wrap gap-2">
                  {instruments.map((instrument, index) => (
                    <motion.span
                      key={instrument}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="px-4 py-2 bg-cream rounded-full text-sm font-body text-primary"
                    >
                      {instrument}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Music%20Title%201.jpg"
                  alt="Music Tuition"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Performances */}
        <section className="py-12 md:py-16 lg:py-20 bg-primary">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-2xl overflow-hidden shadow-xl order-2 md:order-1"
              >
                <img
                  src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Music%20Events.jpg"
                  alt="Music Performances"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="order-1 md:order-2"
              >
                <MicVocal className="w-10 h-10 text-secondary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-cream mb-6">
                  Performances & Concerts
                </h2>
                <p className="font-body text-cream/90 leading-relaxed mb-4">
                  Throughout the year, students have the opportunity to perform in concerts, 
                  assemblies, and special events. These moments build confidence, celebrate 
                  progress, and bring our community together.
                </p>
                <p className="font-body text-cream/90 leading-relaxed">
                  Highlights include the annual Christmas concert, end-of-term showcases, 
                  and informal lunchtime recitals where students of all abilities can share 
                  their musical journey.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Art & Design */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Palette className="w-10 h-10 text-primary mb-4" />
                <h2 className="text-3xl md:text-4xl font-display text-primary mb-6">
                  Art & Design
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  Our Art & Design programme encourages students to explore a wide range of 
                  media and techniques. From drawing and painting to sculpture, printmaking, 
                  and digital design, students develop their creative voice and visual literacy.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Student artwork is displayed throughout the school, celebrating creativity 
                  and inspiring others. Art competitions and exhibitions provide additional 
                  opportunities to showcase talent.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Art%20Design.jpg"
                    alt="Art & Design"
                    className="w-full h-48 md:h-64 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Art%20and%20Design.jpg"
                    alt="Art & Design"
                    className="w-full h-48 md:h-64 object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Drama */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-cream rounded-2xl p-8 md:p-12"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <Star className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-2xl md:text-3xl font-display text-primary mb-4">
                    Drama & Theatre
                  </h3>
                  <p className="font-body text-muted-foreground leading-relaxed mb-4">
                    Drama at Lime House builds confidence, creativity, and collaboration. 
                    Students explore performance through class activities, clubs, and 
                    school productions.
                  </p>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    Annual school productions bring the community together, with students 
                    involved in acting, stage management, costume, and set design. It's a 
                    highlight of the Lime House calendar.
                  </p>
                </div>
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <img
                    src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Drama%20%26%20Theater.JPEG"
                    alt="Drama & Theatre"
                    className="w-full h-full object-cover aspect-[4/3]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Express Yourself at Lime House
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Discover your creative potential in our supportive, inspiring environment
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
                  to="/life-at-lime-house"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
                >
                  Explore Life at Lime House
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

export default MusicCreativeArtsPage;
