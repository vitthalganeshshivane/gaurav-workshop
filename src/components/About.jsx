import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const stats = [
  { value: '180mm', label: 'Build Volume' },
  { value: '50+', label: 'Models Crafted' },
  { value: '100%', label: 'Precision' },
  { value: '24h', label: 'Turnaround' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-16 md:py-24 px-6 md:px-16 max-w-[1400px] mx-auto" ref={ref}>
      {/* Section Label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <span className="text-accent text-xs tracking-[0.4em] uppercase font-medium">01 — About</span>
        <div className="w-16 h-px bg-border mt-4" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Left: Text */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8"
          >
            Where Precision
            <br />
            Meets <span className="text-accent">Wonder</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-text-secondary text-base md:text-lg leading-relaxed mb-6"
          >
            At Gaurav's Workshop, every model tells a story of engineering precision meeting childhood wonder. We transform digital designs into tangible play experiences using state-of-the-art FDM and resin 3D printing.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-text-secondary text-base md:text-lg leading-relaxed"
          >
            Our toys aren't just objects — they're gateways to adventure, designed to be durable, safe, and endlessly captivating. From F1 cars that race across desks to keychains that spark conversations.
          </motion.p>
        </div>

        {/* Right: Stats Grid */}
        <div className="grid grid-cols-2 gap-6 self-center">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="bg-bg-card border border-border p-6 md:p-8 group hover:border-accent/30 transition-all duration-500"
            >
              <span className="font-display text-3xl md:text-4xl font-bold text-text group-hover:text-accent transition-colors duration-300">
                {stat.value}
              </span>
              <p className="text-text-muted text-xs tracking-widest uppercase mt-3">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-12 overflow-hidden border-y border-border py-4"
      >
        <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite]">
          {[...Array(3)].map((_, i) => (
            <span key={i} className="text-6xl md:text-8xl font-display font-bold text-border/40 uppercase mx-4 select-none">
              LEGO Cars &bull; F1 Models &bull; Keychains &bull; Custom Gifts &bull; Architectural Models &bull;&nbsp;
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}