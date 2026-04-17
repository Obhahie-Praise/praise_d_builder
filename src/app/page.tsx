import About from '@/components/landing-page/About'
import Contact from '@/components/landing-page/Contact'
import Footer from '@/components/landing-page/Footer'
import Hero from '@/components/landing-page/Hero'
import Navbar from '@/components/landing-page/Navbar'
import Projects from '@/components/landing-page/Projects'
import Skills from '@/components/landing-page/Skills'
import React from 'react'

const HomePage = () => {
  return (
    <div className='overflow-x-hidden'>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

export default HomePage