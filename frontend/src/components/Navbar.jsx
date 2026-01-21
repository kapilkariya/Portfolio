import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({scrollToSection,handleNavClick,isMobileMenuOpen,activeSection,setIsMobileMenuOpen,setactiveSection }) => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'backdrop-blur-xl bg-black/40 shadow-2xl' : 'backdrop-blur-lg bg-transparent'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo/Brand */}
            <div onClick={()=>navigate('/')} className=" cursor-pointer flex items-center">
              <div
                className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent tracking-tight cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => handleNavClick('home')}
              >
                <span className="flex items-center gap-2">
                  <span className="text-3xl animate-pulse">✨</span>
                  <span className="hidden inline">KAPIL</span>  
                </span>
              </div>
              <div className="ml-3 h-6 w-0.5 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full hidden md:block"></div>
              <span className="ml-3 text-gray-400 text-sm hidden md:block">Developer & Creator</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-5 py-2.5 rounded-lg transition-all duration-300 group overflow-hidden ${activeSection === item.id
                    ? 'text-white'
                    : 'text-gray-300 hover:text-white'
                    }`}
                >
                  {/* Animated background */}
                  <div className={`absolute inset-0 rounded-lg transition-all duration-300 ${activeSection === item.id
                    ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30'
                    : 'bg-white/0 group-hover:bg-white/5'
                    }`}></div>

                  {/* Animated underline */}
                  <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full transition-all duration-300 ${activeSection === item.id
                    ? 'opacity-100 scale-x-100'
                    : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                    }`}></div>

                  {/* Text */}
                  <span className="relative font-medium tracking-wide">
                    {item.label}
                  </span>

                  {/* Ripple effect on click */}
                  <span className="absolute inset-0 rounded-lg bg-white/0 group-active:bg-white/10 transition-colors duration-150"></span>
                </button>
              ))}
              <button
                onClick={() => navigate('/resume')}
                className="relative ml-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-gray-800/50 to-gray-900/50 border border-white/10 text-gray-300 hover:text-white hover:from-gray-800/80 hover:to-gray-900/80 active:scale-95 transition-all duration-300 group"
              >
                {/* Animated border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-purple-500/30 transition-all duration-300"></div>

                {/* Text */}
                <span className="relative font-medium tracking-wide flex items-center">
                  <svg className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Resume
                </span>

                {/* Ripple effect on click */}
                <span className="absolute inset-0 rounded-lg bg-white/0 group-active:bg-white/10 transition-colors duration-150"></span>
              </button>
            </div>



            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 active:scale-95 transition-all duration-300"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`w-full h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 translate-x-4' : 'opacity-100'}`}></span>
                <span className={`w-full h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="bg-black/60 backdrop-blur-xl border-t border-white/10 px-4 py-4">
            <div className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl transition-all duration-300 flex items-center justify-between ${activeSection === item.id
                    ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30'
                    : 'bg-white/5 hover:bg-white/10 active:scale-[0.98]'
                    }`}
                >
                  <span className={`font-medium ${activeSection === item.id ? 'text-white' : 'text-gray-300'}`}>
                    {item.label}
                  </span>
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 transition-all duration-300 ${activeSection === item.id
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-50'
                    }`}></div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Decorative Navbar Elements */}
      <div className="fixed top-0 left-0 right-0 h-20 z-40 pointer-events-none">
        {/* Glow effect under navbar */}
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-4/5 h-1 bg-gradient-to-r from-transparent via-purple-500/20 to-transparent blur-sm"></div>

        {/* Floating particles near navbar */}
        <div className="absolute top-4 left-1/4 w-1 h-1 bg-white rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-6 right-1/3 w-0.5 h-0.5 bg-blue-400 rounded-full opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-8 left-2/3 w-1.5 h-1.5 bg-purple-400 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <style jsx>{`
        /* Smooth button press animation */
        button {
          -webkit-tap-highlight-color: transparent;
        }
        
        /* Mobile active state */
        button:active:not(:disabled) {
          transform: scale(0.98);
          transition: transform 0.1s ease;
        }
      `}</style>
    </>
  );
};

export default Navbar;