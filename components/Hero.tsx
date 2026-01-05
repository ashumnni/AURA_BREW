
import React from 'react';
// Changed useNotification to useApp as it is the correct exported hook from App.tsx
import { useApp } from '../App';

const Hero: React.FC = () => {
  // Destructure showNotification from useApp instead of useNotification
  const { showNotification } = useApp();

  return (
    <section className="relative h-screen flex items-center pt-20">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000" 
          alt="Cafe Interior" 
          className="w-full h-full object-cover filter brightness-[0.7]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/60 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-white">
          <span className="inline-block px-4 py-1.5 bg-amber-600 text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            EST. 2024 • Specialty Roastery
          </span>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            Elevating your <br/>
            <span className="italic text-amber-200">Daily Ritual.</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-200 mb-10 leading-relaxed max-w-lg">
            Experience the finest single-origin beans, precision roasting, and artisanal pastries in a space designed for connection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#menu" className="bg-white text-amber-900 px-8 py-4 rounded-full font-bold hover:bg-stone-100 transition text-center active:scale-95 shadow-xl">
              Explore Menu
            </a>
            <a 
              href="#concierge"
              className="bg-amber-600 text-white px-8 py-4 rounded-full font-bold hover:bg-amber-700 transition text-center backdrop-blur-sm active:scale-95 shadow-xl"
            >
              AI Flavor Concierge
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-white/60">
        <span className="text-xs uppercase tracking-widest mb-2">Scroll to discover</span>
        <i className="fas fa-chevron-down"></i>
      </div>
    </section>
  );
};

export default Hero;
