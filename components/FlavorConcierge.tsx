
import React, { useState, useRef, useEffect } from 'react';
import { startConciergeChat } from '../services/geminiService';
import { RecommendationResponse, MenuItem } from '../types';
import { useApp } from '../App';
import { Chat } from '@google/genai';
import { MENU_ITEMS } from '../constants';

const FlavorConcierge: React.FC = () => {
  const { showNotification, isAiAuthorized, requestAiAuthorization, addToCart } = useApp();
  const [mood, setMood] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<RecommendationResponse | null>(null);
  const chatRef = useRef<Chat | null>(null);

  const systemInstruction = `You are the Aura Brew Master Barista. Your tone is sophisticated, poetic, and welcoming. 
    You have deep knowledge of the following menu: ${JSON.stringify(MENU_ITEMS)}.
    Always respect dietary restrictions. Suggest items strictly from this menu or creative variations.
    Return JSON format only.`;

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAiAuthorized) {
      await requestAiAuthorization();
      return;
    }

    if (!mood.trim()) {
      showNotification("Please describe your mood first!");
      return;
    }
    
    setLoading(true);
    setRecommendation(null);
    
    try {
      // Lazy initialize or reuse chat session
      if (!chatRef.current) {
        chatRef.current = startConciergeChat(systemInstruction);
      }

      const response = await chatRef.current.sendMessage({ message: mood });
      const text = response.text;
      
      if (text) {
        setRecommendation(JSON.parse(text.trim()) as RecommendationResponse);
        setMood(''); // Clear for next interaction
      } else {
        showNotification("The concierge is contemplating deeply. Please try again.");
      }
    } catch (err: any) {
      if (err.message?.includes("Requested entity was not found")) {
        showNotification("API connection expired. Please re-select your key.");
        requestAiAuthorization();
      } else {
        showNotification("Connection refused. Please check your browser privacy settings.");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOrderSuggestion = () => {
    if (recommendation) {
      const mainItem = MENU_ITEMS.find(i => 
        i.name.toLowerCase().includes(recommendation.suggestion.toLowerCase()) ||
        recommendation.suggestion.toLowerCase().includes(i.name.toLowerCase())
      );
      
      const pairingItem = MENU_ITEMS.find(i => 
        i.name.toLowerCase().includes(recommendation.pairing.toLowerCase()) ||
        recommendation.pairing.toLowerCase().includes(i.name.toLowerCase())
      );

      if (mainItem) addToCart(mainItem);
      if (pairingItem) addToCart(pairingItem);
      
      if (!mainItem && !pairingItem) {
        showNotification(`Order for ${recommendation.suggestion} received! Our team is on it.`);
      }
    }
  };

  const inputBaseStyles = `
    w-full px-5 py-3.5 rounded-2xl border bg-stone-50/50 backdrop-blur-sm
    border-stone-200 text-stone-800 placeholder-stone-400
    transition-all duration-300 ease-out outline-none
    hover:bg-white hover:border-stone-300 hover:shadow-md
    focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 
    focus:shadow-[0_0_20px_rgba(245,158,11,0.15)]
  `;

  return (
    <section id="concierge" className="py-24 bg-stone-100/50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <span className="text-amber-600 font-bold tracking-widest uppercase text-xs mb-4 block">Interactive Experience</span>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">Flavor Concierge</h2>
            <p className="text-stone-600 text-lg mb-10 leading-relaxed">
              Tell our Master Barista how you feel. We'll find the perfect cup to match your moment.
            </p>
            
            <form onSubmit={handleRecommend} className="space-y-6 bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-stone-200 border border-white">
              {!isAiAuthorized ? (
                <div className="text-center py-6">
                  <div className="w-20 h-20 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                    <i className="fas fa-lock text-3xl"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-2 serif">Connect to Aura AI</h3>
                  <p className="text-stone-500 mb-8 max-w-xs mx-auto">Authorize the connection to enable personalized recommendations.</p>
                  <button 
                    type="button"
                    onClick={requestAiAuthorization}
                    className="w-full py-4 bg-amber-900 text-white rounded-2xl font-bold hover:bg-amber-800 transition-all shadow-xl shadow-amber-900/20 active:scale-[0.98]"
                  >
                    Setup Connection
                  </button>
                </div>
              ) : (
                <>
                  <div className="group">
                    <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-3 italic transition-colors group-focus-within:text-amber-600">
                      Talk to the Barista...
                    </label>
                    <textarea 
                      rows={3}
                      value={mood}
                      onChange={(e) => setMood(e.target.value)}
                      placeholder="e.g., I'm feeling stressed and need something comforting with no dairy..."
                      className={`${inputBaseStyles} resize-none`}
                    />
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={loading}
                    className={`w-full py-4.5 rounded-2xl font-bold transition-all flex items-center justify-center gap-3 active:scale-[0.98] ${
                      loading ? 'bg-stone-100 text-stone-400 cursor-not-allowed' : 'bg-amber-900 text-white hover:bg-amber-800 shadow-xl shadow-amber-900/20'
                    }`}
                  >
                    {loading ? (
                      <>
                        <div className="flex gap-1.5">
                          <div className="w-2 h-2 bg-amber-400/50 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                          <div className="w-2 h-2 bg-amber-400/50 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                          <div className="w-2 h-2 bg-amber-400/50 rounded-full animate-bounce"></div>
                        </div>
                        Consulting...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane text-amber-400"></i>
                        Send Message
                      </>
                    )}
                  </button>
                </>
              )}
            </form>
          </div>

          <div className="relative order-1 lg:order-2 h-full flex items-center justify-center">
            {recommendation ? (
              <div className="bg-amber-900 text-white p-10 lg:p-14 rounded-[3rem] shadow-2xl animate-in fade-in zoom-in duration-700 relative overflow-hidden border border-amber-800">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <i className="fas fa-comment-dots text-[10rem] -rotate-12 translate-x-1/4 -translate-y-1/4"></i>
                </div>
                
                <div className="relative z-10">
                  <i className="fas fa-quote-left text-5xl text-amber-500/20 mb-8 block"></i>
                  <h3 className="text-4xl font-bold mb-6 serif italic leading-tight">
                    How about {recommendation.suggestion}?
                  </h3>
                  <p className="text-amber-50/80 mb-10 leading-relaxed text-xl font-light">
                    {recommendation.reasoning}
                  </p>
                  
                  <div className="bg-white/5 backdrop-blur-md rounded-2xl p-7 mb-10 border border-white/10 shadow-inner">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-amber-400 font-bold block mb-3">Chef's Pairing</span>
                    <p className="font-semibold text-2xl text-white serif">{recommendation.pairing}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={handleOrderSuggestion}
                      className="flex-[2] py-4.5 bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold rounded-2xl transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-3 active:scale-[0.98]"
                    >
                      <i className="fas fa-check"></i> Add to Order
                    </button>
                    <button 
                      onClick={() => setRecommendation(null)}
                      className="flex-1 px-6 py-4.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl transition-all border border-white/10 active:scale-[0.98]"
                    >
                      Chat More
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/50 border-2 border-dashed border-stone-200 w-full h-[550px] rounded-[4rem] flex items-center justify-center px-12 text-center group transition-all duration-500 hover:border-amber-300/50 hover:bg-white/80">
                <div className="space-y-6">
                  <div className={`w-24 h-24 mx-auto rounded-full bg-white flex items-center justify-center transition-all duration-700 shadow-sm ${loading ? 'animate-pulse scale-110 shadow-amber-200 shadow-xl' : 'group-hover:rotate-12 group-hover:scale-105'}`}>
                    <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-wand-magic-sparkles'} text-4xl ${loading ? 'text-amber-600' : 'text-stone-300'}`}></i>
                  </div>
                  <h4 className="text-2xl font-bold text-stone-800 serif">Your sensory profile awaits.</h4>
                  <p className="text-stone-500 text-sm max-w-xs mx-auto leading-relaxed">
                    Chat with our AI Barista to discover your next favorite specialty brew.
                  </p>
                </div>
              </div>
            )}
            
            <div className="absolute -top-12 -right-12 w-80 h-80 bg-amber-600/5 rounded-full blur-[100px] -z-10"></div>
            <div className="absolute -bottom-12 -left-12 w-80 h-80 bg-amber-900/5 rounded-full blur-[100px] -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlavorConcierge;
