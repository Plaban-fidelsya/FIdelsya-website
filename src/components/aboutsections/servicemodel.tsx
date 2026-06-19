import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaWater, FaRandom, FaSpinner, FaSync,
  FaRegLightbulb, FaTasks, FaPencilRuler, FaLaptopCode,
  FaBug, FaRocket as FaDeploy, FaShieldAlt, FaCheckCircle
} from 'react-icons/fa';

import SectionTitle from '../../title/SectionTitle';
import { Container } from '../ui/Container';

// ─── DATA ────────────────────────────────────────────────────────────────────

const developmentModels = [
  {
    name: 'Waterfall Model',
    icon: FaWater,
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #0891b2 100%)',
    border: '#3b82f6',
    badge: 'bg-blue-50 text-blue-700 border-blue-100',
    description: 'Sequential, phase-based approach perfect for projects with fixed, well-documented requirements.',
    bestFor: 'Enterprise systems, government projects, strict compliance environments',
    phases: ['Requirements', 'Design', 'Implementation', 'Testing', 'Deployment', 'Maintenance'],
  },
  {
    name: 'Agile Model',
    icon: FaRandom,
    gradient: 'linear-gradient(135deg, #22c55e 0%, #059669 100%)',
    border: '#22c55e',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    description: 'Iterative, flexible methodology centred on continuous delivery and customer feedback loops.',
    bestFor: 'Startups, evolving products, teams needing rapid iteration',
    phases: ['Sprint Planning', 'Development', 'Testing', 'Review', 'Retrospective', 'Release'],
  },
  {
    name: 'Spiral Model',
    icon: FaSpinner,
    gradient: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
    border: '#a855f7',
    badge: 'bg-violet-50 text-violet-700 border-violet-100',
    description: 'Risk-driven model combining iterative prototyping with systematic risk analysis each cycle.',
    bestFor: 'Large, complex projects with uncertain or evolving requirements',
    phases: ['Objectives', 'Risk Analysis', 'Development', 'Evaluation', 'Planning'],
  },
  {
    name: 'DevOps Model',
    icon: FaSync,
    gradient: 'linear-gradient(135deg, #f97316 0%, #dc2626 100%)',
    border: '#f97316',
    badge: 'bg-orange-50 text-orange-700 border-orange-100',
    description: 'Unified development & operations pipeline optimised for continuous delivery and monitoring.',
    bestFor: 'Cloud-native apps, microservices, organisations requiring fast deployment cycles',
    phases: ['Plan', 'Code', 'Build', 'Test', 'Release', 'Deploy', 'Operate', 'Monitor'],
  },
];

const workflowSteps = [
  {
    icon: FaRegLightbulb,
    title: 'Planning & Feasibility',
    description: 'Defining project scope, timelines, budget, and resource requirements.',
    details: 'Strategic analysis of project viability, milestone planning, risk identification, and alignment with business objectives before a single line of code is written.',
    color: 'from-blue-500 to-blue-600',
    lightBg: 'bg-blue-50',
    textColor: 'text-blue-600',
  },
  {
    icon: FaTasks,
    title: 'Requirements Analysis',
    description: 'Gathering, documenting, and validating exactly what the software must do.',
    details: 'Stakeholder interviews, functional and non-functional requirements documentation, user story mapping, and technical specification creation.',
    color: 'from-indigo-500 to-indigo-600',
    lightBg: 'bg-indigo-50',
    textColor: 'text-indigo-600',
  },
  {
    icon: FaPencilRuler,
    title: 'Design',
    description: 'Producing system architecture, UI/UX wireframes, and database schemas.',
    details: 'System architecture design, database schema planning, API design, UI/UX wireframing, prototyping, and complete technical design documentation.',
    color: 'from-violet-500 to-violet-600',
    lightBg: 'bg-violet-50',
    textColor: 'text-violet-600',
  },
  {
    icon: FaLaptopCode,
    title: 'Development',
    description: 'Writing clean, maintainable source code following design specifications.',
    details: 'Feature implementation, code review, version control, documentation, and adherence to agreed coding standards and best practices throughout the sprint.',
    color: 'from-cyan-500 to-cyan-600',
    lightBg: 'bg-cyan-50',
    textColor: 'text-cyan-600',
  },
  {
    icon: FaBug,
    title: 'Testing & QA',
    description: 'Verifying functionality, performance, and security across all modules.',
    details: 'Unit, integration, system, performance, security, and user acceptance testing (UAT) to ensure a defect-free production release.',
    color: 'from-amber-500 to-amber-600',
    lightBg: 'bg-amber-50',
    textColor: 'text-amber-600',
  },
  {
    icon: FaDeploy,
    title: 'Deployment',
    description: 'Releasing the product to production with zero downtime strategies.',
    details: 'Release planning, CI/CD pipeline execution, environment configuration, data migration, and go-live monitoring and support.',
    color: 'from-emerald-500 to-emerald-600',
    lightBg: 'bg-emerald-50',
    textColor: 'text-emerald-600',
  },
  {
    icon: FaShieldAlt,
    title: 'Maintenance & Support',
    description: 'Ongoing monitoring, bug fixes, security patches, and feature updates.',
    details: 'Continuous system health monitoring, incident response, performance optimisation, security updates, and iterative feature improvements post-launch.',
    color: 'from-rose-500 to-rose-600',
    lightBg: 'bg-rose-50',
    textColor: 'text-rose-600',
  },
];

const lifecycleCards = [
  {
    title: 'Iterative & Incremental Loop',
    desc: 'A cyclical refinement pipeline that reduces development risk through structured prototyping and continuous functionality validation.',
    url: 'https://api.reliasoftware.com/uploads/iterative_model_417a642e4a.webp',
  },
  {
    title: 'Agile Development Lifecycle',
    desc: 'Sprint-driven evolutionary roadmap mapping planning, development, quality assurance, and feedback loops into high-frequency releases.',
    url: 'https://analyticsstepsfiles.s3.ap-south-1.amazonaws.com/backend/media/thumbnail/4827871/8899894_1599549982_Aigle.jpg',
  },
  {
    title: 'Structured SDLC Phases',
    desc: 'An end-to-end delivery framework merging thorough requirements modelling with continuous integration, deployment, and testing.',
    url: 'https://www.jellyfishtechnologies.com/wp-content/uploads/2023/10/Software-Development-Models-to-Consider-2.webp',
  },
];

// ─── SECTION HEADING HELPER ───────────────────────────────────────────────────

function SubHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      viewport={{ once: true }}
      className="mb-10 text-center"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-slate-800">{title}</h2>
      {subtitle && <p className="mt-2 text-slate-400 text-sm max-w-xl mx-auto">{subtitle}</p>}
      <div className="mt-4 mx-auto w-12 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
    </motion.div>
  );
}

// ─── DIVIDER ─────────────────────────────────────────────────────────────────

function Divider() {
  return (
    <div className="flex items-center gap-4 my-20">
      <div className="flex-1 h-px bg-slate-100" />
      <div className="flex gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-300" />
        <span className="w-1.5 h-1.5 rounded-full bg-purple-300" />
        <span className="w-1.5 h-1.5 rounded-full bg-blue-300" />
      </div>
      <div className="flex-1 h-px bg-slate-100" />
    </div>
  );
}

// ─── DEVELOPMENT MODELS ───────────────────────────────────────────────────────

function DevelopmentModels() {
  return (
    <div>
      <SubHeading
        title="Our Development Models"
        subtitle="Selecting the right methodology is the foundation of every successful project we deliver."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {developmentModels.map((model, idx) => {
          const Icon = model.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-400 hover:-translate-y-1.5 overflow-hidden flex flex-col"
            >
              {/* Top accent bar */}
              <div className="h-1 w-full" style={{ background: model.gradient }} />

              <div className="flex-1 p-6 flex flex-col">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4 shadow"
                  style={{ background: model.gradient }}
                >
                  <Icon className="text-xl" />
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-slate-800 mb-2 leading-snug">{model.name}</h3>

                {/* Description */}
                <p className="text-slate-500 text-xs leading-relaxed mb-4 flex-1">{model.description}</p>

                {/* Phase pills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {model.phases.slice(0, 4).map((phase, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full border"
                      style={{
                        background: model.border + '10',
                        color: model.border,
                        borderColor: model.border + '30',
                      }}
                    >
                      {phase}
                    </span>
                  ))}
                  {model.phases.length > 4 && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border border-slate-200 bg-slate-50 text-slate-400">
                      +{model.phases.length - 4} more
                    </span>
                  )}
                </div>

                {/* Best for */}
                <div className="border-t border-slate-50 pt-4">
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    <span className="font-semibold text-slate-500">Best for: </span>
                    {model.bestFor}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ─── WORKFLOW TIMELINE ────────────────────────────────────────────────────────

function WorkflowTimeline() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div>
      <SubHeading
        title="Our Workflow Process"
        subtitle="A structured seven-phase approach we follow on every engagement to ensure quality, transparency, and on-time delivery."
      />

      {/* Desktop: two-column timeline */}
      <div className="hidden md:block relative">
        {/* Centre line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-px bg-gradient-to-b from-blue-200 via-purple-200 to-blue-200" />

        <div className="space-y-10">
          {workflowSteps.map((step, idx) => {
            const Icon = step.icon;
            const isLeft = idx % 2 === 0;
            const isOpen = active === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                viewport={{ once: true, margin: '-60px' }}
                className={`relative flex items-start gap-0 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Card */}
                <div className={`w-[calc(50%-28px)] ${isLeft ? 'pr-8' : 'pl-8'}`}>
                  <div
                    className={`bg-white border rounded-xl p-5 cursor-pointer transition-all duration-300 hover:shadow-md ${
                      isOpen ? 'border-blue-200 shadow-md' : 'border-slate-100 shadow-sm'
                    }`}
                    onClick={() => setActive(isOpen ? null : idx)}
                  >
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${step.color} flex items-center justify-center text-white flex-shrink-0 shadow-sm`}>
                        <Icon className="text-base" />
                      </div>
                      <div>
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${step.textColor}`}>
                          Step {idx + 1}
                        </span>
                        <h3 className="font-bold text-slate-800 text-sm leading-tight">{step.title}</h3>
                      </div>
                      <div className={`ml-auto text-slate-300 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed">{step.description}</p>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 pt-3 border-t border-slate-100">
                            <p className="text-slate-500 text-xs leading-relaxed">{step.details}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Centre node */}
                <div className="absolute left-1/2 -translate-x-1/2 top-5 z-10 flex items-center justify-center">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow text-xs font-bold border-2 border-white`}>
                    {idx + 1}
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="w-[calc(50%-28px)]" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Mobile: single column */}
      <div className="md:hidden space-y-4">
        {workflowSteps.map((step, idx) => {
          const Icon = step.icon;
          const isOpen = active === idx;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              viewport={{ once: true }}
              className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm cursor-pointer"
              onClick={() => setActive(isOpen ? null : idx)}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-sm flex-shrink-0`}>
                  <Icon className="text-base" />
                </div>
                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${step.textColor}`}>Step {idx + 1}</span>
                  <h3 className="font-bold text-slate-800 text-sm">{step.title}</h3>
                </div>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed">{step.description}</p>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <p className="text-slate-500 text-xs leading-relaxed">{step.details}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ─── LIFECYCLE VISUALS ────────────────────────────────────────────────────────

function LifecycleVisuals() {
  return (
    <div>
      <SubHeading
        title="Software Models in Action"
        subtitle="Visual lifecycle architectures we leverage to build robust, secure, and scalable enterprise products."
      />
      <div className="grid md:grid-cols-3 gap-6">
        {lifecycleCards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-400 overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/3] bg-slate-50 overflow-hidden flex items-center justify-center p-3 border-b border-slate-100">
              <img
                src={card.url}
                alt={card.title}
                className="w-full h-full object-contain rounded-lg group-hover:scale-[1.04] transition-transform duration-500"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-bold text-slate-800 text-sm mb-2 group-hover:text-blue-600 transition-colors leading-snug">
                {card.title}
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed flex-1">{card.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── STATS BANNER ─────────────────────────────────────────────────────────────

const stats = [
  { value: '4+', label: 'Development Models' },
  { value: '7', label: 'Workflow Phases' },
  { value: '100%', label: 'On-Time Delivery' },
  { value: '24/7', label: 'Maintenance Support' },
];

function StatsBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-100 rounded-2xl overflow-hidden border border-slate-100"
    >
      {stats.map((s, i) => (
        <div key={i} className="bg-white py-8 px-6 text-center">
          <div className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-1">
            {s.value}
          </div>
          <div className="text-xs text-slate-400 font-semibold">{s.label}</div>
        </div>
      ))}
    </motion.div>
  );
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────────

const ServiceModel = () => (
  <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50/20 min-h-screen">
    {/* Dot-grid background */}
    <div className="fixed inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px] opacity-40 pointer-events-none" />

    <section className="relative py-20 mt-20 overflow-hidden">
      <Container>
        {/* Page title */}
        <SectionTitle
          tag="Development Models"
          title="Complete Services Provided By "
          highlight="Fidelsya Technology"
          subtitle="Comprehensive solutions across development, design, cloud, AI, and enterprise technologies."
        />

        {/* Stats strip */}
        <div className="mt-12">
          <StatsBanner />
        </div>

        <Divider />

        {/* Section 1 — Development Models */}
        <DevelopmentModels />

        <Divider />

        {/* Section 2 — Workflow Timeline */}
        <WorkflowTimeline />

        <Divider />

        {/* Section 3 — Lifecycle Visuals */}
        <LifecycleVisuals />
      </Container>
    </section>
  </div>
);

export default ServiceModel;