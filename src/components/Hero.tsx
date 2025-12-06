// components/Hero.tsx
import React from "react";
import { ChevronDown } from "lucide-react";

const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
      aria-label="Hero section"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 -z-10"></div>

      {/* Animated background elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: "2s" }}></div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Avatar/Profile Image */}
        <div className="mb-8 animate-fade-in">
          <div className="relative inline-block">
            <div className="w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold shadow-lg">
              H
            </div>
            <div className="absolute -bottom-2 -right-2 bg-green-400 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
            </div>
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 lg:mb-6 animate-slide-up">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Haman Thapa
          </span>
        </h1>

        {/* Subtitle */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-800 mb-4 lg:mb-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          Creative Web Developer & UI Designer
        </h2>

        {/* Description */}
        <p className="text-lg sm:text-xl text-gray-600 mb-8 lg:mb-12 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: "0.2s" }}>
          I specialize in building{" "}
          <span className="font-semibold text-blue-600">responsive</span>,{" "}
          <span className="font-semibold text-purple-600">performant</span>, and{" "}
          <span className="font-semibold text-blue-600">user-friendly</span>{" "}
          web experiences using modern technologies.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <button
            onClick={() => scrollToSection("projects")}
            className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="View my projects"
          >
            <span className="flex items-center justify-center gap-2">
              View My Work
              <ChevronDown className="group-hover:translate-y-1 transition-transform duration-300" size={20} />
            </span>
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Get in touch"
          >
            Get In Touch
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="text-3xl font-bold text-blue-600 mb-2">5+</div>
            <div className="text-gray-700">Projects Completed</div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="text-3xl font-bold text-purple-600 mb-2">1+</div>
            <div className="text-gray-700">Years Experience</div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
            <div className="text-gray-700">Client Satisfaction</div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button
            onClick={() => scrollToSection("about")}
            className="p-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Scroll to next section"
          >
            <ChevronDown className="text-blue-600" size={24} />
          </button>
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
            "jobTitle": "Web Developer & UI Designer",
            "description": "Creative web developer specializing in modern web technologies and user interface design",
            "url": "https://alexmorgan.dev",
            "sameAs": [
              "https://github.com/alexmorgan",
              "https://linkedin.com/in/alexmorgan"
            ]
          })
        }}
      />
    </section>
  );
};

export default Hero;