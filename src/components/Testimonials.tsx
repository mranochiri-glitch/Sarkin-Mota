import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    text: "Sarkin Mota is the only dealership I trust in Abuja. They delivered my Bentley ahead of schedule and the service was world-class.",
    initials: "AM",
    name: "Alhaji M.",
    location: "Abuja Business Executive"
  },
  {
    text: "Pure professionalism. From the moment I stepped into their Wuse 2 showroom, I knew I was in the right place for luxury.",
    initials: "OA",
    name: "Mrs. O.A.",
    location: "Maitama, Abuja"
  },
  {
    text: "Finding a trustworthy exotic dealer in Nigeria used to be hard. Sarkin Mota changed that for me. My G-Wagon is perfect.",
    initials: "BE",
    name: "Chief B.E.",
    location: "Port Harcourt"
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="py-32 bg-black border-y border-white/5">
      <div className="container mx-auto px-12">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-gold" />
            <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold">Patrons</span>
          </div>

          <div className="min-h-[400px] flex flex-col justify-center relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full text-left"
              >
                <Quote className="w-12 h-12 text-gold/30 mb-8" />
                <p className="font-serif text-3xl lg:text-5xl font-light italic leading-[1.3] text-white/90 mb-12 tracking-tight">
                  "{testimonials[index].text}"
                </p>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 border border-white/10 flex items-center justify-center text-gold font-bold text-xs">
                    {testimonials[index].initials}
                  </div>
                  <div>
                    <p className="text-[11px] tracking-[0.3em] uppercase font-bold text-white mb-1">{testimonials[index].name}</p>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-white/30 font-medium">{testimonials[index].location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex gap-4 mt-16">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-[1px] transition-all duration-700 ${
                  index === i ? 'bg-gold w-16' : 'bg-white/10 w-8'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
