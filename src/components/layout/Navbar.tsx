import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX, HiChevronDown, HiSearch } from "react-icons/hi";
import { FaBriefcase, FaVideo, FaUsers, FaFileAlt, FaBuilding, FaChartLine, FaHandshake, FaMicrochip, FaGlobe } from "react-icons/fa";
import { TbInfinity, TbRocket, TbStar } from "react-icons/tb";
import useAppStore from "../../store/useAppStore";
import { openWhatsApp } from "../../utils/whatsapp";
import { Link, useNavigate, useLocation } from "react-router-dom";

// Enhanced Dropdown structures - Corporate Level
const aboutDropdown = [
  { label: "Company Profile", href: "/company-profile", icon: FaBuilding },
  { label: "Leadership", href: "/leadership", icon: TbStar },
  { label: "Mission / Vision / Quality", href: "/mission", icon: TbRocket },
  { label: "Team Members", href: "/team", icon: TbInfinity },
  { label: "Service Models", href: "/service-model", icon: FaGlobe },
  { label: "Industries We Serve", href: "/industries-to-serve", icon: FaHandshake },
];

const  portfolioDropdown = [
  { label: "Projects", href: "/projects", icon: FaMicrochip },
  { label: "Demo Videos", href: "#cloud", icon: FaBuilding },
  { label: "Our Clients", href: "/clients", icon: FaChartLine },
  { label: "Case Studies", href: "/case-studies", icon: FaFileAlt },
];

// const insightsDropdown = [
  
//   { label: "Whitepapers", href: "#whitepapers"  , icon: FaFileAlt },
//   { label: "Blog & News", href: "#blog", icon: FaFileAlt },
//   { label: "Events & Webinars", href: "#events", icon: FaFileAlt },
// ];


const navLinks = [
  { label: "Home", href: "/", hasDropdown: false },
  { label: "About", href: "#about", hasDropdown: true, dropdownItems: aboutDropdown, megaMenu: true },
  { label: "Services", href: "/services", hasDropdown: false },
  { label: "Portfolio", href: "#industries", hasDropdown: true, dropdownItems: portfolioDropdown },
  // { label: "Insights", href: "#insights", hasDropdown: true, dropdownItems: insightsDropdown },
  { label: "Careers", href: "/careers", hasDropdown: false },

];

export default function Navbar() {
  const { isScrolled, setIsScrolled, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useAppStore();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("home");
  const [searchOpen, setSearchOpen] = useState(false);
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const navigate = useNavigate();
  const location = useLocation();

  // Scroll to top or hash on location change
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const timer = setTimeout(() => {
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 150);
        return () => clearTimeout(timer);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname, location.hash]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  // Scroll spy for active section highlighting
  useEffect(() => {
    const sections = navLinks.map(link => link.href.substring(1)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -20% 0px" }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Scroll handler for navbar background
  useEffect(() => {
    const fn = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, [setIsScrolled]);

  // Outside click detection for dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (openDropdown) {
        const dropdownElement = dropdownRefs.current[openDropdown];
        if (dropdownElement && !dropdownElement.contains(event.target as Node)) {
          setOpenDropdown(null);
        }
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [openDropdown]);

  const handleDropdownToggle = (label: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenDropdown(openDropdown === label ? null : label);
  };

  // Smooth scroll and client-side navigation function
  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    closeMobileMenu();
    setOpenDropdown(null);

    if (href.startsWith("/")) {
      navigate(href);
    } else if (href.startsWith("#")) {
      const targetId = href.substring(1);
      if (location.pathname !== "/") {
        navigate("/" + href);
      } else {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    }
  };

  return (
    <>
    

      {/* Main Navigation */}
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-400 ${
          isScrolled 
            ? "bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] py-2" 
            : "bg-white/98 backdrop-blur-sm border-b border-gray-100 py-3"
        }`}
        style={{ top: isScrolled ? "0" : "36px" }}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 flex items-center justify-between">
          {/* Logo - Image Based */}
          <a 
            href="#home" 
            onClick={(e) => smoothScroll(e, "#home")}
            className="flex items-center gap-2 group"
          >
            <img 
              src="/image/logo 4.png" 
              alt="Fidelsya" 
              className="h-10 md:h-12 w-auto object-contain hover:opacity-80 transition-opacity duration-300"
            />
          </a>

          {/* Desktop Navigation - Corporate Style */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                ref={(el) => {
                  if (link.hasDropdown) dropdownRefs.current[link.label] = el;
                }}
                className="relative"
              >
                {link.hasDropdown ? (
                  <button
                    onClick={(e) => handleDropdownToggle(link.label, e)}
                    className={`flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 px-4 py-2.5 rounded-lg hover:bg-gray-50 ${
                      activeSection === link.href.substring(1)
                        ? "text-blue-700 bg-blue-50/50"
                        : "text-gray-700 hover:text-blue-700"
                    }`}
                  >
                    {link.label}
                    <HiChevronDown
                      className={`text-sm transition-transform duration-250 ${
                        openDropdown === link.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <a
                    href={link.href}
                    onClick={(e) => smoothScroll(e, link.href)}
                    className={`relative text-sm font-semibold transition-all duration-200 px-4 py-2.5 rounded-lg hover:bg-gray-50 inline-block ${
                      activeSection === link.href.substring(1)
                        ? "text-blue-700 bg-blue-50/50"
                        : "text-gray-700 hover:text-blue-700"
                    }`}
                  >
                    {link.label}
                  </a>
                )}

                {/* Premium Dropdown Menu - Mega Menu Style */}
                <AnimatePresence>
                  {link.hasDropdown && openDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className={`absolute top-full left-0 mt-1 bg-white rounded-xl shadow-2xl border border-gray-100 py-3 z-50 ${
                        link.label === "About Us" ? "w-80" : "w-72"
                      }`}
                    >
                      {link.dropdownItems?.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={(e) => smoothScroll(e, item.href)}
                          className="flex items-center gap-3 px-5 py-3 mx-2 rounded-lg text-sm text-gray-600 hover:text-blue-700 hover:bg-blue-50/50 transition-all duration-200 font-medium group"
                        >
                          {"icon" in item && item.icon && (
                            <div className="w-7 h-7 rounded-lg bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                              <item.icon className="text-blue-600 text-sm" />
                            </div>
                          )}
                          <span>{item.label}</span>
                        </a>
                      ))}
                      
             
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right Side Icons + CTA */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Search Icon */}
            <button 
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2.5 rounded-lg text-gray-500 hover:text-blue-700 hover:bg-gray-50 transition-colors"
            >
              <HiSearch className="text-lg" />
            </button>

            {/* Divider */}
            <div className="w-px h-6 bg-gray-200 mx-1" />

            {/* CTA Button */}
        {/* CTA Button */}
<Link
  to="/contact"
  className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white text-sm font-semibold py-2.5 px-6 rounded-xl transition-all duration-300 shadow-[0_8px_25px_rgba(37,99,235,0.18)] hover:shadow-[0_12px_35px_rgba(37,99,235,0.28)] hover:-translate-y-0.5"
>
  Contact Us
</Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden text-gray-700 text-2xl p-2 focus:outline-none hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>

        {/* Search Bar Dropdown */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-lg py-4"
            >
              <div className="max-w-[1400px] mx-auto px-5 md:px-8">
                <div className="relative max-w-2xl mx-auto">
                  <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                  <input 
                    type="text" 
                    placeholder="Search for capabilities, industries, insights..." 
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Premium Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[998] flex flex-col bg-white overflow-y-auto"
          >
            <div className="flex-1 p-6 pt-24">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="w-full border-b border-gray-100"
                >
                  {link.hasDropdown ? (
                    <>
                      <button
                        onClick={() => handleDropdownToggle(link.label, { stopPropagation: () => {} } as any)}
                        className={`flex items-center justify-between w-full text-left font-semibold text-base py-4 transition-colors ${
                          openDropdown === link.label ? "text-blue-700" : "text-gray-800"
                        }`}
                      >
                        {link.label}
                        <HiChevronDown
                          className={`text-lg transition-transform duration-250 ${
                            openDropdown === link.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {openDropdown === link.label && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-3 pb-3 space-y-1 overflow-hidden"
                          >
                            {link.dropdownItems?.map((item) => (
                              <a
                                key={item.label}
                                href={item.href}
                                onClick={(e) => smoothScroll(e, item.href)}
                                className="flex items-center gap-3 py-2.5 text-sm text-gray-600 hover:text-blue-700 transition-colors"
                              >
                                {"icon" in item && item.icon && (
                                  <item.icon className="text-blue-500 text-sm" />
                                )}
                                <span>{item.label}</span>
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => smoothScroll(e, link.href)}
                      className={`block font-semibold text-base py-4 transition-colors ${
                        activeSection === link.href.substring(1)
                          ? "text-blue-700"
                          : "text-gray-800"
                      }`}
                    >
                      {link.label}
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
            
            {/* Mobile Menu Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <button
                onClick={() => {
                  openWhatsApp("Hi Fidelsya! I want to consult with the IT advisory team.");
                  closeMobileMenu();
                }}
                className="w-full bg-gradient-to-r from-blue-700 to-blue-800 text-white font-semibold py-3.5 rounded-lg transition-all shadow-lg mb-4"
              >
                Get in Touch
              </button>
              <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
                <a href="#privacy">Privacy Policy</a>
                <span>•</span>
                <a href="#terms">Terms of Use</a>
                <span>•</span>
                <a href="#cookies">Cookie Policy</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}