import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const products = [
  {
    id: 1,
    name: 'Grand Prix Legends',
    category: 'F1 Collection',
    description: 'Iconic 1:24 scale Formula 1 cars, meticulously detailed for the ultimate racing enthusiast. Each model captures the aerodynamic precision of real F1 engineering.',
    image: 'https://images.pexels.com/photos/3786091/pexels-photo-3786091.jpeg?w=800&h=600&fit=crop',
    specs: ['1:24 Scale', 'FDM + Resin', 'Hand Painted'],
  },
  {
    id: 2,
    name: 'Velocity Keychains',
    category: 'Everyday Carry',
    description: 'Durable, lightweight keychains featuring miniaturized spacecraft, supercars, and abstract geometric forms. Built to withstand daily adventures.',
    image: 'https://images.pexels.com/photos/1118869/pexels-photo-1118869.jpeg?w=800&h=600&fit=crop',
    specs: ['40mm Length', 'PETG Material', 'Keyring Ready'],
  },
  {
    id: 3,
    name: 'RoboArt Series',
    category: 'Articulated Toys',
    description: 'Fully poseable and articulated robot characters designed for dynamic storytelling. Each joint is engineered for smooth movement and durability.',
    image: 'https://images.pexels.com/photos/2216685/pexels-photo-2216685.jpeg?w=800&h=600&fit=crop',
    specs: ['12+ Joints', 'PLA Premium', 'Display Stand'],
  },
  {
    id: 4,
    name: 'Architect Series',
    category: 'Scale Models',
    description: 'Precision architectural models and building replicas. Perfect for collectors, students, and anyone who appreciates structural beauty.',
    image: 'https://images.pexels.com/photos/1838640/pexels-photo-1838640.jpeg?w=800&h=600&fit=crop',
    specs: ['Custom Scale', 'Fine Detail', 'Museum Grade'],
  },
  {
    id: 5,
    name: 'Gift Collection',
    category: 'Custom Gifts',
    description: 'Personalized 3D printed gifts for every occasion — from birthdays to festivals. Custom names, dates, and designs available on request.',
    image: 'https://images.pexels.com/photos/1303098/pexels-photo-1303098.jpeg?w=800&h=600&fit=crop',
    specs: ['Personalized', 'Gift Wrapped', 'Any Design'],
  },
  {
    id: 6,
    name: 'Desk Display',
    category: 'Showcase Pieces',
    description: 'Premium desk display models — from abstract art to engineering marvels. Statement pieces that command attention in any workspace.',
    image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?w=800&h=600&fit=crop',
    specs: ['180mm Max', 'Gloss Finish', 'Acrylic Base'],
  },
]

export default function Products() {
  const [hoveredId, setHoveredId] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="products" className="py-16 md:py-24 px-6 md:px-16 max-w-[1400px] mx-auto" ref={ref}>
      {/* Section Label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <span className="text-accent text-xs tracking-[0.4em] uppercase font-medium">02 — Products</span>
        <div className="w-16 h-px bg-border mt-4" />
      </motion.div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight"
        >
          Our Collection
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-text-secondary text-sm max-w-xs tracking-wide"
        >
          Each piece is engineered with obsessive attention to detail and finished by hand.
        </motion.p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 + i * 0.08 }}
            onMouseEnter={() => setHoveredId(product.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="group relative bg-bg-card border border-border hover:border-accent/30 transition-all duration-500 cursor-pointer overflow-hidden"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
              <motion.img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                animate={{
                  scale: hoveredId === product.id ? 1.05 : 1,
                }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent" />
              
              {/* Category Tag */}
              <div className="absolute top-4 left-4">
                <span className="bg-bg/70 backdrop-blur-md text-text text-[10px] tracking-[0.3em] uppercase px-3 py-1.5 border border-border/50">
                  {product.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8">
              <h3 className="font-display text-xl md:text-2xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                {product.name}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-6 line-clamp-2">
                {product.description}
              </p>

              {/* Specs */}
              <div className="flex flex-wrap gap-2">
                {product.specs.map((spec) => (
                  <span
                    key={spec}
                    className="text-[10px] tracking-widest uppercase text-text-muted border border-border px-3 py-1"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Hover Arrow */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: hoveredId === product.id ? 1 : 0, x: hoveredId === product.id ? 0 : -10 }}
              className="absolute bottom-6 right-6"
            >
              <div className="w-10 h-10 border border-accent/40 flex items-center justify-center">
                <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}