import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaCode, FaMobileAlt, FaPalette, FaCloud, FaBrain, FaChartBar, 
  FaShoppingCart, FaBuilding, FaDatabase, FaLock, FaUserTie, 
  FaRocket, FaWrench, FaCube, FaTimes, FaArrowRight 
} from "react-icons/fa";

// ─── Icon Components (clean line-art SVGs matching the image style) ───────────

const IconAIAgents = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="20" cy="20" r="10"/>
    <path d="M20 10 C14 14 14 26 20 30"/>
    <path d="M20 10 C26 14 26 26 20 30"/>
    <path d="M10 20h20"/>
    <path d="M11.7 14.5h16.6"/>
    <path d="M11.7 25.5h16.6"/>
  </svg>
);

const IconDataIntegration = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="8" width="10" height="7" rx="1"/>
    <rect x="24" y="8" width="10" height="7" rx="1"/>
    <rect x="15" y="25" width="10" height="7" rx="1"/>
    <path d="M11 15v4c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-4"/>
    <line x1="20" y1="21" x2="20" y2="25"/>
  </svg>
);

const IconAutomation = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 18l6-6 6 6 6-6 6 6"/>
    <path d="M8 26l6-6 6 6 6-6 6 6"/>
    <rect x="6" y="10" width="28" height="20" rx="2"/>
  </svg>
);

const IconAIModels = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="8" width="12" height="14" rx="1"/>
    <circle cx="30" cy="12" r="4"/>
    <rect x="6" y="26" width="12" height="6" rx="1"/>
    <rect x="22" y="22" width="12" height="10" rx="1"/>
    <circle cx="12" cy="15" r="3" fill="#161616" stroke="none"/>
    <path d="M9 29h6"/>
    <path d="M25 26h6M25 29h6M25 32h6"/>
  </svg>
);

const IconAnalytics = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="32" x2="32" y2="32"/>
    <line x1="8" y1="32" x2="8" y2="10"/>
    <path d="M12 28V22"/>
    <path d="M17 28V18"/>
    <path d="M22 28V24"/>
    <path d="M27 28V14"/>
    <circle cx="12" cy="20" r="1.5" fill="#161616" stroke="none"/>
    <circle cx="17" cy="16" r="1.5" fill="#161616" stroke="none"/>
    <circle cx="22" cy="22" r="1.5" fill="#161616" stroke="none"/>
    <circle cx="27" cy="12" r="1.5" fill="#161616" stroke="none"/>
    <path d="M12 20 L17 16 L22 22 L27 12" strokeDasharray="2 1"/>
  </svg>
);

const IconSecurity = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="12" y="18" width="16" height="14" rx="1"/>
    <path d="M15 18v-4a5 5 0 0110 0v4"/>
    <circle cx="20" cy="24" r="2"/>
    <line x1="20" y1="26" x2="20" y2="29"/>
  </svg>
);

const IconCustomSoftware = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="12,16 8,20 12,24"/>
    <polyline points="28,16 32,20 28,24"/>
    <line x1="22" y1="12" x2="18" y2="28"/>
  </svg>
);

const IconCloud = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M28 26H12a6 6 0 010-12 6 6 0 0111.8-1.6A5 5 0 0128 26z"/>
    <line x1="20" y1="30" x2="20" y2="26"/>
    <path d="M16 30h8"/>
  </svg>
);

const IconCognitive = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 8c-6.6 0-12 5.4-12 12 0 3.9 1.9 7.4 4.8 9.6V32h14.4v-2.4C29.1 27.4 32 23.9 32 20c0-6.6-5.4-12-12-12z"/>
    <line x1="16" y1="32" x2="24" y2="32"/>
    <line x1="17" y1="35" x2="23" y2="35"/>
    <circle cx="17" cy="19" r="1.5" fill="#161616" stroke="none"/>
    <circle cx="23" cy="19" r="1.5" fill="#161616" stroke="none"/>
    <path d="M17 22.5s1 2 3 2 3-2 3-2"/>
  </svg>
);

const IconAdvisory = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="10" width="24" height="20" rx="2"/>
    <line x1="8" y1="16" x2="32" y2="16"/>
    <line x1="14" y1="22" x2="26" y2="22"/>
    <line x1="14" y1="26" x2="22" y2="26"/>
  </svg>
);

const IconDataWarehouse = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="20" cy="13" rx="12" ry="4"/>
    <path d="M8 13v6c0 2.2 5.4 4 12 4s12-1.8 12-4v-6"/>
    <path d="M8 19v6c0 2.2 5.4 4 12 4s12-1.8 12-4v-6"/>
  </svg>
);

// ─── Arrow Icon ────────────────────────────────────────────────────────────────
const ArrowRight = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      d="M4 10h12M11 5l5 5-5 5"
      stroke={active ? "#0f62fe" : "#0f62fe"}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ─── Detailed Info Modal ───────────────────────────────────────────────────────
const ServiceDetailModal = ({ service, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.8)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        backdropFilter: "blur(4px)",
      }}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#ffffff",
          maxWidth: "600px",
          width: "100%",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
        }}
      >
        <div style={{
          padding: "24px",
          borderBottom: "1px solid #e0e0e0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {service.icon && typeof service.icon === 'function' ? <service.icon /> : service.iconElement}
            <h3 style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "20px",
              fontWeight: 600,
              color: "#161616",
              margin: 0,
            }}>
              {service.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FaTimes size={20} color="#525252" />
          </button>
        </div>
        <div style={{ padding: "24px" }}>
          <p style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "16px",
            color: "#525252",
            lineHeight: 1.6,
            marginBottom: "20px",
          }}>
            {service.detailedDescription || `Comprehensive ${service.title} solutions tailored to your business needs.`}
          </p>
          {service.services && service.services.length > 0 && (
            <>
              <h4 style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                color: "#161616",
                marginBottom: "12px",
              }}>
                Our Services Include:
              </h4>
              <ul style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "8px",
              }}>
                {service.services.map((sub, idx) => (
                  <li key={idx} style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    fontSize: "14px",
                    color: "#525252",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}>
                    <span style={{ color: "#0f62fe" }}>✓</span>
                    {sub}
                  </li>
                ))}
              </ul>
            </>
          )}
          <button
            onClick={onClose}
            style={{
              marginTop: "24px",
              width: "100%",
              padding: "12px",
              background: "#0f62fe",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── Service Card (IBM-style with click functionality) ─────────────────────────────────
const ServiceCard = ({ title, description, icon: Icon, iconElement, active = false, index, onCardClick, services }) => {
  const [hovered, setHovered] = useState(false);
  const isActive = active || hovered;

  const defaultDescription = description || `Comprehensive ${title} solutions tailored to your business needs.`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.38, delay: index * 0.05 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onCardClick({ title, description: defaultDescription, icon: Icon, iconElement, services })}
      style={{
        position: "relative",
        background: isActive ? "#e8e8e8" : "#ffffff",
        border: isActive ? "1px solid #0f62fe" : "1px solid #e0e0e0",
        borderTop: isActive ? "2px solid #0f62fe" : "2px solid #e0e0e0",
        padding: "24px",
        cursor: "pointer",
        transition: "all 0.18s ease",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: "200px",
        outline: isActive ? "1px solid #0f62fe" : "none",
      }}
    >
      <div>
        <p style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "16px",
          fontWeight: 400,
          color: "#161616",
          lineHeight: "1.4",
          marginBottom: isActive ? "12px" : "0",
        }}>
          {title}
        </p>
        <motion.p
          animate={{ opacity: isActive ? 1 : 0, height: isActive ? "auto" : 0 }}
          transition={{ duration: 0.18 }}
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "14px",
            fontWeight: 400,
            color: "#525252",
            lineHeight: "1.6",
            overflow: "hidden",
          }}
        >
          {defaultDescription}
        </motion.p>
      </div>

      <div style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        marginTop: "24px",
      }}>
        {Icon ? <Icon /> : iconElement}
        <ArrowRight active={isActive} />
      </div>
    </motion.div>
  );
};

// ─── Section Header ────────────────────────────────────────────────────────────
const SectionHeader = ({ eyebrow, title, highlight, subtitle, index = 0 }) => (
  <div style={{ marginBottom: "40px" }}>
    {eyebrow && (
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05 }}
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#0f62fe",
          marginBottom: "10px",
        }}
      >
        {eyebrow}
      </motion.p>
    )}
    <motion.h2
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.08 }}
      style={{
        fontFamily: "'IBM Plex Sans', sans-serif",
        fontSize: "clamp(28px, 3.5vw, 42px)",
        fontWeight: 300,
        color: "#161616",
        lineHeight: 1.2,
        marginBottom: subtitle ? "16px" : 0,
      }}
    >
      {title}{" "}
      {highlight && <span style={{ fontWeight: 600, color: "#161616" }}>{highlight}</span>}
    </motion.h2>
    {subtitle && (
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.16 }}
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: "16px",
          fontWeight: 400,
          color: "#525252",
          maxWidth: "600px",
          lineHeight: 1.7,
        }}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null);

  // Function to create icon wrapper for react-icons
  const createIconElement = (IconComponent, color = "#161616") => (
    <IconComponent size={40} color={color} />
  );

  // All services combined
  const allServices = [
    {
      title: 'Development Services',
      icon: FaCode,
      iconElement: createIconElement(FaCode),
      description: 'Custom web and enterprise application development using modern frameworks and best practices.',
      services: [
        'Custom Web Development',
        'Enterprise Website Development',
        'SaaS Application Development',
        'Full Stack Development',
        'Frontend Development',
        'Backend Development',
        'Progressive Web Apps (PWA)',
        'E-Commerce Website Development',
        'CMS Development',
        'Portal Development',
        'Landing Page Development',
        'Business Website Development',
        'Corporate Website Development',
      ],
    },
    {
      title: 'Mobile App Development',
      icon: FaMobileAlt,
      iconElement: createIconElement(FaMobileAlt),
      description: 'Native and cross-platform mobile applications for iOS and Android with seamless user experiences.',
      services: [
        'Android App Development',
        'iOS App Development',
        'Cross-Platform App Development',
        'Flutter App Development',
        'React Native App Development',
        'Hybrid App Development',
        'App UI/UX Design',
        'App Maintenance & Support',
      ],
    },
    {
      title: 'UI/UX & Creative Services',
      icon: FaPalette,
      iconElement: createIconElement(FaPalette),
      description: 'User-centered design solutions that create intuitive and engaging digital experiences.',
      services: [
        'UI/UX Design',
        'Product Design',
        'Dashboard Design',
        'Mobile App UI Design',
        'Website Redesign',
        'Wireframing & Prototyping',
        'Design Systems',
        'Brand Identity Design',
        'Creative Graphics Design',
        'Motion UI Design',
      ],
    },
    {
      title: 'Software Solutions',
      icon: FaCloud,
      iconElement: createIconElement(FaCloud),
      description: 'Custom software solutions including ERP, CRM, and business automation systems.',
      services: [
        'Custom Software Development',
        'ERP Software Development',
        'CRM Development',
        'HR Management Systems',
        'Inventory Management Systems',
        'Billing & Accounting Systems',
        'School/College Management Systems',
        'Hospital Management Systems',
        'Business Automation Software',
        'Workflow Management Systems',
      ],
    },
    {
      title: 'Cloud & DevOps Services',
      icon: FaCloud,
      iconElement: createIconElement(FaCloud),
      description: 'Cloud infrastructure, DevOps automation, and CI/CD pipeline implementation for scalable deployments.',
      services: [
        'Cloud Infrastructure Setup',
        'AWS Solutions',
        'Microsoft Azure Services',
        'Google Cloud Solutions',
        'DevOps Automation',
        'CI/CD Pipeline Setup',
        'Docker & Kubernetes',
        'Server Management',
        'Cloud Deployment',
        'Infrastructure Monitoring',
      ],
    },
    {
      title: 'AI & Automation',
      icon: FaBrain,
      iconElement: createIconElement(FaBrain),
      description: 'Intelligent automation solutions, AI chatbots, and machine learning integrations.',
      services: [
        'AI Chatbot Development',
        'Workflow Automation',
        'AI Integration Services',
        'Smart Business Automation',
        'AI-Powered Dashboards',
        'Machine Learning Solutions',
        'Predictive Analytics',
        'Process Automation',
        'Intelligent Data Systems',
      ],
    },
    {
      title: 'Digital Marketing Services',
      icon: FaChartBar,
      iconElement: createIconElement(FaChartBar),
      description: 'Comprehensive digital marketing strategies to boost online presence and drive conversions.',
      services: [
        'SEO Optimization',
        'Search Engine Marketing',
        'Social Media Marketing',
        'Performance Marketing',
        'Content Marketing',
        'Email Marketing',
        'Lead Generation',
        'Online Branding',
        'Conversion Optimization',
        'Marketing Analytics',
      ],
    },
    {
      title: 'E-Commerce Solutions',
      icon: FaShoppingCart,
      iconElement: createIconElement(FaShoppingCart),
      description: 'End-to-end e-commerce platforms with secure payment gateways and inventory management.',
      services: [
        'Shopify Development',
        'WooCommerce Development',
        'Custom E-Commerce Platforms',
        'Payment Gateway Integration',
        'Multi-Vendor Marketplace',
        'Product Management',
        'Shopping Cart Integration',
        'Order Management Systems',
      ],
    },
    {
      title: 'Enterprise IT Solutions',
      icon: FaBuilding,
      iconElement: createIconElement(FaBuilding),
      description: 'Scalable enterprise solutions for digital transformation and business optimization.',
      services: [
        'Digital Transformation',
        'Enterprise Application Development',
        'Scalable Architecture',
        'Business Process Optimization',
        'IT Infrastructure',
        'Enterprise Dashboards',
        'Corporate Automation',
      ],
    },
    {
      title: 'API & Integration Services',
      icon: FaDatabase,
      iconElement: createIconElement(FaDatabase),
      description: 'Seamless API development and third-party integration for connected systems.',
      services: [
        'REST API Development',
        'Third-Party Integration',
        'Payment API Integration',
        'CRM Integration',
        'ERP Integration',
        'Cloud API Services',
        'Authentication Systems',
        'Real-Time Integration',
      ],
    },
    {
      title: 'Data & Analytics',
      icon: FaDatabase,
      iconElement: createIconElement(FaDatabase),
      description: 'Data-driven insights with business intelligence dashboards and analytics platforms.',
      services: [
        'Business Intelligence',
        'Data Visualization',
        'Reporting Systems',
        'Analytics Platforms',
        'KPI Monitoring',
        'Real-Time Data Systems',
      ],
    },
    {
      title: 'Cybersecurity Services',
      icon: FaLock,
      iconElement: createIconElement(FaLock),
      description: 'Comprehensive security solutions to protect your digital assets and ensure compliance.',
      services: [
        'Website Security',
        'Application Security',
        'Security Audits',
        'Vulnerability Testing',
        'Authentication Systems',
        'Secure Cloud Infrastructure',
        'Data Protection',
      ],
    },
    {
      title: 'Consulting & Strategy',
      icon: FaUserTie,
      iconElement: createIconElement(FaUserTie),
      description: 'Expert IT consulting and strategic planning for technology-driven business growth.',
      services: [
        'IT Consulting',
        'Technology Strategy',
        'Digital Transformation Consulting',
        'Product Strategy',
        'Startup Technology Consulting',
        'Architecture Planning',
        'Infrastructure Audits',
        'Technical Advisory',
      ],
    },
    {
      title: 'Startup & Product Services',
      icon: FaRocket,
      iconElement: createIconElement(FaRocket),
      description: 'End-to-end product development from MVP to scalable solutions for startups.',
      services: [
        'MVP Development',
        'Startup Product Development',
        'Product Scaling',
        'SaaS MVP Development',
        'Prototype Development',
        'Product Modernization',
        'Agile Product Engineering',
      ],
    },
    {
      title: 'Maintenance & Support',
      icon: FaWrench,
      iconElement: createIconElement(FaWrench),
      description: 'Reliable maintenance and technical support for your digital products.',
      services: [
        'Website Maintenance',
        'Application Support',
        'Server Maintenance',
        'Performance Optimization',
        'Security Updates',
        'Technical Support',
        'Bug Fixing',
        'System Upgrades',
      ],
    },
    {
      title: 'Emerging Technology',
      icon: FaCube,
      iconElement: createIconElement(FaCube),
      description: 'Cutting-edge solutions using IoT, Blockchain, AR/VR, and modern architectures.',
      services: [
        'IoT Solutions',
        'Blockchain Development',
        'AR/VR Solutions',
        'Cloud-Native Applications',
        'Microservices Architecture',
        'Headless CMS',
        'Real-Time Applications',
      ],
    },
  ];

  return (
    <main style={{ background: "#ffffff", minHeight: "100vh", fontFamily: "'IBM Plex Sans', sans-serif", marginTop: "120px" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;600;700&display=swap');`}</style>

      {/* Modal for detailed service info */}
      <AnimatePresence>
        {selectedService && (
          <ServiceDetailModal service={selectedService} onClose={() => setSelectedService(null)} />
        )}
      </AnimatePresence>

      {/* ── Hero ── */}
      <section style={{ padding: "80px 0", background: "rgb(10, 87, 110)" }}>
        <div style={{ maxWidth: "1312px", margin: "0 auto", padding: "0 48px" }}>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 300, color: "#ffffff", lineHeight: 1.1, marginBottom: "24px", maxWidth: "720px" }}
          >
            Enterprise-grade{" "}
            <span style={{ fontWeight: 600 }}>technology services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{ fontSize: "18px", fontWeight: 400, color: "#c6c6c6", maxWidth: "540px", lineHeight: 1.7 }}
          >
            Comprehensive IT solutions tailored to your business needs. From development to deployment, we've got you covered.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ marginTop: "40px", display: "flex", gap: "16px", flexWrap: "wrap" }}
          >
            <button style={{ background: "#0f62fe", color: "#ffffff", border: "none", padding: "14px 32px", fontSize: "14px", fontWeight: 600, cursor: "pointer", fontFamily: "'IBM Plex Sans', sans-serif", letterSpacing: "0.02em" }}>
              Schedule a consultation
            </button>
            <button style={{ background: "transparent", color: "#ffffff", border: "1px solid #6f6f6f", padding: "14px 32px", fontSize: "14px", fontWeight: 400, cursor: "pointer", fontFamily: "'IBM Plex Sans', sans-serif" }}>
              View case studies
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── All Services Grid ── */}
      <section style={{ padding: "80px 0", background: "#ffffff" }}>
        <div style={{ maxWidth: "1312px", margin: "0 auto", padding: "0 48px" }}>
          <SectionHeader
            eyebrow="Our Services"
            title="Comprehensive"
            highlight="technology solutions"
            subtitle="End-to-end IT services designed to help your business thrive in the digital age."
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px", background: "#e0e0e0", border: "1px solid #e0e0e0" }}>
            {allServices.map((service, i) => (
              <ServiceCard 
                key={service.title} 
                {...service} 
                index={i} 
                onCardClick={(s) => setSelectedService(s)}
              />
            ))}
          </div>
        </div>
      </section>


    </main>
  );
}