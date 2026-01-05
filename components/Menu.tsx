
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { useApp } from '../App';
import { MenuItem } from '../types';

const MenuItemCard: React.FC<{ item: MenuItem }> = ({ item }) => {
  const { addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => setQuantity(prev => Math.min(prev + 1, 20));
  const handleDecrement = () => setQuantity(prev => Math.max(prev - 1, 1));

  return (
    <div 
      className="group relative overflow-hidden rounded-3xl bg-white border border-stone-100 hover:border-amber-300/50 hover:shadow-[0_20px_50px_rgba(120,53,15,0.1)] transition-all duration-500 ease-out flex flex-col"
    >
      <div className="relative h-72 overflow-hidden flex-shrink-0">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-in-out"
        />
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-sm font-bold text-amber-900 shadow-sm">
          ${item.price.toFixed(2)}
        </div>
      </div>
      <div className="p-8 flex flex-col flex-1">
        <span className="text-[10px] uppercase tracking-[0.2em] text-amber-600 font-bold mb-3 block">{item.category}</span>
        <h3 className="text-2xl font-bold text-stone-900 mb-2">{item.name}</h3>
        <p className="text-stone-500 text-sm leading-relaxed mb-6 h-10 overflow-hidden line-clamp-2">
          {item.description}
        </p>
        
        <div className="mt-auto flex items-center gap-3 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
          <div className="flex items-center bg-stone-100 rounded-xl p-1 border border-stone-200">
            <button 
              onClick={handleDecrement}
              className="w-10 h-10 flex items-center justify-center text-stone-600 hover:text-amber-900 hover:bg-white rounded-lg transition-colors"
              aria-label="Decrease quantity"
            >
              <i className="fas fa-minus text-xs"></i>
            </button>
            <span className="w-8 text-center font-bold text-stone-800 text-sm">{quantity}</span>
            <button 
              onClick={handleIncrement}
              className="w-10 h-10 flex items-center justify-center text-stone-600 hover:text-amber-900 hover:bg-white rounded-lg transition-colors"
              aria-label="Increase quantity"
            >
              <i className="fas fa-plus text-xs"></i>
            </button>
          </div>
          
          <button 
            onClick={() => {
              addToCart(item, quantity);
              setQuantity(1); // Reset quantity after adding
            }}
            className="flex-1 py-3.5 bg-stone-900 text-white text-sm font-bold rounded-xl hover:bg-amber-700 hover:shadow-lg active:scale-[0.98] transition-all"
          >
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
};

const Menu: React.FC = () => {
  const categories = ['All', 'Coffee', 'Tea', 'Pastries', 'Brunch'];
  const [activeTab, setActiveTab] = useState('All');

  const filteredItems = activeTab === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">Artisanal Selection</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-8"></div>
          <p className="text-stone-500 max-w-2xl mx-auto">
            Our menu is a living collection of seasonal flavors, meticulously sourced from sustainable farms across the globe.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                activeTab === cat 
                ? 'bg-amber-900 text-white shadow-lg' 
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
