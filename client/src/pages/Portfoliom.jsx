import React from 'react'
import Navbar from '../portfolio/Navbar'
import Projects from '../portfolio/Projects'
import Contact from '../portfolio/Contact'
import Hero from '../portfolio/Hero'
import Skills from '../portfolio/Skills'
import Footer from '../portfolio/Footer'
import EducationExperience from '../portfolio/EducationExperience'

const Portfoliom = () => {
  return (
   <div className="bg-gray-900 text-white min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <EducationExperience/>
      <Contact />
      <Footer />
    </div>
  )
}

export default Portfoliom
