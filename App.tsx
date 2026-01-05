
import React, { useState, createContext, useContext, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import FlavorConcierge from './components/FlavorConcierge';
import About from './components/About';
import Footer from './components/Footer';
import { MenuItem } from './types';

// Create a notification and cart context
type CartItem = MenuItem & { quantity: number };

type AppContextType = {
  showNotification: (msg: string) => void;
  isAiAuthorized: boolean;
  requestAiAuthorization: () => Promise<void>;
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
};

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within an AppProvider");
  return context;
};

function App() {
  const [notification, setNotification] = useState<string | null>(null);
  const [isAiAuthorized, setIsAiAuthorized] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      if (window.aistudio) {
        const authorized = await window.aistudio.hasSelectedApiKey();
        setIsAiAuthorized(authorized);
      }
    };
    checkAuth();
  }, []);

  const requestAiAuthorization = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setIsAiAuthorized(true);
    }
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const addToCart = (item: MenuItem, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, { ...item, quantity }];
    });
    showNotification(`${quantity}x ${item.name} added to bag.`);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AppContext.Provider value={{ 
      showNotification, 
      isAiAuthorized, 
      requestAiAuthorization,
      cart,
      addToCart,
      removeFromCart,
      isCartOpen,
      setIsCartOpen
    }}>
      <div className="min-h-screen relative bg-stone-50">
        <Navbar />
        <main>
          <Hero />
          <Menu />
          <FlavorConcierge />
          <About />
        </main>
        <Footer />

        {/* Global Toast Notification */}
        {notification && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[150] animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="bg-stone-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-stone-700">
              <div className="w-5 h-5 bg-amber-600 rounded-full flex items-center justify-center">
                <i className="fas fa-check text-[10px]"></i>
              </div>
              <span className="text-sm font-medium">{notification}</span>
            </div>
          </div>
        )}

        {/* Connection Setup Hint if not authorized */}
        {!isAiAuthorized && (
          <div className="fixed bottom-4 right-4 z-[100]">
            <button 
              onClick={requestAiAuthorization}
              className="bg-amber-600 text-white p-4 rounded-2xl shadow-2xl hover:bg-amber-700 transition flex items-center gap-3 animate-bounce"
            >
              <i className="fas fa-plug"></i>
              <span className="text-xs font-bold uppercase tracking-widest">Connect AI Concierge</span>
            </button>
          </div>
        )}

        {/* Cart Sidebar */}
        <div className={`fixed inset-0 z-[200] transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-500 ease-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <div className="h-full flex flex-col p-8">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-bold serif">Your Bag</h3>
                <button onClick={() => setIsCartOpen(false)} className="text-stone-400 hover:text-stone-900 transition">
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                    <i className="fas fa-shopping-bag text-5xl"></i>
                    <p className="font-medium">Your bag is currently empty.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-4">
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0">
                          <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-stone-900">{item.name}</h4>
                          <p className="text-stone-500 text-sm">Qty: {item.quantity}</p>
                          <p className="text-amber-700 font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-stone-300 hover:text-red-500 transition self-center">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="pt-8 border-t border-stone-100 mt-8 space-y-6">
                  <div className="flex justify-between items-end">
                    <span className="text-stone-500">Subtotal</span>
                    <span className="text-2xl font-bold text-stone-900">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={() => {
                      showNotification("Checkout simulation successful! Order #1024 confirmed.");
                      setCart([]);
                      setIsCartOpen(false);
                    }}
                    className="w-full py-4 bg-amber-900 text-white rounded-2xl font-bold hover:bg-amber-800 transition shadow-xl shadow-amber-900/20"
                  >
                    Place Order
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppContext.Provider>
  );
}

export default App;
