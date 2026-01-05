
import React, { useState } from 'react';
import { CAFE_INFO } from '../constants';
import { useApp } from '../App';
import { getOriginStory } from '../services/geminiService';

const Footer: React.FC = () => {
  const { showNotification, isAiAuthorized, requestAiAuthorization } = useApp();
  const [email, setEmail] = useState('');
  const [isJournalLoading, setIsJournalLoading] = useState(false);
  const [journalEntry, setJournalEntry] = useState<{ story: string; sources: any[] } | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      showNotification("Welcome to the brew circle! Roastery notes are on their way.");
      setEmail('');
    }
  };

  const fetchRoastersJournal = async () => {
    if (!isAiAuthorized) {
      await requestAiAuthorization();
      return;
    }

    setIsJournalLoading(true);
    try {
      // Pick a random coffee region for the journal entry
      const regions = ['Costa Rica', 'Vietnam', 'Kenya', 'Sumatra', 'Brazil'];
      const randomRegion = regions[Math.floor(Math.random() * regions.length)];
      const data = await getOriginStory(randomRegion);
      if (data) setJournalEntry(data);
    } catch (err) {
      showNotification("The journal is currently being archived. Check back soon.");
    } finally {
      setIsJournalLoading(false);
    }
  };

  return (
    <footer id="location" className="bg-stone-50 pt-24 pb-12 border-t border-stone-200 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Working Heritage/Journal Section */}
        <div className="mb-24 p-12 bg-white rounded-[3rem] border border-stone-200 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <span className="text-amber-600 font-black uppercase tracking-[0.2em] text-[10px] mb-4 block">Heritage Interactive</span>
              <h3 className="text-4xl font-bold serif mb-6 text-stone-900 leading-tight">The Roaster's Journal</h3>
              <p className="text-stone-500 mb-8 leading-relaxed max-w-md">
                Our head roaster documents every cupping session. Click to read the latest live report from our global coffee partners.
              </p>
              
              {!journalEntry ? (
                <button 
                  onClick={fetchRoastersJournal}
                  disabled={isJournalLoading}
                  className="flex items-center gap-4 bg-stone-900 text-white px-8 py-4 rounded-2xl hover:bg-amber-900 transition-all shadow-xl active:scale-95 disabled:opacity-50"
                >
                  <span className="font-bold uppercase tracking-widest text-xs">
                    {isJournalLoading ? 'Archiving Transmission...' : 'Open Today\'s Log'}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <i className={`fas ${isJournalLoading ? 'fa-spinner fa-spin' : 'fa-book-open'} text-xs text-amber-400`}></i>
                  </div>
                </button>
              ) : (
                <div className="space-y-6 animate-in slide-in-from-left duration-500">
                  <div className="p-6 bg-stone-50 rounded-2xl border-l-4 border-amber-600">
                    <p className="text-stone-800 font-serif italic text-lg leading-relaxed">
                      {journalEntry.story}
                    </p>
                  </div>
                  <button 
                    onClick={() => setJournalEntry(null)}
                    className="text-stone-400 hover:text-stone-900 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2"
                  >
                    <i className="fas fa-undo"></i> Close Journal Entry
                  </button>
                </div>
              )}
            </div>
            
            <div className="hidden lg:block">
              <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] shadow-2xl transform rotate-1 group-hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1497933321027-9462243f91d2?auto=format&fit=crop&q=80&w=1200" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  alt="Roastery Tools" 
                />
                <div className="absolute inset-0 bg-stone-900/10"></div>
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-stone-200">
                  <p className="text-[9px] font-black uppercase text-stone-400 tracking-tighter mb-1">Current Origin</p>
                  <p className="text-sm font-bold text-stone-900 serif italic">Huila Region, Colombia</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-amber-900 rounded-full flex items-center justify-center text-white shadow-lg">
                <i className="fas fa-mug-hot text-sm"></i>
              </div>
              <span className="text-2xl font-bold text-amber-900 serif tracking-tighter">Aura Brew</span>
            </div>
            <p className="text-stone-500 text-sm leading-relaxed max-w-xs">
              Meticulously crafted specialty coffee, roasted in small batches to preserve the complex acids of the cherry.
            </p>
            <div className="flex space-x-4">
              {['instagram', 'twitter', 'facebook-f'].map(icon => (
                <a 
                  key={icon} 
                  href="#" 
                  className="w-11 h-11 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-900 hover:text-white transition shadow-sm active:scale-95"
                >
                  <i className={`fab fa-${icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black text-stone-900 mb-8 uppercase tracking-[0.2em] text-[10px]">The Atelier</h4>
            <address className="not-italic text-stone-500 text-sm space-y-5">
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CAFE_INFO.address)}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-start gap-4 group hover:text-amber-800 transition"
              >
                <div className="w-6 h-6 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-map-marker-alt text-amber-600 text-[10px]"></i>
                </div>
                <span>{CAFE_INFO.address}</span>
              </a>
              <a href={`tel:${CAFE_INFO.phone.replace(/\D/g,'')}`} className="flex items-start gap-4 group hover:text-amber-800 transition">
                <div className="w-6 h-6 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-phone text-amber-600 text-[10px]"></i>
                </div>
                <span>{CAFE_INFO.phone}</span>
              </a>
              <a href="mailto:hello@aurabrew.coffee" className="flex items-start gap-4 group hover:text-amber-800 transition">
                <div className="w-6 h-6 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-envelope text-amber-600 text-[10px]"></i>
                </div>
                <span>hello@aurabrew.coffee</span>
              </a>
            </address>
          </div>

          <div>
            <h4 className="font-black text-stone-900 mb-8 uppercase tracking-[0.2em] text-[10px]">Roastery Hours</h4>
            <div className="text-stone-500 text-sm space-y-5">
              {CAFE_INFO.hours.map((h, i) => (
                <div key={i} className="flex justify-between items-center border-b border-stone-100 pb-2">
                  <span className="font-medium">{h.day}</span>
                  <span className="text-stone-400 font-mono tracking-tighter">{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black text-stone-900 mb-8 uppercase tracking-[0.2em] text-[10px]">Join the Circle</h4>
            <p className="text-stone-500 text-sm mb-6 leading-relaxed">Early access to micro-lot drops and brewing workshops.</p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com" 
                className="w-full px-5 py-4 rounded-2xl bg-white border border-stone-200 text-sm outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-600 transition shadow-inner"
              />
              <button 
                type="submit"
                className="w-full py-4 bg-stone-900 text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] hover:bg-amber-900 transition shadow-xl active:scale-95"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center text-stone-400 text-[10px] font-bold uppercase tracking-widest gap-4">
          <p>&copy; {new Date().getFullYear()} Aura Brew Roastery & Cafe</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-stone-900 transition">Privacy</a>
            <a href="#" className="hover:text-stone-900 transition">Terms</a>
            <a href="#" className="hover:text-stone-900 transition">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
