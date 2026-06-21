import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    num: '01',
    title: 'Digital Sculpt',
    description: 'Every piece begins as a precise 3D model, designed and refined with structural integrity and aesthetics in mind using CAD software.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Precision Print',
    description: 'Using high-resolution FDM and resin printers with a 180mm build volume, we manufacture your model layer-by-layer with microscopic accuracy.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Artisan Finish',
    description: 'Manual support removal, surface smoothing, and vibrantly applied premium-quality paints deliver a flawless, showroom-ready finish.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
]

export default function Process() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="process" className="py-16 md:py-24 px-6 md:px-16 max-w-[1400px] mx-auto" ref={ref}>
      {/* Section Label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <span className="text-accent text-xs tracking-[0.4em] uppercase font-medium">03 — Process</span>
        <div className="w-16 h-px bg-border mt-4" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-20"
      >
        From Concept
        <br />
        to <span className="text-accent">Creation</span>
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            className={`p-6 md:p-10 bg-bg-card border-b md:border-b-0 ${
              i < steps.length - 1 ? 'md:border-r' : ''
            } border-border group hover:bg-surface transition-colors duration-500 relative`}
          >
            {/* Step Number */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-accent font-display text-5xl font-bold opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                {step.num}
              </span>
              <div className="text-text-muted group-hover:text-accent transition-colors duration-300">
                {step.icon}
              </div>
            </div>

            <h3 className="font-display text-2xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
              {step.title}
            </h3>

            <p className="text-text-secondary text-sm leading-relaxed">
              {step.description}
            </p>

            {/* Corner accent on hover */}
            <div className="absolute top-0 right-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-700" />
            <div className="absolute top-0 right-0 h-0 w-px bg-accent group-hover:h-full transition-all duration-700 delay-100" />
          </motion.div>
        ))}
      </div>

      {/* Bottom Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="mt-8 bg-bg-card border border-border p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div>
          <h4 className="font-display text-xl md:text-2xl font-bold mb-2">Ready to bring your idea to life?</h4>
          <p className="text-text-secondary text-sm">Every model starts with a conversation. Tell us what you envision.</p>
        </div>
        <a
          href="#contact"
          className="shrink-0 inline-flex items-center gap-3 bg-accent text-bg px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-accent-dim transition-all duration-300 group"
        >
          Start a Project
          <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </motion.div>
    </section>
  )
}