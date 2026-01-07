
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Language, Founder } from '../types';
import { FOUNDERS, TRANSLATIONS } from '../constants';

const FounderModal: React.FC<{ founder: Founder; lang: Language; onClose: () => void }> = ({ founder, lang, onClose }) => {
  const t = TRANSLATIONS[lang];
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-12 bg-mhkah-dark/95 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 40, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="bg-mhkah-offwhite max-w-5xl w-full max-h-[90vh] rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative flex flex-col md:flex-row"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 w-12 h-12 rounded-full bg-mhkah-dark/10 hover:bg-mhkah-dark/20 flex items-center justify-center text-mhkah-dark transition-all z-20"
        >
          <span className="text-2xl">✕</span>
        </button>

        {/* Image Container */}
        <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
          <img 
            src={founder.image} 
            className="w-full h-full object-cover transition-all duration-1000" 
            alt={founder.name[lang]} 
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-mhkah-offwhite via-transparent to-transparent"></div>
        </div>

        {/* Content Container */}
        <div className="md:w-3/5 p-8 md:p-16 overflow-y-auto custom-scrollbar">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-mhkah-sand font-black uppercase tracking-[0.3em] text-sm mb-4 block">
              {lang === 'ar' ? 'عن المؤسس' : 'THE FOUNDER'}
            </span>
            <h3 className="text-3xl md:text-5xl font-black text-mhkah-dark mb-4">{founder.name[lang]}</h3>
            <div className="h-1.5 w-20 bg-mhkah-secondary mb-10 rounded-full"></div>
            
            <div className="prose prose-lg text-mhkah-deep leading-[2] mb-12 font-medium">
              {founder.bio[lang].split('\n').map((paragraph, idx) => (
                <p key={idx} className="mb-6 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a 
                href={founder.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-mhkah-dark text-white rounded-2xl hover:bg-mhkah-secondary hover:-translate-y-1 transition-all font-black text-lg shadow-xl shadow-mhkah-dark/20"
              >
                <span>{t.contact}</span>
                <span className="text-xl">→</span>
              </a>
              <button
                onClick={onClose}
                className="px-8 py-4 border-2 border-mhkah-dark/10 text-mhkah-dark rounded-2xl hover:bg-mhkah-dark hover:text-white transition-all font-bold"
              >
                {t.close}
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #2C4A24; border-radius: 10px; }
      `}</style>
    </motion.div>
  );
};

const Founders: React.FC<{ lang: Language }> = ({ lang }) => {
  const [selected, setSelected] = useState<Founder | null>(null);
  const t = TRANSLATIONS[lang];

  return (
    <section id="founders" className="py-32 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-mhkah-offwhite to-transparent"></div>
      
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-mhkah-dark mb-6 tracking-tight"
          >
            {t.foundersTitle}
          </motion.h2>
          <div className="h-1 w-24 bg-mhkah-sand mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 max-w-5xl mx-auto">
          {FOUNDERS.map((founder, idx) => (
            <motion.div
              key={founder.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group cursor-pointer"
              onClick={() => setSelected(founder)}
            >
              <div className="relative mb-10 aspect-[3/4] rounded-[3.5rem] overflow-hidden shadow-2xl transition-transform duration-700 group-hover:-translate-y-4">
                <img 
                  src={founder.image} 
                  alt={founder.name[lang]} 
                  className="w-full h-full object-cover transition-all duration-1000 scale-105 group-hover:scale-100" 
                />
                <div className="absolute inset-0 bg-mhkah-dark/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center backdrop-blur-sm">
                  <motion.span 
                    whileHover={{ scale: 1.1 }}
                    className="text-white font-black bg-mhkah-secondary px-8 py-4 rounded-full shadow-2xl border border-white/20"
                  >
                    {t.viewBrief}
                  </motion.span>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-mhkah-dark to-transparent">
                   <p className="text-mhkah-offwhite/80 font-bold text-sm tracking-widest uppercase">{lang === 'ar' ? 'مؤسس مشارك' : 'CO-FOUNDER'}</p>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl md:text-3xl font-black text-mhkah-dark mb-2 group-hover:text-mhkah-secondary transition-colors">{founder.name[lang]}</h3>
                <div className="flex items-center justify-center gap-3">
                  <div className="h-[1px] w-8 bg-mhkah-sand"></div>
                  <p className="text-mhkah-secondary font-black tracking-widest uppercase text-xs">{lang === 'ar' ? 'رؤية تقنية' : 'TECH VISIONARY'}</p>
                  <div className="h-[1px] w-8 bg-mhkah-sand"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <FounderModal 
            founder={selected} 
            lang={lang} 
            onClose={() => setSelected(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Founders;
