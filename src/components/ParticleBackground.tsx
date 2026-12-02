
import Particles from '@tsparticles/react'
import type { ISourceOptions } from '@tsparticles/engine'
import './ParticleBackground.css'



const particleOptions: ISourceOptions = {
  fullScreen: {
    enable: false,
  },

  fpsLimit: 60,

  particles: {
  number: {
    value: 30,
    density: {
      enable: true,
    },
  },

  paint: {
  color: {
    value: '#1E3A8A',
  },
  fill: {
    enable: true,
    color: {
      value: '#1E3A8A',
    },
  },
},

  links: {
    enable: true,
    distance: 350,
    color: '#1E40AF',
    opacity: 2,
    width: 0.4,
  },

  move: {
    enable: true,
    speed: 0.6,
    random: true,
    straight: false,
  },

  opacity: {
    value: 0.9,
  },

  size: {
    value: {
      min: 1,
      max: 3,
    },
  },
},
  detectRetina: true,
}



function ParticleBackground() {
  return (
    <div className="particle-background">
      <Particles
        id="hero-particles"
        options={particleOptions}
      />
    </div>
  )
}

export default ParticleBackground
