import React from 'react';
import { ShoppingBag, Menu, User } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-40 bg-black/80 backdrop-blur-lg border-b border-gray-800">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-racing-red skew-x-[-10deg]" />
          <span className="text-2xl font-display font-black tracking-widest text-white">
            APEX<span className="text-racing-red">VELOCITY</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Helmets', 'Suits', 'Gloves', 'Footwear', 'Tech'].map((item) => (
            <a key={item} href="#" className="text-sm font-bold uppercase tracking-wider text-gray-300 hover:text-racing-neon transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button className="text-white hover:text-racing-neon transition-colors">
            <User className="w-6 h-6" />
          </button>
          <div className="relative">
             <button className="text-white hover:text-racing-neon transition-colors">
              <ShoppingBag className="w-6 h-6" />
            </button>
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-racing-red text-white text-xs font-bold flex items-center justify-center rounded-full">
              2
            </span>
          </div>
          <button className="md:hidden text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;