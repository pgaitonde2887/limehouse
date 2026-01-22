import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import SideActions from "@/components/SideActions";
import Footer from "@/components/Footer";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | Lime House School</title>
        <meta name="description" content="Get in touch with Lime House School. Contact our admissions team for enquiries about our programmes." />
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
              src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/About%20Us%20Banner%20Image.png"
              alt="Contact Us"
              className="w-full h-full object-cover"
              loading="eager"
              decoding="async"
              fetchPriority="high"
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
                <Mail className="w-10 h-10 sm:w-12 sm:h-12 text-secondary mx-auto mb-3 md:mb-4" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-cream mb-3 md:mb-4">
                  Contact Us
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-body text-cream">
                  We'd love to hear from you
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Connect with a Representative */}
        <section className="py-8 md:py-12 bg-secondary">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="text-2xl md:text-3xl font-display text-white mb-6">
                Connect with a Representative
              </h2>
              <div className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary font-display rounded-full shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="#25D366"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span className="text-lg">+44 7344 054504</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-12 md:py-16 lg:py-24 bg-cream">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="text-4xl md:text-5xl font-display text-primary mb-6">
                Get in Touch
              </h2>
              <p className="text-lg font-body text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
                Whether you have questions about admissions, programmes, or would like to arrange a visit, 
                our team is here to help. We look forward to welcoming you to Lime House School.
              </p>
              <div className="flex flex-col items-center gap-4">
                <a 
                  href="tel:+441228710225"
                  className="inline-flex items-center justify-center gap-3 text-primary hover:text-secondary transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span className="font-body text-lg">+44 (0) 1228 710225</span>
                </a>
                <a 
                  href="mailto:admissions@limehouseschool.co.uk"
                  className="inline-flex items-center justify-center gap-3 text-primary hover:text-secondary transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span className="font-body text-lg">admissions@limehouseschool.co.uk</span>
                </a>
                <div className="inline-flex items-center justify-center gap-3 text-primary">
                  <MapPin className="w-5 h-5" />
                  <span className="font-body text-lg">Holm Hill, Dalston, Carlisle, CA5 7BX</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default ContactPage;
