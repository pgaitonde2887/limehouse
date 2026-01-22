import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Star, Trophy, Award, Quote, ArrowRight } from "lucide-react";

const stories = [
  {
    title: "Angelica's Gold Award",
    description: "Angelica proudly earned a gold award in the global Junior Maths Challenge, showcasing exceptional talent and global excellence.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Anan%20Liu.JPEG",
    category: "Academic Achievement",
    imagePosition: "object-top",
  },
  {
    title: "Neave's Equestrian Excellence",
    description: "Neave combines her Lime House education with elite horse-riding, competing successfully while balancing academics — a true champion both in and out of the saddle.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Neave.jpg",
    category: "Sports & Passion",
    imagePosition: "object-center",
  },
  {
    title: "Year 7 Fundraiser Success",
    description: "Year 7 students raised money for Hospice at Home through a bake sale, demonstrating kindness, initiative, and community spirit.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Ellie%20and%20Jess.PNG",
    category: "Community Spirit",
    imagePosition: "object-center",
  },
  {
    title: "Creative Writing Award",
    description: "A Year 9 student won third place in a national creative writing competition, celebrated for exceptional imagination and skill.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Table%20Tennis.JPG",
    category: "Creative Arts",
    imagePosition: "object-center",
  },
  {
    title: "Alex's Environmental Impact",
    description: "Alex launched an eco-initiative reducing school plastic waste by 30%, inspiring students and earning a regional sustainability award.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Rider.jpg",
    category: "Leadership & Initiative",
    imagePosition: "object-top",
  },
  {
    title: "Robotics Team Victory",
    description: "The Lime House Robotics Team won the regional championship, showcasing innovation, teamwork, and technical excellence.",
    image: "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Robotics.png",
    category: "STEM Excellence",
    imagePosition: "object-center",
  },
];

const SchoolStoriesPage = () => {
  return (
    <>
      <Helmet>
        <title>School Stories | Life at Lime House | Lime House School</title>
        <meta name="description" content="Discover inspiring stories of achievement, creativity, and community spirit from Lime House School." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Celebrating%20Achievement%20Title.jpg"
              alt="School Stories"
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
                <Star className="w-10 h-10 sm:w-12 sm:h-12 text-secondary mx-auto mb-3 md:mb-4" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  School Stories
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-white max-w-3xl mx-auto">
                  Celebrating achievements and inspiring journeys
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Leadership Thought */}
        <section className="py-12 md:py-16 lg:py-20 bg-cream">
          <div className="container max-w-5xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-lg relative"
            >
              <Quote className="absolute top-6 left-6 w-12 h-12 text-secondary/20" />
              <div className="text-center pt-8">
                <p className="text-xl md:text-2xl font-body text-primary italic leading-relaxed mb-6">
                  "At Lime House, we believe every student has a story of potential waiting to be told. 
                  We're proud to celebrate the achievements, large and small, that make each journey unique. 
                  These stories reflect the resilience, creativity, and heart that define our community."
                </p>
                <div className="inline-block">
                  <p className="font-display text-primary">James Ireland</p>
                  <p className="text-sm text-muted-foreground">Head Teacher</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Stories */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container max-w-6xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <Trophy className="w-10 h-10 text-secondary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-primary mb-4">
                Our Student Achievements
              </h2>
              <p className="text-lg font-body text-muted-foreground max-w-3xl mx-auto">
                Every day brings new achievements at Lime House. Here are just a few of the stories 
                that showcase the talent, dedication, and spirit of our students.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {stories.map((story, index) => (
                <motion.article
                  key={story.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-cream rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={story.image}
                      alt={story.title}
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${story.imagePosition}`}
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-secondary text-white text-xs font-display rounded-full">
                        {story.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl text-primary mb-3 group-hover:text-secondary transition-colors">
                      {story.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground">
                      {story.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Share Your Story */}
        <section className="py-12 md:py-16 lg:py-20 bg-primary">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Award className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display text-cream mb-4">
                Have a Story to Share?
              </h2>
              <p className="text-lg font-body text-cream/90 mb-8 max-w-2xl mx-auto">
                We love celebrating our students' achievements. If you have a story of success, 
                creativity, or community spirit, we'd love to hear about it.
              </p>
              <a
                href="mailto:office@limehouseschool.co.uk?subject=School Story Submission"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white font-display rounded-full hover:bg-secondary/90 transition-colors"
              >
                Share Your Story
                <ArrowRight className="w-5 h-5" />
              </a>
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
                Be Part of Our Story
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join a community where every student is encouraged to discover their potential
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

export default SchoolStoriesPage;
