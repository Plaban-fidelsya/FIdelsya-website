import React, { useEffect, useRef, useState } from "react";

const TrustBuildSection = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "linear-gradient(135deg, #f8faff 0%, #f0f4ff 40%, #fdf6f0 100%)",
        padding: "96px 0",
        overflow: "hidden",
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .tbs-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          display: flex;
          align-items: center;
          gap: 80px;
        }

        .tbs-text { flex: 1; max-width: 520px; }

        .tbs-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #fff1e6, #ffe4cc);
          border: 1px solid #f97316;
          color: #c2410c;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 100px;
          margin-bottom: 24px;
          opacity: 0;
          transform: translateY(20px);
          animation: ${visible ? "fadeUp 0.6s ease forwards" : "none"};
          animation-delay: 0.1s;
        }

        .tbs-heading {
          font-size: clamp(36px, 4vw, 52px);
          font-weight: 800;
          line-height: 1.12;
          color: #0f172a;
          margin-bottom: 24px;
          opacity: 0;
          transform: translateY(24px);
          animation: ${visible ? "fadeUp 0.7s ease forwards" : "none"};
          animation-delay: 0.2s;
        }

        .tbs-heading .accent-a {
          color: #2563eb;
          font-style: italic;
        }

        .tbs-heading .accent-step {
          position: relative;
          color: #f97316;
        }

        .tbs-heading .accent-step::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #f97316, #fb923c);
          border-radius: 2px;
        }

        .tbs-body {
          font-size: 16px;
          line-height: 1.8;
          color: #475569;
          margin-bottom: 16px;
          opacity: 0;
          transform: translateY(20px);
          animation: ${visible ? "fadeUp 0.7s ease forwards" : "none"};
        }

        .tbs-body:nth-child(4) { animation-delay: 0.3s; }
        .tbs-body:nth-child(5) { animation-delay: 0.4s; }

        .tbs-stats {
          display: flex;
          gap: 32px;
          margin: 32px 0;
          opacity: 0;
          transform: translateY(20px);
          animation: ${visible ? "fadeUp 0.7s ease forwards" : "none"};
          animation-delay: 0.45s;
        }

        .tbs-stat-item {
          display: flex;
          flex-direction: column;
        }

        .tbs-stat-number {
          font-size: 32px;
          font-weight: 800;
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1;
        }

        .tbs-stat-number.orange {
          background: linear-gradient(135deg, #ea580c, #f97316);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .tbs-stat-label {
          font-size: 12px;
          font-weight: 600;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-top: 4px;
        }

        .tbs-divider {
          width: 1px;
          background: #e2e8f0;
          align-self: stretch;
        }

        .tbs-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #f97316;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          opacity: 0;
          transform: translateY(20px);
          animation: ${visible ? "fadeUp 0.7s ease forwards" : "none"};
          animation-delay: 0.55s;
          transition: gap 0.3s ease;
          cursor: pointer;
        }

        .tbs-cta:hover { gap: 16px; }

        .tbs-cta-arrow {
          width: 34px;
          height: 34px;
          border: 2px solid #f97316;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease, transform 0.3s ease;
        }

        .tbs-cta:hover .tbs-cta-arrow {
          background: #f97316;
          transform: rotate(-45deg);
        }

        .tbs-cta:hover .tbs-cta-arrow svg { stroke: white; }

        .tbs-visual {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          opacity: 0;
          transform: translateX(40px);
          animation: ${visible ? "slideLeft 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards" : "none"};
          animation-delay: 0.3s;
        }

        .tbs-trust-image {
          width: 100%;
          max-width: 560px;
          height: auto;
          display: block;
          object-fit: contain;
          background: transparent;
          border-radius: 24px;
        }

        @keyframes fadeUp {
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideLeft {
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes spinReverse { to { transform: rotate(-360deg); } }
        @keyframes pulse { 0%,100%{opacity:1;r:6} 50%{opacity:0.5;r:9} }
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(64px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(64px) rotate(-360deg); }
        }
        @keyframes orbitReverse {
          from { transform: rotate(0deg) translateX(52px) rotate(0deg); }
          to { transform: rotate(-360deg) translateX(52px) rotate(360deg); }
        }

        .gear-a { transform-origin: 452px 56px; animation: spin 10s linear infinite; }
        .gear-b { transform-origin: 490px 88px; animation: spinReverse 7s linear infinite; }
        .orbit-dot-1 { transform-origin: 302px 198px; animation: orbit 6s linear infinite; }
        .orbit-dot-2 { transform-origin: 302px 198px; animation: orbitReverse 9s linear infinite; }

        @media (max-width: 900px) {
          .tbs-container { flex-direction: column; gap: 48px; padding: 0 24px; }
          .tbs-visual { width: 100%; }
        }
      `}</style>

      <div className="tbs-container">
        {/* ── LEFT: Text ── */}
        <div className="tbs-text">
          <div className="tbs-eyebrow">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <circle cx="5" cy="5" r="4" fill="#f97316" />
              <circle cx="5" cy="5" r="2" fill="#fff" />
            </svg>
            Since 2024 · Trusted Globally
          </div>

          <h2 className="tbs-heading">
            Taking you a Step Further{" "}
          </h2>

          <p className="tbs-body">
            Fidelsya Technologies Pvt Ltd came into existence in 2024, with an aim
            to bring the best conceived ideas and thoughts into reality. We stand
            uniquely in the globe in terms of technology, innovation, and quality
            services.
          </p>
          <p className="tbs-body">
            We provide multi-technology, cross-functional, and independent software
            solutions to business organizations worldwide—bringing new dimensions
            to your business through skilled talent and modern methodology.
          </p>

          <div className="tbs-stats">
            <div className="tbs-stat-item">
              <span className="tbs-stat-number">3</span>
              <span className="tbs-stat-label">Years Active</span>
            </div>
            <div className="tbs-divider" />
            <div className="tbs-stat-item">
              <span className="tbs-stat-number ">50+</span>
              <span className="tbs-stat-label">Projects Done</span>
            </div>
            <div className="tbs-divider" />
            <div className="tbs-stat-item">
              <span className="tbs-stat-number">15+</span>
              <span className="tbs-stat-label">Clients Served</span>
            </div>
          </div>

       
        </div>

        {/* ── RIGHT: Trust image illustration ── */}
        <div className="tbs-visual">
          <img
            className="tbs-trust-image"
            src="/image/trust.png"
            alt="Trust illustration"
          />
        </div>
      </div>
    </section>
  );
};

export default TrustBuildSection;