'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import VolumetricBackground from '@/components/VolumetricBackground'
import GlassPanel from '@/components/GlassPanel'

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  return (
    <main className="relative min-h-screen flex items-center justify-center p-8">
      <VolumetricBackground />
      
      <AnimatePresence mode="wait">
        {!selectedProject ? (
          <motion.div 
            key="grid"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <GlassPanel className="md:col-span-2 flex flex-col items-center text-center py-16">
              <h1 className="text-5xl font-light tracking-tight text-aether-white mb-4">
                AETHER <span className="opacity-40">/ Interface</span>
              </h1>
              <p className="text-lg text-aether-white/60 max-w-xl">
                Minimal AI-driven portfolio operating system. Precise. Calm. Engineered.
              </p>
            </GlassPanel>

            <ProjectCard 
              title="Digital Architecture"
              description="Exploring intelligent interface design through structured data and cinematic glass surfaces."
              category="Core System"
              onClick={() => setSelectedProject('arch')}
            />

            <GlassPanel className="flex flex-col gap-4">
              <div className="text-xs uppercase tracking-widest text-aether-blue font-semibold">System Status</div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                <span className="text-sm text-aether-white/90">Intelligence Online</span>
              </div>
              <p className="text-xs text-aether-white/40 italic">
                &quot;Engineered with restraint, focused on clarity.&quot;
              </p>
            </GlassPanel>
          </motion.div>
        ) : (
          <motion.div
            key="viewer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-6xl w-full"
          >
            <GlassPanel className="p-12">
              <button 
                onClick={() => setSelectedProject(null)}
                className="text-xs uppercase tracking-widest text-aether-blue mb-8 hover:opacity-70 transition-opacity"
              >
                ← Return to Environment
              </button>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                  <h2 className="text-4xl font-light text-aether-white mb-6">Digital Architecture</h2>
                  <p className="text-aether-white/70 leading-relaxed mb-8">
                    An exploration of kinetic interfaces that bridge the gap between human intuition and machine precision.
                  </p>
                  <div className="h-64 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <span className="text-xs uppercase tracking-widest text-white/20">System Visualization [A1]</span>
                  </div>
                </div>
                
                <div className="flex flex-col gap-6">
                  <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                    <div className="text-[10px] uppercase tracking-widest text-aether-blue mb-2 font-bold italic">Node 01</div>
                    <div className="text-sm text-aether-white/90">Layered Glass UI</div>
                  </div>
                  <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                    <div className="text-[10px] uppercase tracking-widest text-aether-blue mb-2 font-bold italic">Node 02</div>
                    <div className="text-sm text-aether-white/90">Kinetic Physics</div>
                  </div>
                  <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                    <div className="text-[10px] uppercase tracking-widest text-aether-blue mb-2 font-bold italic">Node 03</div>
                    <div className="text-sm text-aether-white/90">AI Orchestration</div>
                  </div>
                </div>
              </div>
            </GlassPanel>
          </motion.div>
        )}
      </AnimatePresence>
      
      <footer className="absolute bottom-8 left-8 text-[10px] uppercase tracking-[0.2em] text-aether-white/30">
        Part of AETHER / Studio — 2026
      </footer>
    </main>
  )
}

function ProjectCard({ title, description, category, onClick }: { title: string, description: string, category: string, onClick: () => void }) {
  return (
    <GlassPanel 
      className="flex flex-col gap-4 group cursor-pointer hover:border-aether-blue/30 transition-colors"
      onClick={onClick}
    >
      <div className="text-xs uppercase tracking-widest text-aether-blue font-semibold">{category}</div>
      <h3 className="text-xl font-light text-aether-white group-hover:text-aether-blue transition-colors">
        {title}
      </h3>
      <p className="text-sm text-aether-white/70 leading-relaxed">
        {description}
      </p>
    </GlassPanel>
  )
}
