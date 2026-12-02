
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { ParticlesProvider } from '@tsparticles/react'
import type { Engine } from '@tsparticles/engine'
import { loadSlim } from '@tsparticles/slim'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/about'
import Skills from './components/skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import QuickZap from './components/Quickzap'
import ImageOrganizer from './components/ImageOrganizer'
import ClientManagement from './components/ClientManagement'
import FlowerShop from './components/FlowerShop'
import NailSalon from './components/NailSalon'
import ImageCompressor from './components/ImageCompressor'

import './App.css'

// Initialise the particle engine
const initializeParticles = async (engine: Engine): Promise<void> => {
  await loadSlim(engine)
}

function HomePage() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => {
        const target = document.getElementById(
          location.hash.substring(1)
        )

        target?.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }, [location.key, location.hash])

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}

function App() {
  return (
    <ParticlesProvider init={initializeParticles}>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<HomePage />} />

          <Route
            path="/projects/quickzap"
            element={<QuickZap />}
          />
           <Route path="/projects/image-organizer" element={<ImageOrganizer/>} />

           <Route path="/projects/Client-management" element={<ClientManagement />} />

           <Route path="/projects/flower-shop" element={<FlowerShop />} />

           <Route path="/projects/nail-salon" element={<NailSalon />} />
           <Route path="/projects/image-compressor" element={<ImageCompressor />}/>
        </Routes>
      </BrowserRouter>
    </ParticlesProvider>
  )
}

export default App
