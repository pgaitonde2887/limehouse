import { useState } from "react";
import { Menu, Search, X, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const navigate = useNavigate();

  const menuItems: Array<{
    label: string;
    href: string;
    children?: Array<{ label: string; href: string }>;
  }> = [
    { label: "Home", href: "/" },
    {
      label: "About Us",
      href: "/about",
      children: [
        { label: "Our History", href: "/about/history" },
        { label: "Welcome from Head Teacher", href: "/about/headteacher" },
        { label: "Mission & Vision", href: "/about/mission-vision" },
        { label: "Policies", href: "/about/policies" },
        { label: "Inspection Report", href: "/about/inspection" },
      ],
    },
    {
      label: "Academics",
      href: "/academics",
      children: [
        { label: "Primary School", href: "/academics/primary" },
        { label: "Senior School", href: "/academics/senior" },
        { label: "Sixth Form", href: "/academics/sixth-form" },
        { label: "Academic Results", href: "/academics/results" },
        { label: "University Destinations", href: "/academics/university-destinations" },
        { label: "SEN", href: "/academics/sen" },
      ],
    },
    {
      label: "Boarding",
      href: "/boarding",
      children: [
        { label: "Boarding Options", href: "/boarding/options" },
        { label: "Boarding Life", href: "/boarding/life" },
        { label: "Pastoral Care", href: "/boarding/pastoral-care" },
        { label: "Meals", href: "/boarding/meals" },
      ],
    },
    {
      label: "Admissions",
      href: "/admissions",
      children: [
        { label: "UK Admissions", href: "/admissions/uk" },
        { label: "International Admissions", href: "/admissions/international" },
        { label: "Scholarships & Fees", href: "/admissions/scholarships-fees" },
        { label: "Term Dates", href: "/admissions/term-dates" },
      ],
    },
    {
      label: "Life at Lime House",
      href: "/life-at-lime-house",
      children: [
        { label: "School Stories", href: "/life-at-lime-house/stories" },
        { label: "Sports", href: "/life-at-lime-house/sport" },
        { label: "Extracurricular Activities", href: "/life-at-lime-house/extracurricular" },
        { label: "Music & Creative Arts", href: "/life-at-lime-house/music-arts" },
        { label: "Duke of Edinburgh", href: "/life-at-lime-house/duke-of-edinburgh" },
        { label: "Student Wellbeing", href: "/life-at-lime-house/student-wellbeing" },
      ],
    },
    { label: "International Summer School", href: "/summer-school" },
    { label: "News & Events", href: "/news-events" },
    {
      label: "Virtual Tour",
      href: "https://www.limehouseschool.co.uk/virtualtour/index.htm",
    },
    { label: "Contact", href: "/#footer" },
    { label: "Parents Login Portal", href: "/#parents-portal" },
  ];

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    if (href.startsWith("/#")) {
      navigate("/");
      setTimeout(() => {
        const element = document.querySelector(href.replace("/", ""));
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else if (href.startsWith("http://") || href.startsWith("https://")) {
      window.open(href, "_blank", "noreferrer");
    } else {
      navigate(href);
    }
  };

  const toggleExpanded = (label: string) => {
    setExpanded((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <>
      <header className="fixed top-0 right-0 z-50 p-6 flex items-center gap-4">
        <button
          onClick={() => setIsSearchOpen(true)}
          className="w-12 h-12 rounded-full bg-secondary/90 backdrop-blur-sm flex items-center justify-center text-secondary-foreground hover:bg-secondary transition-all duration-300 shadow-elegant"
          aria-label="Search"
        >
          <Search className="w-5 h-5" />
        </button>
        <button
          onClick={() => setIsMenuOpen(true)}
          className="w-12 h-12 rounded-full bg-secondary/90 backdrop-blur-sm flex items-center justify-center text-secondary-foreground hover:bg-secondary transition-all duration-300 shadow-elegant"
          aria-label="Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Right Sidebar Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-[99] bg-black/40 backdrop-blur-sm"
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              className="fixed top-0 right-0 bottom-0 z-[100] w-full max-w-md bg-primary shadow-2xl overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-primary border-b border-primary-foreground/10 px-6 py-4 flex items-center justify-between">
                <span className="font-display text-primary-foreground text-lg tracking-wider">Menu</span>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation */}
              <nav className="px-6 py-6">
                {menuItems.map((item) => {
                  const isOpen = Boolean(expanded[item.label]);
                  const hasChildren = Boolean(item.children?.length);

                  return (
                    <div key={item.label} className="border-b border-primary-foreground/10 last:border-b-0">
                      <div className="flex items-center justify-between py-4">
                        <button
                          onClick={() => handleNavClick(item.href)}
                          className="text-base font-display text-primary-foreground hover:text-secondary transition-colors tracking-wider"
                        >
                          {item.label}
                        </button>
                        {hasChildren && (
                          <button
                            type="button"
                            onClick={() => toggleExpanded(item.label)}
                            className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
                            aria-label={isOpen ? `Collapse ${item.label}` : `Expand ${item.label}`}
                            aria-expanded={isOpen}
                          >
                            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                          </button>
                        )}
                      </div>

                      <AnimatePresence>
                        {hasChildren && isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-4 pb-4 flex flex-col gap-2">
                              {item.children!.map((child) => (
                                <button
                                  key={child.label}
                                  onClick={() => handleNavClick(child.href)}
                                  className="text-left text-sm font-body text-primary-foreground/70 hover:text-secondary py-2 px-3 rounded-lg hover:bg-primary-foreground/5 transition-colors"
                                >
                                  {child.label}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>

              {/* Footer */}
              <div className="px-6 py-6 border-t border-primary-foreground/10 mt-auto">
                <a
                  href="tel:+441228710225"
                  className="block text-primary-foreground/70 text-sm font-body hover:text-secondary transition-colors mb-2"
                >
                  +44 (0) 1228 710225
                </a>
                <a
                  href="mailto:admissions@limehouseschool.co.uk"
                  className="block text-primary-foreground/70 text-sm font-body hover:text-secondary transition-colors"
                >
                  admissions@limehouseschool.co.uk
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="h-full flex flex-col items-center justify-center px-6"
            >
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-muted/80 transition-colors"
                aria-label="Close search"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="w-full max-w-2xl">
                <input
                  type="text"
                  placeholder="Search..."
                  autoFocus
                  className="w-full text-3xl md:text-4xl font-display bg-transparent border-b-2 border-primary pb-4 outline-none placeholder:text-muted-foreground/50"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
