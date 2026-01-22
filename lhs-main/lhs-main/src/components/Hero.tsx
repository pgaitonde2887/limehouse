import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef, useEffect } from "react";

const logo = "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/LHS_Logo_nobg.png";
const videoUrl = "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/LHS_Drone_Web_Compressed.mp4";
const videoPoster = "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/LHS_Drone_Poster.png";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Force video to load and play immediately
    const video = videoRef.current;
    if (video) {
      video.load();
      video.play().catch(() => {
        // Autoplay may be blocked, that's okay
      });
    }
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 bg-primary">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={videoPoster}
          aria-hidden="true"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        {/* School Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <img 
            src={logo} 
            alt="Lime House School Crest" 
            className="w-40 h-40 md:w-52 md:h-52 object-contain"
            loading="eager"
            decoding="async"
          />
          <h1 className="text-cream font-display text-4xl md:text-5xl lg:text-6xl mt-6 tracking-wide">
            Lime House School
          </h1>
          <p className="text-cream/80 text-sm md:text-base tracking-[0.3em] mt-3 font-body uppercase">
            Founded 1899
          </p>
        </motion.div>


        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-12"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 text-cream/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
