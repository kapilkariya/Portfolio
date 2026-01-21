import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Index from './pages/Index';
import Resume from './pages/Resume';
import Background from './components/Background';
import Navbar from './components/Navbar';


const App = () => {
  const navigate=useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  const handleNavClick = (section) => {
    navigate('/')
    scrollToSection(section);
    setActiveSection(section);
    setIsMobileMenuOpen(false);
  };

  return (
    <div>
      <Background />
      <Navbar scrollToSection={scrollToSection} handleNavClick={handleNavClick} isMobileMenuOpen={isMobileMenuOpen} activeSection={activeSection} setIsMobileMenuOpen={setIsMobileMenuOpen} setActiveSection={setActiveSection} />
      <div className='h-20'></div>
      <Routes>
        <Route path='/' element={<Index  scrollToSection={scrollToSection} handleNavClick={handleNavClick} isMobileMenuOpen={isMobileMenuOpen} activeSection={activeSection} setIsMobileMenuOpen={setIsMobileMenuOpen} setActiveSection={setActiveSection}/>} />
        <Route path='/resume' element={<Resume />} />
      </Routes>

    </div>
  )
}

export default App
