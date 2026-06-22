
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaWhatsapp, FaLinkedin, FaTwitter, FaGithub,
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaCheckCircle,
} from "react-icons/fa";

/* ─── WhatsApp util ─────────────────────────────────────────────────────────── */
const openWhatsApp = (msg) =>
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank");

/* ─── Tokens ────────────────────────────────────────────────────────────────── */
const T = {
  white:     "#FFFFFF",
  paper:     "#FAFAF8",
  rule:      "#E8E4DC",
  ruleLight: "#F0EDE8",
  navy:      "#0D1B2A",
  navyMid:   "#1C3049",
  blue:      "#1A56DB",
  blueHov:   "#1344B8",
  body:      "#3D4F61",
  muted:     "#7A8FA6",
  faint:     "#B8C4D0",
};

/* ─── Data ──────────────────────────────────────────────────────────────────── */
const services = [
  { name: "Custom Software Engineering", href: "#services" },
  { name: "Cloud Migration & DevOps",    href: "#services" },
 
  { name: "IT Strategy Consulting",      href: "#services" },
  { name: "AI, ML & Data Pipelines",     href: "#services" },
  { name: "Digital Transformation",      href: "#services" },
];

const companyLinks = [
  { name: "About Us",        href: "#about" },
  { name: "Partner Clients", href: "#clients" },

  { name: "Active Careers",  href: "#careers" },
  { name: "Enterprise FAQ",  href: "#faq" },
];

const contactInfo = [
  { Icon: FaPhone,        text: "+91 67140 47906 | +91 78490 32271",                         href: "tel:+916714047906" },
  { Icon: FaEnvelope,     text: "inquiry@fidelsya.com",                                   href: "mailto:inquiry@fidelsya.com" },
  { Icon: FaMapMarkerAlt, text: "Plot No - 1289/2069/2513, At-Nakkhara P.O - Phulnakhara, Dist - Khorda, Odisha, India - 754001", href: "#" },
];

const socials = [
  { Icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn",  hColor: "#0A66C2" },
  { Icon: FaTwitter,  href: "https://twitter.com",  label: "Twitter",   hColor: "#1DA1F2" },
  { Icon: FaGithub,   href: "https://github.com",   label: "GitHub",    hColor: "#0D1B2A" },
  {
    Icon: FaWhatsapp,
    href: "#",
    label: "WhatsApp",
    hColor: "#25D366",
    onClick: () => openWhatsApp("Hi Fidelsya! I'd like to connect with enterprise support."),
  },
];

const certs = [
  { label: "ISO 27001 Certified" },
  { label: "ISO 9001:2015" },
  { label: "GDPR Compliant" },
];

const hours = [
  ["Mon – Fri",          "9:30 AM – 6:00 PM IST"],
  ["Saturday",           "10:00 AM – 4:00 PM IST"],
  ["Enterprise Support", "24 / 7"],
];

/* ─── Sub-components ────────────────────────────────────────────────────────── */
function ColHead({ children }) {
  return (
    <div style={{ marginBottom: "22px" }}>
      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "10px", fontWeight: 700,
        letterSpacing: "0.18em", textTransform: "uppercase",
        color: T.blue, marginBottom: "10px",
      }}>
        {children}
      </p>
      <div style={{ width: "28px", height: "2px", background: T.blue, borderRadius: "1px" }} />
    </div>
  );
}

function NavLink({ name, href }) {
  const [hov, setHov] = useState(false);
  return (
    <li>
      <a
        href={href}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          display: "flex", alignItems: "center", gap: "8px",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "13.5px", fontWeight: 400,
          color: hov ? T.navy : T.body,
          textDecoration: "none",
          transition: "color 0.18s ease",
          padding: "4px 0",
          borderBottom: `1px solid ${hov ? T.rule : "transparent"}`,
        }}
      >
        <span style={{
          width: "5px", height: "5px", borderRadius: "50%",
          background: hov ? T.blue : T.faint,
          flexShrink: 0,
          transition: "background 0.18s ease",
        }} />
        {name}
      </a>
    </li>
  );
}

/* ─── Main ──────────────────────────────────────────────────────────────────── */
export default function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [hovSoc, setHovSoc] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) { setDone(true); setEmail(""); }
  };

  return (
    <footer style={{
      fontFamily: "'DM Sans', sans-serif",
      background: T.white,
      color: T.body,
      borderTop: `1px solid ${T.rule}`,
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        .ft-input::placeholder{color:${T.faint}}
        .ft-input:focus{outline:none;border-color:${T.blue}!important}
      `}</style>

      {/* Dot-pattern watermark */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, opacity: 0.35,
        backgroundImage: `radial-gradient(${T.faint} 1px, transparent 1px)`,
        backgroundSize: "24px 24px",
      }} />

      {/* ── CTA BAND ── */}
      <div style={{
        position: "relative", zIndex: 1,
        background: T.navy,
        padding: "52px 0",
        overflow: "hidden",
      }}>
        {/* Subtle ruled lines inside navy band */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.04,
          backgroundImage: "repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 80px)",
        }} />
        {/* Blue glow */}
        <div style={{
          position: "absolute", bottom: "-60px", right: "10%",
          width: "400px", height: "200px",
          background: `radial-gradient(ellipse, ${T.blue}22 0%, transparent 70%)`,
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "40px", flexWrap: "wrap" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <div style={{ width: "28px", height: "1px", background: T.blue }} />
              <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: T.blue }}>
                Ready to Scale?
              </span>
            </div>
            <h3 style={{
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: "clamp(26px, 3vw, 40px)", fontWeight: 700,
              color: T.white, lineHeight: 1.1, letterSpacing: "-0.01em",
            }}>
              Let's engineer your next{" "}
              <em style={{ fontStyle: "italic", color: "#7BAAF7" }}>breakthrough.</em>
            </h3>
          </div>

          <div style={{ display: "flex", gap: "12px", flexShrink: 0, flexWrap: "wrap" }}>
            <a href="/client-inquiry" style={{
              fontFamily: "'DM Sans',sans-serif", fontSize: "12px", fontWeight: 700,
              letterSpacing: "0.08em", textTransform: "uppercase",
              background: T.blue, color: T.white,
              padding: "13px 28px", textDecoration: "none",
              display: "inline-flex", alignItems: "center", gap: "8px",
              transition: "background 0.2s ease",
            }}
              onMouseEnter={e => e.currentTarget.style.background = T.blueHov}
              onMouseLeave={e => e.currentTarget.style.background = T.blue}
            >
              Start a Project
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 6h10M6 1l5 5-5 5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <a href="/company-profile" style={{
              fontFamily: "'DM Sans',sans-serif", fontSize: "12px", fontWeight: 500,
              letterSpacing: "0.06em", textTransform: "uppercase",
              background: "transparent", color: "#B8CCE8",
              border: "1px solid #2C4A6A", padding: "13px 28px", textDecoration: "none",
              display: "inline-flex", alignItems: "center",
              transition: "border-color 0.2s ease, color 0.2s ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#5A8AC8"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#2C4A6A"; e.currentTarget.style.color = "#B8CCE8"; }}
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* ── MAIN GRID ── */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: "1280px", margin: "0 auto", padding: "64px 48px 52px" }}>
        {/* Top rule */}
        <div style={{ height: "1px", background: T.rule, marginBottom: "52px" }} />

        <div style={{
          display: "grid",
          gridTemplateColumns: "1.6fr 1fr 1fr 1.3fr",
          gap: "0",
          /* Column dividers via background */
        }}>
          {/* ── COL 1: Brand ── */}
          <div style={{ paddingRight: "52px", borderRight: `1px solid ${T.rule}` }}>
            {/* Logo */}
            <a href="#home" style={{ display: "inline-flex", alignItems: "center", gap: "12px", textDecoration: "none", marginBottom: "22px" }}>
              <img src="/image/logo 4.png" alt="Fidelsya Logo" style={{ width: "56px", height: "56px", objectFit: "contain", flexShrink: 0 }} />
              <div>
              </div>
            </a>

            <p style={{ fontSize: "14px", fontWeight: 300, color: T.body, lineHeight: 1.85, maxWidth: "280px", marginBottom: "28px" }}>
              A premier enterprise software consultancy engineering future-proof digital solutions for businesses of every scale — with precision and purpose.
            </p>

            {/* Cert tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "32px" }}>
              {certs.map(c => (
                <div key={c.label} style={{
                  display: "inline-flex", alignItems: "center", gap: "6px",
                  background: T.paper, border: `1px solid ${T.rule}`,
                  padding: "5px 12px",
                }}>
                  <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M1 4.5l2.5 2.5 4.5-4.5" stroke={T.blue} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "9.5px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: T.muted }}>
                    {c.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: T.muted, marginBottom: "12px" }}>
              Enterprise Insights
            </p>
            {done ? (
              <div style={{ display: "flex", alignItems: "center", gap: "7px", color: T.blue, fontSize: "13px", fontWeight: 500 }}>
                <FaCheckCircle /> Subscribed. Thank you.
              </div>
            ) : (
              <form onSubmit={onSubmit} style={{ display: "flex" }}>
                <input
                  className="ft-input"
                  type="email" value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="work@company.com" required
                  style={{
                    flex: 1, background: T.paper, border: `1px solid ${T.rule}`,
                    borderRight: "none", padding: "10px 14px",
                    fontFamily: "'DM Sans',sans-serif", fontSize: "13px", color: T.navy,
                    outline: "none", minWidth: 0,
                  }}
                />
                <button type="submit" style={{
                  background: T.navy, color: T.white, border: "none",
                  padding: "10px 16px", cursor: "pointer", flexShrink: 0,
                  fontFamily: "'DM Sans',sans-serif", fontSize: "11px", fontWeight: 700,
                  letterSpacing: "0.08em", textTransform: "uppercase",
                  transition: "background 0.2s ease",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = T.blue}
                  onMouseLeave={e => e.currentTarget.style.background = T.navy}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

          {/* ── COL 2: Services ── */}
          <div style={{ padding: "0 40px 0 44px", borderRight: `1px solid ${T.rule}` }}>
            <ColHead>Our Expertise</ColHead>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column" }}>
              {services.map(s => <NavLink key={s.name} {...s} />)}
            </ul>
          </div>

          {/* ── COL 3: Corporate ── */}
          <div style={{ padding: "0 40px 0 44px", borderRight: `1px solid ${T.rule}` }}>
            <ColHead>Corporate</ColHead>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column" }}>
              {companyLinks.map(l => <NavLink key={l.name} {...l} />)}
            </ul>
          </div>

          {/* ── COL 4: Contact ── */}
          <div style={{ paddingLeft: "44px" }}>
            <ColHead>HQ Advisory</ColHead>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "28px" }}>
              {contactInfo.map(({ Icon, text, href }, i) => (
                <a key={i} href={href} style={{
                  display: "flex", alignItems: "flex-start", gap: "12px",
                  textDecoration: "none", color: T.body,
                  transition: "color 0.18s ease",
                }}
                  onMouseEnter={e => e.currentTarget.style.color = T.navy}
                  onMouseLeave={e => e.currentTarget.style.color = T.body}
                >
                  <div style={{
                    width: "30px", height: "30px", flexShrink: 0,
                    background: T.paper, border: `1px solid ${T.rule}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginTop: "1px",
                  }}>
                    <Icon style={{ color: T.blue, fontSize: "12px" }} />
                  </div>
                  <span style={{
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: "13px", fontWeight: 400,
                    lineHeight: 1.65, marginTop: "6px",
                  }}>
                    {text}
                  </span>
                </a>
              ))}
            </div>

            {/* Hours card */}
            <div style={{
              background: T.paper, border: `1px solid ${T.rule}`,
              borderLeft: `3px solid ${T.blue}`,
              padding: "16px 18px",
            }}>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "9.5px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: T.blue, marginBottom: "12px" }}>
                Business Hours
              </p>
              {hours.map(([day, time]) => (
                <div key={day} style={{ display: "flex", justifyContent: "space-between", marginBottom: "7px" }}>
                  <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "12px", color: T.muted }}>{day}</span>
                  <span style={{
                    fontFamily: "'DM Sans',sans-serif", fontSize: "12px", fontWeight: 600,
                    color: day === "Enterprise Support" ? T.blue : T.navy,
                  }}>{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom rule */}
        <div style={{ height: "1px", background: T.rule, marginTop: "52px" }} />
      </div>

      {/* ── BOTTOM BAR ── */}
      <div style={{ position: "relative", zIndex: 1, background: T.paper, borderTop: `1px solid ${T.rule}` }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "22px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>

          {/* Socials */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "9.5px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: T.faint, marginRight: "10px" }}>
              Follow Us
            </span>
            {socials.map(({ Icon, href, label, hColor, onClick }, i) => (
              <motion.a
                key={i}
                href={href}
                aria-label={label}
                onClick={onClick}
                target={href !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                onMouseEnter={() => setHovSoc(i)}
                onMouseLeave={() => setHovSoc(null)}
                style={{
                  width: "34px", height: "34px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: hovSoc === i ? hColor + "0F" : T.white,
                  border: `1px solid ${hovSoc === i ? hColor + "44" : T.rule}`,
                  cursor: "pointer", textDecoration: "none",
                  transition: "all 0.18s ease",
                }}
              >
                <Icon style={{ fontSize: "14px", color: hovSoc === i ? hColor : T.muted, transition: "color 0.18s ease" }} />
              </motion.a>
            ))}
          </div>

          {/* Legal links */}
          <div style={{ display: "flex", alignItems: "center", gap: "0" }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l, i) => (
              <a key={l} href="#" style={{
                fontFamily: "'DM Sans',sans-serif", fontSize: "11px", fontWeight: 400,
                color: T.muted, textDecoration: "none",
                padding: "0 16px",
                borderRight: i < 2 ? `1px solid ${T.rule}` : "none",
                transition: "color 0.18s ease",
              }}
                onMouseEnter={e => e.currentTarget.style.color = T.blue}
                onMouseLeave={e => e.currentTarget.style.color = T.muted}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── LEGAL RIBBON ── */}
      <div style={{ position: "relative", zIndex: 1, background: T.navy, padding: "13px 48px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "11px", fontWeight: 400, color: "#4A6278", lineHeight: 1.5 }}>
            © {year} Fidelsya Technology Pvt Ltd. All rights reserved. Registered Office: Bhubaneswar, India.
          </p>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "9.5px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#2C4A6A" }}>
            CIN: U72900KA2026PTC189033 &nbsp;·&nbsp; ISO 9001:2015 Registered
          </p>
        </div>
      </div>
    </footer>
  );
}