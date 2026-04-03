import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { projects } from '@/data/projects';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-beige-100">
        <div className="text-center">
          <h1 className="text-4xl font-serif mb-4">Project Not Found</h1>
          <Link to="/portfolio" className="text-gold-600 hover:underline">Return to Portfolio</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-beige-100">
      {/* Hero Image */}
      <div className="relative h-[70vh] md:h-[85vh] w-full mt-20">
        <img 
          src={project.mainImage} 
          alt={project.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 bg-gradient-to-t from-dark-900 to-transparent">
          <div className="container mx-auto">
            <Link to="/portfolio" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors text-sm uppercase tracking-widest">
              <ArrowLeft size={16} /> Back to Portfolio
            </Link>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-4"
            >
              {project.title}
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap gap-4 text-white/80 text-sm uppercase tracking-widest"
            >
              <span>{project.location}</span>
              <span className="hidden md:inline">•</span>
              <span>{project.category}</span>
              <span className="hidden md:inline">•</span>
              <span>{project.year}</span>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 py-20">
        {/* Project Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24">
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-8">
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-dark-700 mb-2">Concept</h3>
                <p className="font-serif text-xl text-dark-900">{project.concept}</p>
              </div>
              <div className="h-px w-full bg-dark-900/10" />
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] text-dark-700 mb-2">Area</h3>
                  <p className="font-medium text-dark-900">{project.area}</p>
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] text-dark-700 mb-2">Budget</h3>
                  <p className="font-medium text-dark-900">{project.budget}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-8">
            <div className="space-y-16 mb-16">
              <div>
                <h2 className="text-2xl font-serif mb-4 text-dark-900">The Challenge</h2>
                <p className="text-lg text-dark-700 leading-relaxed">{project.problem}</p>
              </div>
              <div>
                <h2 className="text-2xl font-serif mb-4 text-dark-900">Our Approach</h2>
                <p className="text-lg text-dark-700 leading-relaxed">{project.approach}</p>
              </div>
              <div>
                <h2 className="text-2xl font-serif mb-4 text-dark-900">The Outcome</h2>
                <p className="text-lg text-dark-700 leading-relaxed font-medium">{project.outcome}</p>
              </div>
            </div>
            
            {/* Gallery */}
            <div className="space-y-8 md:space-y-12">
              {project.gallery.map((img, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="overflow-hidden bg-dark-900"
                >
                  <img 
                    src={img} 
                    alt={`${project.title} detail ${idx + 1}`} 
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-1000 opacity-95 hover:opacity-100"
                    loading="lazy"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Before / After Section (if available) */}
        {project.beforeAfter && (
          <div className="mb-24">
            <h2 className="text-3xl font-serif mb-12 text-center text-dark-900">Transformation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="aspect-[4/3] overflow-hidden mb-4 bg-dark-900">
                  <img src={project.beforeAfter.before} alt="Before" className="w-full h-full object-cover grayscale opacity-80" loading="lazy" />
                </div>
                <p className="text-center uppercase tracking-widest text-sm font-medium text-dark-700">Before</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="aspect-[4/3] overflow-hidden mb-4 bg-dark-900">
                  <img src={project.beforeAfter.after} alt="After" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <p className="text-center uppercase tracking-widest text-sm font-medium text-dark-900">After</p>
              </motion.div>
            </div>
          </div>
        )}

        {/* Next Project CTA */}
        <div className="border-t border-dark-900/10 pt-20 text-center">
          <p className="text-sm uppercase tracking-widest text-dark-700 mb-6">Interested in a similar project?</p>
          <Link 
            to="/contact" 
            className="inline-block bg-dark-900 text-white px-10 py-5 uppercase tracking-widest text-sm font-semibold hover:bg-gold-400 hover:text-dark-900 transition-colors"
          >
            Start a Conversation
          </Link>
        </div>
      </div>
    </div>
  );
}
