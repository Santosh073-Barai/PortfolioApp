import React from 'react'
import ProfileCard from './components/ProfileCard'
import Services from './components/Services'
import { motion } from 'framer-motion'

function App() {
  return (
    <div className="app-container">
      <motion.h1 
        className="main-title"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        Nexus Collective
      </motion.h1>

      <div className="profiles-grid">
        <ProfileCard 
          name="Alex Chen"
          role="Fullstack Architect"
          details="Specializing in scalable cloud infrastructure, WebGL 3D rendering, and modern React architectures. Bringing data to life through code."
          image="/person_one.png"
          accentColor="#00f0ff"
        />
        
        <ProfileCard 
          name="Elena Rostova"
          role="UI/UX Director"
          details="Award-winning designer focused on glassmorphism, fluid micro-interactions, and creating immersive user journeys that convert."
          image="/person_two.png"
          accentColor="#ff003c"
        />
      </div>

      <Services />
    </div>
  )
}

export default App
