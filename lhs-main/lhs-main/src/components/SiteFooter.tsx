const logo = "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/LHS_Logo_nobg.png";

const SiteFooter = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img
                src={logo}
                alt="Lime House School Logo"
                className="w-14 h-14 object-contain"
              />
              <div>
                <h3 className="font-display text-xl">Lime House School</h3>
                <p className="text-xs text-primary-foreground/60 font-body">
                  Est. 1899
                </p>
              </div>
            </div>
            <p className="text-primary-foreground/70 font-body text-sm leading-relaxed">
              A traditional British boarding school in the beautiful Cumbrian
              countryside, inspiring excellence from Primary to Sixth Form.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6 text-secondary">
              Contact
            </h4>
            <div className="space-y-3 font-body text-sm text-primary-foreground/70">
              <a
                href="tel:+441228710225"
                className="block hover:text-secondary transition-colors"
              >
                +44 (0) 1228 710225
              </a>
              <a
                href="mailto:admissions@limehouseschool.co.uk"
                className="block hover:text-secondary transition-colors"
              >
                admissions@limehouseschool.co.uk
              </a>
              <a
                href="mailto:office@limehouseschool.co.uk"
                className="block hover:text-secondary transition-colors"
              >
                office@limehouseschool.co.uk
              </a>
              <div>Holm Hill, Dalston, Carlisle, CA5 7BX</div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6 text-secondary">
              Social
            </h4>
            <div className="space-y-3 font-body text-sm">
              <a
                href="https://www.instagram.com/limehouseschool/"
                target="_blank"
                rel="noreferrer"
                className="block text-primary-foreground/70 hover:text-secondary transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/p/Lime-House-School-100087187012676/"
                target="_blank"
                rel="noreferrer"
                className="block text-primary-foreground/70 hover:text-secondary transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://x.com/LimeHouseSchool"
                target="_blank"
                rel="noreferrer"
                className="block text-primary-foreground/70 hover:text-secondary transition-colors"
              >
                X
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 font-body text-xs">
            © {new Date().getFullYear()} Lime House School. All rights reserved.
          </p>
          <a
            href="https://www.limehouseschool.co.uk/virtualtour/index.htm"
            target="_blank"
            rel="noreferrer"
            className="text-primary-foreground/60 hover:text-secondary transition-colors font-body text-xs"
          >
            Virtual Tour
          </a>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
