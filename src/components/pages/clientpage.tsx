import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

// ─── Data ──────────────────────────────────────────────────────────────────────
const clients = [
  { name: "DATWA LABS",                   abbr: "DL", logo: "/image/client/9.jpg",          category: "Technology & Data",        industry: "tech",          tagline: "Innovative data solutions & analytics",           accent: "#4F6EF7" },
  { name: "THE DATA ELEMENT",             abbr: "DE", logo: "",        category: "Data Intelligence",         industry: "data",          tagline: "Advanced data processing & insights",             accent: "#0EA5E9" },
  { name: "SILVER STREAM INNOVATION",     abbr: "SS", logo: "/image/client/10.jpg",       category: "Technology Innovation",     industry: "tech",          tagline: "Cutting-edge tech solutions & R&D",               accent: "#6366F1" },
  { name: "CACAO SCAPES",                 abbr: "CS", logo: "/image/client/12.jpg",        category: "Agriculture & Exports",     industry: "agri",          tagline: "Premium cacao & sustainable farming",             accent: "#D97706" },
  { name: "KiTE",                         abbr: "KT", logo: "/image/client/13.jpg",                 category: "Technology Solutions",      industry: "tech",          tagline: "The Innovative People — Digital experts",         accent: "#10B981" },
  { name: "OneWholesale",                 abbr: "OW", logo: "/image/client/14.jpg",        category: "E-Commerce & Wholesale",    industry: "commerce",      tagline: "B2B wholesale marketplace platform",              accent: "#2563EB" },
  { name: "Samim Textile",                          abbr: "ST", logo: "/image/client/6.jpg",                  category: "Textile",     industry: "textile",      tagline: "Quality textile solutions",              accent: "#DB2777" },
  { name: "Diagnostics",                  abbr: "DX", logo: "/image/client/11.jpg",         category: "Healthcare",                industry: "health",        tagline: "Advanced medical diagnostics & testing",          accent: "#0891B2" },
  { name: "GREEN LEAF",                   abbr: "GL", logo: "/image/client/3.jpg",          category: "Agriculture",               industry: "agri",          tagline: "Sustainable farming & organic products",          accent: "#16A34A" },
  { name: "RAVI ENTERPRISES",             abbr: "RE", logo: "/image/client/5.jpg",    category: "Logistics & Supply Chain",  industry: "logistics",     tagline: "End-to-end logistics solutions",                  accent: "#EA580C" },
   { name: "Trident",                      abbr: "TD", logo: "/image/client/8.jpg",              category: "Logistics",           industry: "logistics",          tagline: "Logistics & Supply Chain",            accent: "#DC2626" },
  { name: "AARAV CONSTRUCTIONS",          abbr: "AC", logo: "/image/client/1.jpg",  category: "Infrastructure",            industry: "infra",         tagline: "Quality construction & development",              accent: "#78716C" },
];

const industryLabel = {
  tech:     { icon: "⬡", color: "#4F6EF7", bg: "#EEF2FF" },
  data:     { icon: "◈", color: "#0EA5E9", bg: "#E0F2FE" },
  agri:     { icon: "◆", color: "#16A34A", bg: "#DCFCE7" },
  commerce: { icon: "◉", color: "#2563EB", bg: "#DBEAFE" },
  services: { icon: "◎", color: "#DB2777", bg: "#FCE7F3" },
  health:   { icon: "✦", color: "#0891B2", bg: "#CFFAFE" },
  logistics:{ icon: "▷", color: "#EA580C", bg: "#FFEDD5" },
  energy:   { icon: "◬", color: "#9333EA", bg: "#F3E8FF" },
  food:     { icon: "◐", color: "#DC2626", bg: "#FEE2E2" },
  infra:    { icon: "◪", color: "#78716C", bg: "#F5F5F4" },
  textile:  { icon: "◍", color: "#DB2777", bg: "#FCE7F3" },
};

const stats = [
  { value: "15+", label: "Trusted Clients", sub: "Across industries" },
  { value: "50+", label: "Projects Delivered", sub: "On time & budget" },
  { value: "95%", label: "Satisfaction Rate", sub: "Client reported" },
  { value: "2024", label: "Founded", sub: "Pvt Ltd · India" },
];

// ─── Logo Image Component with Larger Size and Better Visibility ───────────────────
function ClientLogo({ src, alt, abbr, accent, hovered }) {
  const [imgError, setImgError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: hovered ? "#F8F6F3" : "#F4F1EB",
        transition: "all 0.28s ease",
        borderRadius: "16px",
        position: "relative",
        overflow: "hidden",
        padding: "12px",
      }}
    >
      {isLoading && !imgError && (
        <div style={{
          position: "absolute",
          width: "30px",
          height: "30px",
          border: `3px solid ${accent}20`,
          borderTopColor: accent,
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }} />
      )}
      
      {!imgError && src ? (
        <img
          src={src}
          alt={alt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            padding: "4px",
            filter: hovered ? "brightness(1.02)" : "none",
            transition: "all 0.28s ease",
            opacity: isLoading ? 0 : 1,
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setImgError(true);
            setIsLoading(false);
          }}
        />
      ) : (
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
        }}>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "42px",
              fontWeight: 700,
              color: hovered ? accent : "#1C1917",
              letterSpacing: "0.05em",
              transition: "color 0.28s ease",
            }}
          >
            {abbr}
          </span>
          {imgError && (
            <span style={{
              fontSize: "11px",
              color: "#A8A29E",
              fontFamily: "'Outfit', sans-serif",
            }}>
              No logo
            </span>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Marquee strip ─────────────────────────────────────────────────────────────
function MarqueeStrip() {
  return (
    <div style={{ overflow: "hidden", borderTop: "1px solid #E8E4DA", borderBottom: "1px solid #E8E4DA", background: "#FAFAF8", padding: "14px 0" }}>
      <style>
        {`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}
      </style>
      <div style={{ display: "flex", animation: "marquee 28s linear infinite", width: "max-content" }}>
        {[...clients, ...clients].map((c, i) => (
          <span key={i} style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "12px", fontWeight: 500,
            letterSpacing: "0.1em", textTransform: "uppercase",
            color: "#9CA3AF",
            padding: "0 40px",
            display: "flex", alignItems: "center", gap: "12px",
            whiteSpace: "nowrap",
          }}>
            <span style={{ color: c.accent, fontSize: "16px" }}>◆</span>
            {c.name}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Client Card ───────────────────────────────────────────────────────────────
function ClientCard({ client, index }) {
  const [hovered, setHovered] = useState(false);
  const ind = industryLabel[client.industry];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        background: hovered ? "#FFFFFF" : "#FDFCFA",
        border: "1px solid #E8E4DA",
        borderTop: `3px solid ${hovered ? client.accent + "40" : "#E8E4DA"}`,
        transition: "all 0.28s ease",
        boxShadow: hovered ? `0 8px 24px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)` : "0 1px 4px rgba(0,0,0,0.04)",
        cursor: "pointer",
        overflow: "hidden",
        borderRadius: "0px",
        minHeight: "420px",
      }}
    >
      {/* Watermark monogram */}
      <div style={{
        position: "absolute", bottom: "-16px", right: "-8px",
        fontFamily: "'Playfair Display', serif",
        fontSize: "100px", fontWeight: 900,
        color: client.accent, opacity: hovered ? 0.08 : 0.04,
        lineHeight: 1, userSelect: "none",
        transition: "opacity 0.3s ease",
        pointerEvents: "none",
      }}>
        {client.abbr}
      </div>

      <div style={{ padding: "32px 28px 28px", display: "flex", flexDirection: "column", height: "100%" }}>
        {/* Top row: logo/monogram + industry badge */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "24px" }}>
          {/* Logo Container - LARGER for better visibility */}
          <div style={{
            width: "180px",
            height: "180px",
            flexShrink: 0,
            borderRadius: "16px",
            overflow: "hidden",
            backgroundColor: hovered ? "#F4F1EB" : "#F4F1EB",
            transition: "all 0.28s ease",
            border: hovered ? `2px solid ${client.accent}40` : "1px solid #E8E4DA",
            boxShadow: hovered ? `0 8px 20px ${client.accent}15` : "0 2px 8px rgba(0,0,0,0.04)",
          }}>
            <ClientLogo
              src={client.logo}
              alt={client.name}
              abbr={client.abbr}
              accent={client.accent}
              hovered={hovered}
            />
          </div>

          {/* Industry badge */}
          <span style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "11px", fontWeight: 600,
            letterSpacing: "0.1em", textTransform: "uppercase",
            color: ind.color, background: ind.bg,
            padding: "6px 12px",
            border: `1px solid ${ind.color}22`,
            borderRadius: "8px",
            whiteSpace: "nowrap",
          }}>
            {ind.icon} {client.industry}
          </span>
        </div>

        {/* Name */}
        <h3 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "20px", fontWeight: 700,
          color: hovered ? "#0A0A0A" : "#1C1917",
          lineHeight: 1.3, marginBottom: "8px",
          letterSpacing: "-0.01em",
          transition: "color 0.2s ease",
        }}>
          {client.name}
        </h3>

        {/* Category */}
        <p style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: "12px", fontWeight: 500,
          color: client.accent, letterSpacing: "0.08em",
          textTransform: "uppercase", marginBottom: "14px",
        }}>
          {client.category}
        </p>

        {/* Tagline */}
        <p style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: "14px", fontWeight: 400,
          color: "#78716C", lineHeight: 1.65,
          flex: 1,
        }}>
          {client.tagline}
        </p>

        {/* Bottom arrow on hover */}
        <div style={{
          marginTop: "24px",
          display: "flex", alignItems: "center", gap: "8px",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateY(0)" : "translateY(8px)",
          transition: "all 0.25s ease",
        }}>
          <span style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "12px", fontWeight: 500,
            color: client.accent,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}>
            View Project →
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Stat Card ─────────────────────────────────────────────────────────────────
function StatItem({ value, label, sub, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      style={{
        padding: "0 40px",
        borderLeft: "1px solid #E8E4DA",
        display: "flex", flexDirection: "column", gap: "4px",
      }}
    >
      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "42px", fontWeight: 900, color: "#0A0A0A", lineHeight: 1, letterSpacing: "-0.02em" }}>
        {value}
      </span>
      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 600, color: "#1C1917", marginTop: "4px" }}>
        {label}
      </span>
      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "#A8A29E" }}>
        {sub}
      </span>
    </motion.div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function ClientsPage() {
  return (
    <div style={{ background: "#FDFCFA", minHeight: "100vh", fontFamily: "'Outfit', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Outfit:wght@300;400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideIn {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section style={{ position: "relative", padding: "100px 0 80px", overflow: "hidden" }}>
        {/* Dot pattern */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: "radial-gradient(#D4CFC7 1px, transparent 1px)",
          backgroundSize: "28px 28px", opacity: 0.5,
        }} />
        {/* Gold radial glow */}
        <div style={{ position: "absolute", top: "-100px", right: "-100px", width: "600px", height: "600px", background: "radial-gradient(circle, #D9770608 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", position: "relative" }}>
          {/* Headline */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "end" }}>
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(40px, 5vw, 68px)", fontWeight: 900, color: "#0A0A0A", lineHeight: 1.05, letterSpacing: "-0.02em" }}
              >
                Our Valued <br />
                <span style={{ fontStyle: "italic", color: "#2785d1" }}>Clients</span> &{" "}
                <span style={{ color: "#0A0A0A" }}>Partners</span>
              </motion.h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
                style={{ height: "2px", background: "linear-gradient(90deg, #D97706, #FCD34D, transparent)", marginTop: "24px", transformOrigin: "left", maxWidth: "320px" }}
              />
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "17px", fontWeight: 300, color: "#78716C", lineHeight: 1.8, maxWidth: "420px" }}>
                We partner with industry leaders across diverse sectors — delivering innovative software solutions that drive measurable business results.
              </p>
              <div style={{ display: "flex", gap: "16px", marginTop: "32px", flexWrap: "wrap" }}>
                <button style={{
                  fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 600,
                  letterSpacing: "0.08em", textTransform: "uppercase",
                  background: "#0A0A0A", color: "#FDFCFA",
                  border: "none", padding: "13px 28px", cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#D97706";
                  e.target.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "#0A0A0A";
                  e.target.style.transform = "translateY(0)";
                }}>
                  Become a Partner
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ─────────────────────────────────────────────────────────── */}
      <MarqueeStrip />

      {/* ── STATS ───────────────────────────────────────────────────────────── */}
      <div style={{ background: "#FDFCFA", borderBottom: "1px solid #E8E4DA", padding: "56px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <div style={{ display: "flex", gap: "0", flexWrap: "wrap" }}>
            {stats.map((s, i) => (
              <div key={s.label} style={{ flex: "1 1 200px" }}>
                <StatItem {...s} delay={i * 0.08} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CLIENT GRID ─────────────────────────────────────────────────────── */}
      <section style={{ padding: "80px 0 100px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          {/* All clients flat grid — 3 columns for larger images */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2px", background: "#E8E4DA" }}>
            {clients.map((client, i) => (
              <ClientCard key={client.name} client={client} index={i} />
            ))}
            {/* Fill empty slots to complete last row */}
            {clients.length % 3 !== 0 && Array.from({ length: 3 - (clients.length % 3) }).map((_, i) => (
              <div key={`empty-${i}`} style={{ background: "#FDFCFA", minHeight: "420px" }} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}