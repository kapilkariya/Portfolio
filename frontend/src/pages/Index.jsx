import React from 'react'
import Home from '../components/Home';
import Myskills from '../components/Myskills';
import Myprojects from '../components/Myprojects';
import Contact from '../components/Contact';
import { useNavigate } from 'react-router-dom';


const Index = ({scrollToSection,handleNavClick,isMobileMenuOpen,activeSection,setIsMobileMenuOpen,setActiveSection}) => {
  const navigate=useNavigate();


  return (
    <div>
      <section id='home' ><Home handleNavClick={handleNavClick}  /></section>
      <section id='skills' ><Myskills/> </section>
      <section id='projects' ><Myprojects/> </section>
      <section id='contact' ><Contact/> </section>
    </div>
  )
}

export default Index
