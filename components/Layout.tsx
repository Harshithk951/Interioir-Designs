import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Facebook, Linkedin, Phone, Mail, MapPin, ChevronRight, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../content';
import GeminiAssistant from './GeminiAssistant';

const Layout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  
  // Check if we are on the home page
  const isHome = location.pathname === '/';

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Process', path: '/process' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  // Scroll effect and Route change handling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  // Determine header style: solid if scrolled OR not on home page
  const showSolidHeader = isScrolled || !isHome;

  return (
    <div className="flex flex-col min-h-screen font-sans text-stone-850 bg-secondary">
      {/* Premium Sticky Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b border-transparent ${
          showSolidHeader 
            ? 'bg-white/95 backdrop-blur-md py-3 shadow-md border-stone-100' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 group relative z-50">
            <div className={`h-10 w-10 flex items-center justify-center font-serif text-2xl rounded-sm transition-colors duration-300 ${showSolidHeader || isMenuOpen ? 'bg-primary text-white' : 'bg-white text-primary'}`}>
              A
            </div>
            <span className={`text-2xl font-serif font-bold tracking-tight transition-colors duration-300 ${showSolidHeader || isMenuOpen ? 'text-primary' : 'text-white drop-shadow-md'}`}>
              AuraSpace
            </span>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm uppercase tracking-widest font-medium transition-all duration-300 hover:text-accent relative group ${
                    isActive ? 'text-accent' : showSolidHeader ? 'text-primary' : 'text-white drop-shadow-sm'
                  }`
                }
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
              </NavLink>
            ))}
            <NavLink to="/contact" className={`px-6 py-2.5 text-xs font-bold uppercase tracking-wider border transition-all duration-300 ${showSolidHeader ? 'border-primary text-primary hover:bg-primary hover:text-white' : 'border-white text-white hover:bg-white hover:text-primary'}`}>
              Get a Quote
            </NavLink>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className={`lg:hidden relative z-50 focus:outline-none transition-colors duration-300 ${showSolidHeader || isMenuOpen ? 'text-primary' : 'text-white'}`}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Mobile Nav Overlay (Slide-in) */}
        <div
          className={`fixed inset-0 bg-secondary z-40 transform transition-transform duration-500 cubic-bezier(0.77, 0, 0.175, 1) flex flex-col pt-24 ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col p-8 gap-4 overflow-y-auto h-full">
            {navLinks.map((link, idx) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-3xl font-serif font-medium border-b border-stone-200 pb-4 transition-all duration-300 hover:text-accent transform ${
                    isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                  } ${isActive ? 'text-accent pl-4' : 'text-primary'}`
                }
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                {link.name}
              </NavLink>
            ))}
            
            <div className="mt-8 space-y-6 animate-fade-in" style={{ animationDelay: '400ms' }}>
               <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-100">
                  <h4 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Contact Us</h4>
                  <div className="flex flex-col gap-4 text-stone-600">
                    <a href={`tel:${COMPANY_INFO.phone}`} className="flex items-center gap-3 hover:text-accent"><Phone size={18} /> <span>{COMPANY_INFO.phone}</span></a>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-3 hover:text-accent"><Mail size={18} /> <span>{COMPANY_INFO.email}</span></a>
                  </div>
               </div>
               <NavLink to="/contact" className="block w-full py-4 bg-primary text-white text-center font-bold uppercase tracking-widest hover:bg-accent transition-colors">
                  Request Consultation
               </NavLink>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Gemini Assistant */}
      <GeminiAssistant />

      {/* Premium Footer */}
      <footer className="bg-primary text-stone-300 pt-20 pb-10 border-t-4 border-accent">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24 mb-16">
            
            {/* Brand Column */}
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                 <div className="h-10 w-10 bg-white text-primary flex items-center justify-center font-serif text-2xl rounded-sm">A</div>
                 <span className="text-3xl font-serif font-bold text-white tracking-tight">AuraSpace</span>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed max-w-xs">
                {COMPANY_INFO.tagline}. We craft interiors that blend modern minimalism with functional luxury, creating spaces that inspire and endure.
              </p>
              <div className="flex gap-4">
                <a href="#" className="h-10 w-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300"><Instagram size={18} /></a>
                <a href="#" className="h-10 w-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300"><Facebook size={18} /></a>
                <a href="#" className="h-10 w-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300"><Linkedin size={18} /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-serif text-xl mb-8">Explore</h3>
              <ul className="space-y-4">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <NavLink to={link.path} className="text-sm text-stone-400 hover:text-accent transition-colors flex items-center gap-2 group">
                       <span className="w-1.5 h-1.5 rounded-full bg-stone-600 group-hover:bg-accent transition-colors"></span> {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-white font-serif text-xl mb-8">Expertise</h3>
              <ul className="space-y-4">
                {SERVICES.slice(0, 5).map(service => (
                  <li key={service.id}>
                    <NavLink to="/services" className="text-sm text-stone-400 hover:text-accent transition-colors flex items-center gap-2 group">
                      <ChevronRight size={14} className="text-stone-600 group-hover:text-accent" /> {service.title}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-white font-serif text-xl mb-8">Visit Us</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 group cursor-pointer">
                  <MapPin size={20} className="mt-1 text-accent group-hover:text-white transition-colors flex-shrink-0" />
                  <span className="text-sm text-stone-400 group-hover:text-stone-200 transition-colors leading-relaxed">{COMPANY_INFO.address}</span>
                </li>
                <li className="flex items-center gap-4 group cursor-pointer">
                  <Phone size={20} className="text-accent group-hover:text-white transition-colors flex-shrink-0" />
                  <span className="text-sm text-stone-400 group-hover:text-stone-200 transition-colors">{COMPANY_INFO.phone}</span>
                </li>
                <li className="flex items-center gap-4 group cursor-pointer">
                  <Mail size={20} className="text-accent group-hover:text-white transition-colors flex-shrink-0" />
                  <span className="text-sm text-stone-400 group-hover:text-stone-200 transition-colors">{COMPANY_INFO.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-stone-500">© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
            <div className="flex gap-8 text-xs text-stone-500 uppercase tracking-wider">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;