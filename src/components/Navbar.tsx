import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, CarFront } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inventory', href: '#inventory' },
    { name: 'Bespoke', href: '#why' },
    { name: 'Concierge', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-[1000] transition-all duration-700 ${
        scrolled ? 'bg-black/95 backdrop-blur-sm border-b border-white/10 py-5' : 'bg-transparent py-8 lg:py-10'
      }`}
    >
      <div className="container mx-auto px-12 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-3">
          <div className="w-8 h-8 border-2 border-gold rotate-45 flex items-center justify-center">
            <div className="w-2 h-2 bg-gold rounded-full" />
          </div>
          <span className="font-serif text-xl font-bold text-gold tracking-[0.2em]">SARKIN MOTA</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-12">
          <ul className="flex gap-12 items-center text-[10px] tracking-[0.3em] font-medium uppercase text-white/60">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="transition-opacity hover:opacity-100">{link.name}</a>
              </li>
            ))}
          </ul>
          <a 
            href="#contact"
            className="px-8 py-2 border border-white/20 text-[10px] tracking-[0.3em] uppercase font-bold transition-all hover:bg-white hover:text-black"
          >
            Inquire
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-gold"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden absolute top-full left-0 w-full bg-black border-b border-white/10 p-12 flex flex-col items-center gap-8"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-[11px] tracking-[0.4em] uppercase text-white/70"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
