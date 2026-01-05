
import React from 'react';
import { useApp } from '../App';

const Navbar: React.FC = () => {
  const { cart, setIsCartOpen } = useApp();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center space-x-2">
            <a href="#" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-amber-900 rounded-full flex items-center justify-center text-white">
                <i className="fas fa-mug-hot"></i>
              </div>
              <span className="text-2xl font-bold text-amber-900 serif tracking-tight">Aura Brew</span>
            </a>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-stone-600 uppercase tracking-widest">
            <a href="#menu" className="hover:text-amber-700 transition">Menu</a>
            <a href="#concierge" className="hover:text-amber-700 transition">AI Concierge</a>
            <a href="#about" className="hover:text-amber-700 transition">Our Story</a>
            <a href="#location" className="hover:text-amber-700 transition">Contact</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-stone-600 hover:text-amber-900 transition"
            >
              <i className="fas fa-shopping-bag text-xl"></i>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="bg-amber-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-amber-800 transition shadow-lg shadow-amber-900/20 active:scale-95 hidden sm:block"
            >
              Order Online
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
