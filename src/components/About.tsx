// components/About.tsx
import React from "react";
import {
  Code2,
  Palette,
  Database,
  Cpu,
  GitBranch,
  Zap,
  Server,
  Smartphone,
  Shield,
  Cloud,
  CpuIcon,
  Layers,
  Globe,
  Terminal,
  Key,
  Wallet,
  Volume2,
  Monitor
} from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: Array<{
    name: string;
    level: number;
  }>;
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    icon: <Code2 className="w-6 h-6" />,
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "React", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML/CSS", level: 96 },
    ]
  },
  {
    title: "Backend & Databases",
    icon: <Database className="w-6 h-6" />,
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 85 },
      { name: "MongoDB", level: 82 },
      { name: "MySQL", level: 80 },
      { name: "PostgreSQL", level: 78 },
    ]
  },
  {
    title: "UI/UX Design",
    icon: <Palette className="w-6 h-6" />,
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Figma", level: 45 },
      { name: "Responsive Design", level: 94 },
      { name: "Design Systems", level: 50 },
      { name: "Prototyping", level: 82 },
      { name: "User Research", level: 75 },
    ]
  },
  {
    title: "Tools & DevOps",
    icon: <GitBranch className="w-6 h-6" />,
    color: "from-orange-500 to-red-500",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Vite", level: 85 },
      { name: "Docker", level: 75 },
      { name: "CI/CD", level: 20 },
      { name: "AWS", level: 10 },
    ]
  },
  {
    title: "APIs & Integrations",
    icon: <Globe className="w-6 h-6" />,
    color: "from-yellow-500 to-amber-500",
    skills: [
      { name: "REST APIs", level: 88 },
      { name: "GraphQL", level: 75 },
      { name: "JWT Auth", level: 85 },
      { name: "Firebase", level: 42 },
      { name: "Stripe", level: 70 },
    ]
  },
  {
    title: "Specialized Tech",
    icon: <Cpu className="w-6 h-6" />,
    color: "from-indigo-500 to-blue-500",
    skills: [
      { name: "Electron.js", level: 78 },
      { name: "AI/ML APIs", level: 50 },
      { name: "Audio Processing", level: 30 },
      { name: "WebRTC", level: 0 },
      { name: "PWA", level: 0 },
    ]
  }
];

const techBadges = [
  { name: "HTML", icon: <Terminal className="w-4 h-4" /> },
  { name: "CSS", icon: <Layers className="w-4 h-4" /> },
  { name: "JavaScript", icon: <Code2 className="w-4 h-4" /> },
  { name: "TypeScript", icon: <Terminal className="w-4 h-4" /> },
  { name: "React", icon: <CpuIcon className="w-4 h-4" /> },
  { name: "Next.js", icon: <Server className="w-4 h-4" /> },
  { name: "Tailwind", icon: <Palette className="w-4 h-4" /> },
  { name: "Node.js", icon: <Server className="w-4 h-4" /> },
  { name: "Express", icon: <Globe className="w-4 h-4" /> },
  { name: "MongoDB", icon: <Database className="w-4 h-4" /> },
  { name: "MySQL", icon: <Database className="w-4 h-4" /> },
  { name: "Redis", icon: <Database className="w-4 h-4" /> },
  { name: "Figma", icon: <Palette className="w-4 h-4" /> },
  { name: "Git", icon: <GitBranch className="w-4 h-4" /> },
  { name: "Stripe", icon: <Wallet className="w-4 h-4" /> },
  { name: "Firebase", icon: <Cloud className="w-4 h-4" /> },
  { name: "JWT", icon: <Key className="w-4 h-4" /> },
  { name: "Electron", icon: <Monitor className="w-4 h-4" /> },
  { name: "DeepSpeech", icon: <Volume2 className="w-4 h-4" /> },
  { name: "Vite", icon: <Zap className="w-4 h-4" /> },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Full-Stack Developer & Digital Creator
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            I transform complex ideas into intuitive, high-performance digital experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - About Text */}
          <div className="space-y-6 animate-slide-in-left">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 lg:p-8 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">My Philosophy</h3>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  With over under 1 years of experience in full-stack development, I specialize in
                  building <span className="font-semibold text-blue-600">scalable web applications</span>
                  and <span className="font-semibold text-purple-600">intuitive user interfaces</span>
                  that deliver measurable business value.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  My approach combines technical expertise with creative problem-solving,
                  ensuring every project is not only functional but also delightful to use.
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="text-2xl font-bold text-blue-600">5+</div>
                <div className="text-sm text-gray-600 mt-1">Projects</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="text-2xl font-bold text-purple-600">2+</div>
                <div className="text-sm text-gray-600 mt-1">Clients</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="text-2xl font-bold text-green-600">1+</div>
                <div className="text-sm text-gray-600 mt-1">Years</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="text-2xl font-bold text-orange-600">100%</div>
                <div className="text-sm text-gray-600 mt-1">Satisfaction</div>
              </div>
            </div>

            {/* Tech Badges */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Technology Stack</h4>
              <div className="flex flex-wrap gap-2">
                {techBadges.map((tech) => (
                  <div
                    key={tech.name}
                    className="group flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-blue-50 rounded-full border border-gray-200 transition-all duration-300 hover:scale-105 hover:shadow-sm cursor-default"
                  >
                    <div className="text-blue-600 group-hover:text-blue-700 transition-colors">
                      {tech.icon}
                    </div>
                    <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Skill Categories */}
          <div className="animate-slide-in-right">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Expertise & Skills</h3>
            <div className="space-y-6">
              {skillCategories.map((category, index) => (
                <div
                  key={category.title}
                  className="group bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color} text-white`}>
                      {category.icon}
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900">{category.title}</h4>
                  </div>

                  <div className="space-y-3">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">{skill.name}</span>
                          <span className="text-sm font-semibold text-blue-600">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out group-hover:scale-y-110`}
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 lg:mt-16 grid md:grid-cols-3 gap-6 animate-fade-in">
          <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900">Quality Focus</h4>
            </div>
            <p className="text-gray-600">
              Clean code, comprehensive testing, and performance optimization are at the core of every project.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-2xl border border-purple-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Smartphone className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900">Responsive Design</h4>
            </div>
            <p className="text-gray-600">
              Mobile-first approach ensuring seamless experiences across all devices and screen sizes.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-2xl border border-green-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900">Fast Delivery</h4>
            </div>
            <p className="text-gray-600">
              Efficient workflows and modern tooling for timely delivery without compromising quality.
            </p>
          </div>
        </div>
      </div>

      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Alex Morgan",
            "jobTitle": "Full-Stack Developer",
            "skills": [
              "React",
              "TypeScript",
              "Node.js",
              "UI/UX Design",
              "Database Design",
              "API Development"
            ],
            "knowsAbout": skillCategories.flatMap(cat => cat.skills.map(s => s.name)),
            "description": "Experienced full-stack developer specializing in modern web technologies and user-centered design."
          })
        }}
      />
    </section>
  );
};

export default About;