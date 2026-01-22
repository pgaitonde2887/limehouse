import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const logo = "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/LHS_Logo_nobg.png";

const footerLinks = [
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Boarding", href: "/boarding" },
  { label: "Virtual Tour", href: "https://www.limehouseschool.co.uk/virtualtour/index.htm", external: true },
  { label: "Contact", href: "/admissions" },
];

const Footer = () => {
  return (
    <>
    <footer id="footer" className="bg-primary text-primary-foreground py-12 md:py-16">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Logo & About */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <img src={logo} alt="Lime House School Logo" className="w-12 h-12 md:w-14 md:h-14 object-contain" loading="lazy" decoding="async" />
              <div>
                <h3 className="font-display text-lg md:text-xl">Lime House School</h3>
                <p className="text-xs text-primary-foreground/60 font-body">Est. 1899</p>
              </div>
            </div>
            <p className="text-primary-foreground/70 font-body text-sm leading-relaxed">
              A traditional British boarding school in the beautiful Cumbrian countryside, 
              inspiring excellence from Primary to Sixth Form.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-base md:text-lg mb-4 md:mb-6 text-secondary">Quick Links</h4>
            <nav className="grid grid-cols-2 gap-2 md:gap-3">
              {footerLinks.map((link) => (
                link.external ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-foreground/70 hover:text-secondary transition-colors font-body text-sm"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-secondary transition-colors font-body text-sm"
                  >
                    {link.label}
                  </Link>
                )
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-base md:text-lg mb-4 md:mb-6 text-secondary">Contact Us</h4>
            <div className="space-y-3 md:space-y-4">
              <a href="tel:+441228710225" className="flex items-center gap-3 text-primary-foreground/70 hover:text-secondary transition-colors font-body text-sm">
                <Phone className="w-4 h-4" />
                +44 (0) 1228 710225
              </a>
              <a href="mailto:admissions@limehouseschool.co.uk" className="flex items-center gap-3 text-primary-foreground/70 hover:text-secondary transition-colors font-body text-sm">
                <Mail className="w-4 h-4" />
                admissions@limehouseschool.co.uk
              </a>
              <div className="flex items-start gap-3 text-primary-foreground/70 font-body text-sm">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>Holm Hill, Dalston,<br />Carlisle, CA5 7BX</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="pt-6 md:pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/limehouseschool/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground/60 hover:text-secondary transition-colors font-body text-sm"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/p/Lime-House-School-100087187012676/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground/60 hover:text-secondary transition-colors font-body text-sm"
            >
              Facebook
            </a>
            <a
              href="https://x.com/LimeHouseSchool"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground/60 hover:text-secondary transition-colors font-body text-sm"
            >
              Twitter
            </a>
          </div>
          <p className="text-primary-foreground/50 font-body text-xs">
            © {new Date().getFullYear()} Lime House School. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
    
    {/* Accreditation Section */}
    <div className="bg-white py-8 md:py-12">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6">
        <img 
          src="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/Footer%20Accredition.png" 
          alt="Accreditations" 
          className="mx-auto max-w-full h-auto"
          loading="lazy"
        />
      </div>
    </div>
    </>
  );
};

export default Footer;
