import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = ({handleNavClick}) => {
  const navigate=useNavigate()
  const socialLinks = [
    { 
      name: 'LinkedIn', 
      url: 'https://www.linkedin.com/in/kapilkariyaa/', 
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
    { 
      name: 'GitHub', 
      url: 'https://github.com/kapilkariya', 
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
        </svg>
      )
    },
    { 
      name: 'LeetCode', 
      url: 'https://leetcode.com/u/Kapil_Kariya/', 
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
        </svg>
      )
    }
  ];

  const handleExternalLink = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-900/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 left-1/4 w-56 h-56 bg-blue-900/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
      
      {/* Floating particles matching background */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.3 + 0.1,
              animation: `float ${Math.random() * 10 + 5}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 5}s`
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              {/* Greeting */}
              <div className="space-y-4">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 backdrop-blur-sm">
                  <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mr-3 animate-pulse"></div>
                  <span className="text-gray-300 font-medium tracking-wider">HELLO, I'M</span>
                </div>
                
                {/* Name with gradient */}
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
                    Kapil Kariya
                  </span>
                </h1>
                
                {/* Profession */}
                <div className="flex items-center space-x-4">
                  <div className="h-px w-16 bg-gradient-to-r from-purple-500 to-blue-500"></div>
                  <span className="text-2xl text-gray-300 font-light">Web Developer</span>
                </div>
              </div>

              {/* Bio */}
              <div className="space-y-6 pt-8">
                <p className="text-xl text-gray-300 leading-relaxed">
                  I'm a passionate <span className="text-white font-semibold">Web Developer</span> specializing in building modern, 
                  responsive, and user-centric web applications. I transform creative ideas 
                  into functional digital experiences through clean code and intuitive design.
                </p>
                <p className="text-xl text-gray-300 leading-relaxed">
                  My focus spans <span className="text-white font-semibold">performance optimization</span>, 
                  <span className="text-white font-semibold"> exceptional user experience</span>, and 
                  <span className="text-white font-semibold"> continuous innovation</span> to deliver 
                  impactful web solutions.
                </p>
              </div>

              {/* Social Links - Professional Logos */}
              <div className="flex items-center space-x-6 pt-8">
                {socialLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleExternalLink(link.url)}
                    className="p-4 rounded-xl bg-gradient-to-br from-gray-900/50 to-gray-800/50 border border-white/10 backdrop-blur-sm hover:bg-gradient-to-br hover:from-gray-900/80 hover:to-gray-800/80 hover:border-purple-500/30 hover:scale-105 active:scale-95 transition-all duration-300 group"
                    aria-label={`Visit my ${link.name}`}
                    title={link.name}
                  >
                    <div className="text-gray-400 group-hover:text-white transition-colors duration-300">
                      {link.icon}
                    </div>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="w-1 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"></div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column - Action Buttons */}
            <div className="space-y-8">
              {/* Primary CTA Cards */}
              <div className="space-y-6">
                <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/30 to-gray-800/30 border border-white/10 backdrop-blur-xl shadow-2xl">
                  <h3 className="text-2xl font-bold text-white mb-6">Explore My Work</h3>
                  <button  onClick={() => handleNavClick('projects')} className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold text-lg hover:from-purple-700 hover:to-blue-700 hover:shadow-lg hover:shadow-purple-500/25 active:scale-[0.98] transition-all duration-300 flex items-center justify-center group">
                    <span className="mr-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </span>
                    View Projects 
                    <span className="ml-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">
                      →
                    </span>
                  </button>
                </div>

                <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/30 to-gray-800/30 border border-white/10 backdrop-blur-xl shadow-2xl">
                  <h3 className="text-2xl font-bold text-white mb-6">Get In Touch</h3>
                  <button onClick={()=>handleNavClick('contact')} className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-gray-800/50 to-gray-900/50 text-white font-semibold text-lg hover:from-gray-800/80 hover:to-gray-900/80 hover:border-purple-500/30 active:scale-[0.98] transition-all duration-300 border border-white/10 backdrop-blur-sm flex items-center justify-center group">
                    <span className="mr-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </span>
                    Contact Me
                    <span className="ml-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">
                      →
                    </span>
                  </button>
                </div>
              </div>

              {/* Secondary CTA Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500/5 to-blue-500/5 border border-white/5 backdrop-blur-sm hover:from-purple-500/10 hover:to-blue-500/10 transition-all duration-300">
                  <button onClick={()=>handleNavClick('contact')} className="w-full h-full flex flex-col items-center justify-center space-y-3 group">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-purple-500/10 to-blue-500/10 group-hover:from-purple-500/20 group-hover:to-blue-500/20 transition-all duration-300">
                      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span className="text-gray-300 font-medium group-hover:text-white transition-colors duration-300">
                      Hire Me
                    </span>
                  </button>
                </div>

                <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500/5 to-blue-500/5 border border-white/5 backdrop-blur-sm hover:from-purple-500/10 hover:to-blue-500/10 transition-all duration-300">
                  <button onClick={()=>navigate('/resume')} className="w-full h-full flex flex-col items-center justify-center space-y-3 group">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-purple-500/10 to-blue-500/10 group-hover:from-purple-500/20 group-hover:to-blue-500/20 transition-all duration-300">
                      <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <span className="text-gray-300 font-medium group-hover:text-white transition-colors duration-300">
                      View Resume
                    </span>
                  </button>
                </div>
              </div>

              
            </div>
          </div>
        </div>

      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-10px) translateX(5px); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  )
}

export default Home;