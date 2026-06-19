import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaLightbulb, FaCheckCircle, FaShieldAlt, FaArrowRight } from 'react-icons/fa';
import SectionTitle from '../../title/SectionTitle';
import { Container } from '../ui/Container';

// ─── DATA ─────────────────────────────────────────────────────────────────────

const qualityPillars = [
  {
    title: 'Innovation at the Core',
    description:
      'Every solution we develop is rooted in fresh thinking — we challenge norms to build smarter, faster, and more intuitive systems.',
    icon: FaLightbulb,
    gradient: 'from-blue-500 to-cyan-500',
    lightBg: 'bg-blue-50',
    textColor: 'text-blue-600',
  },
  {
    title: 'Crafted to Build Value',
    description:
      'From first sketch to final release, we engineer every detail to deliver long-term reliability and meaningful impact.',
    icon: FaCheckCircle,
    gradient: 'from-emerald-500 to-teal-500',
    lightBg: 'bg-emerald-50',
    textColor: 'text-emerald-600',
  },
  {
    title: 'Exploration-Focused Design',
    description:
      'We embrace curiosity and continuous discovery — evolving with technology, market trends, and user needs.',
    icon: FaShieldAlt,
    gradient: 'from-violet-500 to-purple-600',
    lightBg: 'bg-violet-50',
    textColor: 'text-violet-600',
  },
];

const qualityFeatures = [
  {
    title: 'Precision Engineering',
    description:
      "Quality is not just a checkbox — it's a habit. We follow strict development standards to ensure unmatched accuracy and performance.",
    accent: 'border-l-blue-500',
  },
  {
    title: 'Tested for Endurance',
    description:
      'Our products undergo rigorous performance, stress, and security testing — built to handle real-world challenges without compromise.',
    accent: 'border-l-cyan-500',
  },
  {
    title: 'Scalable & Future-Ready',
    description:
      'Designed to adapt and grow, our solutions are built with the future in mind — ready for scale, innovation, and global impact.',
    accent: 'border-l-emerald-500',
  },
  {
    title: 'User-Centric Intelligence',
    description:
      'Whether it\'s the UI or system logic, everything we build is deeply aligned with how people think, work, and interact.',
    accent: 'border-l-violet-500',
  },
  {
    title: 'Security by Design',
    description:
      'We embed privacy, compliance, and safety into every layer — ensuring trust and resilience from day one.',
    accent: 'border-l-rose-500',
  },
  {
    title: 'Measured by Outcomes',
    description:
      'Our quality is defined by the value we deliver — faster results, smarter tools, and happier end users.',
    accent: 'border-l-amber-500',
  },
];

const workImages = [
  { src: '/image/w1.jpg', alt: 'Innovation workflow' },
  { src: '/image/w2.jpg', alt: 'AI driven solution' },
  { src: '/image/w3.jpg', alt: 'Product design' },
  { src: '/image/w4.png', alt: 'Cloud automation' },
  { src: '/image/w7.jpg', alt: 'Digital transformation' },
];

// ─── SECTION DIVIDER ──────────────────────────────────────────────────────────

function Divider() {
  return (
    <div className="flex items-center gap-4 my-0 mt-10">
      <div className="flex-1 h-px bg-slate-100" />
      <div className="flex gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-300" />
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
        <span className="w-1.5 h-1.5 rounded-full bg-blue-300" />
      </div>
      <div className="flex-1 h-px bg-slate-100" />
    </div>
  );
}

// ─── VISION & MISSION CARDS ───────────────────────────────────────────────────

function VisionMission() {
  return (
    <section className="py-20 mt-10" >
      <Container>
        <SectionTitle
          tag="Our Foundation"
          title="Our Vision & "
          highlight="Mission"
          subtitle="Building intelligent, adaptive, and ethical solutions for a rapidly evolving digital world."
          center
        />

        <div className="grid md:grid-cols-2 gap-8 mt-14">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
            className="relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 p-8 flex flex-col overflow-hidden group"
          >
            {/* Top accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-t-2xl" />

            <div className="flex items-center gap-4 mb-6 mt-1">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                <FaLightbulb className="text-blue-600 text-xl" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-blue-500 mb-0.5">Where We're Headed</p>
                <h3 className="text-xl font-bold text-slate-900 leading-tight">Our Vision</h3>
              </div>
            </div>

            <p className="text-slate-500 text-sm leading-relaxed flex-1">
              Our vision is to revolutionize industries through the transformative power of Artificial Intelligence and Machine
              Learning. We aim to create intelligent, adaptive, and ethical solutions that drive innovation, enhance
              decision-making, and foster sustainable growth. By pushing the boundaries of technology, we aspire to empower
              businesses and individuals to thrive in an ever-evolving digital world.
            </p>

            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-blue-600">
              <FaArrowRight className="text-[10px]" />
              Intelligent &nbsp;·&nbsp; Adaptive &nbsp;·&nbsp; Ethical
            </div>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            viewport={{ once: true }}
            className="relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 p-8 flex flex-col overflow-hidden group"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 rounded-t-2xl" />

            <div className="flex items-center gap-4 mb-6 mt-1">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                <FaCheckCircle className="text-emerald-600 text-xl" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-500 mb-0.5">How We Get There</p>
                <h3 className="text-xl font-bold text-slate-900 leading-tight">Our Mission</h3>
              </div>
            </div>

            <p className="text-slate-500 text-sm leading-relaxed flex-1">
              Our mission is to leverage the power of Artificial Intelligence and Machine Learning to create innovative
              solutions that drive efficiency, enhance decision-making, and foster sustainable growth. We are dedicated to
              delivering intelligent, adaptive, and ethical technologies that empower businesses and individuals to navigate
              and excel in a rapidly changing digital landscape.
            </p>

            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-600">
              <FaArrowRight className="text-[10px]" />
              Efficiency &nbsp;·&nbsp; Growth &nbsp;·&nbsp; Excellence
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

// ─── MISSION IN IMAGES ────────────────────────────────────────────────────────

function MissionImages() {
  return (
    <section className="py-20" style={{ background: '#f8fbff' }}>
      <Container>
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-blue-600 mb-3">Mission in Images</p>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Visual Stories of Our Work</h2>
          <div className="mt-3 mx-auto w-12 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
          <p className="max-w-xl mx-auto text-slate-400 text-sm mt-4 leading-relaxed">
            A curated selection of our recent project visuals reflecting innovation, collaboration, and technical craftsmanship.
          </p>
        </div>

        {/* 5-column image grid: first two taller, last three standard */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {workImages.map((item, idx) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 ${
                idx < 2 ? 'lg:col-span-1 row-span-1' : ''
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full object-cover transition-transform duration-500 hover:scale-105"
                style={{ height: idx < 2 ? '260px' : '200px' }}
              />
              {/* Label */}
              <div className="px-3 py-2">
                <p className="text-[11px] font-semibold text-slate-400 truncate">{item.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

// ─── QUALITY SECTION ──────────────────────────────────────────────────────────

function QualitySection() {
  return (
    <section className="py-20 bg-white">
      <Container>
        <SectionTitle
          tag="Our Quality Promise"
          title="Committed to "
          highlight="Excellence"
          subtitle="Driven by Innovation. Built to Last. Designed to Explore New Frontiers."
          center
        />

        <p className="text-center text-slate-400 text-sm max-w-2xl mx-auto mt-6 leading-relaxed">
          We don't just build products — we craft experiences backed by excellence, engineered with care, and driven by bold curiosity.
        </p>

        {/* THREE PILLARS */}
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {qualityPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                viewport={{ once: true }}
                className="relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 p-7 flex flex-col items-center text-center overflow-hidden group"
              >
                {/* Subtle gradient blob */}
                <div
                  className={`absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10 bg-gradient-to-br ${pillar.gradient}`}
                />
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${pillar.gradient} flex items-center justify-center mb-5 shadow-md`}
                >
                  <Icon className="text-white text-2xl" />
                </div>
                <h4 className="text-base font-bold text-slate-800 mb-3 leading-snug">{pillar.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{pillar.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* DIVIDER */}
        <div className="my-14">
          <Divider />
        </div>

        {/* QUALITY COMMITMENT HEADING */}
        <div className="text-center mb-10">
          <h3 className="text-xl md:text-2xl font-bold text-slate-800">Quality Commitment</h3>
          <div className="mt-3 mx-auto w-10 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
        </div>

        {/* SIX FEATURE CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {qualityFeatures.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className={`bg-white rounded-xl border border-slate-100 border-l-4 ${feature.accent} shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 p-6 flex flex-col`}
            >
              <h5 className="font-bold text-slate-800 text-sm mb-2 leading-snug">{feature.title}</h5>
              <p className="text-slate-400 text-xs leading-relaxed flex-1">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

const Mission = () => {
  return (
    <div className="bg-white">
      <VisionMission />
      <MissionImages />
      <QualitySection />
    </div>
  );
};

export default Mission;