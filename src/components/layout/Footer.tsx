import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-white/80 pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link to="/" className="block mb-6">
              <h2 className="text-2xl font-serif font-bold tracking-wider text-white">
                MEHUL PATIL
                <span className="block text-xs font-sans tracking-[0.3em] text-gold-400 mt-1">ARCHITECTS</span>
              </h2>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Designing spaces that define luxury. We specialize in high-end residential, commercial, and interior architecture.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-400 hover:border-gold-400 hover:text-dark-900 transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-400 hover:border-gold-400 hover:text-dark-900 transition-all duration-300">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-serif text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/portfolio" className="hover:text-gold-400 transition-colors">Portfolio</Link></li>
              <li><Link to="/about" className="hover:text-gold-400 transition-colors">About Firm</Link></li>
              <li><Link to="/contact" className="hover:text-gold-400 transition-colors">Consultation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-serif text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold-400 shrink-0 mt-1" />
                <span>101, Luxury Avenue, Koregaon Park, Pune, Maharashtra 411001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold-400 shrink-0" />
                <span>hello@mehulpatil.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-serif text-lg mb-6">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe to receive updates on our latest projects.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/5 border border-white/10 px-4 py-2 text-sm w-full focus:outline-none focus:border-gold-400 transition-colors"
              />
              <button type="submit" className="bg-gold-400 text-dark-900 px-4 py-2 text-sm font-semibold hover:bg-gold-500 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} Mehul Patil Architects. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
