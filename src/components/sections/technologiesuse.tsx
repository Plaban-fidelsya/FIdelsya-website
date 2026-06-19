import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useAnimationFrame, AnimatePresence } from "framer-motion";
import {
  FaReact, FaNodeJs, FaPython, FaDocker, FaAws, FaGitAlt,
  FaFigma, FaCss3Alt, FaHtml5, FaJsSquare, FaDatabase,
  FaPhp, FaJava, FaLinux, FaWordpress, FaAngular, FaVuejs,
  FaSwift, FaAndroid, FaApple,
} from "react-icons/fa";
import {
  SiNextdotjs, SiTypescript, SiTailwindcss, SiFlutter,
  SiFirebase, SiMongodb, SiPostgresql, SiFramer, SiVercel,
  SiGraphql, SiRedis, SiKubernetes, SiTerraform, SiGithubactions,
  SiWebpack, SiVite, SiSass, SiStorybook, SiJest,
  SiSupabase, SiPrisma, SiDrizzle, SiStripe, SiSentry,
  SiOpenai, SiHuggingface, SiLangchain, SiElasticsearch,
  SiNginx, SiMysql, SiSqlite, SiClickhouse,
} from "react-icons/si";
import { TbBrandReactNative, TbBrandDeno, TbBrandThreejs, TbBrandSocketIo } from "react-icons/tb";

// ─── All 50 Technologies across 4 rings ────────────────────────────────────────
const technologies = [
  // ── RING 1 (r=120) — 6 core frontend/backend ──
  { name: "React",        Icon: FaReact,           color: "#61DAFB", ring: 1, start: 0,   dir: 1,  spd: 0.25 },
  { name: "Next.js",      Icon: SiNextdotjs,       color: "#111111", ring: 1, start: 60,  dir: -1, spd: 0.20 },
  { name: "TypeScript",   Icon: SiTypescript,      color: "#3178C6", ring: 1, start: 120, dir: 1,  spd: 0.28 },
  { name: "Node.js",      Icon: FaNodeJs,          color: "#68A063", ring: 1, start: 180, dir: -1, spd: 0.22 },
  { name: "Python",       Icon: FaPython,          color: "#3776AB", ring: 1, start: 240, dir: 1,  spd: 0.26 },
  { name: "JavaScript",   Icon: FaJsSquare,        color: "#F7DF1E", ring: 1, start: 300, dir: -1, spd: 0.24 },

  // ── RING 2 (r=215) — 12 infra/cloud/db ──
  { name: "Docker",       Icon: FaDocker,          color: "#2496ED", ring: 2, start: 0,   dir: -1, spd: 0.18 },
  { name: "AWS",          Icon: FaAws,             color: "#FF9900", ring: 2, start: 30,  dir: 1,  spd: 0.16 },
  { name: "MongoDB",      Icon: SiMongodb,         color: "#47A248", ring: 2, start: 60,  dir: -1, spd: 0.20 },
  { name: "PostgreSQL",   Icon: SiPostgresql,      color: "#4169E1", ring: 2, start: 90,  dir: 1,  spd: 0.17 },
  { name: "Redis",        Icon: SiRedis,           color: "#DC382D", ring: 2, start: 120, dir: -1, spd: 0.19 },
  { name: "Kubernetes",   Icon: SiKubernetes,      color: "#326CE5", ring: 2, start: 150, dir: 1,  spd: 0.15 },
  { name: "Terraform",    Icon: SiTerraform,       color: "#7B42BC", ring: 2, start: 180, dir: -1, spd: 0.18 },
  { name: "GraphQL",      Icon: SiGraphql,         color: "#E535AB", ring: 2, start: 210, dir: 1,  spd: 0.16 },
  { name: "Firebase",     Icon: SiFirebase,        color: "#FFCA28", ring: 2, start: 240, dir: -1, spd: 0.20 },
  { name: "Supabase",     Icon: SiSupabase,        color: "#3ECF8E", ring: 2, start: 270, dir: 1,  spd: 0.17 },
  { name: "MySQL",        Icon: SiMysql,           color: "#4479A1", ring: 2, start: 300, dir: -1, spd: 0.19 },
  { name: "Elasticsearch",Icon: SiElasticsearch,   color: "#FEC514", ring: 2, start: 330, dir: 1,  spd: 0.15 },

  // ── RING 3 (r=305) — 16 tooling/frameworks ──
  { name: "Tailwind CSS", Icon: SiTailwindcss,     color: "#06B6D4", ring: 3, start: 0,   dir: 1,  spd: 0.13 },
  { name: "Flutter",      Icon: SiFlutter,         color: "#02569B", ring: 3, start: 22,  dir: -1, spd: 0.12 },
  { name: "React Native", Icon: TbBrandReactNative,color: "#61DAFB", ring: 3, start: 44,  dir: 1,  spd: 0.14 },
  { name: "Angular",      Icon: FaAngular,         color: "#DD0031", ring: 3, start: 66,  dir: -1, spd: 0.13 },
  { name: "Vue.js",       Icon: FaVuejs,           color: "#42B883", ring: 3, start: 88,  dir: 1,  spd: 0.12 },
  { name: "Git",          Icon: FaGitAlt,          color: "#F05032", ring: 3, start: 110, dir: -1, spd: 0.14 },
  { name: "GitHub Actions",Icon: SiGithubactions,  color: "#2088FF", ring: 3, start: 132, dir: 1,  spd: 0.11 },
  { name: "Vite",         Icon: SiVite,            color: "#646CFF", ring: 3, start: 154, dir: -1, spd: 0.13 },
  { name: "Webpack",      Icon: SiWebpack,         color: "#8DD6F9", ring: 3, start: 176, dir: 1,  spd: 0.12 },
  { name: "Jest",         Icon: SiJest,            color: "#C21325", ring: 3, start: 198, dir: -1, spd: 0.14 },
  { name: "Storybook",    Icon: SiStorybook,       color: "#FF4785", ring: 3, start: 220, dir: 1,  spd: 0.11 },
  { name: "Prisma",       Icon: SiPrisma,          color: "#2D3748", ring: 3, start: 242, dir: -1, spd: 0.13 },
  { name: "Framer",       Icon: SiFramer,          color: "#0055FF", ring: 3, start: 264, dir: 1,  spd: 0.12 },
  { name: "Vercel",       Icon: SiVercel,          color: "#111111", ring: 3, start: 286, dir: -1, spd: 0.14 },
  { name: "Nginx",        Icon: SiNginx,           color: "#009639", ring: 3, start: 308, dir: 1,  spd: 0.11 },
  { name: "Sass",         Icon: SiSass,            color: "#CC6699", ring: 3, start: 330, dir: -1, spd: 0.13 },

  // ── RING 4 (r=392) — 16 AI/misc/specialty ──
  { name: "OpenAI",       Icon: SiOpenai,          color: "#10A37F", ring: 4, start: 0,   dir: -1, spd: 0.09 },
  { name: "Figma",        Icon: FaFigma,           color: "#F24E1E", ring: 4, start: 22,  dir: 1,  spd: 0.10 },
  { name: "HTML5",        Icon: FaHtml5,           color: "#E34F26", ring: 4, start: 44,  dir: -1, spd: 0.09 },
  { name: "CSS3",         Icon: FaCss3Alt,         color: "#1572B6", ring: 4, start: 67,  dir: 1,  spd: 0.10 },
  { name: "PHP",          Icon: FaPhp,             color: "#777BB4", ring: 4, start: 90,  dir: -1, spd: 0.09 },
  { name: "Java",         Icon: FaJava,            color: "#ED8B00", ring: 4, start: 112, dir: 1,  spd: 0.10 },
  { name: "Swift",        Icon: FaSwift,           color: "#FA7343", ring: 4, start: 135, dir: -1, spd: 0.09 },
  { name: "Android",      Icon: FaAndroid,         color: "#3DDC84", ring: 4, start: 157, dir: 1,  spd: 0.10 },
  { name: "iOS",          Icon: FaApple,           color: "#555555", ring: 4, start: 180, dir: -1, spd: 0.09 },
  { name: "Linux",        Icon: FaLinux,           color: "#FCC624", ring: 4, start: 202, dir: 1,  spd: 0.10 },
  { name: "Three.js",     Icon: TbBrandThreejs,    color: "#000000", ring: 4, start: 225, dir: -1, spd: 0.09 },
  { name: "Socket.io",    Icon: TbBrandSocketIo,   color: "#010101", ring: 4, start: 247, dir: 1,  spd: 0.10 },
  { name: "Deno",         Icon: TbBrandDeno,       color: "#70FFAF", ring: 4, start: 270, dir: -1, spd: 0.09 },
  { name: "Stripe",       Icon: SiStripe,          color: "#6772E5", ring: 4, start: 292, dir: 1,  spd: 0.10 },
  { name: "Sentry",       Icon: SiSentry,          color: "#FB4226", ring: 4, start: 315, dir: -1, spd: 0.09 },
  { name: "SQLite",       Icon: SiSqlite,          color: "#003B57", ring: 4, start: 337, dir: 1,  spd: 0.10 },
];

// ── Ring config ──────────────────────────────────────────────────────────────
const RINGS = {
  1: { r: 120, iconSize: 44, dash: "6 10" },
  2: { r: 215, iconSize: 40, dash: "8 14" },
  3: { r: 305, iconSize: 36, dash: "10 16" },
  4: { r: 392, iconSize: 32, dash: "12 20" },
};

// ── Category labels for legend ────────────────────────────────────────────────
const legendGroups = [
  { label: "Frontend", color: "#61DAFB",  dot: "#61DAFB" },
  { label: "Backend",  color: "#68A063",  dot: "#68A063" },
  { label: "Cloud & Infra", color: "#FF9900", dot: "#FF9900" },
  { label: "Database", color: "#4169E1",  dot: "#4169E1" },
  { label: "AI & Tools", color: "#10A37F", dot: "#10A37F" },
  { label: "Mobile",   color: "#3DDC84",  dot: "#3DDC84" },
];

const CANVAS = 900; // logical canvas size
const CENTER = CANVAS / 2;

export default function OrbitalTechStack() {
  const containerRef = useRef(null);
  const [angles, setAngles] = useState(() => technologies.map(t => t.start));
  const [hovered, setHovered] = useState(null);
  const [scale, setScale] = useState(1);
  const [paused, setPaused] = useState(false);

  // Responsive scale
  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        const w = containerRef.current.clientWidth;
        setScale(Math.min(w / CANVAS, 1));
      }
    };
    update();
    const ro = new ResizeObserver(update);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  // Animation loop
  useAnimationFrame((_, delta) => {
    if (paused) return;
    setAngles(prev =>
      prev.map((a, i) => {
        const t = technologies[i];
        return (a + t.dir * t.spd * (delta / 16)) % 360;
      })
    );
  });

  const toXY = useCallback((radius, angleDeg) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: CENTER + radius * Math.cos(rad),
      y: CENTER + radius * Math.sin(rad),
    };
  }, []);

  return (
    <section style={{
      background: "linear-gradient(135deg, #f8faff 0%, #f0f4ff 40%, #fdf6f0 100%)",
      padding: "96px 0 80px",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Outfit:wght@300;400;500;600;700&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseRing {
          0%,100% { opacity:0.5; transform: scale(1);   }
          50%      { opacity:1;   transform: scale(1.06); }
        }
        @keyframes centerSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>

      {/* Dot-pattern bg */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(#E8E4DA 1px, transparent 1px)",
        backgroundSize: "28px 28px", opacity: 0.55,
      }} />

      {/* Radial ambient glow */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "700px", height: "700px", background: "radial-gradient(circle, #D9770608 0%, transparent 65%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", position: "relative" }}>

        {/* ── Section header ── */}
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          

          <motion.h2
            initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.1 }}
            style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(36px,4.5vw,58px)", fontWeight:900, color:"#0A0A0A", lineHeight:1.05, letterSpacing:"-0.02em", marginBottom:"16px" }}
          >
            Technologies{" "}
            <span style={{ fontStyle:"italic", color:"#5e8ac4" }}>To Be Used</span>
          </motion.h2>

          <motion.p
            initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.2 }}
            style={{ fontFamily:"'Outfit',sans-serif", fontSize:"16px", fontWeight:300, color:"#78716C", lineHeight:1.8, maxWidth:"520px", margin:"0 auto" }}
          >
            50 technologies across the full stack — from frontend frameworks to cloud infrastructure, AI tooling, and everything in between.
          </motion.p>
        </div>

        {/* ── Pause toggle ── */}
        <div style={{ textAlign:"center", marginBottom:"32px" }}>
          <button
            onClick={() => setPaused(p => !p)}
            style={{
              fontFamily:"'Outfit',sans-serif", fontSize:"11px", fontWeight:600,
              letterSpacing:"0.1em", textTransform:"uppercase",
              color: paused ? "#D97706" : "#A8A29E",
              background:"transparent", border:`1px solid ${paused ? "#D97706" : "#E8E4DA"}`,
              padding:"7px 20px", cursor:"pointer", transition:"all 0.2s ease",
            }}
          >
            {paused ? "▶ Resume" : "⏸ Pause"}
          </button>
        </div>

        {/* ── Orbital canvas ── */}
        <div
          ref={containerRef}
          style={{ position:"relative", width:"100%", maxWidth:`${CANVAS}px`, margin:"0 auto", aspectRatio:"1/1" }}
        >
          {/* SVG rings */}
          <svg
            viewBox={`0 0 ${CANVAS} ${CANVAS}`}
            style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none" }}
          >
            <defs>
              <radialGradient id="hubGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor="#FDFCFA" />
                <stop offset="100%" stopColor="#F7F5F0" />
              </radialGradient>
              <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor="#D97706" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
              </radialGradient>
              <filter id="iconShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#0A0A0A" floodOpacity="0.10"/>
              </filter>
            </defs>

            {/* Ambient center glow */}
            <circle cx={CENTER} cy={CENTER} r={100} fill="url(#hubGlow)" />

            {/* Ring tracks */}
            {Object.entries(RINGS).map(([ring, cfg]) => (
              <circle
                key={ring}
                cx={CENTER} cy={CENTER}
                r={cfg.r}
                fill="none"
                stroke={ring === "1" ? "#D97706" : "#E8E4DA"}
                strokeWidth={ring === "1" ? "1.5" : "1"}
                strokeDasharray={cfg.dash}
                opacity={ring === "1" ? 0.4 : 0.55}
              />
            ))}

            {/* Center hub */}
            <circle cx={CENTER} cy={CENTER} r={72} fill="url(#hubGrad)" stroke="#E8E4DA" strokeWidth="1.5"/>
            <circle cx={CENTER} cy={CENTER} r={58} fill="none" stroke="#E8E4DA" strokeWidth="1" strokeDasharray="4 6" opacity="0.6"/>

            {/* Center logo / text */}
              <text x={CENTER} y={CENTER - 12} textAnchor="middle" fontFamily="'Playfair Display',serif" fontSize="16" fontWeight="900" fill="#0A0A0A">TECHNOLOGY</text>
            <text x={CENTER} y={CENTER + 8}  textAnchor="middle" fontFamily="'Outfit',sans-serif"          fontSize="12"  fontWeight="600" fill="#D97706" letterSpacing="3">STACK</text>
            <text x={CENTER} y={CENTER + 22} textAnchor="middle" fontFamily="'Outfit',sans-serif"          fontSize="12"  fontWeight="400" fill="#A8A29E" letterSpacing="1">TO BE USED</text>
          </svg>

          {/* Orbiting icons */}
          {technologies.map((tech, i) => {
            const ring = RINGS[tech.ring];
            const pos  = toXY(ring.r, angles[i]);
            const px   = pos.x * scale;
            const py   = pos.y * scale;
            const sz   = ring.iconSize;
            const isHov = hovered === tech.name;

            return (
              <div
                key={tech.name}
                style={{
                  position: "absolute",
                  left: px,
                  top:  py,
                  transform: "translate(-50%,-50%)",
                  zIndex: isHov ? 30 : 10,
                  cursor: "pointer",
                }}
                onMouseEnter={() => setHovered(tech.name)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Hover glow halo */}
                {isHov && (
                  <div style={{
                    position:"absolute", inset: "-10px", borderRadius:"12px",
                    background: `radial-gradient(circle, ${tech.color}30 0%, transparent 70%)`,
                    filter:"blur(6px)",
                    pointerEvents:"none",
                  }}/>
                )}

                {/* Icon tile */}
                <div style={{
                  width:  sz,
                  height: sz,
                  background: "#FFFFFF",
                  border: isHov ? `1.5px solid ${tech.color}` : "1px solid #E8E4DA",
                  borderRadius: "10px",
                  display: "flex", alignItems:"center", justifyContent:"center",
                  boxShadow: isHov
                    ? `0 6px 24px ${tech.color}28, 0 2px 8px rgba(0,0,0,0.08)`
                    : "0 1px 6px rgba(0,0,0,0.07)",
                  transition: "border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
                  transform: isHov ? "scale(1.18)" : "scale(1)",
                  filter: "url(#iconShadow)",
                }}>
                  <tech.Icon style={{ fontSize: sz * 0.48, color: tech.color, display:"block" }} />
                </div>

                {/* Tooltip */}
                <AnimatePresence>
                  {isHov && (
                    <motion.div
                      initial={{ opacity:0, y:4, scale:0.9 }}
                      animate={{ opacity:1, y:-6, scale:1 }}
                      exit ={{ opacity:0, y:4, scale:0.9 }}
                      transition={{ duration:0.15 }}
                      style={{
                        position:"absolute",
                        bottom: "calc(100% + 8px)",
                        left:"50%", transform:"translateX(-50%)",
                        background:"#0A0A0A",
                        color:"#FDFCFA",
                        fontFamily:"'Outfit',sans-serif",
                        fontSize:"11px", fontWeight:600,
                        letterSpacing:"0.05em",
                        padding:"5px 12px",
                        whiteSpace:"nowrap",
                        pointerEvents:"none",
                        zIndex:50,
                        boxShadow:"0 4px 16px rgba(0,0,0,0.18)",
                      }}
                    >
                      {tech.name}
                      {/* Caret */}
                      <div style={{
                        position:"absolute", bottom:"-5px", left:"50%", transform:"translateX(-50%) rotate(45deg)",
                        width:"8px", height:"8px", background:"#0A0A0A",
                      }}/>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>


        {/* ── Stats bar ── */}
        <motion.div
          initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.2 }}
          style={{
            marginTop:"56px",
            borderTop:"1px solid #E8E4DA",
            paddingTop:"40px",
            display:"grid",
            gridTemplateColumns:"repeat(4, 1fr)",
            gap:"0",
          }}
        >
          {[
            { v:"50", s:"+", label:"Technologies",    sub:"Across full stack" },
            { v:"4",  s:"",  label:"Orbital Rings",    sub:"Organized by layer" },
            { v:"10", s:"+", label:"Certifications",   sub:"Expert engineers" },
            { v:"24", s:"/7",label:"Support Coverage", sub:"Always available" },
          ].map((stat, i) => (
            <div key={stat.label} style={{ padding:"0 32px", borderLeft: i===0 ? "none" : "1px solid #E8E4DA", textAlign:"center" }}>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"38px", fontWeight:900, color:"#0A0A0A", lineHeight:1, letterSpacing:"-0.02em" }}>
                {stat.v}<span style={{ color:"#D97706" }}>{stat.s}</span>
              </div>
              <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:"13px", fontWeight:600, color:"#1C1917", marginTop:"6px" }}>{stat.label}</div>
              <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:"11px", color:"#A8A29E", marginTop:"3px" }}>{stat.sub}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}