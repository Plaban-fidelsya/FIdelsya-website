import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import SectionTitle from "../../title/SectionTitle.tsx";
export default function WhyChooseUsSection() {
  const points = [
    { title: "Guaranteed SLA Commits", desc: "99.99% system availability agreements supported by enterprise-grade infrastructure redundancy." },
    { title: "Rigorous Data Compliance", desc: "Security processes aligned with ISO 27001, GDPR, and SOC2 standards to protect intellectual property." },
    { title: "Vetted Senior Talent Only", desc: "All projects are staffed with in-house senior developers, eliminating the communication overhead of outsourcing." }
  ];

  const stats = [
    { number: "99.99%", label: "SLA Uptime Commit", accent: "#2563EB" },
    { number: "Zero", label: "Security Breaches", accent: "#10B981" },
    { number: "500+", label: "Successful deploys", accent: "#8B5CF6" },
    { number: "150+", label: "Vetted Engineers", accent: "#EC4899" }
  ];

  return (
    <section id="why-choose-us" className="section-pad section-bg">
      <div className="container-custom">
        <div className="grid-2 items-center">
          
          {/* Left Column (Advisory copy and checkpoints) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <SectionTitle 
              tag="Corporate Benchmarks"
              title="Delivering Quality at"
              highlight="Enterprise Scale"
              subtitle="We build high-availability architectures that allow large organizations to deploy features rapidly without risking core business stability."
              center={false}
            />

            {/* Checkpoints */}
            <div className="flex flex-col gap-4 mt-2">
              {points.map((point, idx) => (
                <div key={idx} className="flex gap-3">
                  <FaCheckCircle className="text-blue-500 text-lg mt-0.5 flex-shrink-0" />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-heading font-bold text-slate-800 text-sm">
                      {point.title}
                    </span>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column (2x2 Stats Grid) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, idx) => (
              <div 
                key={idx}
                className="card-enterprise p-6 text-center flex flex-col items-center justify-center gap-1 hover:border-blue-100 hover:bg-slate-50/20"
              >
                <span 
                  className="text-2xl md:text-3xl font-extrabold tracking-tight font-heading"
                  style={{ color: stat.accent }}
                >
                  {stat.number}
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
