import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-beige-100">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="mb-20 md:mb-32 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold-600 tracking-[0.3em] uppercase text-sm font-semibold mb-6 block">
              Our Philosophy
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-dark-900 leading-tight mb-8">
              We believe architecture is the silent language of <span className="italic text-gold-600">luxury.</span>
            </h1>
          </motion.div>
        </div>

        {/* Founder Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="aspect-[3/4] overflow-hidden bg-dark-900 relative">
              <img 
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1974&auto=format&fit=crop" 
                alt="Mehul Patil - Principal Architect" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-dark-900 to-transparent text-white">
                <p className="font-serif text-2xl">Mehul Patil</p>
                <p className="text-sm uppercase tracking-widest text-gold-400">Principal Architect</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-8 text-dark-900">The Visionary Behind the Spaces</h2>
            <div className="space-y-6 text-lg text-dark-700 leading-relaxed">
              <p>
                With over a decade of experience in high-end residential and commercial design, Mehul Patil established the firm with a singular vision: to create spaces that transcend mere functionality and become immersive experiences.
              </p>
              <p>
                His approach is rooted in a deep understanding of spatial psychology, material honesty, and the interplay of light and shadow. Every project is treated as a bespoke commission, tailored meticulously to the client's lifestyle and aspirations.
              </p>
              <p>
                "True luxury is not about excess; it's about the perfect alignment of form, function, and feeling. It's the quiet confidence of a well-designed space."
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-dark-900/10 pt-12">
              <div>
                <p className="text-4xl font-serif text-dark-900 mb-2">50+</p>
                <p className="text-xs uppercase tracking-widest text-dark-700">Projects Completed</p>
              </div>
              <div>
                <p className="text-4xl font-serif text-dark-900 mb-2">12</p>
                <p className="text-xs uppercase tracking-widest text-dark-700">Design Awards</p>
              </div>
              <div>
                <p className="text-4xl font-serif text-dark-900 mb-2">10</p>
                <p className="text-xs uppercase tracking-widest text-dark-700">Years Experience</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Approach Section */}
        <div className="bg-dark-900 text-white p-12 md:p-24 -mx-6 md:-mx-12 mb-24">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-serif mb-16">Our Design Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-gold-400 font-serif text-2xl mb-4 block">01.</span>
                <h3 className="text-xl font-serif mb-4">Discovery</h3>
                <p className="text-white/70 text-sm leading-relaxed">Understanding your vision, lifestyle, and requirements. We establish the project scope, budget parameters, and initial design direction.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <span className="text-gold-400 font-serif text-2xl mb-4 block">02.</span>
                <h3 className="text-xl font-serif mb-4">Conceptualization</h3>
                <p className="text-white/70 text-sm leading-relaxed">Translating ideas into spatial realities through mood boards, 3D visualizations, and detailed material palettes.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <span className="text-gold-400 font-serif text-2xl mb-4 block">03.</span>
                <h3 className="text-xl font-serif mb-4">Execution</h3>
                <p className="text-white/70 text-sm leading-relaxed">Meticulous project management and collaboration with master craftsmen to ensure the final result exceeds expectations.</p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-8 text-dark-900">Ready to begin your journey?</h2>
          <Link 
            to="/contact" 
            className="inline-block bg-dark-900 text-white px-10 py-5 uppercase tracking-widest text-sm font-semibold hover:bg-gold-400 hover:text-dark-900 transition-colors"
          >
            Schedule a Consultation
          </Link>
        </div>

      </div>
    </div>
  );
}
