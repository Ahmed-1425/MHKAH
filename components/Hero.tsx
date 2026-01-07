
import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

const Hero: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden py-20">
      {/* Soft background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-mhkah-secondary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-mhkah-sand/10 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4"></div>

      <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 rounded-full bg-white/40 border border-mhkah-dark/10 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-mhkah-secondary animate-pulse"></span>
            <span className="text-sm font-bold text-mhkah-deep tracking-wider uppercase">
              {lang === 'ar' ? 'الذكاء الاصطناعي في خدمة الطبيعة' : 'AI Powered Nature'}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-mhkah-dark mb-8 leading-[1.3] lg:leading-[1.2]">
            {t.heroTitle}
          </h1>
          
          <p className="text-lg md:text-xl text-mhkah-deep/70 mb-12 leading-[1.8] max-w-2xl">
            {t.heroDesc}
          </p>
          
          <div className="flex items-center gap-4 text-mhkah-secondary/60 mb-12">
            <div className="h-[1px] w-12 bg-mhkah-sand"></div>
            <p className="text-sm font-semibold tracking-wide">
              {t.heroTagline}
            </p>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex items-center gap-3 text-mhkah-dark/40 font-bold animate-bounce"
          >
            <span>{lang === 'ar' ? 'اكتشف المزيد في الأسفل' : 'Discover more below'}</span>
            <span>↓</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: lang === 'ar' ? -50 : 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(44,74,36,0.2)]">
            <img 
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800" 
              alt="MHKAH Agritourism" 
              className="w-full h-[550px] lg:h-[700px] object-cover hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-mhkah-dark/40 via-transparent to-transparent"></div>
          </div>
          
          {/* Visual Floating elements */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-mhkah-sand rounded-3xl -z-10 rotate-12 opacity-20"></div>
          <div className="absolute top-10 -right-10 w-32 h-32 border-4 border-mhkah-secondary/20 rounded-full -z-10"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
