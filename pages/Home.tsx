import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, MoveRight, ChevronDown } from 'lucide-react';
import { SERVICES, PROJECTS, TESTIMONIALS, COMPANY_INFO, PROCESS_STEPS } from '../content';
import { IMAGES } from '../content'; // Import centralized images

const Home: React.FC = () => {
  return (
    <div className="flex flex-col gap-0 overflow-x-hidden">
      
      {/* A) Hero Section with CSS Parallax Effect */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-primary">
        <div 
          className="absolute inset-0 z-0 parallax-bg opacity-70"
          style={{ 
            backgroundImage: `url(${IMAGES.hero})`
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-primary/90 z-10"></div>
        
        <div className="relative z-20 container mx-auto px-6 text-center text-white mt-16">
          <p className="text-accent uppercase tracking-[0.2em] mb-4 text-sm md:text-base font-medium animate-fade-in-up">Welcome to AuraSpace</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1.1] animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Crafting Environments of <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-amber-200">Timeless Distinction</span>
          </h1>
          <p className="text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto text-stone-200 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Award-winning residential and commercial interiors in Hyderabad that seamlessly blend modern aesthetics with timeless functionality.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link to="/contact" className="px-10 py-4 bg-accent text-white font-bold tracking-widest hover:bg-white hover:text-primary transition-all duration-300 shadow-lg hover:shadow-xl uppercase text-xs md:text-sm transform hover:-translate-y-1">
              Start Your Project
            </Link>
            <Link to="/portfolio" className="px-10 py-4 bg-transparent border border-white text-white font-bold tracking-widest hover:bg-white hover:text-primary transition-all duration-300 uppercase text-xs md:text-sm transform hover:-translate-y-1">
              View Portfolio
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white animate-bounce hidden md:block opacity-50">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* B) Brand Promise Section */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 relative">
               <div className="absolute -top-10 -left-10 w-32 h-32 border-t-4 border-l-4 border-accent opacity-30"></div>
               <h2 className="font-serif text-4xl md:text-5xl text-primary mb-8 leading-tight">A Philosophy of <br/><span className="italic text-accent font-light">Timeless Elegance</span></h2>
               <div className="space-y-6 text-stone-600 text-lg leading-relaxed font-light">
                <p>
                  At AuraSpace Interiors, we believe that design is not just about visual appeal—it is about creating environments that elevate the human experience. Our approach is rooted in a deep understanding of our clients' lifestyles, translating their aspirations into tangible, breathable realities.
                </p>
                <p>
                  Unlike typical agencies in Hyderabad that prioritize trends over substance, we focus on "Modern Minimalism meets Functional Luxury." Every line drawn and every material selected has a purpose. We craft spaces that remain relevant and inspiring for years to come.
                </p>
                
                <div className="flex items-center gap-4 pt-6">
                   <div className="h-px flex-1 bg-stone-200"></div>
                   <p className="font-serif text-primary text-xl italic">"Design that breathes."</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 transform transition-transform duration-700 hover:scale-[1.02]">
                <img src={IMAGES.services.living} alt="Luxury Living Room" className="w-full h-[500px] object-cover shadow-2xl rounded-sm" loading="lazy" decoding="async" />
              </div>
              <div className="col-span-5 space-y-4 pt-20">
                <img src={IMAGES.services.lighting} alt="Detail of Lighting" className="w-full h-[240px] object-cover shadow-lg rounded-sm transform transition-transform duration-700 hover:scale-[1.02]" loading="lazy" decoding="async" />
                <img src={IMAGES.services.bedroom} alt="Design Studio" className="w-full h-[240px] object-cover shadow-lg rounded-sm transform transition-transform duration-700 hover:scale-[1.02]" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C) Services Overview Section */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-200/30 -skew-x-12 transform origin-top-right"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-accent uppercase tracking-widest text-sm font-bold mb-3 block">What We Do</span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary mb-6">Our Expertise</h2>
            <p className="text-stone-600 text-lg font-light">
              Comprehensive interior solutions ranging from bespoke residential designs to high-performance commercial spaces.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.slice(0, 4).map((service) => (
              <Link to="/services" key={service.id} className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 flex flex-col h-full">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img src={service.image} alt={service.imageAlt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" decoding="async" />
                  <div className="absolute bottom-4 right-4 bg-white p-2 rounded-full z-20 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowRight className="text-accent" size={20} />
                  </div>
                </div>
                <div className="p-8 relative flex-grow flex flex-col">
                  <div className="absolute top-0 left-8 -translate-y-1/2 bg-accent text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Premium Service
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">{service.title}</h3>
                  <p className="text-stone-500 text-sm mb-6 leading-relaxed line-clamp-3 flex-grow">{service.shortDescription}</p>
                  <span className="inline-flex items-center text-primary text-xs font-bold uppercase tracking-widest border-b border-transparent group-hover:border-accent transition-colors pb-1 self-start">
                    Discover More
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/services" className="inline-block px-10 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors uppercase tracking-widest text-sm font-bold duration-300">
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* D) Featured Projects Showcase (Parallax Strip) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
           <div>
              <span className="text-accent uppercase tracking-widest text-sm font-bold mb-3 block">Portfolio</span>
              <h2 className="font-serif text-4xl md:text-5xl text-primary">Signature Projects</h2>
           </div>
           <Link to="/portfolio" className="hidden md:flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors">
              View All Projects <MoveRight />
           </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 h-auto md:h-[600px] w-full">
            {PROJECTS.slice(0, 3).map((project, index) => (
              <div key={project.id} className="group relative overflow-hidden h-[400px] md:h-full border-r border-white/10">
                <img 
                  src={project.image} 
                  alt={project.imageAlt} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter brightness-90 group-hover:brightness-100" 
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                   <p className="text-accent text-xs font-bold uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{project.type} | {project.location}</p>
                   <h3 className="font-serif text-3xl text-white mb-4">{project.title}</h3>
                   <div className="h-px w-12 bg-accent mb-4 transition-all duration-500 group-hover:w-full"></div>
                   <p className="text-stone-300 text-sm max-w-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">{project.description}</p>
                </div>
              </div>
            ))}
        </div>
        
        <div className="md:hidden text-center mt-10">
           <Link to="/portfolio" className="text-accent font-bold uppercase tracking-widest text-sm border-b border-accent pb-1">View Full Portfolio</Link>
        </div>
      </section>

      {/* E) Process Overview Section */}
      <section className="py-24 bg-stone-850 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url(${IMAGES.processHero})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/90 to-stone-900/80"></div>
        
        <div className="container mx-auto px-6 relative z-10">
           <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-10">
             <div className="max-w-xl">
                <span className="text-accent uppercase tracking-widest text-sm font-bold mb-3 block">Methodology</span>
                <h2 className="font-serif text-4xl md:text-5xl mb-6">The Art of Execution</h2>
                <p className="text-stone-400 text-lg font-light">A structured, transparent journey from concept to reality, ensuring your vision is realized without compromise.</p>
             </div>
             <Link to="/process" className="px-8 py-3 border border-stone-600 text-white hover:border-accent hover:text-accent transition-colors uppercase tracking-widest text-sm font-bold">
               Detailed Process
             </Link>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
             {/* Connector Line */}
             <div className="hidden md:block absolute top-8 left-0 w-full h-px bg-stone-700 z-0"></div>

             {PROCESS_STEPS.slice(0,5).map((step, idx) => (
               <div key={step.number} className="relative z-10 group">
                 <div className="w-16 h-16 bg-stone-800 border border-stone-600 group-hover:border-accent group-hover:bg-accent transition-all duration-300 rounded-full flex items-center justify-center mb-8 relative">
                    <span className="font-serif text-xl font-bold">{step.number}</span>
                    <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-stone-900 rounded-full border border-stone-600 group-hover:border-accent transition-colors"></div>
                 </div>
                 <h3 className="text-xl font-serif mb-3 text-white group-hover:text-accent transition-colors">{step.title}</h3>
                 <p className="text-sm text-stone-400 leading-relaxed border-l-2 border-stone-700 pl-4 group-hover:border-accent transition-colors">{step.description}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* F) Trust & Credibility - Minimalist Stat Strip */}
      <section className="py-20 bg-accent text-white">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-white/20">
             <div className="group">
               <p className="text-5xl md:text-6xl font-serif font-bold mb-2 group-hover:scale-110 transition-transform duration-300">{COMPANY_INFO.experience}</p>
               <p className="text-xs md:text-sm text-amber-100 uppercase tracking-widest font-bold">Years Experience</p>
             </div>
             <div className="group">
               <p className="text-5xl md:text-6xl font-serif font-bold mb-2 group-hover:scale-110 transition-transform duration-300">{COMPANY_INFO.projectsCompleted}</p>
               <p className="text-xs md:text-sm text-amber-100 uppercase tracking-widest font-bold">Projects Delivered</p>
             </div>
             <div className="group">
               <p className="text-5xl md:text-6xl font-serif font-bold mb-2 group-hover:scale-110 transition-transform duration-300">100%</p>
               <p className="text-xs md:text-sm text-amber-100 uppercase tracking-widest font-bold">Quality Assurance</p>
             </div>
             <div className="group">
               <p className="text-5xl md:text-6xl font-serif font-bold mb-2 group-hover:scale-110 transition-transform duration-300">4.9</p>
               <p className="text-xs md:text-sm text-amber-100 uppercase tracking-widest font-bold">Client Rating</p>
             </div>
           </div>
        </div>
      </section>

      {/* G) Testimonials - Horizontal Slider Style */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
           <div className="text-center mb-16">
              <span className="text-accent uppercase tracking-widest text-sm font-bold mb-3 block">Testimonials</span>
              <h2 className="font-serif text-4xl md:text-5xl text-primary">Words from Our Clients</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
             {TESTIMONIALS.slice(0, 2).map((testi) => (
               <div key={testi.id} className="bg-secondary p-10 md:p-12 relative group hover:shadow-xl transition-shadow duration-300">
                  <div className="absolute -top-6 -left-4 text-8xl text-stone-200 font-serif leading-none group-hover:text-accent/20 transition-colors">"</div>
                  <div className="relative z-10">
                    <div className="flex gap-1 mb-6 text-accent">
                       <Star size={16} fill="currentColor" />
                       <Star size={16} fill="currentColor" />
                       <Star size={16} fill="currentColor" />
                       <Star size={16} fill="currentColor" />
                       <Star size={16} fill="currentColor" />
                    </div>
                    <p className="text-stone-700 text-lg md:text-xl font-light italic mb-8 leading-relaxed">
                      {testi.text}
                    </p>
                    <div className="flex items-center gap-4">
                       <div className="h-12 w-12 bg-primary text-white rounded-full flex items-center justify-center font-serif font-bold text-xl overflow-hidden">
                          {testi.image ? (
                             <img src={testi.image} alt={testi.name} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                          ) : (
                             testi.name.charAt(0)
                          )}
                       </div>
                       <div>
                          <h4 className="font-bold text-primary text-lg">{testi.name}</h4>
                          <p className="text-xs text-stone-500 uppercase tracking-wider">{testi.projectType} • {testi.location}</p>
                       </div>
                    </div>
                  </div>
               </div>
             ))}
           </div>
           
           <div className="text-center mt-16">
             <Link to="/testimonials" className="text-primary font-bold hover:text-accent transition-colors underline underline-offset-8 decoration-2">
               Read All Success Stories
             </Link>
           </div>
        </div>
      </section>

      {/* H) Final CTA - Luxury Layout */}
      <section className="py-32 relative flex items-center justify-center overflow-hidden bg-primary">
         <div className="absolute inset-0 z-0">
           <img src={IMAGES.hero} alt="Luxury Interior" className="w-full h-full object-cover opacity-20 filter grayscale contrast-125" loading="lazy" decoding="async" />
           <div className="absolute inset-0 bg-primary/80"></div>
         </div>
         
         <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="font-serif text-5xl md:text-6xl text-white mb-8">Ready to Transform Your Space?</h2>
            <p className="text-stone-300 text-xl font-light max-w-2xl mx-auto mb-12 leading-relaxed">
              Let's create an environment that tells your story. Book a consultation today and take the first step towards your dream interior.
            </p>
            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
               <Link to="/contact" className="px-12 py-5 bg-accent text-white font-bold tracking-widest hover:bg-white hover:text-primary transition-all duration-300 shadow-2xl rounded-sm uppercase text-sm">
                 Book Free Consultation
               </Link>
               <div className="h-px w-20 bg-stone-600 hidden md:block"></div>
               <div className="flex flex-col items-center md:items-start">
                  <span className="text-stone-400 text-xs uppercase tracking-widest mb-1">Call Us Directly</span>
                  <a href={`tel:${COMPANY_INFO.phone}`} className="text-3xl font-serif text-white hover:text-accent transition-colors">{COMPANY_INFO.phone}</a>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;