import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="py-16 md:py-24 px-6 md:px-16 max-w-[1400px] mx-auto" ref={ref}>
      {/* Section Label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <span className="text-accent text-xs tracking-[0.4em] uppercase font-medium">04 — Contact</span>
        <div className="w-16 h-px bg-border mt-4" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Left */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8"
          >
            Let's Build
            <br />
            Something <span className="text-accent">Great</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-text-secondary text-base md:text-lg leading-relaxed mb-12 max-w-md"
          >
            Whether you have a design ready or just an idea in your head — we're here to make it real. Drop us a message and let's start creating.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 border border-border flex items-center justify-center shrink-0 group-hover:border-accent/30 transition-colors">
                <svg className="w-5 h-5 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <div>
                <p className="text-text-muted text-xs tracking-widest uppercase mb-1">Email</p>
                <a href="mailto:workshop@gauravsworkshop.com" className="text-text hover:text-accent transition-colors duration-300">
                  workshop@gauravsworkshop.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 border border-border flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <div>
                <p className="text-text-muted text-xs tracking-widest uppercase mb-1">Phone</p>
                <a href="tel:+919999999999" className="text-text hover:text-accent transition-colors duration-300">
                  +91 99999 99999
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 border border-border flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div>
                <p className="text-text-muted text-xs tracking-widest uppercase mb-1">Location</p>
                <p className="text-text">India</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="bg-bg-card border border-border p-6 md:p-10"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="text-text-muted text-xs tracking-widest uppercase block mb-3">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full bg-transparent border-b border-border text-text pb-3 text-sm focus:outline-none focus:border-accent transition-colors duration-300 placeholder:text-text-muted/40"
              />
            </div>
            <div>
              <label className="text-text-muted text-xs tracking-widest uppercase block mb-3">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full bg-transparent border-b border-border text-text pb-3 text-sm focus:outline-none focus:border-accent transition-colors duration-300 placeholder:text-text-muted/40"
              />
            </div>
            <div>
              <label className="text-text-muted text-xs tracking-widest uppercase block mb-3">Message</label>
              <textarea
                rows={4}
                placeholder="Tell us about your project..."
                className="w-full bg-transparent border-b border-border text-text pb-3 text-sm focus:outline-none focus:border-accent transition-colors duration-300 placeholder:text-text-muted/40 resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-accent text-bg py-4 text-sm font-semibold tracking-widest uppercase hover:bg-accent-dim transition-all duration-300 mt-4"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}