import React from 'react';
import { PROCESS_STEPS, IMAGES } from '../content';
import { ChevronRight, CheckCircle } from 'lucide-react';

const Process: React.FC = () => {
  return (
    <div className="min-h-screen bg-secondary">
      {/* Hero */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={IMAGES.processHero} 
            alt="Interior Design Process" 
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-primary/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <span className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block animate-fade-in-up">Methodology</span>
          <h1 className="font-serif text-5xl md:text-6xl mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>The Art of Execution</h1>
          <p className="text-stone-300 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            At AuraSpace, we believe that a structured process is the key to creativity without chaos. Our 7-step workflow ensures transparency, collaboration, and impeccable quality.
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="container mx-auto px-6 py-24">
         <div className="relative">
            {/* Central Line (Desktop) */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-stone-300 transform -translate-x-1/2"></div>

            {PROCESS_STEPS.map((step, index) => (
               <div key={step.number} className={`flex flex-col lg:flex-row gap-12 lg:gap-24 items-center mb-32 last:mb-0 relative ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
                  
                  {/* Content Side */}
                  <div className={`w-full lg:w-1/2 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                     <div className={`flex flex-col ${index % 2 === 0 ? 'lg:items-end' : 'lg:items-start'}`}>
                       <div className="inline-block px-4 py-1.5 bg-accent/10 text-accent font-bold text-sm uppercase tracking-widest mb-6 rounded-full border border-accent/20">
                         Phase {step.number}
                       </div>
                       <h2 className="font-serif text-4xl text-primary mb-6">{step.title}</h2>
                       <p className="text-stone-600 text-lg leading-relaxed mb-8 font-light">{step.description}</p>
                       
                       {/* Specific details for this phase */}
                       <div className="bg-white p-6 border-l-4 border-accent shadow-sm inline-block text-left w-full max-w-md">
                          <h4 className="text-sm font-bold text-primary mb-3 uppercase tracking-wider">Key Deliverables</h4>
                          <ul className="text-sm text-stone-600 space-y-2">
                             <li className="flex items-center gap-3"><ChevronRight size={14} className="text-accent"/> Detailed Documentation</li>
                             <li className="flex items-center gap-3"><ChevronRight size={14} className="text-accent"/> Client Approval Sign-off</li>
                             <li className="flex items-center gap-3"><ChevronRight size={14} className="text-accent"/> Milestone Update</li>
                          </ul>
                       </div>
                     </div>
                  </div>

                  {/* Icon/Number Center */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden lg:flex w-16 h-16 bg-primary text-white rounded-full items-center justify-center font-serif text-2xl font-bold border-4 border-secondary shadow-xl">
                     {step.number}
                  </div>

                  {/* Image Side - Grid of 2 images */}
                  <div className="w-full lg:w-1/2">
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-4 pt-8">
                           <img 
                             src={step.images[0]} 
                             alt={`${step.title} - View 1`} 
                             className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                             loading="lazy"
                             decoding="async"
                           />
                        </div>
                        <div className="space-y-4">
                           <img 
                             src={step.images[1]} 
                             alt={`${step.title} - View 2`} 
                             className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                             loading="lazy"
                             decoding="async"
                           />
                        </div>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* Post Project Support Banner */}
      <div className="bg-primary text-white py-24 relative overflow-hidden">
         <div className="absolute inset-0 opacity-10">
            <img src={IMAGES.contactHero} alt="Support" className="w-full h-full object-cover" loading="lazy" decoding="async" />
         </div>
         <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-serif text-4xl md:text-5xl mb-8">Beyond the Handover</h2>
              <p className="text-stone-300 text-lg mb-12">Our relationship doesn't end when we hand over the keys. We provide comprehensive post-project support to ensure your space remains pristine.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left bg-white/5 p-8 rounded-lg border border-white/10 backdrop-blur-sm">
                 <div className="flex items-center gap-4">
                    <CheckCircle className="text-accent shrink-0" size={24} />
                    <div>
                       <h4 className="font-bold text-lg">12-Month Defect Liability</h4>
                       <p className="text-stone-400 text-sm">Comprehensive coverage for workmanship</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <CheckCircle className="text-accent shrink-0" size={24} />
                    <div>
                       <h4 className="font-bold text-lg">10-Year Warranty</h4>
                       <p className="text-stone-400 text-sm">On modular furniture and hardware</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <CheckCircle className="text-accent shrink-0" size={24} />
                    <div>
                       <h4 className="font-bold text-lg">Maintenance Guide</h4>
                       <p className="text-stone-400 text-sm">Detailed care instructions for all materials</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <CheckCircle className="text-accent shrink-0" size={24} />
                    <div>
                       <h4 className="font-bold text-lg">Priority Support</h4>
                       <p className="text-stone-400 text-sm">Dedicated helpline for any repairs</p>
                    </div>
                 </div>
              </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Process;