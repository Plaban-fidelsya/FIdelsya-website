import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { 
  FaLinkedin, 
  FaTwitter, 
  FaEnvelope, 
  FaQuoteLeft,
  FaGraduationCap,
  FaBriefcase,
  FaAward,
  FaArrowRight,
  FaPhoneAlt,
  FaUserTie,
  FaLightbulb,
  FaHandshake,
  FaGlobe,
  FaTrophy,
  FaStar,
  FaCode,
  FaRocket,
  FaUsers
} from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { BsFillChatQuoteFill } from "react-icons/bs";

// Leadership Team Data
const leadershipTeam = [
  {
    id: 1,
    name: "Rajesh Mehta",
    designation: "Chief Executive Officer",
    shortTitle: "CEO",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    email: "rajesh.mehta@fidelsya.com",
    phone: "+91 98765 43210",
    linkedin: "#",
    twitter: "#",
    quote: "Technology is not just about code; it's about solving real problems and creating lasting impact.",
    about: "Rajesh Mehta is the visionary founder and CEO of Fidelsya Technologies. With over 18 years of experience in the IT industry, he has led multiple successful digital transformation initiatives for Fortune 500 companies.",
    experience: [
      "18+ years in IT leadership",
      "Former VP of Engineering at TechMahindra",
      "Led digital transformation for 20+ enterprises",
      "MBA from Indian Institute of Management"
    ],
    achievements: [
      "ET Entrepreneur of the Year 2022",
      "Featured in Forbes India 'Top 100 Tech Leaders'",
      "Patent holder for AI-driven process automation"
    ],
    education: "B.Tech - IIT Delhi | MBA - IIM Ahmedabad",
    expertise: ["Digital Transformation", "AI Strategy", "Business Growth"],
    color: "from-blue-500 to-cyan-400",
    bgColor: "bg-blue-50"
  },
  {
    id: 2,
    name: "Priya Nair",
    designation: "Chief Technology Officer",
    shortTitle: "CTO",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    email: "priya.nair@fidelsya.com",
    phone: "+91 98765 43211",
    linkedin: "#",
    twitter: "#",
    quote: "Innovation happens at the intersection of deep technical expertise and genuine human understanding.",
    about: "Priya Nair leads the technology strategy and engineering excellence at Fidelsya. She brings deep expertise in cloud architecture, AI/ML, and scalable distributed systems.",
    experience: [
      "15+ years in software architecture",
      "Former Principal Architect at Amazon Web Services",
      "Led teams of 100+ engineers",
      "Expert in cloud-native and microservices"
    ],
    achievements: [
      "AWS Hero Award 2021",
      "Published author on 'Scalable Cloud Architecture'",
      "Keynote speaker at TechCon 2023"
    ],
    education: "M.Tech - IIT Bombay | B.E. - NIT Trichy",
    expertise: ["Cloud Architecture", "AI/ML", "System Design"],
    color: "from-purple-500 to-pink-400",
    bgColor: "bg-purple-50"
  },
  {
    id: 3,
    name: "Vikram Singh",
    designation: "Chief Financial Officer",
    shortTitle: "CFO",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    email: "vikram.singh@fidelsya.com",
    phone: "+91 98765 43212",
    linkedin: "#",
    twitter: "#",
    quote: "Sustainable growth is built on a foundation of financial discipline and strategic foresight.",
    about: "Vikram Singh oversees the financial strategy and operations at Fidelsya. With a strong background in corporate finance and investment banking, he ensures sustainable growth.",
    experience: [
      "20+ years in finance & accounting",
      "Former CFO at Infosys Consulting",
      "Managed portfolios worth $500M+",
      "Expert in M&A and investor relations"
    ],
    achievements: [
      "CFO of the Year 2021",
      "Certified Public Accountant (CPA)",
      "Chartered Financial Analyst (CFA)"
    ],
    education: "CA - ICAI | MBA - Harvard Business School",
    expertise: ["Financial Strategy", "M&A", "Risk Management"],
    color: "from-emerald-500 to-teal-400",
    bgColor: "bg-emerald-50"
  },
  {
    id: 4,
    name: "Anjali Sharma",
    designation: "Managing Director",
    shortTitle: "MD",
    image: "https://randomuser.me/api/portraits/women/89.jpg",
    email: "anjali.sharma@fidelsya.com",
    phone: "+91 98765 43213",
    linkedin: "#",
    twitter: "#",
    quote: "Great companies are built by great cultures. People are our most valuable asset.",
    about: "Anjali Sharma drives business growth and strategic partnerships at Fidelsya. She is passionate about building strong client relationships and fostering a culture of innovation.",
    experience: [
      "16+ years in business strategy",
      "Former Regional Director at Accenture",
      "Expanded operations across 5 countries",
      "Expert in go-to-market strategy"
    ],
    achievements: [
      "Business Today 'Top 40 Under 40'",
      "Women in Tech Leadership Award",
      "Authored 'The Agile Organization'"
    ],
    education: "B.Com - Delhi University | MBA - London Business School",
    expertise: ["Business Strategy", "Partnerships", "Market Expansion"],
    color: "from-orange-500 to-rose-400",
    bgColor: "bg-orange-50"
  }
];

// Modern Leader Card Component
const LeaderCard = ({ leader, index, isActive, onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onClick={onSelect}
      className={`group cursor-pointer transition-all duration-500 rounded-2xl p-6 ${
        isActive 
          ? "bg-white shadow-2xl shadow-blue-100/50 ring-2 ring-blue-500 scale-[1.02]" 
          : "bg-white hover:shadow-xl shadow-sm border border-gray-100 hover:border-blue-200"
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="relative flex-shrink-0">
          <img 
            src={leader.image} 
            alt={leader.name}
            className={`w-20 h-20 rounded-full object-cover transition-all duration-300 ${
              isActive 
                ? "ring-4 ring-blue-500 shadow-lg" 
                : "ring-2 ring-gray-200 group-hover:ring-blue-300"
            }`}
          />
          <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400 border-2 border-white shadow-sm`}></div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-bold text-lg ${isActive ? "text-blue-600" : "text-gray-800"} mb-0.5`}>
            {leader.name}
          </h3>
          <p className={`text-sm ${isActive ? "text-blue-500" : "text-gray-500"}`}>
            {leader.shortTitle}
          </p>
          {isActive && (
            <div className="flex gap-1 mt-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-600 font-medium">
                Active
              </span>
            </div>
          )}
        </div>
        {isActive ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-200"
          >
            <FaArrowRight className="text-white text-xs" />
          </motion.div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
            <FaUserTie className="text-gray-400 group-hover:text-blue-500 text-sm" />
          </div>
        )}
      </div>
    </motion.div>
  );
};

// Main Leadership Page Component
export default function LeadershipPage() {
  const [activeLeader, setActiveLeader] = useState(leadershipTeam[0]);
  const [isHovering, setIsHovering] = useState(false);
  
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });
  
  const handleLeaderSelect = (leader) => {
    setActiveLeader(leader);
    window.scrollTo({ top: 450, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 via-white to-purple-50/30">
      {/* Hero Section */}
      <section 
        ref={headerRef}
        className="relative pt-28 pb-20 overflow-hidden"
      >
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-50/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
           
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="text-gray-800">Meet the </span>
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Visionaries
              </span>
            </motion.h1>
            
            
          </motion.div>
        </div>
      </section>

      {/* Leadership Cards & Details Section */}
      <section className="pb-20">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Leader Cards Grid */}
          <div className="mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {leadershipTeam.map((leader, idx) => (
                <LeaderCard
                  key={leader.id}
                  leader={leader}
                  index={idx}
                  isActive={activeLeader.id === leader.id}
                  onSelect={() => handleLeaderSelect(leader)}
                />
              ))}
            </div>
          </div>

          {/* Active Leader Detailed View - Modern Card Design */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLeader.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100"
            >
              <div className="grid lg:grid-cols-12 gap-0">
                {/* Left Side - Profile Section with Gradient Card */}
                <div className={`lg:col-span-4 bg-gradient-to-br ${activeLeader.color} p-8 lg:p-10 flex flex-col relative overflow-hidden`}>
                  {/* Decorative Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                      <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                        <circle cx="5" cy="5" r="1" fill="white" />
                      </pattern>
                      <rect width="100" height="100" fill="url(#grid)" />
                    </svg>
                  </div>
                  
                  <div className="relative z-10 flex-1 flex flex-col">
                    {/* Profile Image */}
                    <div className="flex justify-center mb-6">
                      <div className="relative">
                        <div className="absolute inset-0 rounded-full bg-white/20 blur-xl"></div>
                        <motion.img
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.5 }}
                          src={activeLeader.image}
                          alt={activeLeader.name}
                          className="w-40 h-40 rounded-full object-cover border-4 border-white/80 shadow-2xl relative z-10"
                        />
                        <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-green-400 border-3 border-white z-20"></div>
                      </div>
                    </div>
                    
                    <div className="text-center text-white">
                      <h2 className="text-2xl font-bold mb-1">
                        {activeLeader.name}
                      </h2>
                      <p className="text-white/90 text-base font-medium mb-3">
                        {activeLeader.designation}
                      </p>
                      
                      {/* Expertise Tags */}
                      <div className="flex flex-wrap gap-2 justify-center mb-4">
                        {activeLeader.expertise.map((skill, idx) => (
                          <span key={idx} className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium text-white">
                            {skill}
                          </span>
                        ))}
                      </div>
                      
                      {/* Contact */}
                      <div className="space-y-2 text-sm text-white/80 mb-4">
                        <div className="flex items-center justify-center gap-2">
                          <HiOutlineMail className="text-white/60" />
                          <a href={`mailto:${activeLeader.email}`} className="hover:text-white transition">
                            {activeLeader.email}
                          </a>
                        </div>
                        <div className="flex items-center justify-center gap-2">
                          <FaPhoneAlt className="text-white/60" />
                          <span>{activeLeader.phone}</span>
                        </div>
                      </div>
                      
                      {/* Social Links */}
                      <div className="flex gap-3 justify-center">
                        <a href={activeLeader.linkedin} className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all hover:scale-110 backdrop-blur-sm">
                          <FaLinkedin className="text-white text-lg" />
                        </a>
                        <a href={activeLeader.twitter} className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all hover:scale-110 backdrop-blur-sm">
                          <FaTwitter className="text-white text-lg" />
                        </a>
                        <a href={`mailto:${activeLeader.email}`} className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all hover:scale-110 backdrop-blur-sm">
                          <FaEnvelope className="text-white text-lg" />
                        </a>
                      </div>
                    </div>
                    
                    {/* Quote */}
                    <div className="mt-auto pt-6">
                      <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
                        <FaQuoteLeft className="text-white/30 text-2xl mb-2" />
                        <p className="text-white text-sm italic leading-relaxed">
                          "{activeLeader.quote}"
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Content Section */}
                <div className="lg:col-span-8 p-8 lg:p-10 bg-white">
                  {/* About Section */}
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mb-8"
                  >
                    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <span className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
                      Biography
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {activeLeader.about}
                    </p>
                  </motion.div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Experience Section */}
                    <motion.div
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="mb-4"
                    >
                      <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                          <FaBriefcase className="text-blue-500 text-sm" />
                        </div>
                        Experience
                      </h3>
                      <div className="space-y-2.5">
                        {activeLeader.experience.map((exp, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                            <span className="text-gray-600 text-sm">{exp}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Achievements Section */}
                    <motion.div
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="mb-4"
                    >
                      <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center">
                          <FaAward className="text-yellow-500 text-sm" />
                        </div>
                        Achievements
                      </h3>
                      <div className="space-y-2.5">
                        {activeLeader.achievements.map((ach, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <FaStar className="text-yellow-400 text-xs mt-1 flex-shrink-0" />
                            <span className="text-gray-600 text-sm">{ach}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Education Section */}
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mb-8"
                  >
                    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                        <FaGraduationCap className="text-green-500 text-sm" />
                      </div>
                      Education
                    </h3>
                    <div className={`${activeLeader.bgColor} rounded-xl p-4 border border-${activeLeader.color.split(' ')[1].split('-')[1]}-100`}>
                      <p className="text-gray-700 text-sm font-medium">
                        {activeLeader.education}
                      </p>
                    </div>
                  </motion.div>

                  {/* CTA Button */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="pt-6 border-t border-gray-100 flex gap-4"
                  >
                    <button 
                      className={`group px-6 py-3 bg-gradient-to-r ${activeLeader.color} text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2`}
                      onMouseEnter={() => setIsHovering(true)}
                      onMouseLeave={() => setIsHovering(false)}
                    >
                      Connect with {activeLeader.shortTitle}
                      <FaArrowRight className={`transition-transform duration-300 ${isHovering ? "translate-x-1" : ""}`} />
                    </button>
                    <button className="px-6 py-3 bg-gray-50 text-gray-600 font-semibold rounded-xl hover:bg-gray-100 transition-all border border-gray-200">
                      View Full Profile
                    </button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}