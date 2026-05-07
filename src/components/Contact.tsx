import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, MessageSquare } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Your royal inquiry has been received. A Sarkin Mota consultant will contact you shortly.');
  };

  return (
    <section id="contact" className="py-32 bg-black border-t border-white/5">
      <div className="container mx-auto px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold block mb-6">Concierge</span>
              <h2 className="font-serif text-6xl font-light leading-tight mb-8">READY TO DRIVE<br /><span className="italic font-normal">LIKE A KING?</span></h2>
              <p className="text-white/40 text-lg font-light leading-relaxed max-w-md">Visit our flagship showroom in Wuse 2 or schedule a private viewing at your convenience.</p>
            </div>
            
            <div className="space-y-8 text-white/60">
              <div className="flex gap-6 items-center">
                <MapPin className="text-gold shrink-0 w-5 h-5" />
                <span className="text-[12px] uppercase tracking-widest font-medium">Plot 442, Wuse 2, Abuja</span>
              </div>
              <div className="flex gap-6 items-center">
                <Phone className="text-gold shrink-0 w-5 h-5" />
                <span className="text-[12px] uppercase tracking-widest font-medium">+234 800 SARKIN MOTA</span>
              </div>
              <div className="flex gap-6 items-center">
                <Mail className="text-gold shrink-0 w-5 h-5" />
                <span className="text-[12px] uppercase tracking-widest font-medium">sales@sarkinmota.com.ng</span>
              </div>
            </div>

            <a 
              href="https://wa.me/2348000000000" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-6 px-12 py-5 border border-gold text-gold font-bold text-[10px] uppercase tracking-[0.3em] transition-all hover:bg-gold hover:text-black"
            >
              <MessageSquare size={18} />
              Bespoke Inquiry
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-dark border border-white/10 p-12 lg:p-16"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="border-b border-white/10 py-2">
                <input 
                  type="text" 
                  placeholder="FULL NAME" 
                  required 
                  className="w-full bg-transparent outline-none text-[11px] tracking-[0.3em] uppercase text-white placeholder:text-white/20 py-4"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="border-b border-white/10 py-2">
                  <input 
                    type="email" 
                    placeholder="EMAIL" 
                    required 
                    className="w-full bg-transparent outline-none text-[11px] tracking-[0.3em] uppercase text-white placeholder:text-white/20 py-4"
                  />
                </div>
                <div className="border-b border-white/10 py-2">
                  <input 
                    type="tel" 
                    placeholder="PHONE" 
                    required 
                    className="w-full bg-transparent outline-none text-[11px] tracking-[0.3em] uppercase text-white placeholder:text-white/20 py-4"
                  />
                </div>
              </div>
              <div className="border-b border-white/10 py-2">
                <select 
                  required 
                  className="w-full bg-transparent outline-none text-[11px] tracking-[0.3em] uppercase text-white py-4 appearance-none font-bold"
                >
                  <option value="" className="bg-black" disabled selected>SELECT MODEL INTEREST</option>
                  <option className="bg-black">Bentley Bentayga</option>
                  <option className="bg-black">Mercedes G-Wagon</option>
                  <option className="bg-black">Rolls-Royce Cullinan</option>
                  <option className="bg-black">Other Exclusive Request</option>
                </select>
              </div>
              <button 
                type="submit" 
                className="w-full bg-gold text-black py-6 font-bold text-[10px] uppercase tracking-[0.4em] transition-all hover:bg-white"
              >
                Submit Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
