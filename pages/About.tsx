import React from 'react';
import { ADVANTAGES, COMPANY_INFO, IMAGES } from '../content';

const About: React.FC = () => {
  return (
    <div>
      {/* Hero */}
      <div className="bg-primary text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
           <img src={IMAGES.aboutHero} className="w-full h-full object-cover" alt="Background" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="font-serif text-5xl mb-6">About AuraSpace</h1>
          <p className="text-xl font-light text-stone-300 max-w-3xl mx-auto">
            Crafting the backdrop to your life's most beautiful moments since 2018.
          </p>
        </div>
      </div>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
           <h2 className="font-serif text-3xl text-primary mb-8 text-center">Our Story</h2>
           <div className="prose prose-lg prose-stone mx-auto text-stone-600 leading-relaxed space-y-6">
             <p>
               AuraSpace Interiors began with a simple observation: the interior design market in Hyderabad was polarized between ultra-expensive luxury firms and disorganized local contractors. There was a missing middle—a need for professional, design-led execution that was transparent, timely, and accessible.
             </p>
             <p>
               Founded in 2018 by a team of architects and project managers, AuraSpace started as a small studio in Gachibowli. We didn't just want to decorate rooms; we wanted to improve how people lived. We spent our first year refining our "Functional Luxury" philosophy—the idea that a home should look like a masterpiece but work like a machine.
             </p>
             <p>
               Today, with over 250 completed projects, we have grown into a full-service agency. Yet, our core drive remains the same: the thrill of seeing a client's face light up when they walk into their finished home for the first time. We are not just building interiors; we are building the sanctuaries where families grow and businesses thrive.
             </p>
           </div>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-white p-10 shadow-sm border-t-4 border-accent">
                 <h3 className="font-serif text-2xl text-primary mb-4">Our Mission</h3>
                 <p className="text-stone-600">To democratize luxury design by providing professional, transparent, and personalized interior solutions that enhance the quality of life for our clients in Hyderabad.</p>
              </div>
              <div className="bg-white p-10 shadow-sm border-t-4 border-primary">
                 <h3 className="font-serif text-2xl text-primary mb-4">Our Vision</h3>
                 <p className="text-stone-600">To be Telangana's most trusted interior design brand, known not just for our aesthetics, but for our integrity, innovation, and flawless execution standards.</p>
              </div>
           </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
         <div className="container mx-auto px-6">
           <h2 className="font-serif text-3xl text-primary mb-12 text-center">Core Values</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "Client-Centricity", desc: "We listen more than we speak. Your needs dictate the design, not our ego." },
                { title: "Transparency", desc: "Honest pricing, clear timelines, and open communication at every stage." },
                { title: "Craftsmanship", desc: "Obsessive attention to detail, from the joinery of a wardrobe to the stitch of a sofa." },
                { title: "Innovation", desc: "Constantly exploring new materials and technologies to create smarter homes." }
              ].map((val, idx) => (
                <div key={idx} className="text-center p-6 border border-stone-100 rounded-sm hover:border-accent transition-colors">
                   <h4 className="font-bold text-lg text-primary mb-3 font-serif">{val.title}</h4>
                   <p className="text-sm text-stone-500">{val.desc}</p>
                </div>
              ))}
           </div>
         </div>
      </section>

      {/* Why Clients Trust Us */}
      <section className="py-20 bg-primary text-white">
         <div className="container mx-auto px-6">
            <h2 className="font-serif text-3xl mb-12 text-center">Why Hyderabad Trusts AuraSpace</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {ADVANTAGES.map((adv, idx) => (
                 <div key={idx} className="bg-white/5 p-6 rounded-lg hover:bg-white/10 transition-colors">
                    <h4 className="text-accent font-bold mb-2">{adv.title}</h4>
                    <p className="text-stone-400 text-sm">{adv.description}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default About;