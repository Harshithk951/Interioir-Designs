import React from 'react';
import { TESTIMONIALS } from '../content';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <div className="pt-20 pb-20 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-serif text-5xl text-primary mb-6">Client Stories</h1>
          <p className="text-lg text-stone-600">
            We measure our success not by awards, but by the smiles of our clients when they walk into their new homes. Here is what they have to say about working with AuraSpace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border-t-4 border-accent">
              <div className="mb-6">
                 <Quote size={40} className="text-stone-200 fill-stone-100" />
              </div>
              <p className="text-stone-600 leading-relaxed italic mb-8 flex-grow">
                "{t.text}"
              </p>
              <div className="pt-6 border-t border-stone-100">
                 <h4 className="font-serif font-bold text-lg text-primary">{t.name}</h4>
                 <div className="flex justify-between items-end mt-1">
                    <p className="text-xs text-stone-500 uppercase tracking-wide">{t.projectType}</p>
                    <p className="text-xs text-stone-400">{t.date}</p>
                 </div>
                 <p className="text-xs text-accent mt-1">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;