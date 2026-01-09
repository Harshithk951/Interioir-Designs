import React, { useState } from 'react';
import { COMPANY_INFO, IMAGES } from '../content';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Residential',
    location: '',
    timeline: '',
    budget: '',
    message: ''
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your inquiry. A Design Consultant from AuraSpace will contact you within 24 hours.");
    setFormData({
      name: '', email: '', phone: '', projectType: 'Residential', location: '', timeline: '', budget: '', message: ''
    });
  };

  const inputClasses = (fieldName: string) => `
    w-full p-4 border-b-2 bg-stone-50 transition-all duration-300 outline-none
    ${focusedField === fieldName ? 'border-accent bg-white shadow-sm' : 'border-stone-200 hover:border-stone-300'}
  `;

  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-primary py-24 text-center text-white relative overflow-hidden">
         <div className="absolute inset-0 bg-stone-900 opacity-90 z-0"></div>
         <div className="absolute inset-0 opacity-20 z-0" style={{ backgroundImage: `url(${IMAGES.hero})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
         <div className="relative z-10 container mx-auto px-6">
            <h1 className="font-serif text-5xl md:text-6xl mb-6">Start Your Transformation</h1>
            <p className="text-stone-300 text-lg max-w-2xl mx-auto font-light">
              Book a consultation with Hyderabad's leading interior design team and bring your vision to life.
            </p>
         </div>
      </div>

      <div className="container mx-auto px-6 py-20 relative -mt-10 z-20">
        <div className="bg-white rounded-sm shadow-xl overflow-hidden border border-stone-100 flex flex-col lg:flex-row">
          
          {/* Contact Info (Dark Sidebar) */}
          <div className="lg:w-1/3 bg-stone-850 text-white p-10 md:p-14 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
            
            <div className="relative z-10">
              <h3 className="font-serif text-3xl mb-8">Get in Touch</h3>
              <p className="text-stone-400 mb-12 leading-relaxed font-light">
                Whether you have a floor plan ready or are just starting to dream, we are here to guide you through every step of the journey.
              </p>
              
              <ul className="space-y-8">
                <li className="flex items-start gap-4">
                  <div className="text-accent mt-1"><MapPin size={24} /></div>
                  <div>
                    <h5 className="font-bold text-white mb-1 uppercase tracking-wider text-xs">Visit Our Studio</h5>
                    <p className="text-stone-400 text-sm leading-relaxed max-w-xs">{COMPANY_INFO.address}</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                   <div className="text-accent"><Phone size={24} /></div>
                   <div>
                    <h5 className="font-bold text-white mb-1 uppercase tracking-wider text-xs">Call Us</h5>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-stone-400 text-sm hover:text-white transition-colors">{COMPANY_INFO.phone}</a>
                   </div>
                </li>
                <li className="flex items-center gap-4">
                   <div className="text-accent"><Mail size={24} /></div>
                   <div>
                    <h5 className="font-bold text-white mb-1 uppercase tracking-wider text-xs">Email Us</h5>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-stone-400 text-sm hover:text-white transition-colors">{COMPANY_INFO.email}</a>
                   </div>
                </li>
              </ul>
            </div>

            <div className="mt-12 pt-12 border-t border-stone-700 relative z-10">
              <h4 className="font-serif font-bold text-white mb-4">Service Areas</h4>
              <p className="text-sm text-stone-500 leading-relaxed">
                Hyderabad | Secunderabad | Gachibowli | Hitech City | Jubilee Hills | Banjara Hills | Kondapur | Financial District
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-2/3 p-10 md:p-14">
            <div className="mb-10">
               <h3 className="font-serif text-3xl text-primary mb-2">Tell Us About Your Project</h3>
               <p className="text-stone-500 text-sm">Fill out the form below and we will get back to you within 24 hours.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="group">
                   <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Name*</label>
                   <input 
                     required 
                     name="name" 
                     value={formData.name} 
                     onChange={handleChange} 
                     onFocus={() => setFocusedField('name')}
                     onBlur={() => setFocusedField(null)}
                     type="text" 
                     className={inputClasses('name')}
                     placeholder="John Doe" 
                   />
                 </div>
                 <div className="group">
                   <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Phone*</label>
                   <input 
                     required 
                     name="phone" 
                     value={formData.phone} 
                     onChange={handleChange} 
                     onFocus={() => setFocusedField('phone')}
                     onBlur={() => setFocusedField(null)}
                     type="tel" 
                     className={inputClasses('phone')}
                     placeholder="+91 98765 43210" 
                   />
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="group">
                   <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Email*</label>
                   <input 
                     required 
                     name="email" 
                     value={formData.email} 
                     onChange={handleChange} 
                     onFocus={() => setFocusedField('email')}
                     onBlur={() => setFocusedField(null)}
                     type="email" 
                     className={inputClasses('email')}
                     placeholder="john@example.com" 
                   />
                 </div>
                 <div className="group">
                   <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Project Location</label>
                   <input 
                     name="location" 
                     value={formData.location} 
                     onChange={handleChange} 
                     onFocus={() => setFocusedField('location')}
                     onBlur={() => setFocusedField(null)}
                     type="text" 
                     className={inputClasses('location')}
                     placeholder="e.g. Jubilee Hills" 
                   />
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="group">
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Project Type</label>
                  <select name="projectType" value={formData.projectType} onChange={handleChange} className="w-full p-4 border-b-2 border-stone-200 bg-stone-50 focus:border-accent outline-none">
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>Kitchen/Wardrobe</option>
                    <option>Renovation</option>
                  </select>
                </div>
                <div className="group">
                   <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Estimated Timeline</label>
                   <select name="timeline" value={formData.timeline} onChange={handleChange} className="w-full p-4 border-b-2 border-stone-200 bg-stone-50 focus:border-accent outline-none">
                     <option value="">Select...</option>
                     <option>Immediate</option>
                     <option>1-3 Months</option>
                     <option>3-6 Months</option>
                     <option>6+ Months</option>
                   </select>
                </div>
                <div className="group">
                   <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Budget Range</label>
                   <select name="budget" value={formData.budget} onChange={handleChange} className="w-full p-4 border-b-2 border-stone-200 bg-stone-50 focus:border-accent outline-none">
                     <option value="">Select...</option>
                     <option>₹10L - ₹20L</option>
                     <option>₹20L - ₹50L</option>
                     <option>₹50L - ₹1Cr</option>
                     <option>₹1Cr+</option>
                   </select>
                </div>
              </div>

              <div className="group">
                 <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Project Details*</label>
                 <textarea 
                   required 
                   name="message" 
                   value={formData.message} 
                   onChange={handleChange} 
                   onFocus={() => setFocusedField('message')}
                   onBlur={() => setFocusedField(null)}
                   rows={4} 
                   className={inputClasses('message')}
                   placeholder="Tell us about your vision, specific requirements, or questions..."
                 ></textarea>
              </div>

              <div className="pt-4">
                <button type="submit" className="w-full md:w-auto px-12 py-5 bg-primary text-white font-bold uppercase tracking-widest hover:bg-accent transition-all duration-300 shadow-lg flex items-center justify-center gap-2 group">
                  Submit Inquiry <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-xs text-stone-400 mt-4">
                  By submitting this form, you agree to our privacy policy.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;