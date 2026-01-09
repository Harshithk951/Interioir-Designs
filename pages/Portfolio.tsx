import React from 'react';
import { PROJECTS, IMAGES } from '../content';
import { MapPin, ArrowRight, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Portfolio: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="text-accent uppercase tracking-widest text-sm font-bold mb-3 block animate-fade-in-up">Selected Works</span>
          <h1 className="font-serif text-5xl md:text-6xl text-primary mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>Our Portfolio</h1>
          <p className="text-xl text-stone-600 font-light animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            A curated collection of over 250+ completed projects across Hyderabad. Each space tells a unique story of collaboration, innovation, and timeless design.
          </p>
        </div>

        {/* Projects Loop */}
        <div className="space-y-40">
          {PROJECTS.map((project, index) => (
            <article key={project.id} className="scroll-mt-32" id={project.id}>
              {/* Project Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 border-b border-stone-200 pb-8">
                 <div>
                    <h2 className="font-serif text-4xl md:text-5xl text-primary mb-4">{project.title}</h2>
                    <div className="flex flex-wrap gap-6 text-sm text-stone-500 font-medium">
                       <span className="flex items-center gap-2"><MapPin size={16} className="text-accent" /> {project.location}</span>
                       <span className="px-3 py-1 bg-white border border-stone-200 text-stone-600 rounded-full text-xs uppercase tracking-wider shadow-sm">{project.type}</span>
                    </div>
                 </div>
                 <div className="hidden md:block">
                    <span className="text-9xl font-serif text-stone-200 leading-none -mb-10 pointer-events-none opacity-50">
                      0{index + 1}
                    </span>
                 </div>
              </div>

              {/* Responsive Grid System: Desktop 3-col (using span for main), Tablet 2-col, Mobile 1-col */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                 
                 {/* Main Image - Spans 2 cols on Desktop */}
                 <div className="lg:col-span-2 h-[400px] md:h-[500px] overflow-hidden rounded-sm shadow-lg group relative">
                   <img 
                     src={project.image} 
                     alt={project.imageAlt} 
                     className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
                     loading="lazy"
                     decoding="async" 
                   />
                   <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                   <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
                     <Maximize2 size={12}/> Main View
                   </div>
                 </div>

                 {/* Secondary Images - Stacked Column on Desktop */}
                 <div className="grid grid-cols-1 gap-6 h-[400px] md:h-[500px]">
                    <div className="h-full overflow-hidden rounded-sm shadow-lg group relative">
                       <img 
                         src={project.gallery[0]} 
                         alt="Detail shot" 
                         className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
                         loading="lazy"
                         decoding="async" 
                       />
                       <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                         Detail
                       </div>
                    </div>
                    <div className="h-full overflow-hidden rounded-sm shadow-lg group relative">
                       <img 
                         src={project.gallery[1]} 
                         alt="Perspective shot" 
                         className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
                         loading="lazy"
                         decoding="async" 
                       />
                       <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                         Perspective
                       </div>
                    </div>
                 </div>
              </div>

              {/* Project Details */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 bg-white p-8 md:p-12 rounded-sm shadow-sm border border-stone-100">
                 <div className="lg:col-span-2 space-y-10">
                    <div>
                      <h3 className="font-serif text-2xl font-bold mb-4 text-primary relative inline-block">
                        The Challenge
                        <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/10 -z-10"></span>
                      </h3>
                      <p className="text-stone-600 leading-relaxed text-lg font-light">{project.challenge}</p>
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-bold mb-4 text-primary relative inline-block">
                        Our Solution
                        <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/10 -z-10"></span>
                      </h3>
                      <p className="text-stone-600 leading-relaxed text-lg font-light">{project.solution}</p>
                    </div>
                 </div>
                 
                 <div className="bg-secondary p-8 rounded-sm border-l-2 border-accent h-fit">
                    <h3 className="font-serif text-xl font-bold mb-8 text-primary">Project Highlights</h3>
                    <div className="space-y-6">
                       <div>
                         <p className="text-xs uppercase text-stone-400 font-bold tracking-widest mb-2">Client Outcome</p>
                         <p className="text-base text-primary font-medium italic font-serif">"{project.outcome}"</p>
                       </div>
                       <div className="pt-6 border-t border-stone-200">
                         <p className="text-xs uppercase text-stone-400 font-bold tracking-widest mb-2">Style</p>
                         <p className="text-sm text-primary font-medium">Modern Minimalist</p>
                       </div>
                       <div className="pt-6 border-t border-stone-200">
                         <p className="text-xs uppercase text-stone-400 font-bold tracking-widest mb-2">Scope</p>
                         <p className="text-sm text-primary font-medium">End-to-End Turnkey</p>
                       </div>
                    </div>
                 </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-32 text-center">
           <h3 className="font-serif text-3xl text-primary mb-6">Inspired by these spaces?</h3>
           <Link to="/contact" className="inline-flex items-center px-10 py-4 bg-primary text-white font-bold uppercase tracking-widest hover:bg-accent transition-colors shadow-lg">
              Start Your Project <ArrowRight className="ml-2" />
           </Link>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;