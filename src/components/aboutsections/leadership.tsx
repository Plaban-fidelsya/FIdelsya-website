import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaQuoteLeft,
  FaGraduationCap,
  FaBriefcase,
  FaAward,
  FaPhoneAlt,
  FaStar,
  FaChevronRight,
} from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

// ─── Leadership Data ──────────────────────────────────────────────────────────
const leadershipTeam = [
  {
    id: 1,
    name: "Debendra Prasad Mohapatra",
    designation: "Managing Director",
    shortTitle: "MD",
    image: "./image/empimg/md.jpeg",
    email: "debendra.mohapatra@fidelsya.com",
    phone: "+91 98765 43213",
    linkedin: "#",
    twitter: "#",
    quote:
      "Great companies are built by great cultures. People are our most valuable asset.",
    about:
      "Debendra Prasad Mohapatra drives business growth and strategic partnerships at Fidelsya. He is passionate about building strong client relationships and fostering a culture of innovation.",
    experience: [
      "16+ years in business strategy",
      "Former Regional Director at Accenture",
      "Expanded operations across 5 countries",
      "Expert in go-to-market strategy",
    ],
    achievements: [
      "Business Today 'Top 40 Under 40'",
      "Women in Tech Leadership Award",
      "Authored 'The Agile Organization'",
    ],
    education: "B.Com — Delhi University · MBA — London Business School",
    expertise: ["Business Strategy", "Partnerships", "Market Expansion"],
    accent: "#2563EB",
    accentLight: "#EFF6FF",
  },
  {
    id: 2,
    name: "Deepika Nayak",
    designation: "Chief Technology Officer / Independent Director",
    shortTitle: "CTO",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    email: "deepika.nayak@fidelsya.com",
    phone: "+91 98765 43211",
    linkedin: "#",
    twitter: "#",
    quote:
      "Innovation happens at the intersection of deep technical expertise and genuine human understanding.",
    about:
      "Deepika Nayak leads the technology strategy and engineering excellence at Fidelsya. She brings deep expertise in cloud architecture, AI/ML, and scalable distributed systems.",
    experience: [
      "15+ years in software architecture",
      "Former Principal Architect at Amazon Web Services",
      "Led teams of 100+ engineers",
      "Expert in cloud-native and microservices",
    ],
    achievements: [
      "AWS Hero Award 2021",
      "Published author on 'Scalable Cloud Architecture'",
      "Keynote speaker at TechCon 2023",
    ],
    education: "M.Tech — IIT Bombay · B.E. — NIT Trichy",
    expertise: ["Cloud Architecture", "AI/ML", "System Design"],
    accent: "#7C3AED",
    accentLight: "#F5F3FF",
  },
  {
    id: 3,
    name: "Nikhil Nayak",
    designation: "Chief Innovation Officer",
    shortTitle: "CIO",
    image: "./image/empimg/cio.jpeg",
    email: "nikhil.nayak@fidelsya.com",
    phone: "+91 98765 43214",
    linkedin: "#",
    twitter: "#",
    quote:
      "Information is the new oil, and data strategy is the engine that powers modern enterprises.",
    about:
      "Nikhil Nayak serves as the Chief Innovation Officer at Fidelsya Technologies. With extensive experience in IT infrastructure, data governance, and enterprise systems, he drives the company's information strategy and digital backbone.",
    experience: [
      "17+ years in IT infrastructure",
      "Former Director of IT at Microsoft India",
      "Led global IT transformation for 50+ locations",
      "Expert in enterprise architecture and cloud migration",
    ],
    achievements: [
      "CIO 100 Award 2022",
      "Featured in 'Top 50 CIOs in India' by CIO Magazine",
      "Led successful SAP S/4HANA implementation",
    ],
    education: "B.Tech — IIT Madras · M.S. — Stanford University",
    expertise: ["IT Infrastructure", "Data Strategy", "Enterprise Architecture"],
    accent: "#0891B2",
    accentLight: "#ECFEFF",
  },
];

// ─── Sidebar Leader Row ───────────────────────────────────────────────────────
const LeaderRow = ({ leader, index, isActive, onSelect }) => (
  <motion.button
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.08 }}
    onClick={onSelect}
    className="w-full text-left group"
  >
    <div
      className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${
        isActive
          ? "bg-white shadow-lg"
          : "hover:bg-white/60"
      }`}
      style={isActive ? { boxShadow: `0 4px 24px 0 ${leader.accent}22` } : {}}
    >
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        <img
          src={leader.image}
          alt={leader.name}
          className="w-14 h-14 rounded-xl object-cover transition-all duration-300"
          style={
            isActive
              ? { outline: `2.5px solid ${leader.accent}`, outlineOffset: "2px" }
              : {}
          }
        />
        <span
          className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white bg-emerald-400"
        />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p
          className="font-semibold text-sm truncate"
          style={{ color: isActive ? leader.accent : "#1e293b" }}
        >
          {leader.name}
        </p>
        <p className="text-xs text-slate-400 truncate mt-0.5">{leader.designation}</p>
      </div>

      {/* Chevron */}
      <FaChevronRight
        className="flex-shrink-0 text-xs transition-all duration-300"
        style={{
          color: isActive ? leader.accent : "#cbd5e1",
          transform: isActive ? "translateX(2px)" : "none",
        }}
      />
    </div>

    {/* Active accent bar */}
    {isActive && (
      <motion.div
        layoutId="activeBar"
        className="h-0.5 w-full rounded-full mt-0.5 mx-1"
        style={{ background: leader.accent, width: "calc(100% - 8px)" }}
      />
    )}
  </motion.button>
);

// ─── Section Label ────────────────────────────────────────────────────────────
const SectionLabel = ({ icon: Icon, label, color }) => (
  <div className="flex items-center gap-2.5 mb-4">
    <span
      className="w-7 h-7 rounded-lg flex items-center justify-center"
      style={{ background: color + "18" }}
    >
      <Icon style={{ color }} className="text-xs" />
    </span>
    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
      {label}
    </span>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function LeadershipPage() {
  const [activeLeader, setActiveLeader] = useState(leadershipTeam[0]);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <div className="min-h-screen mt-14" style={{ background: "#F8FAFC", fontFamily: "'Inter', sans-serif" }}>

      {/* ── Page Header ── */}
      <section ref={headerRef} className="pt-20 pb-12 px-6 text-center relative overflow-hidden">
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, #94a3b820 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent 60%, #F8FAFC)" }}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-500 mb-4">
            Executive Leadership
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
            The People Behind <br />
            <span style={{ color: "#2563EB" }}>Fidelsya's Vision</span>
          </h1>
          <p className="max-w-xl mx-auto text-slate-500 text-base">
            Seasoned leaders who bring decades of expertise and a relentless
            commitment to building technology that matters.
          </p>
        </motion.div>
      </section>

      {/* ── Body: Sidebar + Detail ── */}
      <section className="max-w-7xl mx-auto px-4 pb-24">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* ── Left Sidebar ── */}
          <div className="lg:w-72 flex-shrink-0">
            <div
              className="rounded-2xl p-3 sticky top-6"
              style={{ background: "#F1F5F9" }}
            >
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 px-2 py-2 mb-1">
                Select a Leader
              </p>
              <div className="flex flex-col gap-1">
                {leadershipTeam.map((leader, idx) => (
                  <LeaderRow
                    key={leader.id}
                    leader={leader}
                    index={idx}
                    isActive={activeLeader.id === leader.id}
                    onSelect={() => setActiveLeader(leader)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ── Right Detail Panel ── */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLeader.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl overflow-hidden"
                style={{ background: "#fff", boxShadow: "0 2px 40px 0 #0f172a10" }}
              >

                {/* ── Profile Hero Banner ── */}
                <div
                  className="relative px-8 pt-10 pb-8 overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${activeLeader.accent}F2 0%, ${activeLeader.accent}CC 100%)`,
                  }}
                >
                  {/* Dot pattern overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-10"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />

                  <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    {/* Avatar */}
                    <div className="relative flex-shrink-0">
                      <div
                        className="absolute -inset-1 rounded-2xl opacity-30 blur-md"
                        style={{ background: "#fff" }}
                      />
                      <motion.img
                        key={activeLeader.image}
                        initial={{ scale: 0.92, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.4 }}
                        src={activeLeader.image}
                        alt={activeLeader.name}
                        className="relative z-10 w-28 h-28 rounded-2xl object-cover border-4 border-white/80 shadow-2xl"
                      />
                      <span className="absolute -bottom-1.5 -right-1.5 z-20 w-5 h-5 rounded-full bg-emerald-400 border-2 border-white shadow" />
                    </div>

                    {/* Identity */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span
                          className="text-[11px] font-extrabold tracking-widest px-3 py-1 rounded-full"
                          style={{ background: "#ffffff30", color: "#fff" }}
                        >
                          {activeLeader.shortTitle}
                        </span>
                        {activeLeader.expertise.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-medium px-3 py-1 rounded-full"
                            style={{ background: "#ffffff22", color: "#fff" }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-0.5">
                        {activeLeader.name}
                      </h2>
                      <p className="text-white/80 text-sm font-medium mb-4">
                        {activeLeader.designation}
                      </p>

                      {/* Contact row */}
                      <div className="flex flex-wrap gap-4 text-white/75 text-xs">
                        <a
                          href={`mailto:${activeLeader.email}`}
                          className="flex items-center gap-1.5 hover:text-white transition"
                        >
                          <HiOutlineMail className="text-base" />
                          {activeLeader.email}
                        </a>
                        <span className="flex items-center gap-1.5">
                          <FaPhoneAlt className="text-xs" />
                          {activeLeader.phone}
                        </span>
                      </div>

                      {/* Social */}
                      <div className="flex gap-2 mt-4">
                        {[
                          { href: activeLeader.linkedin, Icon: FaLinkedin, label: "LinkedIn" },
                          { href: activeLeader.twitter, Icon: FaTwitter, label: "Twitter" },
                          { href: `mailto:${activeLeader.email}`, Icon: FaEnvelope, label: "Email" },
                        ].map(({ href, Icon, label }) => (
                          <a
                            key={label}
                            href={href}
                            title={label}
                            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                            style={{ background: "#ffffff22", backdropFilter: "blur(8px)" }}
                          >
                            <Icon className="text-white text-sm" />
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Quote bubble — desktop */}
                    <div
                      className="hidden md:flex flex-col max-w-xs p-5 rounded-2xl gap-2"
                      style={{ background: "#ffffff18", backdropFilter: "blur(12px)" }}
                    >
                      <FaQuoteLeft className="text-white/30 text-xl" />
                      <p className="text-white text-sm italic leading-relaxed">
                        "{activeLeader.quote}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* ── Content Body ── */}
                <div className="p-8 grid md:grid-cols-2 gap-8">

                  {/* Biography */}
                  <motion.div
                    className="md:col-span-2"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <SectionLabel icon={FaUserIcon} label="Biography" color={activeLeader.accent} />
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {activeLeader.about}
                    </p>
                  </motion.div>

                  {/* Experience */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <SectionLabel icon={FaBriefcase} label="Experience" color={activeLeader.accent} />
                    <ul className="space-y-3">
                      {activeLeader.experience.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span
                            className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: activeLeader.accent }}
                          />
                          <span className="text-slate-600 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Achievements */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                  >
                    <SectionLabel icon={FaAward} label="Achievements" color="#F59E0B" />
                    <ul className="space-y-3">
                      {activeLeader.achievements.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <FaStar className="mt-1 flex-shrink-0 text-yellow-400 text-xs" />
                          <span className="text-slate-600 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Education */}
                  <motion.div
                    className="md:col-span-2"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <SectionLabel icon={FaGraduationCap} label="Education" color="#10B981" />
                    <div
                      className="inline-flex items-center gap-3 px-5 py-3 rounded-xl text-sm font-medium text-slate-700"
                      style={{ background: activeLeader.accentLight }}
                    >
                      <FaGraduationCap style={{ color: activeLeader.accent }} />
                      {activeLeader.education}
                    </div>
                  </motion.div>

                  {/* Quote — mobile */}
                  <motion.div
                    className="md:col-span-2 md:hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.35 }}
                  >
                    <div
                      className="p-5 rounded-2xl border"
                      style={{
                        background: activeLeader.accentLight,
                        borderColor: activeLeader.accent + "30",
                      }}
                    >
                      <FaQuoteLeft style={{ color: activeLeader.accent }} className="text-xl mb-2 opacity-40" />
                      <p className="text-slate-600 text-sm italic leading-relaxed">
                        "{activeLeader.quote}"
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}

// Inline icon placeholder (no extra import needed)
function FaUserIcon(props) {
  return <FaBriefcase {...props} />;
}