import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaArrowRight, FaUsers, FaClock,
  FaCheckCircle, FaQuoteLeft,
  FaHeartbeat, FaTruck, FaGlobe,
  FaMicrochip, FaBrain,
} from 'react-icons/fa';
import { MdSportsEsports } from 'react-icons/md';
import { BiPackage, BiTransfer } from 'react-icons/bi';
import { useNavigate } from "react-router-dom";
import SectionTitle from '../../title/SectionTitle';
import { Container } from '../ui/Container';

interface CaseStat  { value: string; label: string }
interface CaseResult { metric: string; label: string }
interface CaseStudy {
  id: number;
  title: string;
  subtitle: string;
  client: string;
  industry: string;
  category: string;
  icon: React.ElementType;
  gradient: string;
  badgeColor: string;
  duration: string;
  teamSize: string;
  technologies: string[];
  image: string;
  challenge: string;
  solution: string;
  solutionPoints: string[];
  results: CaseResult[];
  testimonial: { quote: string; author: string; role: string };
  stats: CaseStat[];
}

const CaseStudies = () => {
  const navigate = useNavigate();
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  // Updated Case Studies Data
  const caseStudies = [
    {
      id: 1,
      title: "Supply Chain Visibility Platform",
      subtitle: "Enhancing Supply Chain Visibility",
      client: "Leading CPG Firm",
      industry: "Supply Chain & Logistics",
      category: "supplychain",
      icon: FaGlobe,
      gradient: "from-blue-600 to-cyan-500",
      badgeColor: "bg-blue-100 text-blue-700",
      duration: "8 months",
      teamSize: "14",
      technologies: ["React", "Node.js", "GraphQL", "MongoDB", "AWS IoT", "Mapbox", "Kafka"],
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=500&fit=crop",
      challenge: "A leading CPG firm struggled with fragmented supply chain data across 50+ warehouses and 200+ distribution centers. Real-time visibility was non-existent, leading to inventory discrepancies, delayed shipments, and a 15% increase in operational costs. The lack of end-to-end tracking resulted in poor customer satisfaction and lost revenue opportunities.",
      solution: "We developed a comprehensive supply chain visibility platform that provides real-time tracking and predictive analytics:",
      solutionPoints: [
        "Real-time inventory tracking across all warehouses with IoT sensors",
        "Predictive demand forecasting using machine learning algorithms",
        "Automated route optimization for last-mile delivery",
        "Supplier performance dashboard with KPI tracking",
        "End-to-end shipment visibility with automated alerts"
      ],
      results: [
        { metric: "32%", label: "Cost Reduction" },
        { metric: "45%", label: "Faster Delivery" },
        { metric: "98%", label: "Inventory Accuracy" },
        { metric: "50K+", label: "Shipments Tracked" }
      ],
      testimonial: {
        quote: "This platform has completely transformed our supply chain operations. We now have real-time visibility and can make data-driven decisions instantly.",
        author: "Sarah Thompson",
        role: "VP of Supply Chain"
      },
      stats: [
        { value: "50+", label: "Warehouses Connected" },
        { value: "200+", label: "Distribution Centers" },
        { value: "99.9%", label: "Uptime" }
      ]
    },
    {
      id: 2,
      title: "GRN Generation Automation",
      subtitle: "Automated Goods Receipt System",
      client: "Manufacturing & Distribution Co.",
      industry: "Manufacturing",
      category: "automation",
      icon: BiPackage,
      gradient: "from-green-500 to-emerald-500",
      badgeColor: "bg-green-100 text-green-700",
      duration: "6 months",
      teamSize: "8",
      technologies: ["Python", "OpenCV", "RPA", "PostgreSQL", "Docker", "RabbitMQ"],
      image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800&h=500&fit=crop",
      challenge: "Manual GRN (Goods Receipt Note) generation was taking 4-6 hours per shipment, with 100+ shipments arriving daily. The process involved manual data entry, physical document verification, and multiple approval layers. This resulted in delays, human errors, and a backlog that affected the entire supply chain.",
      solution: "We built an intelligent automation system that streamlines GRN generation:",
      solutionPoints: [
        "AI-powered document scanning and data extraction using OCR",
        "Automated validation against purchase orders and invoices",
        "Real-time dashboard for warehouse managers",
        "Integration with existing ERP systems",
        "Automated approval workflows with email notifications"
      ],
      results: [
        { metric: "92%", label: "Faster Processing" },
        { metric: "100%", label: "Accuracy Rate" },
        { metric: "8 hrs→", label: "to 15 mins" },
        { metric: "$2M+", label: "Annual Savings" }
      ],
      testimonial: {
        quote: "We've gone from a bottleneck to a streamlined process. GRN generation now takes minutes, not hours.",
        author: "James Rodriguez",
        role: "Warehouse Operations Manager"
      },
      stats: [
        { value: "100+", label: "Daily Shipments" },
        { value: "4 hrs→", label: "to 15 mins" },
        { value: "0", label: "Human Errors" }
      ]
    },
    {
      id: 3,
      title: "Sports Fan Engagement Platform",
      subtitle: "Connecting Sports Enthusiasts",
      client: "SportsTech Solutions",
      industry: "Sports Technology",
      category: "sports",
      icon: MdSportsEsports,
      gradient: "from-orange-500 to-red-500",
      badgeColor: "bg-orange-100 text-orange-700",
      duration: "5 months",
      teamSize: "10",
      technologies: ["Next.js", "WebRTC", "Socket.io", "Redis", "Firebase", "Cloudflare"],
      image: "https://images.unsplash.com/photo-1461896836934-b15d1f92cc51?w=800&h=500&fit=crop",
      challenge: "Sports fans lacked a unified platform to connect, share experiences, and engage with their favorite teams. Existing solutions were fragmented across social media, team apps, and forums. Fan engagement metrics were low, and monetization opportunities were being missed.",
      solution: "We created a comprehensive sports engagement platform that brings fans together:",
      solutionPoints: [
        "Live match discussion rooms with real-time chat and reactions",
        "AI-powered personalized content recommendations",
        "Fantasy sports integration and prediction games",
        "Fan leaderboards and achievement badges",
        "Live streaming integration with interactive features"
      ],
      results: [
        { metric: "500K+", label: "Active Users" },
        { metric: "78%", label: "Daily Engagement" },
        { metric: "4.7★", label: "App Rating" },
        { metric: "2.5M+", label: "Monthly Conversations" }
      ],
      testimonial: {
        quote: "The engagement levels we're seeing are unprecedented. Fans are spending 3x more time on our platform.",
        author: "Mike Anderson",
        role: "CEO, SportsTech Solutions"
      },
      stats: [
        { value: "150+", label: "Countries" },
        { value: "3.2x", label: "User Retention" },
        { value: "85%", label: "Daily Active Users" }
      ]
    },
    {
      id: 4,
      title: "GenAI Mental Health App",
      subtitle: "AI-Powered Mental Wellness",
      client: "MindAI Health",
      industry: "Healthcare Technology",
      category: "healthcare",
      icon: FaBrain,
      gradient: "from-purple-500 to-pink-500",
      badgeColor: "bg-purple-100 text-purple-700",
      duration: "4 months",
      teamSize: "6",
      technologies: ["Python", "TensorFlow", "React Native", "Firebase", "OpenAI API", "Node.js"],
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=500&fit=crop",
      challenge: "Mental health support was inaccessible to millions, with long wait times for therapists and expensive consultation fees. Many people needed immediate support but didn't know where to turn. Stigma around mental health further prevented people from seeking help.",
      solution: "We developed an AI-powered mental health companion that provides accessible support:",
      solutionPoints: [
        "AI-powered conversational therapy assistant with empathetic responses",
        "Mood tracking and pattern recognition using machine learning",
        "Personalized coping strategies and mindfulness exercises",
        "24/7 crisis intervention with emergency contacts",
        "Community support groups with guided discussions"
      ],
      results: [
        { metric: "1M+", label: "Users Helped" },
        { metric: "89%", label: "User Satisfaction" },
        { metric: "45%", label: "Reduced Anxiety" },
        { metric: "4.8★", label: "App Store Rating" }
      ],
      testimonial: {
        quote: "This app has been life-changing for our users. The AI provides compassionate support when people need it most.",
        author: "Dr. Lisa Park",
        role: "Clinical Director, MindAI"
      },
      stats: [
        { value: "24/7", label: "Availability" },
        { value: "50K+", label: "Daily Conversations" },
        { value: "95%", label: "Privacy First" }
      ]
    },
    {
      id: 5,
      title: "IoT Medical Device Integration",
      subtitle: "Bridging Legacy Medical Equipment with Modern EHR Systems",
      client: "MediConnect Systems",
      industry: "Medical Technology",
      category: "healthcare",
      icon: FaMicrochip,
      gradient: "from-indigo-500 to-blue-500",
      badgeColor: "bg-indigo-100 text-indigo-700",
      duration: "9 months",
      teamSize: "12",
      technologies: ["C++", "MQTT", "Azure IoT", "HL7", "Kafka", "React", "Node.js"],
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop",
      challenge: "500+ legacy medical devices across multiple hospitals couldn't communicate with modern EHR systems. Healthcare providers manually transcribed readings, leading to errors, delayed diagnoses, and compromised patient safety. Data fragmentation prevented holistic patient care.",
      solution: "We created a secure IoT bridge that connects legacy medical equipment to modern EHR systems:",
      solutionPoints: [
        "IoT gateway for collecting data from 500+ legacy devices",
        "Real-time data normalization and HL7 conversion",
        "Secure data transmission with end-to-end encryption",
        "Automated alerts for abnormal readings",
        "Comprehensive data visualization dashboard for doctors"
      ],
      results: [
        { metric: "100%", label: "Data Accuracy" },
        { metric: "75%", label: "Time Saved" },
        { metric: "0", label: "Data Errors" },
        { metric: "50K+", label: "Patient Records" }
      ],
      testimonial: {
        quote: "The IoT solution has eliminated data silos and significantly improved patient care outcomes.",
        author: "Dr. Robert Chen",
        role: "Chief Medical Information Officer"
      },
      stats: [
        { value: "500+", label: "Devices Connected" },
        { value: "15+", label: "Hospitals" },
        { value: "99.99%", label: "Data Integrity" }
      ]
    }
  ];

  // Filter categories
  const filters = [
    { id: 'all', label: 'All Cases', icon: FaGlobe },
    { id: 'supplychain', label: 'Supply Chain', icon: FaTruck },
    { id: 'automation', label: 'Automation', icon: BiTransfer },
    { id: 'sports', label: 'Sports Tech', icon: MdSportsEsports },
    { id: 'healthcare', label: 'Healthcare AI', icon: FaHeartbeat }
  ];

  const filteredCases = activeFilter === 'all' 
    ? caseStudies 
    : caseStudies.filter(c => c.category === activeFilter);

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <section className="relative py-20 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        </div>

        <Container>
          <SectionTitle
            tag="Client Success Stories"
            title="Real-World"
            highlight="Case Studies"
            subtitle="Explore how we've helped leading organizations overcome challenges and achieve remarkable results"
          />

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-12 flex flex-wrap justify-center gap-3"
          >
            {filters.map((filter) => {
              const Icon = filter.icon;
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                    activeFilter === filter.id
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <Icon className="text-sm" />
                  <span>{filter.label}</span>
                </button>
              );
            })}
          </motion.div>

          {/* Case Studies Grid - Modern Card Layout */}
          <div className="mt-12 grid lg:grid-cols-2 gap-8">
            <AnimatePresence mode="wait">
              {filteredCases.map((caseStudy, index) => (
                <motion.div
                  key={caseStudy.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 h-full">
                    {/* Image Banner */}
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={caseStudy.image} 
                        alt={caseStudy.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-r ${caseStudy.gradient} opacity-70 group-hover:opacity-60 transition-opacity`} />
                      
                      {/* Top Badges */}
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <span className={`${caseStudy.badgeColor} px-3 py-1 rounded-lg text-xs font-medium shadow-lg`}>
                          {caseStudy.industry}
                        </span>
                      </div>

                      {/* Duration and Team */}
                      <div className="absolute bottom-4 right-4 flex items-center gap-3 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                        <span className="text-white text-xs flex items-center gap-1">
                          <FaClock className="text-white/70" />
                          {caseStudy.duration}
                        </span>
                        <span className="w-px h-4 bg-white/20" />
                        <span className="text-white text-xs flex items-center gap-1">
                          <FaUsers className="text-white/70" />
                          {caseStudy.teamSize}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <span className="text-xs font-medium text-blue-600 uppercase tracking-wider">
                            {caseStudy.subtitle}
                          </span>
                          <h3 className="text-xl font-bold text-slate-800 mt-1 group-hover:text-blue-600 transition-colors">
                            {caseStudy.title}
                          </h3>
                          <p className="text-slate-500 text-sm">{caseStudy.client}</p>
                        </div>
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${caseStudy.gradient} flex items-center justify-center text-white text-xl shadow-lg flex-shrink-0`}>
                          <caseStudy.icon />
                        </div>
                      </div>

                      {/* Challenge Preview */}
                      <p className="text-slate-600 text-sm line-clamp-2 mt-3">
                        {caseStudy.challenge.substring(0, 120)}...
                      </p>

                      {/* Stats Badges */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {caseStudy.stats.map((stat, i) => (
                          <div key={i} className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                            <span className="text-xs font-bold text-slate-800">{stat.value}</span>
                            <span className="text-xs text-slate-500">{stat.label}</span>
                          </div>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {caseStudy.technologies.slice(0, 5).map((tech, i) => (
                          <span key={i} className="text-[10px] px-2 py-1 bg-slate-100 text-slate-600 rounded-md font-medium">
                            {tech}
                          </span>
                        ))}
                        {caseStudy.technologies.length > 5 && (
                          <span className="text-[10px] px-2 py-1 bg-slate-100 text-slate-400 rounded-md font-medium">
                            +{caseStudy.technologies.length - 5}
                          </span>
                        )}
                      </div>

                      {/* Key Results */}
                      <div className="grid grid-cols-2 gap-2 mt-4">
                        {caseStudy.results.slice(0, 2).map((result, i) => (
                          <div key={i} className="text-center p-2 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                            <div className="text-base font-bold text-blue-600">{result.metric}</div>
                            <div className="text-[10px] text-slate-500">{result.label}</div>
                          </div>
                        ))}
                      </div>

                      {/* View Details Button */}
                      <button
                        onClick={() => setSelectedCase(caseStudy)}
                        className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 text-white font-medium hover:bg-blue-600 transition-all group/btn"
                      >
                        Read Full Case Study
                        <FaArrowRight className="text-sm group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-10 md:p-14 text-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-3">Ready to Create Your Success Story?</h3>
                <p className="text-white/80 mb-6 max-w-xl mx-auto">
                  Let's discuss how we can help transform your business with innovative solutions.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => navigate("/client-inquiry")}
                    className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:shadow-xl transition-all hover:scale-105"
                  >
                    Start Your Project
                  </button>
                  <button className="border-2 border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition-all">
                    Download Case Study PDF
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Modal for Detailed View */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCase(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative">
                {/* Modal Image */}
                <div className="relative h-64 md:h-72 overflow-hidden rounded-t-2xl">
                  <img 
                    src={selectedCase.image} 
                    alt={selectedCase.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${selectedCase.gradient} opacity-60`} />
                  <button
                    onClick={() => setSelectedCase(null)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                  >
                    ✕
                  </button>
                  <div className="absolute bottom-6 left-6">
                    <span className="text-white/80 text-sm">{selectedCase.subtitle}</span>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">{selectedCase.title}</h2>
                    <p className="text-white/80">{selectedCase.client}</p>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-6 md:p-8">
                  {/* Challenge Section */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center text-red-500">!</span>
                      The Challenge
                    </h3>
                    <p className="text-slate-600 leading-relaxed">{selectedCase.challenge}</p>
                  </div>

                  {/* Solution Section */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center text-green-500">✓</span>
                      Our Solution
                    </h3>
                    <ul className="space-y-2">
                      {selectedCase.solutionPoints.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-600">
                          <FaCheckCircle className="text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Results Section */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-500">📊</span>
                      Key Results
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {selectedCase.results.map((result, idx) => (
                        <div key={idx} className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                          <div className="text-xl md:text-2xl font-bold text-blue-600">{result.metric}</div>
                          <div className="text-xs text-slate-500 mt-1">{result.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-slate-800 mb-3">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCase.technologies.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-6">
                    <FaQuoteLeft className="text-blue-300 text-2xl mb-3" />
                    <p className="text-slate-700 italic mb-4">"{selectedCase.testimonial.quote}"</p>
                    <div>
                      <p className="font-semibold text-slate-800">{selectedCase.testimonial.author}</p>
                      <p className="text-slate-500 text-sm">{selectedCase.testimonial.role}</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                      Discuss Similar Project
                    </button>
                    <button className="flex-1 border-2 border-slate-200 text-slate-600 py-3 rounded-xl font-semibold hover:border-blue-200 hover:text-blue-600 transition-colors">
                      Download Full Case Study
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CaseStudies;