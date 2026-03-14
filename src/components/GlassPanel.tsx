'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlassPanelProps {
  children: React.ReactNode
  className?: string
  animate?: boolean
  onClick?: () => void
}

export default function GlassPanel({ children, className, animate = true, onClick }: GlassPanelProps) {
  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 20 } : false}
      animate={animate ? { opacity: 1, y: 0 } : false}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className={cn(
        'glass-panel rounded-2xl p-6 shadow-2xl',
        className
      )}
    >
      {children}
    </motion.div>
  )
}
