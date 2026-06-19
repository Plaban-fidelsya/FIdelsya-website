import React, { useState, useMemo } from 'react';
import { FaCode, FaDesktop, FaWrench, FaLinkedin, FaGithub, FaEnvelope, FaUserTie, FaProjectDiagram, FaBriefcase } from 'react-icons/fa';

// Types
interface TeamMember {
  id: number;
  name: string;
  position: string;
  description: string;
  icon: React.ElementType;
  image: string;
  email: string;
  linkedin: string;
  github: string;
  category: string;
  experience: string;
  projects: string;
  gradient: string;
}

// Data
const coreTeam: TeamMember[] = [
  {
    id: 1,
    name: 'Vikram Singh',
    position: 'Senior Full Stack Developer',
    description: 'Building scalable web applications, enterprise platforms, APIs, and modern digital systems with 8+ years of experience.',
    icon: FaCode,
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    email: 'vikram.singh@fidelsya.com',
    linkedin: '#',
    github: '#',
    category: 'frontend',
    experience: '8+ years',
    projects: '45+',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    name: 'Neha Gupta',
    position: 'Senior Full Stack Developer',
    description: 'Expert in MERN stack, cloud architecture, and scalable backend solutions. Passionate about performance optimization.',
    icon: FaCode,
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    email: 'neha.gupta@fidelsya.com',
    linkedin: '#',
    github: '#',
    category: 'frontend',
    experience: '6+ years',
    projects: '35+',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 3,
    name: 'Arjun Reddy',
    position: 'Frontend Developer',
    description: 'Creating high-performance, responsive, and visually engaging user interfaces with modern frameworks.',
    icon: FaDesktop,
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
    email: 'arjun.reddy@fidelsya.com',
    linkedin: '#',
    github: '#',
    category: 'frontend',
    experience: '5+ years',
    projects: '30+',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 4,
    name: 'Kavya Nair',
    position: 'Frontend Developer',
    description: 'Specializing in React, Next.js, and modern UI frameworks with design systems expertise.',
    icon: FaDesktop,
    image: 'https://randomuser.me/api/portraits/women/89.jpg',
    email: 'kavya.nair@fidelsya.com',
    linkedin: '#',
    github: '#',
    category: 'frontend',
    experience: '4+ years',
    projects: '28+',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 5,
    name: 'Rahul Verma',
    position: 'Backend Developer',
    description: 'Developing secure server-side architecture, databases, APIs, and authentication systems.',
    icon: FaWrench,
    image: 'https://randomuser.me/api/portraits/men/52.jpg',
    email: 'rahul.verma@fidelsya.com',
    linkedin: '#',
    github: '#',
    category: 'backend',
    experience: '7+ years',
    projects: '40+',
    gradient: 'from-green-500 to-emerald-500',
  },
];

// Category filter options
const categories = [
  { id: 'all', label: 'All Team', color: 'bg-gray-100 text-gray-800 hover:bg-gray-200' },
  { id: 'frontend', label: 'Frontend', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
  { id: 'backend', label: 'Backend', color: 'bg-green-50 text-green-700 hover:bg-green-100' },
];

// Team Member Card Component
const TeamCard: React.FC<{ member: TeamMember }> = ({ member }) => {
  const IconComponent = member.icon;
  
  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 p-6">
      {/* Image Container */}
      <div className="relative mb-4 flex justify-center">
        <div className="w-48 h-56 rounded-2xl overflow-hidden bg-gray-900 shadow-lg">
          <img 
            src={member.image} 
            alt={member.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
      
      {/* Content Section - Centered */}
      <div className="text-center">
        {/* Name */}
        <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">
          {member.name}
        </h3>
        
        {/* Position Label - Orange/Yellow */}
        <p className="text-sm font-bold text-orange-500 uppercase tracking-wider mb-4">
          {member.position}
        </p>
        
        {/* Social Icons */}
        <div className="flex justify-center gap-3">
          <a 
            href={member.linkedin} 
            className="p-2.5 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200"
            aria-label={`${member.name}'s LinkedIn`}
          >
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a 
            href={member.github} 
            className="p-2.5 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-900 hover:text-white transition-all duration-200"
            aria-label={`${member.name}'s GitHub`}
          >
            <FaGithub className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
};

// Main Team Page Component
const TeamPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter members based on category and search
  const filteredMembers = useMemo(() => {
    let filtered = coreTeam;
    
    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered.filter(member => member.category === activeCategory);
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(member => 
        member.name.toLowerCase().includes(query) ||
        member.position.toLowerCase().includes(query) ||
        member.description.toLowerCase().includes(query)
      );
    }
    
    return filtered;
  }, [activeCategory, searchQuery]);

  // Stats
  const stats = {
    total: coreTeam.length,
    frontend: coreTeam.filter(m => m.category === 'frontend').length,
    backend: coreTeam.filter(m => m.category === 'backend').length,
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-white pt-16 pb-12 md:pt-24 md:pb-20 overflow-hidden">
        {/* Abstract decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full opacity-30 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-100 rounded-full opacity-30 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-50 rounded-full opacity-20 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm font-medium mb-6">
        
      
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              Meet the{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Experts
              </span>
            </h1>

          </div>

  
        </div>
      </div>

      {/* Team Grid Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {filteredMembers.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 text-gray-400 mb-4">
              <FaUserTie className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No team members found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredMembers.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>

 
    </div>
  );
};

export default TeamPage;