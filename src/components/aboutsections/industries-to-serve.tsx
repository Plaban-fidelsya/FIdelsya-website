import React from 'react';
import { motion } from 'framer-motion';
import {
  FaHospital, FaGraduationCap, FaBuilding, FaShoppingCart,
  FaTruck, FaPlane, FaFilm, FaLaptop, FaHardHat,
  FaUtensils, FaCar, FaPhone,FaLightbulb, FaChartLine, FaUniversity,
  FaLeaf, FaBolt, FaHeart, FaGem
} from 'react-icons/fa';
import SectionTitle from '../../title/SectionTitle';
import { Container } from '../ui/Container';

const IndustriesToServe = () => {
  const industries = [
    {
      title: 'Healthcare',
      description: 'Digital healthcare solutions, hospital management systems, telemedicine platforms.',
      icon: FaHospital,
      gradient: 'from-red-500 to-rose-600',
      lightBg: 'bg-red-50',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
    },
    {
      title: 'Education',
      description: 'Smart education platforms, LMS systems, virtual classrooms, and learning applications.',
      icon: FaGraduationCap,
      gradient: 'from-blue-500 to-cyan-600',
      lightBg: 'bg-blue-50',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Real Estate',
      description: 'Property management platforms, real estate portals, and rental management software.',
      icon: FaBuilding,
      gradient: 'from-amber-500 to-orange-600',
      lightBg: 'bg-amber-50',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Finance & Banking',
      description: 'Secure fintech apps, digital banking solutions, payment systems, and analytics.',
      icon: FaChartLine,
      gradient: 'from-purple-500 to-indigo-600',
      lightBg: 'bg-purple-50',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
    {
      title: 'E-Commerce & Retail',
      description: 'Modern e-commerce platforms, inventory systems, POS, and marketplaces.',
      icon: FaShoppingCart,
      gradient: 'from-green-500 to-emerald-600',
      lightBg: 'bg-green-50',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      title: 'Logistics',
      description: 'Fleet management systems, logistics tracking, and supply chain automation.',
      icon: FaTruck,
      gradient: 'from-slate-600 to-slate-800',
      lightBg: 'bg-slate-50',
      iconBg: 'bg-slate-100',
      iconColor: 'text-slate-600',
    },
    {
      title: 'Travel & Hospitality',
      description: 'Hotel booking systems, travel portals, and hospitality management software.',
      icon: FaPlane,
      gradient: 'from-sky-500 to-blue-600',
      lightBg: 'bg-sky-50',
      iconBg: 'bg-sky-100',
      iconColor: 'text-sky-600',
    },
    {
      title: 'Media & Entertainment',
      description: 'Streaming platforms, media management, and content delivery solutions.',
      icon: FaFilm,
      gradient: 'from-fuchsia-500 to-purple-600',
      lightBg: 'bg-fuchsia-50',
      iconBg: 'bg-fuchsia-100',
      iconColor: 'text-fuchsia-600',
    },
    {
      title: 'Information Technology',
      description: 'Enterprise software, cloud platforms, DevOps, and AI-powered systems.',
      icon: FaLaptop,
      gradient: 'from-teal-500 to-cyan-600',
      lightBg: 'bg-teal-50',
      iconBg: 'bg-teal-100',
      iconColor: 'text-teal-600',
    },
    {
      title: 'Construction',
      description: 'Project management systems, workflow automation, and contractor management.',
      icon: FaHardHat,
      gradient: 'from-yellow-600 to-orange-600',
      lightBg: 'bg-yellow-50',
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600',
    },
    {
      title: 'Food & Restaurant',
      description: 'Restaurant management systems, food delivery platforms, and POS systems.',
      icon: FaUtensils,
      gradient: 'from-red-400 to-rose-600',
      lightBg: 'bg-red-50',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
    },
    {
      title: 'Automotive',
      description: 'Vehicle management systems, service platforms, and dealership software.',
      icon: FaCar,
      gradient: 'from-gray-700 to-gray-900',
      lightBg: 'bg-gray-50',
      iconBg: 'bg-gray-100',
      iconColor: 'text-gray-700',
    },
    {
      title: 'Telecom',
      description: 'Communication platforms, customer support systems, and infrastructure management.',
      icon: FaPhone,
      gradient: 'from-blue-600 to-blue-800',
      lightBg: 'bg-blue-50',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-700',
    },
    {
      title: 'Government',
      description: 'Digital governance solutions, citizen portals, and public administration systems.',
      icon: FaUniversity,
      gradient: 'from-slate-700 to-slate-900',
      lightBg: 'bg-slate-50',
      iconBg: 'bg-slate-100',
      iconColor: 'text-slate-700',
    },
    {
      title: 'Startups',
      description: 'MVP development, digital transformation, and growth-focused solutions.',
      icon: FaLightbulb,
      gradient: 'from-green-600 to-green-800',
      lightBg: 'bg-green-50',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-700',
    },
    {
      title: 'Fashion & Lifestyle',
      description: 'Fashion e-commerce, inventory systems, and digital brand experiences.',
      icon: FaGem,
      gradient: 'from-pink-500 to-rose-600',
      lightBg: 'bg-pink-50',
      iconBg: 'bg-pink-100',
      iconColor: 'text-pink-600',
    },
    {
      title: 'Agriculture',
      description: 'Smart farming platforms, IoT monitoring, and agri-business automation.',
      icon: FaLeaf,
      gradient: 'from-lime-500 to-green-600',
      lightBg: 'bg-lime-50',
      iconBg: 'bg-lime-100',
      iconColor: 'text-lime-600',
    },
    {
      title: 'Energy & Utilities',
      description: 'Energy monitoring systems, smart grid solutions, and operational analytics.',
      icon: FaBolt,
      gradient: 'from-yellow-500 to-amber-600',
      lightBg: 'bg-yellow-50',
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600',
    },
    {
      title: 'Non-Profit',
      description: 'NGO management systems, donation platforms, and volunteer management.',
      icon: FaHeart,
      gradient: 'from-violet-500 to-purple-600',
      lightBg: 'bg-violet-50',
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
    },
    {
      title: 'Manufacturing',
      description: 'ERP systems, production monitoring, and industrial automation solutions.',
      icon: FaHardHat,
      gradient: 'from-orange-600 to-red-600',
      lightBg: 'bg-orange-50',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
    },
  ];



  return (
    <div style={{ background: "#ffffff", minHeight: "100vh" }}>
      <section className="relative py-20 overflow-hidden mt-12">
        <Container>
          <SectionTitle
            tag="Industries We Serve"
            title="Trusted By Businesses Across"
            highlight="20+ Industries"
            subtitle="Delivering transformative digital solutions across diverse sectors globally with proven expertise"
          />

          {/* INDUSTRIES GRID - Modern Card Design */}
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {industries.map((industry, index) => {
              const IconComponent = industry.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: (index % 8) * 0.05 }}
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ y: -6 }}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
                >
                  {/* Subtle gradient overlay on hover */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 bg-gradient-to-br ${industry.gradient}`} />
                  
                  <div className="relative p-6">
                    {/* Icon Section - Circle with gradient background */}
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-14 h-14 rounded-2xl ${industry.lightBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className={`text-2xl ${industry.iconColor}`} />
                      </div>
                      {/* Decorative dot */}
                      <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-slate-300 transition-colors" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-slate-900 transition-colors">
                      {industry.title}
                    </h3>

                    {/* Description - Limited to 2 lines */}
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                      {industry.description}
                    </p>

            
                  </div>

                  {/* Bottom accent bar */}
                  <div className={`h-1 w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r ${industry.gradient}`} />
                </motion.div>
              );
            })}
          </div>

          {/* STATS SECTION */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { number: '20+', label: 'Industries', suffix: 'Covered', icon: FaBuilding },
              { number: '50+', label: 'Projects', suffix: 'Delivered', icon: FaLaptop },
              { number: '15+', label: 'Happy', suffix: 'Clients', icon: FaHeart },
              { number: '3+', label: 'Years of', suffix: 'Excellence', icon: FaChartLine },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-3">
                    <Icon className="text-blue-600 text-xl" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-slate-800">{stat.number}</div>
                  <p className="text-slate-500 text-sm mt-1">
                    {stat.label} <span className="text-slate-400">{stat.suffix}</span>
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

     

  
        </Container>
      </section>
    </div>
  );
};

export default IndustriesToServe;