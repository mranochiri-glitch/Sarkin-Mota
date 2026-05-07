import { motion } from 'motion/react';
import { CarFront } from 'lucide-react';

const cars = [
  {
    id: 1,
    name: 'Bentley Bentayga',
    year: '2024',
    price: '₦350,000,000',
    specs: ['V8 Twin-Turbo', 'AWD', 'Mulliner Spec'],
  },
  {
    id: 2,
    name: 'Mercedes G-Wagon AMG',
    year: '2024',
    price: '₦285,000,000',
    specs: ['G63 V8', '4x4', 'Magno Black'],
  },
  {
    id: 3,
    name: 'Range Rover SVR',
    year: '2023',
    price: '₦195,000,000',
    specs: ['575 HP', 'Dynamic', 'Carbon Edition'],
  },
  {
    id: 4,
    name: 'Lamborghini Urus',
    year: '2023',
    price: '₦420,000,000',
    specs: ['V8 Bi-Turbo', 'S-Version', 'Nero Noctis'],
  },
  {
    id: 5,
    name: 'Rolls-Royce Cullinan',
    year: '2024',
    price: '₦750,000,000',
    specs: ['V12', 'Bespoke', 'Spirit of Ecstasy'],
  },
  {
    id: 6,
    name: 'Porsche Cayenne Turbo',
    year: '2024',
    price: '₦165,000,000',
    specs: ['Turbo S', 'GT Pack', 'Arctic Grey'],
  },
];

export default function Inventory() {
  return (
    <section id="inventory" className="py-32 bg-black border-t border-white/5">
      <div className="container mx-auto px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-gold" />
            <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold">Curated Fleet</span>
          </div>
          <h2 className="font-serif text-5xl lg:text-7xl font-light tracking-tight max-w-2xl leading-tight text-white/90">
            Selected <span className="italic font-normal">Masterpieces</span> of <br /> Engineering.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {cars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="aspect-[4/5] bg-gray-dark border border-white/10 flex flex-col p-10 transition-all duration-700 hover:border-gold/50 relative overflow-hidden">
                <div className="mb-auto">
                  <span className="text-gold font-serif italic text-xl block mb-2">{car.year}</span>
                  <h3 className="text-3xl font-serif font-light mb-4 tracking-tight leading-none">{car.name}</h3>
                  <div className="w-10 h-[1px] bg-white/20 my-6 transition-all group-hover:w-20 group-hover:bg-gold" />
                  <span className="text-lg font-light text-white/40 block mb-8">{car.price}</span>
                </div>

                <div className="space-y-3 mb-10">
                   {car.specs.map(spec => (
                     <span key={spec} className="block text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold">{spec}</span>
                   ))}
                </div>

                <button className="mt-auto px-8 py-4 border border-white/10 text-[10px] uppercase tracking-[0.4em] font-bold transition-all hover:bg-gold hover:text-black">
                  Inquire
                </button>

                <CarFront className="absolute -bottom-10 -right-10 w-48 h-48 text-gold/5 transition-all duration-1000 group-hover:text-gold/20 group-hover:-translate-x-10 group-hover:-translate-y-5" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
