import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    budget: '',
    requirement: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, handle form submission
    alert('Thank you for your inquiry. Our team will contact you shortly to schedule your premium consultation.');
    setFormData({ name: '', phone: '', email: '', budget: '', requirement: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const whatsappMessage = encodeURIComponent("Hello Mehul Patil Architects. I am interested in commissioning a premium project (Budget: ₹10L+). Please share consultation details.");
  const whatsappLink = `https://wa.me/919876543210?text=${whatsappMessage}`;

  return (
    <div className="pt-32 pb-24 min-h-screen bg-beige-100">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif text-dark-900 mb-6">Commission a Project</h1>
            <p className="text-lg text-dark-700 max-w-2xl">
              We accept a maximum of 4 new projects per quarter to ensure uncompromising quality. Please provide details about your project to help us understand your vision.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-4 space-y-12"
          >
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-dark-700 mb-6">Visit Our Studio</h3>
              <div className="flex items-start gap-4 text-dark-900">
                <MapPin className="text-gold-600 shrink-0 mt-1" />
                <p className="leading-relaxed">
                  101, Luxury Avenue,<br />
                  Koregaon Park,<br />
                  Pune, Maharashtra 411001
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-dark-700 mb-6">Direct Contact</h3>
              <div className="space-y-4">
                <a href="tel:+919876543210" className="flex items-center gap-4 text-dark-900 hover:text-gold-600 transition-colors">
                  <Phone className="text-gold-600 shrink-0" />
                  <span>+91 98765 43210</span>
                </a>
                <a href="mailto:hello@mehulpatil.com" className="flex items-center gap-4 text-dark-900 hover:text-gold-600 transition-colors">
                  <Mail className="text-gold-600 shrink-0" />
                  <span>hello@mehulpatil.com</span>
                </a>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-dark-900 hover:text-green-600 transition-colors">
                  <MessageCircle className="text-green-600 shrink-0" />
                  <span className="font-semibold">Priority WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="aspect-video bg-dark-900/10 w-full relative overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.956795493217!2d73.88764631536412!3d18.53086208740316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c0f993d0d887%3A0x803522262d10e050!2sKoregaon%20Park%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1645000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              ></iframe>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-8"
          >
            <div className="bg-white p-8 md:p-12 shadow-sm border border-dark-900/5">
              <h2 className="text-2xl font-serif mb-8 text-dark-900">Submit Project Brief</h2>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs uppercase tracking-widest text-dark-700 font-medium">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full border-b border-dark-900/20 py-3 bg-transparent focus:outline-none focus:border-gold-600 transition-colors rounded-none"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-xs uppercase tracking-widest text-dark-700 font-medium">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full border-b border-dark-900/20 py-3 bg-transparent focus:outline-none focus:border-gold-600 transition-colors rounded-none"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs uppercase tracking-widest text-dark-700 font-medium">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border-b border-dark-900/20 py-3 bg-transparent focus:outline-none focus:border-gold-600 transition-colors rounded-none"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="budget" className="text-xs uppercase tracking-widest text-dark-700 font-medium">Estimated Budget</label>
                    <select 
                      id="budget" 
                      name="budget"
                      required
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full border-b border-dark-900/20 py-3 bg-transparent focus:outline-none focus:border-gold-600 transition-colors rounded-none text-dark-900"
                    >
                      <option value="" disabled>Select a range</option>
                      <option value="10L-25L">₹10L - ₹25L</option>
                      <option value="25L-50L">₹25L - ₹50L</option>
                      <option value="50L-2Cr">₹50L - ₹2Cr</option>
                      <option value="2Cr+">₹2Cr+</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="requirement" className="text-xs uppercase tracking-widest text-dark-700 font-medium">Project Details</label>
                  <textarea 
                    id="requirement" 
                    name="requirement"
                    required
                    rows={4}
                    value={formData.requirement}
                    onChange={handleChange}
                    className="w-full border-b border-dark-900/20 py-3 bg-transparent focus:outline-none focus:border-gold-600 transition-colors rounded-none resize-none"
                    placeholder="Tell us about your space, requirements, and vision..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-dark-900 text-white py-5 uppercase tracking-widest text-sm font-semibold hover:bg-gold-400 hover:text-dark-900 transition-colors"
                >
                  Apply for Consultation
                </button>
                <p className="text-center text-xs text-dark-700 mt-4">
                  * Uncompromising quality for those who understand value.
                </p>
              </form>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
