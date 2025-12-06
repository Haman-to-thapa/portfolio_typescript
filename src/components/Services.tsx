// components/Services.tsx
import React from "react";
import {
  Code,
  Smartphone,
  Palette,
  Database,

  Cloud,
  Users,
  Search,

  Briefcase
} from "lucide-react";

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  features: string[];
}

const services: Service[] = [
  {
    title: "Web Development",
    description: "Custom, responsive websites built with modern technologies for optimal performance and user experience.",
    icon: <Code className="w-8 h-8" />,
    color: "from-blue-500 to-cyan-500",
    features: ["React/Next.js", "TypeScript", "Responsive Design", "SEO Optimization"]
  },
  {
    title: "Mobile App Development",
    description: "Cross-platform mobile applications with native performance using React Native and Flutter.",
    icon: <Smartphone className="w-8 h-8" />,
    color: "from-purple-500 to-pink-500",
    features: ["React Native", "Flutter", "iOS & Android", "App Store Deployment"]
  },
  {
    title: "UI/UX Design",
    description: "User-centered design solutions that combine aesthetics with functionality and usability.",
    icon: <Palette className="w-8 h-8" />,
    color: "from-green-500 to-emerald-500",
    features: ["Figma Design", "Wireframing", "Prototyping", "Design Systems"]
  },
  {
    title: "Backend Development",
    description: "Scalable server-side solutions, APIs, and database architecture for robust applications.",
    icon: <Database className="w-8 h-8" />,
    color: "from-orange-500 to-red-500",
    features: ["Node.js/Express", "REST/GraphQL APIs", "Database Design", "Authentication"]
  },
  {
    title: "E-Commerce Solutions",
    description: "Complete online store setups with payment integration, inventory management, and analytics.",
    icon: <Briefcase className="w-8 h-8" />,
    color: "from-yellow-500 to-amber-500",
    features: ["Shopify/WordPress", "Payment Gateways", "Inventory System", "Analytics"]
  },
  {
    title: "SEO & Performance",
    description: "Optimize your website for search engines and improve loading speeds for better rankings.",
    icon: <Search className="w-8 h-8" />,
    color: "from-indigo-500 to-blue-500",
    features: ["Technical SEO", "Page Speed", "Core Web Vitals", "Analytics"]
  },
  {
    title: "Cloud & DevOps",
    description: "Deployment, scaling, and maintenance of applications on cloud platforms with CI/CD pipelines.",
    icon: <Cloud className="w-8 h-8" />,
    color: "from-teal-500 to-cyan-500",
    features: ["AWS/GCP", "Docker", "CI/CD", "Monitoring"]
  },
  {
    title: "Consulting & Strategy",
    description: "Technical guidance and strategic planning for digital transformation and product development.",
    icon: <Users className="w-8 h-8" />,
    color: "from-rose-500 to-pink-500",
    features: ["Technical Planning", "Architecture Review", "Team Training", "Roadmapping"]
  }
];

const Services: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  return (
    <section id="services" className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            What I Offer
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Services & Solutions
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive digital solutions tailored to your business needs, from concept to deployment
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative h-full"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background Glow Effect */}
              <div className={`
                absolute inset-0 rounded-2xl blur-xl transition-opacity duration-500
                ${hoveredIndex === index ? 'opacity-100' : 'opacity-0'}
                bg-gradient-to-r ${service.color}
              `}></div>

              {/* Service Card */}
              <div className={`
                relative h-full bg-white rounded-2xl p-6 lg:p-8 shadow-lg
                border border-gray-200 hover:border-transparent
                transition-all duration-300 transform
                ${hoveredIndex === index ?
                  '-translate-y-2 scale-[1.02] shadow-2xl' :
                  'hover:-translate-y-1 hover:shadow-xl'
                }
                animate-slide-up
              `} style={{ animationDelay: `${index * 100}ms` }}>
                {/* Icon */}
                <div className={`
                  relative inline-flex items-center justify-center p-4 rounded-xl
                  bg-gradient-to-r ${service.color} text-white
                  mb-6 transform transition-transform duration-300
                  ${hoveredIndex === index ? 'scale-110 rotate-3' : ''}
                `}>
                  {service.icon}
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-xl transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="pt-4 border-t border-gray-100">
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} mr-3`}></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Hover Indicator */}
                <div className={`
                  absolute bottom-6 left-1/2 transform -translate-x-1/2
                  w-12 h-1 rounded-full bg-gradient-to-r ${service.color}
                  transition-all duration-300
                  ${hoveredIndex === index ? 'w-24 opacity-100' : 'opacity-0'}
                `}></div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 lg:mt-20 text-center animate-fade-in" style={{ animationDelay: "800ms" }}>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 lg:p-12 max-w-4xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-left">
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                  Ready to Start Your Project?
                </h3>
                <p className="text-gray-600 max-w-2xl">
                  Let's discuss how I can help bring your ideas to life with custom digital solutions.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => {
                    const contact = document.getElementById('contact');
                    contact?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Get Free Consultation
                </button>
                <button
                  onClick={() => {
                    const projects = document.getElementById('projects');
                    projects?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  View Case Studies
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Process Timeline */}
        <div className="mt-20 lg:mt-24 animate-fade-in">
          <h3 className="text-2xl lg:text-3xl font-bold text-center text-gray-900 mb-12">
            My Process
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "Understand requirements & goals" },
              { step: "02", title: "Planning", desc: "Strategy & technical architecture" },
              { step: "03", title: "Development", desc: "Build, test & iterate" },
              { step: "04", title: "Launch", desc: "Deploy & ongoing support" }
            ].map((item, index) => (
              <div key={item.step} className="relative text-center group">
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.step}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-3/4 w-full h-0.5 bg-gradient-to-r from-blue-200 to-purple-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Web Development & Design Services",
            "serviceType": services.map(s => s.title),
            "provider": {
              "@type": "Person",
              "name": "Alex Morgan",
              "jobTitle": "Full-Stack Developer"
            },
            "description": "Comprehensive digital services including web development, mobile apps, UI/UX design, and technical consulting.",
            "offers": {
              "@type": "AggregateOffer",
              "offerCount": services.length,
              "offers": services.map(s => ({
                "@type": "Offer",
                "name": s.title,
                "description": s.description
              }))
            }
          })
        }}
      />
    </section>
  );
};

export default Services;