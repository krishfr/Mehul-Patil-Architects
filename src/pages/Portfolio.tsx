import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '@/data/projects';
import { cn } from '@/lib/utils';

export default function Portfolio() {
  const [filter, setFilter] = useState<string>('All');
  
  const categories = ['All', 'Residential', 'Commercial', 'Interior'];
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-beige-100">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif text-dark-900 mb-6">Our Portfolio</h1>
            <p className="text-lg text-dark-700 max-w-2xl">
              A curated selection of our finest architectural and interior design projects, showcasing our commitment to luxury, detail, and spatial harmony.
            </p>
          </motion.div>
        </div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={cn(
                "px-6 py-2 rounded-full uppercase tracking-widest text-xs font-semibold transition-all duration-300",
                filter === category 
                  ? "bg-dark-900 text-white" 
                  : "bg-white text-dark-900 border border-dark-900/10 hover:border-dark-900"
              )}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className={cn(
                  "group cursor-pointer",
                  index % 2 !== 0 ? "md:mt-24" : "" // Staggered grid effect
                )}
              >
                <Link to={`/portfolio/${project.id}`} className="block">
                  <div className="aspect-[4/5] overflow-hidden mb-6 relative bg-dark-900">
                    <img 
                      src={project.mainImage} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-90 group-hover:opacity-100"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-serif mb-2 text-dark-900 group-hover:text-gold-600 transition-colors">{project.title}</h3>
                      <p className="text-dark-700 text-sm">{project.location}</p>
                    </div>
                    <span className="text-xs uppercase tracking-widest border border-dark-900/20 px-3 py-1 rounded-full text-dark-700">
                      {project.category}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
