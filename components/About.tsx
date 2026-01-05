
import React, { useState, useEffect } from 'react';
import { useApp } from '../App';
import { ROASTING_PROCESS } from '../constants';
import { getOriginStory, OriginStoryResponse } from '../services/geminiService';

const About: React.FC = () => {
  const { showNotification, isAiAuthorized, requestAiAuthorization } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExploring, setIsExploring] = useState(false);
  const [explorerData, setExplorerData] = useState<OriginStoryResponse | null>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isModalOpen]);

  const handleExploreOrigin = async (region: string) => {
    if (!isAiAuthorized) {
      await requestAiAuthorization();
      return;
    }

    setIsExploring(true);
    setExplorerData(null);
    try {
      const data = await getOriginStory(region);
      setExplorerData(data);
    } catch (err: any) {
      if (err.message?.includes("Requested entity was not found")) {
        showNotification("API connection expired. Please re-select your key.");
        requestAiAuthorization();
      } else {
        showNotification("The bridge to our origins is temporarily blocked.");
      }
    } finally {
      setIsExploring(false);
    }
  };

  return (
    <section id="about" className="py-24 bg-stone-900 text-white overflow-hidden relative scroll-mt-24">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-10 pointer-events-none grayscale"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative overflow-hidden rounded-2xl group shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&q=80&w=800" 
                    className="w-full h-72 object-cover transform transition-transform group-hover:scale-110 duration-1000" 
                    alt="Coffee Cherries" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent"></div>
                </div>
                <div className="bg-amber-600 p-8 rounded-3xl text-center shadow-2xl transform hover:-rotate-3 transition duration-500">
                  <span className="block text-4xl font-bold mb-1">94+</span>
                  <span className="text-[10px] uppercase font-black tracking-widest text-amber-100 opacity-80">Micro-Lot Score</span>
                </div>
              </div>
              <div className="space-y-4 pt-16">
                <div className="bg-stone-800/80 backdrop-blur-md p-8 rounded-3xl text-center border border-stone-700 shadow-2xl transform hover:rotate-3 transition duration-500">
                  <span className="block text-4xl font-bold mb-1">Direct</span>
                  <span className="text-[10px] uppercase font-black tracking-widest text-stone-400">Trade Partnerships</span>
                </div>
                <div className="relative overflow-hidden rounded-2xl group shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800" 
                    className="w-full h-80 object-cover transform transition-transform group-hover:scale-110 duration-1000" 
                    alt="Artisanal Roasting" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex-1 space-y-10">
            <div>
              <span className="inline-block px-4 py-1 border border-amber-500/30 text-amber-500 font-bold uppercase tracking-widest text-[10px] rounded-full mb-6">
                Our Heritage & Mission
              </span>
              <h2 className="text-5xl md:text-7xl font-bold serif leading-[1.1] mb-8">
                Obsessed with <br/><span className="italic text-amber-500">The Nuance.</span>
              </h2>
              <p className="text-stone-400 text-xl leading-relaxed mb-8 font-light">
                Aura Brew was founded on a simple realization: that coffee is a bridge between geography and emotion. We don't just roast beans; we preserve stories of high-altitude microclimates.
              </p>
            </div>

            <div className="space-y-8 p-8 bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-sm">
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-stone-500 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-stone-700"></span>
                Explore Today's Harvest
              </h4>
              <div className="flex flex-wrap gap-4">
                {['Ethiopia', 'Colombia', 'Guatemala'].map((region) => (
                  <button 
                    key={region}
                    onClick={() => handleExploreOrigin(region)}
                    disabled={isExploring}
                    className="px-8 py-3 bg-stone-800 border border-stone-700 rounded-full hover:bg-amber-600 hover:border-amber-600 transition-all flex items-center gap-3 group disabled:opacity-50 active:scale-95"
                  >
                    <i className={`fas ${isExploring ? 'fa-spinner fa-spin' : 'fa-seedling'} text-amber-500 group-hover:text-white transition-colors`}></i>
                    <span className="text-sm font-bold tracking-tight">{region}</span>
                  </button>
                ))}
              </div>
              
              {explorerData && (
                <div className="pt-6 border-t border-white/10 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <p className="text-stone-200 leading-relaxed mb-4 italic serif text-lg">"{explorerData.story}"</p>
                  <div className="flex flex-wrap gap-4">
                    {explorerData.sources.map((s, i) => (
                      <a key={i} href={s.uri} target="_blank" className="flex items-center gap-2 text-[10px] font-bold text-amber-500/70 hover:text-amber-500 transition group">
                        <i className="fas fa-external-link-alt text-[8px]"></i>
                        <span className="truncate max-w-[120px]">{s.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="group flex items-center gap-6 bg-amber-600 hover:bg-amber-500 px-10 py-5 rounded-2xl transition-all shadow-xl shadow-amber-600/20 active:scale-95"
            >
              <span className="font-bold text-lg">View Craft Process</span>
              <div className="w-10 h-10 rounded-full bg-stone-900/20 flex items-center justify-center transform group-hover:translate-x-2 transition-transform">
                <i className="fas fa-play text-xs"></i>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Roasting Process Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-stone-950/95 backdrop-blur-2xl animate-in fade-in duration-300">
          <div className="bg-stone-50 text-stone-900 w-full max-w-6xl max-h-[90vh] rounded-[3rem] overflow-hidden relative shadow-[0_50px_100px_rgba(0,0,0,0.5)] flex flex-col animate-in zoom-in-95 duration-500">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-8 right-8 z-20 w-14 h-14 bg-white hover:bg-stone-100 rounded-full flex items-center justify-center transition shadow-xl text-stone-900 border border-stone-200"
            >
              <i className="fas fa-times text-xl"></i>
            </button>

            <div className="flex-1 overflow-y-auto p-12 lg:p-20 custom-scrollbar">
              <div className="text-center mb-24 max-w-2xl mx-auto">
                <span className="text-amber-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">The Alchemy</span>
                <h2 className="text-5xl md:text-6xl font-bold serif mb-6">Seed to Cup</h2>
                <div className="w-20 h-1 bg-amber-200 mx-auto rounded-full"></div>
              </div>

              <div className="space-y-32">
                {ROASTING_PROCESS.map((step, idx) => (
                  <div key={idx} className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-20 items-center`}>
                    <div className="flex-1 w-full">
                      <div className="relative rounded-[2.5rem] overflow-hidden shadow-3xl aspect-[16/10] group">
                        <img src={step.image} alt={step.title} className="w-full h-full object-cover transform transition-transform duration-[2000ms] group-hover:scale-110" />
                        <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-700"></div>
                        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl text-[10px] font-black text-amber-900 shadow-2xl uppercase tracking-[0.2em]">
                          {step.tagline}
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 space-y-8">
                      <div className="flex items-center gap-6">
                        <span className="w-14 h-14 rounded-2xl bg-amber-600 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-amber-600/30 rotate-3">
                          {idx + 1}
                        </span>
                        <h3 className="text-4xl font-bold serif">{step.title}</h3>
                      </div>
                      <p className="text-stone-500 text-xl leading-relaxed font-light">
                        {step.description}
                      </p>
                      <div className="inline-flex items-center gap-3 text-amber-700 font-black text-[10px] bg-amber-100 px-6 py-3 rounded-full uppercase tracking-widest border border-amber-200/50">
                        <i className="fas fa-check-circle text-amber-600"></i>
                        {step.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-32 pt-20 border-t border-stone-200 text-center">
                <p className="text-stone-400 font-serif italic text-2xl mb-8 max-w-xl mx-auto">"Every roast is a dialogue between the fire and the bean."</p>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="bg-stone-900 text-white px-12 py-5 rounded-2xl font-bold hover:bg-amber-900 transition-colors shadow-2xl"
                >
                  Close Exploration
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;
