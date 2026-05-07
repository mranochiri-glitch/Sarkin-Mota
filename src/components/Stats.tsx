import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';

interface StatItemProps {
  target: number;
  label: string;
  suffix?: string;
}

function StatItem({ target, label, italicValue }: { target?: number, label: string, italicValue?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView && target) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 40);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 40);
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="space-y-4">
      <span className="text-gold font-serif italic text-3xl block">
        {target ? `${count}+` : italicValue}
      </span>
      <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 leading-relaxed font-bold max-w-[200px]">
        {label}
      </p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="bg-white/5 py-16 border-t border-white/10 text-left">
      <div className="container mx-auto px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24 text-center md:text-left">
          <StatItem target={500} label="Royal Acquisitions completed since 2013 across Nigeria." />
          <StatItem italicValue="G-Wagon AMG" label="2024 Models available in Satin Magno & Obsidian Black." />
          <StatItem italicValue="Concierge" label="Specialized vehicle sourcing from the UK, Germany, and USA." />
        </div>
      </div>
    </section>
  );
}
