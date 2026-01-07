
import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

const Vision: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex-1"
        >
          <img 
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1200" 
            alt="Vision 2030 Saudi Heritage" 
            className="rounded-[4rem] shadow-2xl border-8 border-mhkah-offwhite"
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex-1"
        >
          <div className="mb-10">
            <img src="https://i.postimg.cc/Xp7TbQzD/a9497882-50c5-4d02-a197-aa8945ebea5f.png" className="w-24 grayscale opacity-20 mb-6" />
            <h2 className="text-4xl md:text-6xl font-black text-mhkah-dark mb-8 leading-tight">
              {t.visionTitle}
            </h2>
            <p className="text-xl text-mhkah-deep/80 leading-[1.8]">
              {t.visionDesc}
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="p-8 bg-mhkah-offwhite rounded-[2.5rem] border-l-[12px] border-mhkah-dark shadow-lg">
              <span className="text-5xl font-black block text-mhkah-dark mb-2">2030</span>
              <span className="text-base text-mhkah-secondary uppercase font-black tracking-tight">
                {t.visionCard1}
              </span>
            </div>
            <div className="p-8 bg-mhkah-offwhite rounded-[2.5rem] border-l-[12px] border-mhkah-secondary shadow-lg">
              <span className="text-5xl font-black block text-mhkah-secondary mb-2">100%</span>
              <span className="text-base text-mhkah-dark uppercase font-black tracking-tight">
                {t.visionCard2}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Vision;
