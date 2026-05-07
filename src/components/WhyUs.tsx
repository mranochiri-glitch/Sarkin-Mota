import { motion } from 'motion/react';
import { Crown, Search, Truck, DollarSign } from 'lucide-react';

const features = [
  {
    icon: <Crown className="w-10 h-10 text-gold" />,
    title: 'Celebrity Approved',
    desc: 'We are the trusted partners for Nigeria\'s biggest icons. Discretion and prestige are our core values.',
  },
  {
    icon: <Search className="w-10 h-10 text-gold" />,
    title: 'Verified Excellence',
    desc: 'Every car undergoes a 200-point inspection. We only sell vehicles with 100% clean history and certification.',
  },
  {
    icon: <Truck className="w-10 h-10 text-gold" />,
    title: 'Nationwide Delivery',
    desc: 'Whether you are in Lagos, PH, or Kano, our specialized covered carriers deliver your vehicle in mint condition.',
  },
  {
    icon: <DollarSign className="w-10 h-10 text-gold" />,
    title: 'Bespoke Pricing',
    desc: 'Access the most competitive rates for exotic luxury in West Africa through our global supply network.',
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="py-32 bg-[#050505] border-t border-white/5">
      <div className="container mx-auto px-12">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-gold" />
            <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold">Provenance</span>
          </div>
          <h2 className="font-serif text-5xl lg:text-7xl font-light tracking-tight max-w-2xl leading-tight">
            The <span className="italic font-normal">Privilege</span> of <br /> Ownership.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group space-y-6"
            >
              <div className="w-12 h-12 border border-white/10 flex items-center justify-center text-gold transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-black">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-serif text-white/90">{feature.title}</h3>
              <p className="text-white/40 leading-relaxed text-[15px] font-light max-w-md">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
