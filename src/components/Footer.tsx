import { CarFront, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black py-8 border-t border-white/5">
      <div className="container mx-auto px-12 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.3em] text-white/20 font-bold">
        <div className="mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} SARKIN MOTA LUXURY MOTORS. WUSE 2, ABUJA.
        </div>
        <div className="flex gap-12">
          <a href="#" className="hover:text-gold transition-colors">INSTAGRAM / @SARKINMOTA</a>
          <span className="text-gold/40">Status: Highly Exclusive</span>
        </div>
      </div>
    </footer>
  );
}
