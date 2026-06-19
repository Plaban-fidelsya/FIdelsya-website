
import { useState, useEffect, useRef } from "react";

// ── Animated counter hook ──────────────────────────────────────────────────────
function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const num = parseInt(target);
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * num));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

// ── Intersection Observer hook ─────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ── Stat counter card ──────────────────────────────────────────────────────────
function StatCard({ value, suffix, label, delay, inView }) {
  const count = useCounter(value, 1800, inView);
  return (
    <div
      style={{
        animation: inView ? `fadeUp 0.6s ease ${delay}s both` : "none",
        borderLeft: "1px solid #e2e8f0",
        paddingLeft: "32px",
      }}
    >
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "clamp(40px, 5vw, 60px)",
          fontWeight: 800,
          color: "#1e293b",
          lineHeight: 1,
          letterSpacing: "-0.02em",
        }}
      >
        {count}
        {suffix}
      </div>
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "13px",
          color: "#64748b",
          marginTop: "8px",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
    </div>
  );
}

// ── Why Choose Us card ─────────────────────────────────────────────────────────
function WhyCard({ icon, title, body, delay, inView }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        animation: inView ? `fadeUp 0.6s ease ${delay}s both` : "none",
        background: hovered ? "#f8fafc" : "#ffffff",
        border: `1px solid ${hovered ? "#3b82f6" : "#e2e8f0"}`,
        borderTop: `2px solid ${hovered ? "#3b82f6" : "#cbd5e1"}`,
        padding: "36px 32px",
        transition: "all 0.3s ease",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: hovered
            ? "linear-gradient(90deg, transparent, #3b82f666, transparent)"
            : "transparent",
          transition: "all 0.3s ease",
        }}
      />
      <div style={{ fontSize: "32px", marginBottom: "20px" }}>{icon}</div>
      <h3
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "18px",
          fontWeight: 700,
          color: "#1e293b",
          marginBottom: "12px",
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "14px",
          color: "#64748b",
          lineHeight: 1.7,
        }}
      >
        {body}
      </p>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function CompanyProfile() {
  const [heroVisible, setHeroVisible] = useState(false);
  const [aboutRef, aboutInView] = useInView(0.1);
  const [statsRef, statsInView] = useInView(0.2);
  const [whyRef, whyInView] = useInView(0.1);
  const [missionRef, missionInView] = useInView(0.2);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const whyCards = [
    {
      icon: "⚡",
      title: "Startup Agility",
      body: "We move fast. No bureaucracy, no delays — just focused execution and rapid iteration to meet your timelines.",
    },
    {
      icon: "🎯",
      title: "Mission-Driven Focus",
      body: "Every solution we build is aligned to your business goals. We don't ship code — we ship outcomes.",
    },
    {
      icon: "🔬",
      title: "Innovation at Core",
      body: "We stay ahead of the curve — adopting emerging technologies before they become mainstream to give you a competitive edge.",
    },
    {
      icon: "🤝",
      title: "True Partnership",
      body: "We embed ourselves in your vision. Your challenges become ours, and your success is our measure of achievement.",
    },
    {
      icon: "🔒",
      title: "Reliability First",
      body: "Reliable, maintainable, and scalable — every line of code we write is built to last and grow with your business.",
    },
    {
      icon: "🌐",
      title: "Global Perspective",
      body: "Built with a global mindset, we design solutions that scale across markets, cultures, and platforms seamlessly.",
    },
  ];

  return (
    <div style={{ background: "#ffffff", minHeight: "100vh", color: "#0F172A" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300&display=swap');

        *, *::before, *::after { 
          box-sizing: border-box; 
          margin: 0; 
          padding: 0; 
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }
        @keyframes slideRight {
          from { transform: scaleX(0); } to { transform: scaleX(1); }
        }
        @keyframes float {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-12px) rotate(3deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); } to { transform: rotate(360deg); }
        }
        @keyframes pulse-ring {
          0%   { transform: scale(0.95); opacity: 0.7; }
          100% { transform: scale(1.4);  opacity: 0; }
        }

        .nav-link {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          color: #64748b;
          text-decoration: none;
          letter-spacing: 0.05em;
          transition: color 0.2s ease;
          cursor: pointer;
        }
        .nav-link:hover { color: #3b82f6; }

        .hero-tag {
          display: inline-flex; 
          align-items: center; 
          gap: 8px;
          font-family: 'Inter', sans-serif;
          font-size: 11px; 
          font-weight: 600;
          letter-spacing: 0.14em; 
          text-transform: uppercase;
          color: #3b82f6;
          border: 1px solid rgba(59,130,246,0.2);
          background: rgba(59,130,246,0.05);
          padding: 7px 16px; 
          border-radius: 100px;
          animation: fadeUp 0.6s ease 0.2s both;
        }

        .divider-line {
          height: 1px; 
          background: #e2e8f0; 
          width: 100%;
        }
      `}</style>

      {/* ── HERO ──────────────────────────────────────────────────────────────── */}
      <section
        style={{
          paddingTop: "100px",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        }}
      >
        {/* Background gradient accent */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(135deg, rgba(59,130,246,0.03), rgba(37,99,235,0.02))",
            pointerEvents: "none",
          }}
        />

        {/* Radial glow - blue tint */}
        <div
          style={{
            position: "absolute",
            top: "30%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: "800px",
            height: "600px",
            background:
              "radial-gradient(ellipse at center, rgba(59,130,246,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Decorative accent */}
        <div
          style={{
            position: "absolute",
            right: "5%",
            top: "15%",
            opacity: 0.03,
            animation: "spin-slow 60s linear infinite",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            border: "2px solid #3b82f6",
          }}
        />

        <div
          style={{
            maxWidth: "1312px",
            margin: "0 auto",
            padding: "0 48px",
            width: "100%",
            paddingBottom: "60px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
          }}
        >
          {/* Left side: Content */}
          <div>
            {/* Eyebrow */}
            <div className="hero-tag">
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#3b82f6",
                  display: "inline-block",
                }}
              />
              Est. 2024 · Pvt Ltd · India
            </div>

            {/* Headline */}
            <div style={{ marginTop: "24px", maxWidth: "860px" }}>
              <h1
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(32px, 5vw, 64px)",
                  fontWeight: 800,
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                  color: "#1e293b",
                  animation: heroVisible ? "fadeUp 0.8s ease 0.3s both" : "none",
                }}
              >
                Simplifying
              </h1>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "24px",
                  animation: heroVisible ? "fadeUp 0.8s ease 0.4s both" : "none",
                }}
              >
                <h1
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "clamp(32px, 5vw, 64px)",
                    fontWeight: 800,
                    lineHeight: 0.95,
                    letterSpacing: "-0.03em",
                    color: "#64748b",
                  }}
                >
                  Technology
                </h1>
                {/* Animated dash line */}
                <div
                  style={{
                    flex: 1,
                    height: "2px",
                    background:
                      "linear-gradient(90deg, #3b82f6, transparent)",
                    animation: heroVisible
                      ? "slideRight 1.2s ease 0.8s both"
                      : "none",
                    transformOrigin: "left",
                  }}
                />
              </div>
              <h1
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(32px, 5vw, 64px)",
                  fontWeight: 800,
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                  animation: heroVisible ? "fadeUp 0.8s ease 0.5s both" : "none",
                }}
              >
                <span style={{ color: "#3b82f6" }}>&amp;</span> Empowering
              </h1>
              <h1
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(32px, 5vw, 64px)",
                  fontWeight: 800,
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                  color: "#64748b",
                  animation: heroVisible ? "fadeUp 0.8s ease 0.6s both" : "none",
                }}
              >
                Businesses
              </h1>
            </div>

            {/* Sub copy + CTA buttons */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                marginTop: "36px",
                animation: heroVisible ? "fadeUp 0.7s ease 0.75s both" : "none",
              }}
            >
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "17px",
                  fontWeight: 300,
                  color: "#64748b",
                  lineHeight: 1.8,
                  maxWidth: "440px",
                }}
              >
                Founded in 2024 — on a mission to make cutting-edge technology
                accessible and intuitive for businesses of every scale.
              </p>
              <div style={{ display: "flex", gap: "16px" }}>
                <button
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#ffffff",
                    background: "#3b82f6",
                    border: "none",
                    padding: "14px 32px",
                    cursor: "pointer",
                    transition: "background 0.2s ease",
                    borderRadius: "8px",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#2563eb")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "#3b82f6")
                  }
                >
                  Our Story
                </button>
                <button
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: 500,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#3b82f6",
                    background: "transparent",
                    border: "1px solid #cbd5e1",
                    padding: "14px 32px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    borderRadius: "8px",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#3b82f6";
                    e.currentTarget.style.background = "#eff6ff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#cbd5e1";
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  View Services
                </button>
              </div>
            </div>
          </div>

          {/* Right side: Image */}
          <div style={{ position: "relative" }}>
            {/* Image container */}
            <div
              style={{
                position: "relative",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 30px 80px rgba(59, 130, 246, 0.2)",
                animation: heroVisible ? "fadeUp 0.9s ease 0.4s both" : "none",
              }}
            >
              <img
                src="/image/aa.jpg"
                alt="Hero Visual"
                style={{
                  width: "100%",
                  height: "300px",
                  display: "block",
                  objectFit: "cover",
                }}
              />
              
              {/* Overlay gradient for depth */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, transparent 50%)",
                  pointerEvents: "none",
                }}
              />
            </div>

            {/* Secondary image row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginTop: "16px" }}>
              <div
                style={{
                  borderRadius: "14px",
                  overflow: "hidden",
                  boxShadow: "0 20px 50px rgba(15, 23, 42, 0.08)",
                  height: "120px",
                }}
              >
                <img
                  src="/image/ab1.jpg"
                  alt="Company Image 1"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
              <div
                style={{
                  borderRadius: "14px",
                  overflow: "hidden",
                  boxShadow: "0 20px 50px rgba(15, 23, 42, 0.08)",
                  height: "120px",
                }}
              >
                <img
                  src="/image/ab2.jpg"
                  alt="Company Image 2"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
            </div>

            {/* Decorative elements */}
            <div
              style={{
                position: "absolute",
                top: "-20px",
                right: "-20px",
                width: "150px",
                height: "150px",
                background: "radial-gradient(circle, rgba(59, 130, 246, 0.15), transparent)",
                borderRadius: "50%",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "-30px",
                left: "-30px",
                width: "180px",
                height: "180px",
                background: "radial-gradient(circle, rgba(37, 99, 235, 0.1), transparent)",
                borderRadius: "50%",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────────────────────── */}
      <div
        ref={statsRef}
        style={{
          borderTop: "1px solid #e2e8f0",
          borderBottom: "1px solid #e2e8f0",
          background: "#f8fafc",
        }}
      >
        <div
          style={{
            maxWidth: "1312px",
            margin: "0 auto",
            padding: "56px 48px",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0",
          }}
        >
          <StatCard
            value="2024"
            suffix=""
            label="Founded"
            delay={0.0}
            inView={statsInView}
          />
          <StatCard
            value="15"
            suffix="+"
            label="Projects Delivered"
            delay={0.1}
            inView={statsInView}
          />
          <StatCard
            value="100"
            suffix="%"
            label="Client Commitment"
            delay={0.2}
            inView={statsInView}
          />
          <StatCard
            value="24"
            suffix="/7"
            label="Support Available"
            delay={0.3}
            inView={statsInView}
          />
        </div>
      </div>

      {/* ── ABOUT SECTION ─────────────────────────────────────────────────────── */}
      <section
        ref={aboutRef}
        style={{
          padding: "120px 0",
          position: "relative",
          overflow: "hidden",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            width: "40%",
            height: "80%",
            background:
              "radial-gradient(ellipse at right, #3b82f608, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: "1312px", margin: "0 auto", padding: "0 48px" }}>
          {/* Section label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "64px",
              animation: aboutInView ? "fadeUp 0.6s ease 0.1s both" : "none",
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#3b82f6",
              }}
            >
              01 / About Company
            </span>
            <div style={{ flex: 1, height: "1px", background: "#e2e8f0" }} />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "96px",
              alignItems: "start",
            }}
          >
            {/* Left: big heading */}
            <div>
              <h2
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(32px, 4vw, 52px)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                  color: "#1e293b",
                  animation: aboutInView
                    ? "fadeUp 0.7s ease 0.2s both"
                    : "none",
                }}
              >
                Born from a passion for{" "}
                <span style={{ color: "#3b82f6", fontStyle: "italic" }}>
                  simplifying
                </span>{" "}
                technology.
              </h2>

              {/* Timeline marker */}
              <div
                style={{
                  marginTop: "48px",
                  padding: "24px 0",
                  borderTop: "1px solid #e2e8f0",
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  animation: aboutInView
                    ? "fadeUp 0.7s ease 0.4s both"
                    : "none",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    background: "#3b82f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    borderRadius: "12px",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M3 10h14M10 3l7 7-7 7"
                      stroke="#ffffff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#1e293b",
                    }}
                  >
                    Fidelsya Technologies Pvt Ltd
                  </p>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "13px",
                      color: "#64748b",
                      marginTop: "3px",
                    }}
                  >
                    Incorporated 2024 · India
                  </p>
                </div>
              </div>

              {/* Vision pill */}
              <div
                style={{
                  marginTop: "24px",
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  padding: "20px 24px",
                  borderRadius: "12px",
                  animation: aboutInView
                    ? "fadeUp 0.7s ease 0.5s both"
                    : "none",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#3b82f6",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    marginBottom: "8px",
                  }}
                >
                  Our Vision
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "15px",
                    fontStyle: "italic",
                    color: "#475569",
                    lineHeight: 1.7,
                  }}
                >
                  "To become a key player in the global tech ecosystem — known
                  for innovative, reliable, and accessible solutions."
                </p>
              </div>
            </div>

            {/* Right: Image showcase */}
            <div style={{ position: "relative" }}>
              {/* Image container with shadow */}
              <div
                style={{
                  position: "relative",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 20px 60px rgba(59, 130, 246, 0.15)",
                  animation: aboutInView ? "fadeUp 0.8s ease 0.3s both" : "none",
                }}
              >
                <img
                  src="/image/at.png"
                  alt="Company Culture"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    objectFit: "cover",
                  }}
                />
              </div>

              {/* Decorative accent circle */}
              <div
                style={{
                  position: "absolute",
                  bottom: "-40px",
                  right: "-40px",
                  width: "200px",
                  height: "200px",
                  background: "radial-gradient(circle, rgba(59, 130, 246, 0.1), transparent)",
                  borderRadius: "50%",
                  pointerEvents: "none",
                }}
              />

              {/* Info badge */}
              <div
                style={{
                  position: "absolute",
                  bottom: "24px",
                  left: "24px",
                  background: "rgba(255, 255, 255, 0.95)",
                  backdrop: "blur(10px)",
                  padding: "20px 24px",
                  borderRadius: "12px",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
                  animation: aboutInView ? "fadeUp 0.8s ease 0.5s both" : "none",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#3b82f6",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    marginBottom: "6px",
                  }}
                >
                  Our Culture
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "#1e293b",
                  }}
                >
                  Innovation & Excellence
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────────────────── */}
      <section
        ref={whyRef}
        style={{
          padding: "120px 0",
          background: "#f8fafc",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: "1312px",
            margin: "0 auto",
            padding: "0 48px",
            position: "relative",
          }}
        >
          {/* Section label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "64px",
              animation: whyInView ? "fadeUp 0.6s ease 0.1s both" : "none",
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#3b82f6",
              }}
            >
              02 / Why Choose Us
            </span>
            <div style={{ flex: 1, height: "1px", background: "#e2e8f0" }} />
          </div>

          {/* Heading */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "96px",
              marginBottom: "64px",
              alignItems: "end",
            }}
          >
            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "#1e293b",
                animation: whyInView ? "fadeUp 0.7s ease 0.2s both" : "none",
              }}
            >
              Turning Ideas Into{" "}
              <span style={{ color: "#3b82f6", fontStyle: "italic" }}>
                Visual Reality
              </span>{" "}
              Together
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "15px",
                fontWeight: 400,
                color: "#64748b",
                lineHeight: 1.8,
                animation: whyInView ? "fadeUp 0.7s ease 0.3s both" : "none",
              }}
            >
              We're not just another tech firm. We're a committed team of
              builders who take pride in every pixel, every line of code, and
              every solution we craft for our clients.
            </p>
          </div>

          {/* Cards grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1px",
              background: "#e2e8f0",
              borderRadius: "16px",
              overflow: "hidden",
            }}
          >
            {whyCards.map((card, i) => (
              <WhyCard
                key={card.title}
                {...card}
                delay={0.1 + i * 0.07}
                inView={whyInView}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION STRIP ─────────────────────────────────────────────────────── */}
      <section
        ref={missionRef}
        style={{
          padding: "100px 0",
          background: "#ffffff",
          borderTop: "1px solid #e2e8f0",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <div style={{ maxWidth: "1312px", margin: "0 auto", padding: "0 48px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "auto 1fr",
              gap: "80px",
              alignItems: "center",
            }}
          >
            {/* Big M */}
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "180px",
                fontWeight: 800,
                color: "#e2e8f0",
                lineHeight: 1,
                userSelect: "none",
                animation: missionInView ? "fadeIn 1s ease 0.2s both" : "none",
              }}
            >
              M
            </div>
            <div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#3b82f6",
                  marginBottom: "24px",
                  animation: missionInView
                    ? "fadeUp 0.6s ease 0.3s both"
                    : "none",
                }}
              >
                Our Mission
              </p>
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(24px, 3vw, 40px)",
                  fontWeight: 700,
                  color: "#1e293b",
                  lineHeight: 1.2,
                  letterSpacing: "-0.02em",
                  marginBottom: "24px",
                  animation: missionInView
                    ? "fadeUp 0.7s ease 0.35s both"
                    : "none",
                }}
              >
                To innovate and deliver software solutions that cater to the
                dynamic needs of modern enterprises.
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  fontWeight: 400,
                  color: "#64748b",
                  lineHeight: 1.8,
                  maxWidth: "560px",
                  animation: missionInView
                    ? "fadeUp 0.7s ease 0.45s both"
                    : "none",
                }}
              >
                We are fueled by ambition, creativity, and a deep commitment to
                our craft. Every project we undertake is a step towards becoming
                a key player in the global tech ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
