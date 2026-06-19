import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaBriefcase, FaMapMarkerAlt, FaClock, FaGraduationCap, FaRupeeSign,
  FaHeart, FaLeaf, FaUsers, FaRocket, FaSearch, FaFilter,
  FaTimes, FaArrowRight, FaCheckCircle, FaEnvelope, FaFileAlt,
  FaLinkedin, FaTwitter, FaGithub
} from 'react-icons/fa';
import { Container } from '../ui/Container';
import SectionTitle from '../../title/SectionTitle';

const CareerPage = () => {
  const [selectedJob, setSelectedJob] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    portfolio: '',
    coverLetter: '',
  });
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [isApplying, setIsApplying] = useState(false);

  const departments = ['all', 'engineering', 'design', 'marketing', 'sales', 'product'];
  
  const jobOpenings = [
    {
      id: 1,
      title: 'Lead Generation Specialist',
      department: 'marketing',
      type: 'Full-time',
      location: 'Bangalore (Remote)',
      experience: '0-1 years',
      salary: '₹4L - ₹6L per annum',
      description: 'We are looking for a results-driven Lead Generation Specialist to identify, qualify, and nurture potential clients for our technology services.',
      responsibilities: [
        'Identify and research potential clients through various channels',
        'Develop and execute lead generation strategies',
        'Qualify leads and schedule meetings with sales team',
        'Maintain and update CRM with lead information',
        'Collaborate with marketing team on campaigns',
        'Track and report on lead generation metrics',
      ],
      requirements: [
        '0-1 years of experience in B2B lead generation',
        'Excellent communication and research skills',
        'Experience with CRM tools like Salesforce, HubSpot',
        'Knowledge of LinkedIn Sales Navigator',
        'Self-motivated with strong organizational skills',
      ],
      benefits: [
        'Competitive salary + performance bonuses',
        'Flexible work hours',
        'Health insurance',
        'Professional development budget',
      ],
    },
    {
      id: 2,
      title: 'Figma Developer',
      department: 'design',
      type: 'Full-time',
      location: 'Bangalore',
      experience: '2-5 years',
      salary: '₹5L - ₹8L per annum',
      description: 'Seeking a talented Figma Developer to create beautiful, responsive designs and collaborate with developers to bring designs to life.',
      responsibilities: [
        'Create high-fidelity UI designs in Figma',
        'Build and maintain design systems',
        'Collaborate with developers on implementation',
        'Conduct user research and usability testing',
        'Create interactive prototypes',
        'Ensure design consistency across products',
      ],
      requirements: [
        '2-5 years of UI/UX design experience',
        'Expert proficiency in Figma',
        'Strong portfolio demonstrating design work',
        'Knowledge of HTML/CSS fundamentals',
        'Experience with design systems',
      ],
      benefits: [
        'Creative work environment',
        'Latest MacBook provided',
        'Design conference tickets',
        'Flexible working hours',
      ],
    },
    {
      id: 3,
      title: 'Frontend Developer',
      department: 'engineering',
      type: 'Full-time',
      location: 'Bangalore',
      experience: '2-6 years',
      salary: '₹6L - ₹12L per annum',
      description: 'Looking for a passionate Frontend Developer to build responsive, high-performance web applications using modern frameworks.',
      responsibilities: [
        'Build responsive web applications using React/Next.js',
        'Optimize applications for maximum speed',
        'Collaborate with backend developers and designers',
        'Write clean, maintainable, and testable code',
        'Participate in code reviews',
        'Stay updated with latest frontend technologies',
      ],
      requirements: [
        '2-6 years of frontend development experience',
        'Strong proficiency in React.js and TypeScript',
        'Experience with Next.js, Tailwind CSS',
        'Understanding of REST APIs and GraphQL',
        'Knowledge of Git and version control',
      ],
      benefits: [
        'Competitive salary package',
        'Learning & development budget',
        'Health insurance coverage',
        'Quarterly team retreats',
      ],
    },
    {
      id: 4,
      title: '.NET Developer',
      department: 'engineering',
      type: 'Full-time',
      location: 'Mumbai',
      experience: '3-7 years',
      salary: '₹7L - ₹14L per annum',
      description: 'We are seeking an experienced .NET Developer to build robust backend systems and enterprise applications.',
      responsibilities: [
        'Design and develop .NET applications and services',
        'Create and maintain RESTful APIs',
        'Optimize database queries and performance',
        'Implement security best practices',
        'Collaborate with cross-functional teams',
        'Write technical documentation',
      ],
      requirements: [
        '3-7 years of .NET development experience',
        'Strong knowledge of C#, ASP.NET Core, Entity Framework',
        'Experience with SQL Server and NoSQL databases',
        'Understanding of microservices architecture',
        'Experience with Azure or AWS cloud services',
      ],
      benefits: [
        'Attractive salary with annual bonus',
        'Work from home options',
        'Professional certification sponsorship',
        'Team building activities',
      ],
    },
    {
      id: 5,
      title: 'Lead Marketing Specialist',
      department: 'marketing',
      type: 'Full-time',
      location: 'Delhi NCR',
      experience: '4-8 years',
      salary: '₹8L - ₹15L per annum',
      description: 'Looking for an experienced Lead Marketing Specialist to drive our digital marketing strategy and brand presence.',
      responsibilities: [
        'Develop and execute comprehensive marketing strategies',
        'Manage SEO, SEM, and social media campaigns',
        'Create content strategy and oversee content creation',
        'Analyze campaign performance and optimize ROI',
        'Lead marketing team and mentor junior members',
        'Manage marketing budget and resources',
      ],
      requirements: [
        '4-8 years of digital marketing experience',
        'Proven track record of successful campaigns',
        'Expertise in SEO, Google Analytics, and marketing tools',
        'Experience with B2B marketing',
        'Strong analytical and leadership skills',
      ],
      benefits: [
        'Leadership role with growth opportunities',
        'Performance-based incentives',
        'International conference opportunities',
        'Comprehensive health benefits',
      ],
    },
    {
      id: 6,
      title: 'Software Engineer',
      department: 'engineering',
      type: 'Full-time',
      location: 'Bangalore',
      experience: '1-3 years',
      salary: '₹4L - ₹8L per annum',
      description: 'Entry-level Software Engineer position for passionate developers ready to kickstart their career.',
      responsibilities: [
        'Develop and maintain web applications',
        'Write clean and efficient code',
        'Debug and troubleshoot issues',
        'Participate in agile development processes',
        'Learn and adopt new technologies',
        'Collaborate with senior developers',
      ],
      requirements: [
        '1-3 years of software development experience',
        'Proficiency in at least one programming language',
        'Understanding of web development fundamentals',
        'Basic knowledge of databases',
        'Strong problem-solving skills',
      ],
      benefits: [
        'Mentorship program',
        'Competitive starting salary',
        'Learning resources and courses',
        'Friendly work culture',
      ],
    },
    {
      id: 7,
      title: 'Business Development Manager',
      department: 'sales',
      type: 'Full-time',
      location: 'Bangalore',
      experience: '5-10 years',
      salary: '₹12L - ₹20L per annum',
      description: 'Seeking an experienced Business Development Manager to drive revenue growth and build strategic partnerships.',
      responsibilities: [
        'Identify and develop new business opportunities',
        'Build and maintain client relationships',
        'Lead sales presentations and negotiations',
        'Develop business development strategies',
        'Achieve and exceed revenue targets',
        'Collaborate with delivery team on proposals',
      ],
      requirements: [
        '5-10 years of B2B sales experience',
        'Proven track record of achieving sales targets',
        'Experience in IT services sales',
        'Strong network in the industry',
        'Excellent negotiation and communication skills',
      ],
      benefits: [
        'High earning potential with commissions',
        'Leadership position',
        'Travel allowance',
        'Equity options for high performers',
      ],
    },
    {
      id: 8,
      title: 'Product Designer',
      department: 'design',
      type: 'Full-time',
      location: 'Remote',
      experience: '3-6 years',
      salary: '₹6L - ₹12L per annum',
      description: 'Looking for a creative Product Designer to shape the user experience of our digital products.',
      responsibilities: [
        'Lead product design from concept to launch',
        'Create wireframes, mockups, and prototypes',
        'Conduct user research and usability testing',
        'Collaborate with product managers and developers',
        'Maintain design systems',
        'Iterate designs based on user feedback',
      ],
      requirements: [
        '3-6 years of product design experience',
        'Strong portfolio of digital products',
        'Proficiency in Figma, Sketch, or Adobe XD',
        'Understanding of user-centered design principles',
        'Experience with design systems',
      ],
      benefits: [
        'Fully remote position',
        'Home office setup allowance',
        'Flexible schedule',
        'Wellness benefits',
      ],
    },
  ];

  const filteredJobs = jobOpenings.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || job.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  const handleApply = (job) => {
    setSelectedJob(job);
  };

  const handleApplicationSubmit = (e) => {
    e.preventDefault();
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      setApplicationSubmitted(true);
      setFormData({ fullName: '', email: '', phone: '', portfolio: '', coverLetter: '' });
      setTimeout(() => {
        setApplicationSubmitted(false);
        setSelectedJob(null);
      }, 3000);
    }, 1500);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const companyValues = [
    { icon: FaHeart, title: 'Passion', desc: 'Love what you do' },
    { icon: FaLeaf, title: 'Growth', desc: 'Continuous learning' },
    { icon: FaUsers, title: 'Collaboration', desc: 'Team first approach' },
    { icon: FaRocket, title: 'Innovation', desc: 'Push boundaries' },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50/30 min-h-screen">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px] opacity-40 pointer-events-none" />
      
      <section className="relative py-20 overflow-hidden">
        <Container>
          <SectionTitle
          
            title="Careers"
            highlight="at Fidelsya"
            subtitle="Build your career with us and be part of something extraordinary"
          />

      

    

          {/* Job Openings Section */}
          <div className="mt-20">
            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold text-slate-800 mb-4">Open Positions</h3>
             
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1 relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search jobs by title or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                {departments.map(dept => (
                  <button
                    key={dept}
                    onClick={() => setSelectedDepartment(dept)}
                    className={`px-4 py-2 rounded-lg capitalize whitespace-nowrap transition-all ${
                      selectedDepartment === dept
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300'
                    }`}
                  >
                    {dept === 'all' ? 'All Departments' : dept}
                  </button>
                ))}
              </div>
            </div>

            {/* Job Cards Grid */}
            <div className="grid lg:grid-cols-2 gap-6">
              {filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all border border-slate-100 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-slate-800 mb-2">{job.title}</h4>
                        <div className="flex flex-wrap gap-3">
                          <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600 flex items-center gap-1">
                          </span>
                          <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-600 flex items-center gap-1">
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-blue-600 flex items-center gap-1">
              
                        </div>
                      </div>
                    </div>
                    <p className="text-slate-500 text-sm mb-4 line-clamp-2">{job.description}</p>
                    <button
                      onClick={() => handleApply(job)}
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2"
                    >
                      Apply Now <FaArrowRight className="text-sm" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-500">No jobs found matching your criteria.</p>
              </div>
            )}
          </div>

      

          {/* Application Modal */}
          <AnimatePresence>
            {selectedJob && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 overflow-y-auto"
                onClick={() => setSelectedJob(null)}
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="sticky top-0 bg-white border-b border-slate-100 p-4 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-slate-800">Apply for {selectedJob.title}</h3>
                    <button
                      onClick={() => setSelectedJob(null)}
                      className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition"
                    >
                      <FaTimes />
                    </button>
                  </div>

                  <div className="p-6">
                    {applicationSubmitted ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                          <FaCheckCircle className="text-green-500 text-3xl" />
                        </div>
                        <h4 className="text-xl font-bold text-slate-800 mb-2">Application Submitted!</h4>
                        <p className="text-slate-500">
                          Thank you for applying. Our HR team will review your application and get back to you soon.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleApplicationSubmit} className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleFormChange}
                            required
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your full name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleFormChange}
                            required
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="your@email.com"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number *</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleFormChange}
                            required
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Portfolio / GitHub / LinkedIn URL</label>
                          <input
                            type="url"
                            name="portfolio"
                            value={formData.portfolio}
                            onChange={handleFormChange}
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="https://..."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Cover Letter / Why you want to join? *</label>
                          <textarea
                            name="coverLetter"
                            value={formData.coverLetter}
                            onChange={handleFormChange}
                            required
                            rows="4"
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                            placeholder="Tell us why you're interested in this position..."
                          />
                        </div>
                        <div className="pt-4">
                          <button
                            type="submit"
                            disabled={isApplying}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all disabled:opacity-70"
                          >
                            {isApplying ? 'Submitting...' : 'Submit Application'}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </section>
    </div>
  );
};

export default CareerPage;