import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { projects } from '@/data/projects';

export default function Home() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-dark-900">
        <div className="absolute inset-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop"
            className="w-full h-full object-cover"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-luxury-house-4182-large.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-dark-900/50" />
        </div>
        
        <div className="relative z-10 container mx-auto px-6 md:px-12 h-full flex flex-col justify-center items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="max-w-4xl flex flex-col items-center"
          >
            <span className="text-gold-400 tracking-[0.3em] uppercase text-sm font-semibold mb-6 block">
              Mehul Patil Architects
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight mb-6">
              Luxury Architecture for People Who Value Design
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl font-light">
              Bespoke homes and interiors starting ₹10L+
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link 
                to="/contact" 
                className="bg-gold-400 text-dark-900 px-10 py-5 uppercase tracking-widest text-sm font-semibold hover:bg-gold-500 transition-colors flex items-center gap-2 group"
              >
                Book Private Consultation
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-32 bg-beige-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-5xl font-serif mb-8 text-dark-900">
                We do not compete on price. We compete on <span className="italic text-gold-600">execution.</span>
              </h2>
              <p className="text-dark-700 leading-relaxed mb-8 text-lg">
                We are a boutique architecture and interior design firm specializing in high-end residential and commercial spaces. Our approach marries timeless elegance with modern functionality, creating environments that are as beautiful as they are livable.
              </p>
              <p className="text-dark-700 leading-relaxed mb-10 text-lg">
                With a focus on premium materials, bespoke detailing, and seamless execution, we transform visions into reality for our discerning clientele. Uncompromising quality for those who understand value.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-10 border-t border-dark-900/10 pt-8">
                <div>
                  <p className="text-3xl font-serif text-dark-900 mb-1">50+</p>
                  <p className="text-xs uppercase tracking-widest text-dark-700">Premium Projects Delivered</p>
                </div>
                <div>
                  <p className="text-3xl font-serif text-dark-900 mb-1">100%</p>
                  <p className="text-xs uppercase tracking-widest text-dark-700">In-House Execution</p>
                </div>
              </div>
              <Link 
                to="/about" 
                className="inline-flex items-center gap-2 text-dark-900 font-semibold uppercase tracking-widest text-sm hover:text-gold-600 transition-colors group"
              >
                Discover Our Firm
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop" 
                  alt="Interior Detail" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 shadow-xl max-w-xs hidden md:block">
                <p className="font-serif text-2xl mb-2 text-dark-900">Zero</p>
                <p className="text-sm text-dark-700 uppercase tracking-wider">Compromise on Quality</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 md:py-32 bg-dark-900 text-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <span className="text-gold-400 tracking-[0.3em] uppercase text-sm font-semibold mb-4 block">
                Selected Works
              </span>
              <h2 className="text-4xl md:text-5xl font-serif">Featured Projects</h2>
            </div>
            <Link 
              to="/portfolio" 
              className="inline-flex items-center gap-2 text-white font-semibold uppercase tracking-widest text-sm hover:text-gold-400 transition-colors group"
            >
              View All Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group cursor-pointer"
              >
                <Link to={`/portfolio/${project.id}`} className="block">
                  <div className="aspect-[3/4] overflow-hidden mb-6 relative">
                    <img 
                      src={project.mainImage} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-serif mb-2 group-hover:text-gold-400 transition-colors">{project.title}</h3>
                      <p className="text-white/60 text-sm">{project.location}</p>
                    </div>
                    <span className="text-xs uppercase tracking-widest border border-white/20 px-3 py-1 rounded-full text-white/80">
                      {project.category}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Is For Section */}
      <section className="py-24 md:py-32 bg-beige-200">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-dark-900 mb-4">Is This For You?</h2>
            <p className="text-dark-700 text-lg">We partner with clients who share our vision for excellence.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 md:p-14 shadow-sm"
            >
              <h3 className="text-2xl font-serif text-dark-900 mb-8 flex items-center gap-3">
                <CheckCircle2 className="text-gold-600" size={28} />
                Who This Is For
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 text-dark-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-2 shrink-0" />
                  <span>High-net-worth individuals building their dream bungalows or penthouses.</span>
                </li>
                <li className="flex items-start gap-4 text-dark-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-2 shrink-0" />
                  <span>Premium commercial brand owners seeking flagship spaces.</span>
                </li>
                <li className="flex items-start gap-4 text-dark-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-2 shrink-0" />
                  <span>Clients who value flawless execution and premium materials over discounts.</span>
                </li>
                <li className="flex items-start gap-4 text-dark-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-2 shrink-0" />
                  <span>Projects with dedicated budgets exceeding ₹10L.</span>
                </li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-dark-900 p-10 md:p-14 text-white"
            >
              <h3 className="text-2xl font-serif mb-8 flex items-center gap-3">
                <XCircle className="text-white/40" size={28} />
                Who This Is NOT For
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/40 mt-2 shrink-0" />
                  <span>Partial renovations or single-room makeovers.</span>
                </li>
                <li className="flex items-start gap-4 text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/40 mt-2 shrink-0" />
                  <span>Bargain hunters looking for the cheapest quote.</span>
                </li>
                <li className="flex items-start gap-4 text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/40 mt-2 shrink-0" />
                  <span>Clients with rushed, unrealistic timelines.</span>
                </li>
                <li className="flex items-start gap-4 text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/40 mt-2 shrink-0" />
                  <span>Micro-budget projects below our minimum threshold.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-beige-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="text-gold-600 tracking-[0.3em] uppercase text-sm font-semibold mb-4 block">
              Client Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-dark-900">Words of Trust</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 border border-dark-900/5"
            >
              <div className="flex gap-1 text-gold-400 mb-6">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
              </div>
              <p className="text-dark-700 italic mb-8 leading-relaxed">
                "Mehul doesn't just design spaces; he engineers lifestyles. The attention to detail in our penthouse is unmatched. A truly premium experience from start to finish."
              </p>
              <div>
                <p className="font-serif text-dark-900 text-lg">Rohan D.</p>
                <p className="text-xs uppercase tracking-widest text-dark-700">Bungalow Owner</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-10 border border-dark-900/5"
            >
              <div className="flex gap-1 text-gold-400 mb-6">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
              </div>
              <p className="text-dark-700 italic mb-8 leading-relaxed">
                "Our commercial space was transformed into a landmark. The ROI on the design investment was visible within months. Highly recommended for serious businesses."
              </p>
              <div>
                <p className="font-serif text-dark-900 text-lg">Anjali K.</p>
                <p className="text-xs uppercase tracking-widest text-dark-700">Retail Director</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white p-10 border border-dark-900/5"
            >
              <div className="flex gap-1 text-gold-400 mb-6">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
              </div>
              <p className="text-dark-700 italic mb-8 leading-relaxed">
                "Flawless execution. They handled the ₹5Cr+ budget with absolute transparency and delivered ahead of schedule. The craftsmanship is world-class."
              </p>
              <div>
                <p className="font-serif text-dark-900 text-lg">Vikram S.</p>
                <p className="text-xs uppercase tracking-widest text-dark-700">Real Estate Investor</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-gold-400 text-dark-900">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-serif mb-8">Ready to build your dream space?</h2>
            <p className="text-lg md:text-xl mb-10 text-dark-800 font-medium">
              We accept a maximum of 4 new commissions per quarter to ensure uncompromising quality. Projects starting from ₹10L+.
            </p>
            <Link 
              to="/contact" 
              className="inline-block bg-dark-900 text-white px-10 py-5 uppercase tracking-widest text-sm font-semibold hover:bg-dark-800 transition-colors"
            >
              Apply for Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
