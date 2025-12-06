
import React, { useState } from "react";
import {
  ExternalLink,
  Github,
  Eye,

  ChevronRight,
  Code2,

  Shield,
  Smartphone,
  Cloud,

  Globe,
  Microscope,

} from "lucide-react";

interface Project {
  id: number;
  name: string;
  desc: string;
  category: string;
  tools: string[];
  liveLink?: string;
  githubLink?: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    name: "Learning Management System (LMS)",
    desc: "Full MERN stack LMS with course builder, video lectures, Stripe payment integration, and comprehensive admin dashboard.",
    category: "Full-Stack",
    tools: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind", "RTK Query", "Express"],
    liveLink: "#",
    githubLink: "#",
    featured: true
  },
  {
    id: 2,
    name: "E-Commerce Platform",
    desc: "Complete online store with product catalog, advanced filters, shopping cart, secure checkout, and order management.",
    category: "Full-Stack",
    tools: ["React", "Redux", "Express", "MongoDB", "Tailwind", "JWT"],
    liveLink: "#",
    githubLink: "#",
    featured: true
  },
  {
    id: 3,
    name: "Doctor Appointment System",
    desc: "Healthcare platform for booking appointments, managing doctor schedules, patient records, and telemedicine features.",
    category: "Full-Stack",
    tools: ["React", "Node.js", "MongoDB", "JWT", "Socket.io", "Tailwind"],
    liveLink: "#",
    githubLink: "#",
    featured: true
  },
  {
    id: 4,
    name: "Tourism Booking Platform",
    desc: "Travel booking system with tour packages, real-time availability, QR payments, and Razorpay integration.",
    category: "Full-Stack",
    tools: ["React", "Express", "MongoDB", "Razorpay", "Mapbox", "Tailwind"],
    liveLink: "#",
    githubLink: "#",
    featured: false
  },
  {
    id: 5,
    name: "AI Audio Transcription App",
    desc: "Web application for uploading/recording audio files and converting them to text using Whisper and DeepSpeech AI models.",
    category: "AI/ML",
    tools: ["React", "Node.js", "Whisper AI", "DeepSpeech", "MongoDB", "FFmpeg"],
    liveLink: "#",
    githubLink: "#",
    featured: false
  },
  {
    id: 6,
    name: "Student Management Dashboard",
    desc: "Comprehensive dashboard for managing student data, attendance, grades, and performance analytics.",
    category: "Frontend",
    tools: ["React", "Firebase Auth", "Tailwind", "Chart.js", "React Query"],
    liveLink: "#",
    githubLink: "#",
    featured: false
  },
  {
    id: 7,
    name: "Security Audit Dashboard",
    desc: "Enterprise security tool for vulnerability assessment, risk scoring, CVSS metrics, and compliance reporting.",
    category: "DevOps",
    tools: ["React", "Node.js", "Charts.js", "D3.js", "Tailwind", "Express"],
    liveLink: "#",
    githubLink: "#",
    featured: false
  },
  {
    id: 8,
    name: "Web Vulnerability Scanner",
    desc: "Frontend interface for scanning web applications for security vulnerabilities and generating detailed reports.",
    category: "Security",
    tools: ["React", "REST API", "Tailwind", "Axios", "React Router"],
    liveLink: "#",
    githubLink: "#",
    featured: false
  },
  {
    id: 9,
    name: "AWS Misconfiguration Scanner",
    desc: "Cloud security tool for detecting misconfigurations in AWS environments and providing remediation guidance.",
    category: "DevOps",
    tools: ["React", "Node.js", "AWS SDK", "GraphQL", "Tailwind", "PostgreSQL"],
    liveLink: "#",
    githubLink: "#",
    featured: false
  },
  {
    id: 10,
    name: "Desktop Monitoring Agent",
    desc: "Electron-based employee monitoring application with backend server, Redis caching, and MongoDB storage.",
    category: "Desktop",
    tools: ["Electron", "Node.js", "MongoDB", "Redis", "WebSockets", "React"],
    liveLink: "#",
    githubLink: "#",
    featured: false
  },
  {
    id: 11,
    name: "Book Management System",
    desc: "Modern book catalog application with CRUD operations, advanced filtering, search, and local storage.",
    category: "Frontend",
    tools: ["React", "TypeScript", "LocalStorage", "Tailwind", "Zustand"],
    liveLink: "#",
    githubLink: "#",
    featured: false
  },
  {
    id: 12,
    name: "Transaction Log Analyzer",
    desc: "Interactive dashboard for analyzing transaction logs with filtering, search, export, and dark mode support.",
    category: "Frontend",
    tools: ["React", "Tailwind", "TypeScript", "React Table", "Date-fns"],
    liveLink: "#",
    githubLink: "#",
    featured: false
  }
];

// Random placeholder images from Unsplash
const placeholderImages = [
  "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1556761175-4b5c5d7c36e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1554774853-719586f82d77?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
];

const categoryIcons: Record<string, React.ReactNode> = {
  "Full-Stack": <Code2 className="w-5 h-5" />,
  "Frontend": <Globe className="w-5 h-5" />,
  "AI/ML": <Microscope className="w-5 h-5" />,
  "Security": <Shield className="w-5 h-5" />,
  "DevOps": <Cloud className="w-5 h-5" />,
  "Desktop": <Smartphone className="w-5 h-5" />
};

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<string>("All");
  const [visibleProjects, setVisibleProjects] = useState<number>(6);

  const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(p => p.category === filter);

  const displayedProjects = filteredProjects.slice(0, visibleProjects);

  const handleLoadMore = () => {
    setVisibleProjects(prev => Math.min(prev + 6, filteredProjects.length));
  };

  const getRandomImage = (index: number) => {
    return placeholderImages[index % placeholderImages.length];
  };

  return (
    <section id="projects" className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Real-world applications built with modern technologies and best practices
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8 lg:mb-12 animate-fade-in">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setFilter(category);
                setVisibleProjects(6);
              }}
              className={`
                px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                ${filter === category
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayedProjects.map((project, index) => (
            <article
              key={project.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
              itemScope
              itemType="https://schema.org/CreativeWork"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={getRandomImage(index)}
                  alt={`${project.name} project screenshot`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  itemProp="image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full">
                  <span className="text-blue-600">
                    {categoryIcons[project.category]}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    {project.category}
                  </span>
                </div>

                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold rounded-full">
                    Featured
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3
                    className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors"
                    itemProp="name"
                  >
                    {project.name}
                  </h3>
                  <div className="flex gap-2">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                        aria-label={`View ${project.name} source code on GitHub`}
                        itemProp="codeRepository"
                      >
                        <Github className="w-4 h-4 text-gray-700" />
                      </a>
                    )}
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                        aria-label={`View live demo of ${project.name}`}
                        itemProp="url"
                      >
                        <ExternalLink className="w-4 h-4 text-gray-700" />
                      </a>
                    )}
                  </div>
                </div>

                <p
                  className="text-gray-600 mb-4 leading-relaxed"
                  itemProp="description"
                >
                  {project.desc}
                </p>

                {/* Tools List */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tools.slice(0, 5).map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-full border border-blue-100"
                        itemProp="keywords"
                      >
                        {tool}
                      </span>
                    ))}
                    {project.tools.length > 5 && (
                      <span className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                        +{project.tools.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => {

                      console.log('View details:', project.name);
                    }}
                    className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 group-hover:shadow-lg"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <Eye className="w-4 h-4" />
                      View Details
                    </span>
                  </button>
                </div>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500 rounded-2xl transition-all duration-300 pointer-events-none"></div>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        {visibleProjects < filteredProjects.length && (
          <div className="text-center mt-12 animate-fade-in">
            <button
              onClick={handleLoadMore}
              className="px-8 py-3.5 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <span className="flex items-center justify-center gap-2">
                Load More Projects
                <ChevronRight className="w-5 h-5" />
              </span>
            </button>
          </div>
        )}

        {/* Stats Section */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in">
          <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{projects.length}</div>
            <div className="text-gray-700">Total Projects</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">12+</div>
            <div className="text-gray-700">Technologies</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
            <div className="text-gray-700">Success Rate</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">50k+</div>
            <div className="text-gray-700">Lines of Code</div>
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Portfolio Projects",
            "description": "Collection of web development projects by Alex Morgan",
            "numberOfItems": projects.length,
            "itemListElement": projects.map((project, index) => ({
              "@type": "CreativeWork",
              "position": index + 1,
              "name": project.name,
              "description": project.desc,
              "keywords": project.tools,
              "programmingLanguage": project.tools,
              "category": project.category
            }))
          })
        }}
      />
    </section>
  );
};

export default Projects;