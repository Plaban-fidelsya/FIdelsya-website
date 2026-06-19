import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaFacebookF,
  FaTwitter, FaLinkedinIn, FaInstagram, FaPaperPlane, FaCheckCircle,
  FaBuilding, FaGlobe
} from 'react-icons/fa';
import { Container } from '../ui/Container';
import SectionTitle from '../../title/SectionTitle';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const SUBJECT_OPTIONS = [
    'Project Inquiry',
    'Partnership Proposal',
    'Support Request',
    'Career Opportunity',
    'General Question',
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: FaMapMarkerAlt,
      title: 'Visit Us',
      details: ['Plot No - 1289/2069/2513', 'At-Nakkhara P.O - Phulnakhara', 'Dist - Khorda, Odisha, India', '754001'],
      color: 'from-red-500 to-rose-500',
      bg: 'bg-red-50',
    },
    {
      icon: FaPhoneAlt,
      title: 'Call Us',
      details: ['+91 67140 47906', '+91 78490 32271'],
      color: 'from-green-500 to-emerald-500',
      bg: 'bg-green-50',
    },
    {
      icon: FaEnvelope,
      title: 'Email Us',
      details: ['inquiry@fidelsya.com'],
      color: 'from-blue-500 to-cyan-500',
      bg: 'bg-blue-50',
    },
    {
      icon: FaClock,
      title: 'Working Hours',
      details: ['Monday - Friday: 9:00 AM - 7:00 PM', 'Saturday: 10:00 AM - 4:00 PM', 'Sunday: Closed'],
      color: 'from-purple-500 to-indigo-500',
      bg: 'bg-purple-50',
    },
  ];

  const locations = [
    {
      city: 'Khorda',
      address: 'Plot No - 1289/2069/2513, At-Nakkhara P.O - Phulnakhara, Dist - Khorda, Odisha, India - 754001',
      phone: '+91 67140 47906 | +91 78490 32271',
      email: 'inquiry@fidelsya.com',
    },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50/30 min-h-screen">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px] opacity-40 pointer-events-none" />
      
      <section className="relative py-20 overflow-hidden">
        <Container>
          <SectionTitle
       
            title="Contact"
            highlight="Us"
            subtitle="Have a question or want to work with us? We'd love to hear from you!"
          />

          {/* Contact Info Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`${info.bg} rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-slate-100`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${info.color} flex items-center justify-center mb-4`}>
                    <IconComponent className="text-white text-xl" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-3">{info.title}</h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-slate-600 text-sm mb-1">{detail}</p>
                  ))}
                </motion.div>
              );
            })}
          </div>

          {/* Contact Form & Map Section */}
          <div className="grid lg:grid-cols-2 gap-12 mt-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Send us a Message</h3>
                <p className="text-slate-500">Fill out the form below and we'll get back to you within 24 hours.</p>
              </div>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
                  <FaCheckCircle className="text-green-500 text-xl" />
                  <p className="text-green-700">Thank you! Your message has been sent successfully.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Subject *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>
                      {SUBJECT_OPTIONS.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                    placeholder="Tell us about your project or inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>Sending...</>
                  ) : (
                    <>
                      <FaPaperPlane />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Map & Locations */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Map */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
                <div className="p-4 border-b border-slate-100">
                  <h3 className="text-lg font-bold text-slate-800">Our Location</h3>
                </div>
                <div className="h-64 w-full bg-slate-200">
                  <iframe
                    src="https://www.google.com/maps?q=Plot+No+-+1289%2F2069%2F2513,+At-Nakkhara+P.O+-+Phulnakhara,+Dist+-+Khorda,+Odisha,+India+-+754001&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Location Map"
                  />
                </div>
              </div>

              {/* Other Locations */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <FaBuilding className="text-blue-500" />
                  Other Locations
                </h3>
                <div className="space-y-4">
                  {locations.map((loc, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-50 hover:bg-blue-50 transition-colors">
                      <h4 className="font-bold text-slate-800 mb-2">{loc.city}</h4>
                      <p className="text-sm text-slate-600 mb-1">{loc.address}</p>
                      <p className="text-sm text-slate-500">{loc.phone}</p>
                      <p className="text-sm text-blue-600">{loc.email}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Connect With Us</h3>
                <div className="flex gap-4">
                  {[
                    { icon: FaFacebookF, color: 'bg-blue-700', link: '#' },
                    { icon: FaTwitter, color: 'bg-sky-500', link: '#' },
                    { icon: FaLinkedinIn, color: 'bg-blue-600', link: '#' },
                    { icon: FaInstagram, color: 'bg-pink-600', link: '#' },
                    { icon: FaGlobe, color: 'bg-purple-600', link: '#' },
                  ].map((social, idx) => {
                    const IconComponent = social.icon;
                    return (
                      <a
                        key={idx}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${social.color} w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform`}
                      >
                        <IconComponent className="text-white text-sm" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

        </Container>
      </section>
    </div>
  );
};

export default ContactPage;