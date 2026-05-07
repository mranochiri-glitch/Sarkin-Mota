import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-[#050505]">
      {/* Abstract Spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(201,168,76,0.05)_0%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-12 relative z-20 flex flex-col lg:flex-row items-center gap-16">
        <div className="w-full lg:w-1/2 space-y-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <div className="w-12 h-[1px] bg-gold" />
            <span className="text-[11px] uppercase tracking-[0.5em] text-gold font-bold">Abuja Premiere Showroom</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(60px,8vw,100px)] leading-[0.9] font-light tracking-tight"
          >
            The Crown of <br />
            <span className="italic font-normal">Automotive</span><br />
            Excellence.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-lg text-white/40 max-w-md font-light leading-relaxed"
          >
            Curating the most exclusive automotive collection in West Africa for the distinguished few.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-6 pt-4"
          >
            <button className="px-12 py-5 bg-gold text-black font-bold text-[10px] uppercase tracking-[0.3em] transition-all hover:bg-white">
              Browse Fleet
            </button>
            <button className="px-12 py-5 border border-white/20 text-white font-bold text-[10px] uppercase tracking-[0.3em] transition-all hover:bg-white hover:text-black">
              Private Viewing
            </button>
          </motion.div>
        </div>

        <div className="w-full lg:w-1/2 relative h-[400px] lg:h-[600px] flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="relative w-full aspect-video bg-gray-dark border border-white/5 shadow-2xl flex items-center justify-center group overflow-hidden"
          >
            <div className="text-gold/5 text-9xl font-serif select-none tracking-tighter">BENTLEY</div>
            
            <div className="absolute bottom-10 left-10 text-left">
              <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 block mb-2 font-bold">Current Spotlight</span>
              <span className="text-3xl font-serif italic text-white/90">Bentayga Mulliner V8</span>
            </div>

            <div className="absolute top-0 right-0 p-8">
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-gold transition-all duration-700 group-hover:scale-110 group-hover:rotate-45">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M7 17l10-10M17 17V7H7" />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
