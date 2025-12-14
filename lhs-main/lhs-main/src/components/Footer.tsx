import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer id="footer" className="bg-primary text-primary-foreground py-16">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="Lime House School Logo" className="w-14 h-14 object-contain" />
              <div>
                <h3 className="font-display text-xl">Lime House School</h3>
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
            <h4 className="font-display text-lg mb-6 text-secondary">Quick Links</h4>
            <nav className="grid grid-cols-2 gap-3">
              {["About Us", "Academics", "Admissions", "Boarding", "Virtual Tour", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(" ", "-")}`}
                  className="text-primary-foreground/70 hover:text-secondary transition-colors font-body text-sm"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg mb-6 text-secondary">Contact Us</h4>
            <div className="space-y-4">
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
        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-4">
            {["Instagram", "Facebook", "Twitter"].map((social) => (
              <a
                key={social}
                href={`#${social.toLowerCase()}`}
                className="text-primary-foreground/60 hover:text-secondary transition-colors font-body text-sm"
              >
                {social}
              </a>
            ))}
          </div>
          <p className="text-primary-foreground/50 font-body text-xs">
            © {new Date().getFullYear()} Lime House School. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
