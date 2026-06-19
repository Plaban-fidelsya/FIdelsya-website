import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useAnimationFrame } from "framer-motion";

const HERO_IMAGES = [
  "/image/hero.jpg",
  "/image/hero1.jpg",
  "/image/hero2.jpg",
  "/image/hero3.jpg",
  "/image/hero4.jpg",
];

const CARD_LABELS = [
  { label: "Global Network", icon: "🌐" },
  { label: "Speed & Power", icon: "⚡" },
  { label: "Secure Connect", icon: "🔒" },
  { label: "Smart Cloud", icon: "☁️" },
  { label: "Edge Delivery", icon: "🚀" },
];

const ORBIT_RADIUS_DESKTOP = 185;
const ORBIT_RADIUS_TABLET = 145;
const CARD_COUNT = 5;
const ROTATION_DURATION = 20000; // ms for one full orbit

// -------------------------------------------------------------------
// Floating Particles
// -------------------------------------------------------------------
function Particles() {
  const particles = Array.from({ length: 22 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 1.5 + Math.random() * 2.5,
    dur: 6 + Math.random() * 10,
    delay: Math.random() * 8,
    opacity: 0.15 + Math.random() * 0.3,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-cyan-300"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [p.opacity, p.opacity * 0.4, p.opacity],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// -------------------------------------------------------------------
// Orbital Card
// -------------------------------------------------------------------
function OrbitalCard({ index, angle, isActive, image, label, icon, onClick, onHoverStart, onHoverEnd }) {
  const rad = (angle * Math.PI) / 180;
  const orbitRadius = typeof window !== "undefined" && window.innerWidth < 768
    ? ORBIT_RADIUS_TABLET
    : ORBIT_RADIUS_DESKTOP;

  const x = Math.cos(rad) * orbitRadius;
  const y = Math.sin(rad) * orbitRadius * 0.38; // flatten for 3D ellipse feel

  // Depth cue: cards behind center are slightly smaller + dimmer
  const isBehind = Math.sin(rad) > 0;
  const depthScale = isBehind ? 0.82 : 1;
  const depthOpacity = isBehind ? 0.72 : 1;
  const zIndex = isBehind ? 1 : 20;

  return (
    <motion.div
      className="absolute cursor-pointer select-none"
      style={{
        left: "50%",
        top: "50%",
        x: x - 52,
        y: y - 52,
        zIndex: isActive ? 30 : zIndex,
        willChange: "transform",
      }}
      animate={{
        scale: isActive ? 1.22 * depthScale : depthScale,
        opacity: depthOpacity,
      }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      onClick={onClick}
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
      whileHover={{ scale: isActive ? 1.28 : 1.12 * depthScale }}
    >
      {/* Glow ring on active */}
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-2xl"
          style={{
            boxShadow: "0 0 28px 8px rgba(34,211,238,0.55), 0 0 60px 16px rgba(34,211,238,0.18)",
            borderRadius: 18,
          }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* Card body */}
      <div
        style={{
          width: 104,
          height: 104,
          borderRadius: 18,
          overflow: "hidden",
          border: isActive
            ? "2px solid rgba(34,211,238,0.8)"
            : "1.5px solid rgba(255,255,255,0.18)",
          background: "rgba(10,30,60,0.55)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          boxShadow: isActive
            ? "0 8px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)"
            : "0 4px 16px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.07)",
          position: "relative",
        }}
      >
        <img
          src={image}
          alt={label}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          draggable={false}
        />
        {/* Bottom label */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "18px 6px 5px",
            background: "linear-gradient(to top, rgba(0,10,30,0.82) 0%, transparent 100%)",
            textAlign: "center",
          }}
        >
          <span style={{ fontSize: 9, fontWeight: 600, color: isActive ? "#67e8f9" : "rgba(200,230,255,0.8)", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            {icon} {label}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// -------------------------------------------------------------------
// Central Hub
// -------------------------------------------------------------------
function CentralHub({ activeIndex, prevIndex }) {
  return (
    <div
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
        width: 200,
        height: 200,
        zIndex: 10,
      }}
    >
      {/* Outer ambient glow */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.18) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Ring 1 */}
      <div
        className="absolute rounded-full"
        style={{
          inset: -20,
          border: "1px solid rgba(34,211,238,0.2)",
          borderRadius: "50%",
        }}
      />
      {/* Ring 2 */}
      <div
        className="absolute rounded-full"
        style={{
          inset: -36,
          border: "1px dashed rgba(34,211,238,0.1)",
          borderRadius: "50%",
        }}
      />

      {/* Hub container */}
      <motion.div
        className="absolute inset-0 rounded-full overflow-hidden"
        style={{
          border: "2px solid rgba(34,211,238,0.45)",
          background: "rgba(5,20,50,0.6)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: "0 0 40px rgba(34,211,238,0.25), 0 0 80px rgba(34,211,238,0.08), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIndex}
            src={HERO_IMAGES[activeIndex]}
            alt={`Hero ${activeIndex + 1}`}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.75, ease: "easeInOut" }}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            draggable={false}
          />
        </AnimatePresence>

        {/* Inner vignette */}
        <div
          className="absolute inset-0 rounded-full"
          style={{ background: "radial-gradient(circle, transparent 55%, rgba(0,10,30,0.5) 100%)" }}
        />

        {/* Counter badge */}
        <div
          style={{
            position: "absolute",
            bottom: 12,
            right: 12,
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(8px)",
            borderRadius: 20,
            padding: "2px 8px",
            fontSize: 10,
            fontWeight: 600,
            color: "rgba(200,240,255,0.9)",
            letterSpacing: "0.06em",
          }}
        >
          {String(activeIndex + 1).padStart(2, "0")} / {String(HERO_IMAGES.length).padStart(2, "0")}
        </div>
      </motion.div>
    </div>
  );
}

// -------------------------------------------------------------------
// Orbital System
// -------------------------------------------------------------------
function OrbitalSystem() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const lastTimeRef = useRef(null);
  const accumulatedRef = useRef(0);
  const autoTimerRef = useRef(null);

  // Angle each card occupies (evenly spaced)
  const cardBaseAngles = Array.from({ length: CARD_COUNT }, (_, i) => (360 / CARD_COUNT) * i);

  useAnimationFrame((t) => {
    if (isPaused) { lastTimeRef.current = null; return; }
    if (lastTimeRef.current === null) { lastTimeRef.current = t; }
    const delta = t - lastTimeRef.current;
    lastTimeRef.current = t;
    accumulatedRef.current += delta;
    const deg = (accumulatedRef.current / ROTATION_DURATION) * 360;
    setRotationDeg(deg % 360);
  });

  const advance = useCallback(() => {
    setActiveIndex((prev) => {
      setPrevIndex(prev);
      return (prev + 1) % CARD_COUNT;
    });
  }, []);

  useEffect(() => {
    if (!isPaused) {
      autoTimerRef.current = setInterval(advance, 5000);
    }
    return () => clearInterval(autoTimerRef.current);
  }, [isPaused, advance]);

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: "100%", height: 480 }}
    >
      {/* Ambient gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            width: 260,
            height: 260,
            background: "radial-gradient(circle, rgba(34,211,238,0.12) 0%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 400,
            height: 400,
            background: "radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 65%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
          }}
        />
      </div>

      {/* Orbit path ring (visual) */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: ORBIT_RADIUS_DESKTOP * 2 + 4,
          height: ORBIT_RADIUS_DESKTOP * 2 * 0.38 + 4,
          border: "1px dashed rgba(34,211,238,0.12)",
          borderRadius: "50%",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        }}
      />

      {/* Cards */}
      {cardBaseAngles.map((base, i) => {
        const currentAngle = base + rotationDeg;
        return (
          <OrbitalCard
       
    
            angle={currentAngle}
            isActive={i === activeIndex}
            image={HERO_IMAGES[i]}
     
  
            onClick={() => {
              setPrevIndex(activeIndex);
              setActiveIndex(i);
            }}
            onHoverStart={() => setIsPaused(true)}
            onHoverEnd={() => setIsPaused(false)}
          />
        );
      })}

      {/* Central hub */}
      <CentralHub activeIndex={activeIndex} prevIndex={prevIndex} />
    </div>
  );
}

// -------------------------------------------------------------------
// Mobile Carousel (fallback)
// -------------------------------------------------------------------
function MobileCarousel({ activeIndex, onSelect }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 mt-4 px-2 snap-x snap-mandatory">
      {HERO_IMAGES.map((img, i) => (
        <div
          key={i}
          onClick={() => onSelect(i)}
          className="flex-shrink-0 snap-center cursor-pointer"
          style={{
            width: 72,
            height: 72,
            borderRadius: 14,
            overflow: "hidden",
            border: i === activeIndex ? "2px solid rgba(34,211,238,0.8)" : "1.5px solid rgba(255,255,255,0.15)",
            boxShadow: i === activeIndex ? "0 0 16px rgba(34,211,238,0.4)" : "none",
            transition: "border 0.3s, box-shadow 0.3s",
          }}
        >
          <img src={img} alt={CARD_LABELS[i].label} style={{ width: "100%", height: "100%", objectFit: "cover" }} draggable={false} />
        </div>
      ))}
    </div>
  );
}

// -------------------------------------------------------------------
// Main HeroSection
// -------------------------------------------------------------------
export default function HeroSection() {
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden mt-28"
      style={{ backgroundColor: "rgb(10, 87, 110)" }}
    >
      {/* Geometric background SVG */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 600"
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        >
          <line x1="-100" y1="420" x2="1300" y2="50" stroke="#DFD9CD" strokeWidth="1.25" />
          <line x1="-100" y1="220" x2="1300" y2="-150" stroke="#DFD9CD" strokeWidth="1.25" />
          <line x1="-100" y1="620" x2="1300" y2="250" stroke="#DFD9CD" strokeWidth="1.25" />
          <line x1="220" y1="80" x2="220" y2="440" stroke="#DFD9CD" strokeWidth="1.5" />
          <line x1="520" y1="180" x2="520" y2="540" stroke="#DFD9CD" strokeWidth="1.5" />
          <line x1="220" y1="80" x2="520" y2="180" stroke="#DFD9CD" strokeWidth="1.5" />
          <line x1="220" y1="440" x2="520" y2="540" stroke="#DFD9CD" strokeWidth="1.5" />
          <line x1="740" y1="250" x2="740" y2="610" stroke="#DFD9CD" strokeWidth="1.5" />
          <line x1="1040" y1="350" x2="1040" y2="710" stroke="#DFD9CD" strokeWidth="1.5" />
          <line x1="740" y1="250" x2="1040" y2="350" stroke="#DFD9CD" strokeWidth="1.5" />
          <line x1="740" y1="610" x2="1040" y2="710" stroke="#DFD9CD" strokeWidth="1.5" />
          <line x1="520" y1="360" x2="740" y2="430" stroke="#DFD9CD" strokeWidth="1.25" />
          <line x1="220" y1="260" x2="740" y2="90" stroke="#DFD9CD" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="520" y1="180" x2="740" y2="250" stroke="#DFD9CD" strokeWidth="1.25" />
        </svg>
      </div>

      {/* Particles */}
      <Particles />

      <div className="container-custom relative z-10 max-w-[1400px] mx-auto px-5 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* LEFT COLUMN — unchanged */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col gap-6 max-w-xl"
          >
            <style>{`
              @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap');
              .hero-handwritten {
                font-family: 'Caveat', cursive;
                font-weight: 700;
                line-height: 1.15;
                letter-spacing: -0.01em;
              }
            `}</style>

            <h1 className="hero-handwritten" style={{ fontSize: "clamp(2.8rem, 5.5vw, 5rem)" }}>
              <span style={{ color: "#0D1B3E", display: "block" }}>
                It's your journey.
              </span>
              <span style={{ color: "#ffffff", display: "block", marginTop: "0.1em", paddingLeft: "1.5rem" }}>
                Connect with
              </span>
              <span style={{ color: "#ffffff", display: "block", marginTop: "0.1em" }}>
                the best.
              </span>
            </h1>

            <p
              className="hero-handwritten"
              style={{ fontSize: "clamp(1.3rem, 2.4vw, 1.75rem)", color: "#ffffff", lineHeight: 1.35, paddingLeft: "0.25rem" }}
            >
              Run on confidence with the global leader
              <br className="hidden lg:block" /> in high-speed connectivity.
            </p>
          </motion.div>

          {/* RIGHT COLUMN — Orbital System */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            {/* Desktop / Tablet: full orbital system */}
            <div className="hidden sm:block w-full max-w-[520px]">
              <OrbitalSystem />
            </div>

            {/* Mobile: center image + horizontal strip */}
            <div className="sm:hidden w-full flex flex-col items-center">
              <div
                style={{
                  width: 200,
                  height: 200,
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "2px solid rgba(34,211,238,0.45)",
                  boxShadow: "0 0 40px rgba(34,211,238,0.22)",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={mobileActiveIndex}
                    src={HERO_IMAGES[mobileActiveIndex]}
                    alt={`Hero ${mobileActiveIndex + 1}`}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    draggable={false}
                  />
                </AnimatePresence>
              </div>
              <MobileCarousel activeIndex={mobileActiveIndex} onSelect={setMobileActiveIndex} />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}