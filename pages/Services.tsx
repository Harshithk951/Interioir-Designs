import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { SERVICES, IMAGES } from '../content';

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-24">
          <span className="text-accent uppercase tracking-widest text-sm font-bold mb-3 block animate-fade-in-up">Our Expertise</span>
          <h1 className="font-serif text-5xl md:text-6xl text-primary mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>Curated Design Solutions</h1>
          <p className="text-xl text-stone-600 leading-relaxed font-light animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            At AuraSpace Interiors, we offer a comprehensive suite of interior design solutions tailored to the unique needs of Hyderabad's discerning homeowners and businesses. From concept to execution, our holistic approach ensures perfection in every detail.
          </p>
        </div>

        <div className="space-y-32">
          {SERVICES.map((service, index) => (
            <div key={service.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center`}>
              
              {/* Image Side - Premium Presentation with Aspect Ratio */}
              <div className="w-full lg:w-1/2">
                <div className="relative group">
                  <div className={`absolute inset-0 bg-accent transform transition-transform duration-700 ${index % 2 === 1 ? 'translate-x-4 translate-y-4' : '-translate-x-4 translate-y-4'} rounded-sm opacity-20`}></div>
                  <div className="relative overflow-hidden rounded-sm shadow-2xl aspect-[4/3] w-full">
                    <img 
                      src={service.image} 
                      alt={service.imageAlt} 
                      className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-6xl font-serif text-accent font-bold opacity-60">0{index + 1}</span>
                  <div className="h-px w-20 bg-accent"></div>
                </div>
                
                <h2 className="font-serif text-3xl md:text-4xl text-primary mb-6">{service.title}</h2>
                <p className="text-stone-600 text-lg mb-8 leading-relaxed font-light">
                  {service.fullDescription}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-1 p-0.5 bg-primary text-white rounded-full">
                         <Check size={12} />
                      </div>
                      <span className="text-stone-700 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white p-6 rounded-sm border-l-4 border-accent mb-10 shadow-sm">
                  <h4 className="font-serif font-bold text-primary mb-2 text-lg">The Outcome</h4>
                  <p className="text-stone-600 italic font-serif">"{service.benefits}"</p>
                </div>

                <Link to="/contact" className="group inline-flex items-center text-primary font-bold hover:text-accent transition-colors uppercase tracking-widest text-sm">
                   Consult on this service <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-32 relative rounded-sm overflow-hidden h-[400px]">
           <div className="absolute inset-0">
             <img src={IMAGES.contactHero} alt="Consultation" className="w-full h-full object-cover" loading="lazy" decoding="async" />
             <div className="absolute inset-0 bg-primary/90"></div>
           </div>
           <div className="relative z-10 text-center h-full flex flex-col justify-center items-center px-6">
              <h2 className="font-serif text-4xl text-white mb-6">Not sure what you need?</h2>
              <p className="text-stone-300 mb-10 max-w-2xl mx-auto text-lg font-light">Our design experts can help you assess your space and recommend the best solutions for your lifestyle and budget.</p>
              <Link to="/contact" className="px-10 py-4 bg-white text-primary font-bold hover:bg-accent hover:text-white transition-colors uppercase tracking-widest text-sm">
                Schedule Free Discovery Call
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Services;