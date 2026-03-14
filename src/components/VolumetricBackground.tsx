'use client'

import { motion } from 'framer-motion'

export default function VolumetricBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-background-matte">
      {/* Cold Blue orb */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="volumetric-orb h-[600px] w-[600px] bg-aether-blue/20 -left-48 -top-48"
      />
      
      {/* Soft White orb */}
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 120, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="volumetric-orb h-[500px] w-[500px] bg-white/10 -right-24 bottom-0"
      />
      
      {/* Grain/Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  )
}
