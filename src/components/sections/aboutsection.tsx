import { motion } from "framer-motion";
import { FaShieldAlt, FaChartLine, FaProjectDiagram } from "react-icons/fa";
import SectionTitle from "../../title/SectionTitle.tsx";

export default function AboutSection() {
  const pillars = [
    {
      title: "Zero-Trust Security",
      desc: "Strict adherence to data safety protocols (GDPR, ISO 27001) protecting corporate assets.",
      icon: FaShieldAlt,
      color: "#2563EB"
    },
    {
      title: "Optimized Performance",
      desc: "Architecting low-latency microservices that reduce operational cloud costs by up to 30%.",
      icon: FaChartLine,
      color: "#10B981"
    },
    {
      title: "Agile Scalability",
      desc: "Resilient systems utilizing API gateways and containerized deployments ready to scale.",
      icon: FaProjectDiagram,
      color: "#8B5CF6"
    }
  ];

  return (
    <section id="about" className="section-pad section-bg">
      <div className="container-custom">
        <div className="grid-2 items-center">
          
          {/* Left: About Text & Pillars */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <SectionTitle
              tag="Corporate Profile"
              title="Architecting Digital"
              highlight="Resilience"
              subtitle="Fidelsya Technology Pvt Ltd bridges enterprise stability with modern engineering agility, equipping firms with future-proof software and automated cloud solutions."
              center={false}
            />

            {/* Core Pillars List */}
            <div className="flex flex-col gap-5 mt-2">
              {pillars.map((pillar, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl border border-slate-50 hover:border-blue-50 hover:bg-slate-50/50 transition-all group">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-base shadow-sm mt-0.5 flex-shrink-0"
                    style={{ background: pillar.color }}
                  >
                    <pillar.icon />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h4 className="font-heading font-bold text-slate-800 text-sm group-hover:text-blue-600 transition-colors">
                      {pillar.title}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Technical Microservices Graphic */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="relative flex items-center justify-center p-6 bg-slate-50/50 rounded-2xl border border-slate-100"
          >
            {/* Minimal Grid Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(37,99,235,0.03)_1.5px,transparent_1.5px)] [background-size:20px_20px] rounded-2xl" />

            <div className="relative w-full max-w-sm p-6 bg-white rounded-xl shadow-lg border border-slate-100 z-10 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Gateway routing</span>
                <span className="text-[9px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded">v1.2 Online</span>
              </div>

              {/* Node 1: API Router */}
              <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse-dot" />
                  <span className="text-xs font-bold text-slate-700 font-heading">https://api.fidelsya.com</span>
                </div>
                <span className="text-[10px] text-blue-600 font-mono font-bold">200 OK</span>
              </div>

              {/* Connected Lines Visual */}
              <div className="flex flex-col items-center justify-center gap-1 my-1">
                <div className="w-px h-6 border-l border-dashed border-blue-400/50" />
              </div>

              {/* Service Cards (Microservices routing demo) */}
              <div className="flex flex-col gap-3">
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-between">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] text-slate-400 font-bold uppercase">Identity & OAuth</span>
                    <span className="text-xs font-extrabold text-slate-700">Auth Cluster</span>
                  </div>
                  <span className="text-[10px] text-emerald-600 font-bold">Status: Active</span>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-between">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] text-slate-400 font-bold uppercase">Database Nodes</span>
                    <span className="text-xs font-extrabold text-slate-700">PostgreSQL Cluster</span>
                  </div>
                  <span className="text-[10px] text-emerald-600 font-bold">Status: Synchronized</span>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-between">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] text-slate-400 font-bold uppercase">Storage CDN</span>
                    <span className="text-xs font-extrabold text-slate-700">Distributed AWS S3</span>
                  </div>
                  <span className="text-[10px] text-blue-600 font-bold">Status: 22 Nodes</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
