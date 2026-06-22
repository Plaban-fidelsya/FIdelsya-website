import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaBriefcase, FaMapMarkerAlt, FaClock, FaGraduationCap,
  FaSearch, FaTimes, FaArrowRight, FaCheckCircle,
  FaCloudUploadAlt, FaFilePdf, FaFileWord, FaTrash,
} from 'react-icons/fa';
import { Container } from '../ui/Container';
import SectionTitle from '../../title/SectionTitle';

type Department = 'all' | 'engineering' | 'design' | 'marketing' | 'sales';
type EmploymentType = 'Internship' | 'Full-time';

interface Job {
  id: number;
  title: string;
  department: Exclude<Department, 'all'>;
  type: EmploymentType;
  location: string;
  experience: string;
  salary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  portfolio: string;
  coverLetter: string;
  cvFile: File | null;
}

// Technical roles → Internship | Non-technical roles → Full-time
const jobOpenings: Job[] = [
  {
    id: 1,
    title: 'Frontend Developer',
    department: 'engineering',
    type: 'Internship',
    location: 'Bhubaneswar(Hybrid)',
    experience: '0–1 year / Fresher',
    salary: '₹8K – ₹12K / month stipend',
    description: 'Join as a Frontend Intern and build responsive UIs using React & Tailwind CSS under senior guidance.',
    responsibilities: [
      'Build responsive UI components in React.js',
      'Convert Figma designs to pixel-perfect code',
      'Collaborate with backend team on API integration',
      'Participate in code reviews and sprint planning',
      'Write clean, well-documented code',
    ],
    requirements: [
      'Pursuing or completed B.Tech / BCA / MCA (CS/IT)',
      'Knowledge of HTML, CSS, JavaScript & React basics',
      'Familiarity with Tailwind CSS is a plus',
      'Strong problem-solving skills',
    ],
    benefits: [
      'Paid internship with stipend',
      'Mentorship from senior engineers',
      'Certificate + Letter of Recommendation',
      'Pre-placement offer for top performers',
    ],
  },
  {
    id: 2,
    title: '.NET / Backend Developer',
    department: 'engineering',
    type: 'Internship',
    location: 'Bhubaneswar(Hybrid)',
    experience: '0–1 year / Fresher',
    salary: '₹8K – ₹12K / month stipend',
    description: 'Intern with our backend team to develop APIs and enterprise features using .NET Core and SQL Server.',
    responsibilities: [
      'Assist in designing and developing RESTful APIs',
      'Write and optimize SQL queries',
      'Debug and fix issues under senior supervision',
      'Participate in agile standups',
      'Write unit tests for your code',
    ],
    requirements: [
      'Pursuing or completed B.Tech / BCA / MCA (CS/IT)',
      'Basic knowledge of C# or any OOP language',
      'Familiarity with databases (SQL basics)',
      'Eager to learn and self-driven',
    ],
    benefits: [
      'Paid stipend',
      'Real project exposure',
      'Certificate + Recommendation letter',
      'Full-time offer based on performance',
    ],
  },
  {
    id: 3,
    title: 'UI/UX & Figma Designer',
    department: 'design',
    type: 'Internship',
    location: 'Bhubaneswar(Hybrid)',
    experience: '0–1 year / Fresher',
    salary: '₹6K – ₹10K / month stipend',
    description: 'Design beautiful digital experiences as a UI/UX Intern. Work on live client projects with our design team.',
    responsibilities: [
      'Create wireframes, mockups and prototypes in Figma',
      'Maintain and contribute to design system',
      'Conduct basic user research',
      'Collaborate with developers for design handoff',
      'Iterate based on feedback',
    ],
    requirements: [
      'Portfolio with at least 2–3 design projects',
      'Proficiency in Figma',
      'Understanding of UX principles and typography',
      'Eye for visual detail',
    ],
    benefits: [
      'Paid stipend',
      'Work on real client projects',
      'Portfolio building opportunity',
      'Certificate + LOR',
    ],
  },
  {
    id: 4,
    title: 'Data Analytics Intern',
    department: 'engineering',
    type: 'Internship',
    location: 'Bhubaneswar(Hybrid)',
    experience: '0–1 year / Fresher',
    salary: '₹6K – ₹10K / month stipend',
    description: 'Work with our data team to analyze datasets, build dashboards and derive business insights.',
    responsibilities: [
      'Clean and process raw datasets',
      'Build reports and dashboards using Power BI / Excel',
      'Assist with Python-based data analysis',
      'Document findings and present to the team',
    ],
    requirements: [
      'Pursuing B.Tech / B.Sc (CS, Stats, Math) or equivalent',
      'Basic knowledge of Python or SQL',
      'Familiarity with Excel / Google Sheets',
      'Analytical mindset',
    ],
    benefits: [
      'Paid stipend',
      'Exposure to real business data',
      'Certificate + LOR',
      'Pre-placement offer for standouts',
    ],
  },
  // ── Non-technical roles → Full-time ──────────────────────────────────
  {
    id: 5,
    title: 'Lead Generation Specialist',
    department: 'marketing',
    type: 'Full-time',
    location: 'Bhubaneswar(onsite)',
    experience: '0–2 years',
    salary: '₹4L – ₹6L per annum',
    description: 'Identify, qualify and nurture potential clients for our technology services through targeted outreach.',
    responsibilities: [
      'Research and identify potential B2B clients',
      'Execute outbound campaigns via LinkedIn, email & calls',
      'Qualify leads and schedule meetings for the sales team',
      'Maintain CRM records (HubSpot / Salesforce)',
      'Report weekly on pipeline metrics',
    ],
    requirements: [
      '0–2 years in B2B lead generation or inside sales',
      'Excellent written and verbal communication',
      'Familiarity with LinkedIn Sales Navigator',
      'Self-motivated and target-oriented',
    ],
    benefits: [
      'Fixed salary + performance bonuses',
      'Flexible work hours',
      'Health insurance',
      'Professional development budget',
    ],
  },
  {
    id: 6,
    title: 'Lead Marketing Specialist',
    department: 'marketing',
    type: 'Full-time',
    location: 'Bhubaneswar(onsite)',
    experience: '4–8 years',
    salary: '₹8L – ₹15L per annum',
    description: 'Drive our digital marketing strategy, brand presence and content across all channels.',
    responsibilities: [
      'Develop and execute end-to-end marketing strategies',
      'Manage SEO, SEM and social media campaigns',
      'Oversee content creation and editorial calendar',
      'Analyse campaign performance and optimise ROI',
      'Mentor junior marketing team members',
    ],
    requirements: [
      '4–8 years of digital marketing experience',
      'Proven track record in B2B marketing',
      'Expertise in Google Analytics, SEO tools',
      'Strong analytical and leadership skills',
    ],
    benefits: [
      'Leadership role with growth path',
      'Performance-based incentives',
      'International conference opportunities',
      'Comprehensive health cover',
    ],
  },
  {
    id: 7,
    title: 'Business Development Manager',
    department: 'sales',
    type: 'Full-time',
    location: 'Bhubaneswar(onsite)',
    experience: '5–10 years',
    salary: '₹12L – ₹20L per annum',
    description: 'Drive revenue growth, build strategic partnerships and lead the sales function for IT services.',
    responsibilities: [
      'Identify and develop new business opportunities',
      'Build and maintain long-term client relationships',
      'Lead sales presentations and contract negotiations',
      'Achieve and exceed quarterly revenue targets',
      'Collaborate with delivery team on proposals',
    ],
    requirements: [
      '5–10 years of B2B IT services sales experience',
      'Proven track record of hitting sales targets',
      'Strong industry network',
      'Excellent negotiation and communication skills',
    ],
    benefits: [
      'High earning potential with commissions',
      'Leadership position',
      'Travel allowance',
      'Equity options for top performers',
    ],
  },
  {
    id: 8,
    title: 'HR & Talent Acquisition Executive',
    department: 'sales',
    type: 'Full-time',
    location: 'Bhubaneswar(onsite)',
    experience: '1–4 years',
    salary: '₹3L – ₹6L per annum',
    description: 'Own the end-to-end recruitment lifecycle and help build a world-class team at Fidelsya.',
    responsibilities: [
      'Source, screen and interview candidates',
      'Manage job postings across platforms',
      'Coordinate with department heads on hiring needs',
      'Handle onboarding and HR documentation',
      'Support employee engagement initiatives',
    ],
    requirements: [
      '1–4 years in HR or talent acquisition',
      'Experience with ATS and job portals',
      'Strong interpersonal and communication skills',
      'MBA / PGDM in HR preferred',
    ],
    benefits: [
      'Competitive salary',
      'Health insurance',
      'Friendly and collaborative culture',
      'Growth into HR Manager role',
    ],
  },
];

const DEPT_LABELS: Record<Department, string> = {
  all: 'All Departments',
  engineering: 'Engineering',
  design: 'Design',
  marketing: 'Marketing',
  sales: 'Sales & HR',
};

const TYPE_STYLES: Record<EmploymentType, string> = {
  Internship: 'bg-violet-100 text-violet-700 border border-violet-200',
  'Full-time': 'bg-emerald-100 text-emerald-700 border border-emerald-200',
};

const CareerPage = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<Department>('all');
  const [activeFilter, setActiveFilter] = useState<'all' | EmploymentType>('all');
  const [formData, setFormData] = useState<FormData>({
    fullName: '', email: '', phone: '', portfolio: '', coverLetter: '', cvFile: null,
  });
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [cvError, setCvError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const ACCEPTED = ['application/pdf', 'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
  const MAX_MB = 5;

  const validateAndSetFile = useCallback((file: File | null) => {
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      setCvError('Only PDF or Word (.doc / .docx) files are accepted.');
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setCvError(`File size must be under ${MAX_MB} MB.`);
      return;
    }
    setCvError('');
    setFormData((f) => ({ ...f, cvFile: file }));
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    validateAndSetFile(e.dataTransfer.files?.[0] ?? null);
  }, [validateAndSetFile]);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    validateAndSetFile(e.target.files?.[0] ?? null);
    // reset so the same file can be re-selected after removal
    e.target.value = '';
  };

  const removeFile = () => {
    setFormData((f) => ({ ...f, cvFile: null }));
    setCvError('');
  };

  const getFileIcon = (file: File) => {
    if (file.type === 'application/pdf') return <FaFilePdf className="text-red-500 text-2xl" />;
    return <FaFileWord className="text-blue-500 text-2xl" />;
  };

  const formatBytes = (bytes: number) =>
    bytes < 1024 * 1024
      ? `${(bytes / 1024).toFixed(1)} KB`
      : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

  const departments: Department[] = ['all', 'engineering', 'design', 'marketing', 'sales'];

  const filteredJobs = jobOpenings.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDepartment === 'all' || job.department === selectedDepartment;
    const matchesType = activeFilter === 'all' || job.type === activeFilter;
    return matchesSearch && matchesDept && matchesType;
  });

  // ─── Google Apps Script Web App URL ───────────────────────────────────────
  // Replace this with the URL you get after deploying your Apps Script.
  // Setup steps are in the README block below this component.
  const SHEET_WEBHOOK_URL = 'YOUR_APPS_SCRIPT_WEB_APP_URL';

  const handleApplicationSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedJob || !formData.cvFile) return;
    setIsApplying(true);

    try {
      // Convert CV file to Base64 so it can be sent as JSON
      const cvBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(formData.cvFile as File);
      });

      const payload = {
        submittedAt:  new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        jobTitle:     selectedJob.title,
        jobType:      selectedJob.type,
        department:   selectedJob.department,
        fullName:     formData.fullName,
        email:        formData.email,
        phone:        formData.phone,
        portfolio:    formData.portfolio || '—',
        coverLetter:  formData.coverLetter,
        cvFileName:   formData.cvFile.name,
        cvFileBase64: cvBase64,
        cvMimeType:   formData.cvFile.type,
      };

      const res = await fetch(SHEET_WEBHOOK_URL, {
        method:  'POST',
        // Apps Script requires text/plain to avoid CORS preflight
        headers: { 'Content-Type': 'text/plain' },
        body:    JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`Server responded ${res.status}`);

      setApplicationSubmitted(true);
      setFormData({ fullName: '', email: '', phone: '', portfolio: '', coverLetter: '', cvFile: null });
      setTimeout(() => {
        setApplicationSubmitted(false);
        setSelectedJob(null);
      }, 4000);
    } catch (err) {
      console.error('Submission error:', err);
      alert('Something went wrong. Please try again or email us directly.');
    } finally {
      setIsApplying(false);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50/30 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px] opacity-40 pointer-events-none" />

      <section className="relative py-20 overflow-hidden">
        <Container>
          <SectionTitle
            tag="Join Us"
            title="Careers"
            highlight=" at Fidelsya"
            subtitle="Build your career with us and be part of something extraordinary"
          />


          {/* ── Open Positions ── */}
          <div className="mt-16">
            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold text-slate-800 mb-2">Open Positions</h3>
              <p className="text-slate-500 text-sm">
                {jobOpenings.filter(j => j.type === 'Internship').length} Internship &nbsp;·&nbsp;
                {jobOpenings.filter(j => j.type === 'Full-time').length} Full-time openings
              </p>
            </div>

            {/* Search */}
            <div className="relative mb-4">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by title or keyword…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            {/* Filter row */}
            <div className="flex flex-wrap gap-2 mb-8">
              {/* Employment type filter */}
              {(['all', 'Internship', 'Full-time'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveFilter(t)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    activeFilter === t
                      ? 'bg-blue-600 text-white shadow'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300'
                  }`}
                >
                  {t === 'all' ? 'All Types' : t}
                </button>
              ))}
              <span className="w-px bg-slate-200 mx-1" />
              {/* Department filter */}
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDepartment(dept)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold capitalize transition-all ${
                    selectedDepartment === dept
                      ? 'bg-slate-700 text-white shadow'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-400'
                  }`}
                >
                  {DEPT_LABELS[dept]}
                </button>
              ))}
            </div>

            {/* Job Cards */}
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
                    {/* Header */}
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="text-lg font-bold text-slate-800 mb-2">{job.title}</h4>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${TYPE_STYLES[job.type]}`}>
                          {job.type === 'Internship' ? '🎓 Internship' : '💼 Full-time'}
                        </span>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-md bg-slate-100 text-slate-500 capitalize whitespace-nowrap">
                        {DEPT_LABELS[job.department]}
                      </span>
                    </div>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-3 mt-3 mb-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <FaMapMarkerAlt className="text-slate-400" /> {job.location}
                      </span>
                   
                    </div>

                    <p className="text-slate-500 text-sm mb-4 line-clamp-2">{job.description}</p>

                    <button
                      onClick={() => setSelectedJob(job)}
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2 text-sm"
                    >
                      Apply Now <FaArrowRight className="text-xs" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <div className="text-center py-16">
                <p className="text-slate-400 text-sm">No positions match your search. Try adjusting the filters.</p>
              </div>
            )}
          </div>

          {/* ── Application Modal ── */}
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
                  {/* Modal header */}
                  <div className="sticky top-0 bg-white border-b border-slate-100 p-4 flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">{selectedJob.title}</h3>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${TYPE_STYLES[selectedJob.type]}`}>
                        {selectedJob.type === 'Internship' ? '🎓 Internship' : '💼 Full-time'}
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedJob(null)}
                      className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition"
                      aria-label="Close"
                    >
                      <FaTimes />
                    </button>
                  </div>

                  {/* Job details */}
                  <div className="p-6 border-b border-slate-100 grid sm:grid-cols-3 gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><FaMapMarkerAlt /> {selectedJob.location}</span>
                    <span className="flex items-center gap-1"><FaGraduationCap /> {selectedJob.experience}</span>
                    <span className="flex items-center gap-1"><FaClock /> {selectedJob.salary}</span>
                  </div>

                  <div className="p-6">
                    {applicationSubmitted ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                          <FaCheckCircle className="text-green-500 text-3xl" />
                        </div>
                        <h4 className="text-xl font-bold text-slate-800 mb-2">Application Submitted!</h4>
                        <p className="text-slate-500 text-sm">
                          Thank you for applying. Our HR team will review your application and get back to you soon.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleApplicationSubmit} className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name *</label>
                          <input type="text" name="fullName" value={formData.fullName} onChange={handleFormChange} required
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="Enter your full name" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address *</label>
                          <input type="email" name="email" value={formData.email} onChange={handleFormChange} required
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="your@email.com" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number *</label>
                          <input type="tel" name="phone" value={formData.phone} onChange={handleFormChange} required
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="+91 98765 43210" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-1">Portfolio / GitHub / LinkedIn URL</label>
                          <input type="url" name="portfolio" value={formData.portfolio} onChange={handleFormChange}
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="https://..." />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-1">Why do you want to join? *</label>
                          <textarea name="coverLetter" value={formData.coverLetter} onChange={handleFormChange} required rows={4}
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
                            placeholder="Tell us about yourself and why you're excited about this role…" />
                        </div>

                        {/* ── CV Upload Card ── */}
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-1">
                            Upload CV / Resume <span className="text-red-400">*</span>
                            <span className="ml-1 font-normal text-slate-400 text-xs">(PDF or Word · max 5 MB)</span>
                          </label>

                          {formData.cvFile ? (
                            /* Attached file preview */
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50"
                            >
                              {getFileIcon(formData.cvFile)}
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-slate-800 truncate">{formData.cvFile.name}</p>
                                <p className="text-xs text-slate-400">{formatBytes(formData.cvFile.size)}</p>
                              </div>
                              <button
                                type="button"
                                onClick={removeFile}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition"
                                aria-label="Remove file"
                              >
                                <FaTrash className="text-sm" />
                              </button>
                            </motion.div>
                          ) : (
                            /* Drag-and-drop zone */
                            <div
                              onDrop={handleDrop}
                              onDragOver={handleDragOver}
                              onDragLeave={handleDragLeave}
                              onClick={() => fileInputRef.current?.click()}
                              className={`flex flex-col items-center justify-center gap-2 p-8 rounded-xl border-2 border-dashed cursor-pointer transition-all select-none
                                ${isDragging
                                  ? 'border-blue-500 bg-blue-50'
                                  : 'border-slate-200 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/40'
                                }`}
                            >
                              <FaCloudUploadAlt className={`text-4xl transition-colors ${isDragging ? 'text-blue-500' : 'text-slate-300'}`} />
                              <p className="text-sm font-semibold text-slate-600">
                                {isDragging ? 'Drop your file here' : 'Drag & drop your CV here'}
                              </p>
                              <p className="text-xs text-slate-400">
                                or <span className="text-blue-600 font-semibold underline underline-offset-2">browse to upload</span>
                              </p>
                              <p className="text-[11px] text-slate-300 mt-1">Accepted: .pdf · .doc · .docx</p>
                            </div>
                          )}

                          {/* Hidden real file input */}
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf,.doc,.docx"
                            className="hidden"
                            onChange={handleFileInput}
                          />

                          {cvError && (
                            <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                              <span>⚠</span> {cvError}
                            </p>
                          )}
                        </div>

                        <div className="pt-2">
                          <button
                            type="submit"
                            disabled={isApplying || !formData.cvFile}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm">
                            {isApplying ? 'Submitting…' : 'Submit Application'}
                          </button>
                          {!formData.cvFile && (
                            <p className="text-center text-xs text-slate-400 mt-2">Please attach your CV to submit</p>
                          )}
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
