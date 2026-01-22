import { useState, useMemo } from "react";
import { Menu, Search, X, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Searchable pages data
const searchablePages = [
  { title: "Home", href: "/", keywords: "home main welcome lime house school" },
  { title: "About Us", href: "/about", keywords: "about history mission vision values" },
  { title: "Our History", href: "/about/history", keywords: "history 1899 heritage tradition timeline" },
  { title: "Head Teacher", href: "/about/headteacher", keywords: "head teacher headmaster principal welcome message" },
  { title: "Mission & Vision", href: "/about/mission-vision", keywords: "mission vision values goals objectives" },
  { title: "Policies", href: "/about/policies", keywords: "policies rules regulations documents" },
  { title: "Inspection Report", href: "/about/inspection", keywords: "inspection ofsted report rating" },
  { title: "Academics", href: "/academics", keywords: "academics education curriculum learning" },
  { title: "Primary School", href: "/academics/primary", keywords: "primary school junior years 3 4 5 6 ages 7-11" },
  { title: "Senior School", href: "/academics/senior", keywords: "senior school secondary gcse years 7-11 ages 11-16" },
  { title: "Sixth Form", href: "/academics/sixth-form", keywords: "sixth form a-level years 12 13 ages 16-18 university" },
  { title: "Academic Results", href: "/academics/results", keywords: "results grades achievements gcse a-level" },
  { title: "University Destinations", href: "/academics/university-destinations", keywords: "university destinations oxford cambridge russell group" },
  { title: "SEN Support", href: "/academics/sen", keywords: "sen special educational needs learning support dyslexia" },
  { title: "Boarding", href: "/boarding", keywords: "boarding residential accommodation houses" },
  { title: "Boarding Options", href: "/boarding/options", keywords: "boarding options full weekly flexi day" },
  { title: "Boarding Life", href: "/boarding/life", keywords: "boarding life activities evening weekend" },
  { title: "Pastoral Care", href: "/boarding/pastoral-care", keywords: "pastoral care wellbeing support houseparents" },
  { title: "Meals", href: "/boarding/meals", keywords: "meals food dining catering nutrition halal vegetarian" },
  { title: "Admissions", href: "/admissions", keywords: "admissions apply registration enrolment" },
  { title: "UK Admissions", href: "/admissions/uk", keywords: "uk admissions british students domestic" },
  { title: "International Admissions", href: "/admissions/international", keywords: "international admissions overseas visa tier 4" },
  { title: "Scholarships & Fees", href: "/admissions/scholarships-fees", keywords: "scholarships fees bursaries financial aid tuition" },
  { title: "Term Dates", href: "/admissions/term-dates", keywords: "term dates calendar holidays half term" },
  { title: "Life at Lime House", href: "/life-at-lime-house", keywords: "life activities extracurricular clubs" },
  { title: "School Stories", href: "/life-at-lime-house/stories", keywords: "stories news achievements success students" },
  { title: "Sports", href: "/life-at-lime-house/sport", keywords: "sports football rugby cricket tennis athletics" },
  { title: "Extracurricular", href: "/life-at-lime-house/extracurricular", keywords: "extracurricular activities clubs societies" },
  { title: "Music & Creative Arts", href: "/life-at-lime-house/music-arts", keywords: "music art drama creative performing arts" },
  { title: "Duke of Edinburgh", href: "/life-at-lime-house/duke-of-edinburgh", keywords: "duke of edinburgh dofe award bronze silver gold" },
  { title: "Student Wellbeing", href: "/life-at-lime-house/student-wellbeing", keywords: "wellbeing mental health support counselling" },
  { title: "International Summer School", href: "/summer-school", keywords: "summer school international programme english language" },
  { title: "Contact", href: "/contact", keywords: "contact email phone address location" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const navigate = useNavigate();

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return searchablePages.filter(
      page => 
        page.title.toLowerCase().includes(query) || 
        page.keywords.toLowerCase().includes(query)
    ).slice(0, 8);
  }, [searchQuery]);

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
        { label: "Pathways to Prestigious Universities", href: "/academics/university-destinations" },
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
    // { label: "News & Events", href: "/news-events" }, // Hidden temporarily
    {
      label: "Virtual Tour",
      href: "https://www.limehouseschool.co.uk/virtualtour/index.htm",
    },
    { label: "Contact", href: "/contact" },
    { label: "Parents Login Portal", href: "https://limehouseportal.engagehosted.com/Login.aspx?ReturnUrl=%2fdefault.aspx" },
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
      <header className="fixed top-0 right-0 z-50 p-4 sm:p-6 flex items-center gap-2 sm:gap-4">
        <button
          onClick={() => setIsSearchOpen(true)}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary/90 backdrop-blur-sm flex items-center justify-center text-secondary-foreground hover:bg-secondary transition-all duration-300 shadow-elegant"
          aria-label="Search"
        >
          <Search className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
        <button
          onClick={() => setIsMenuOpen(true)}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary/90 backdrop-blur-sm flex items-center justify-center text-secondary-foreground hover:bg-secondary transition-all duration-300 shadow-elegant"
          aria-label="Menu"
        >
          <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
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
              className="fixed top-0 right-0 bottom-0 z-[100] w-full sm:max-w-md bg-primary shadow-2xl overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-primary border-b border-primary-foreground/10 px-4 sm:px-6 py-4 flex items-center justify-end">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation */}
              <nav className="px-4 sm:px-6 py-4 sm:py-6">
                {menuItems.map((item) => {
                  const isOpen = Boolean(expanded[item.label]);
                  const hasChildren = Boolean(item.children?.length);

                  return (
                    <div key={item.label} className="border-b border-primary-foreground/10 last:border-b-0">
                      <div className="flex items-center justify-between py-3">
                        <button
                          onClick={() => handleNavClick(item.href)}
                          className="text-xs font-display text-primary-foreground hover:text-secondary transition-colors tracking-widest uppercase"
                          style={{ letterSpacing: '0.12em' }}
                        >
                          {item.label}
                        </button>
                        {hasChildren && (
                          <button
                            type="button"
                            onClick={() => toggleExpanded(item.label)}
                            className="w-7 h-7 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
                            aria-label={isOpen ? `Collapse ${item.label}` : `Expand ${item.label}`}
                            aria-expanded={isOpen}
                          >
                            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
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
                            <div className="pl-4 pb-3 flex flex-col gap-1">
                              {item.children!.map((child) => (
                                <button
                                  key={child.label}
                                  onClick={() => handleNavClick(child.href)}
                                  className="text-left text-xs font-body text-primary-foreground/70 hover:text-secondary py-1 px-2 rounded-lg hover:bg-primary-foreground/5 transition-colors uppercase tracking-widest"
                                  style={{ letterSpacing: '0.10em' }}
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
              <div className="px-4 sm:px-6 py-4 sm:py-6 border-t border-primary-foreground/10 mt-auto">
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
              className="h-full flex flex-col items-center pt-20 md:pt-32 px-4 sm:px-6"
            >
              <button
                onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-muted/80 transition-colors"
                aria-label="Close search"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <div className="w-full max-w-2xl">
                <input
                  type="text"
                  placeholder="Search..."
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xl sm:text-2xl md:text-3xl lg:text-4xl font-display bg-transparent border-b-2 border-primary pb-4 outline-none placeholder:text-muted-foreground/50"
                />
                
                {/* Search Results */}
                {searchQuery.trim() && (
                  <div className="mt-8 space-y-2">
                    {searchResults.length > 0 ? (
                      searchResults.map((result) => (
                        <motion.button
                          key={result.href}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          onClick={() => {
                            navigate(result.href);
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="w-full text-left p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                        >
                          <span className="font-display text-lg text-primary">{result.title}</span>
                          <span className="block text-sm text-muted-foreground mt-1">{result.href}</span>
                        </motion.button>
                      ))
                    ) : (
                      <p className="text-muted-foreground text-center py-8">No results found for "{searchQuery}"</p>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
